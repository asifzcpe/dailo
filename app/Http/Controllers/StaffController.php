<?php

namespace App\Http\Controllers;

use App\Enums\AuditAction;
use App\Enums\CompensationType;
use App\Http\Requests\StoreStaffRequest;
use App\Models\AuditLog;
use App\Models\Business;
use App\Models\Staff;
use App\Models\User;
use App\Rules\BangladeshiPhone;
use App\Services\DailyClosingService;
use App\Services\ReportService;
use App\Services\StaffPaymentService;
use App\Support\BusinessContext;
use App\Support\Phone;
use App\Support\StaffPhoto;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class StaffController extends Controller
{
    public function __construct(
        private StaffPaymentService $payments,
        private ReportService $reports,
    ) {}

    public function index(Request $request, Business $business): Response
    {
        $this->payments->accrueForBusiness($business);
        $today = now()->toDateString();
        $showInactive = $request->boolean('inactive');

        $staff = $business->staff()
            ->where('is_active', ! $showInactive)
            ->orderByDesc('is_owner')->orderBy('name')
            ->get();

        $summary = $this->reports->daySummary($business, $today);
        $balances = $this->payments->balances($business, $staff->pluck('id')->all());

        return Inertia::render('staff/index', [
            'showInactive' => $showInactive,
            'isClosed' => $business->isClosedOn($today),
            'staff' => $staff->map(fn (Staff $s) => [
                ...$this->card($s),
                'today_income' => $summary['by_staff'][$s->id]['income'] ?? 0,
                'today_earned' => ($summary['by_staff'][$s->id]['commission'] ?? 0) + ($summary['by_staff'][$s->id]['wage'] ?? 0),
                'worked_today' => $s->compensation_type->earnsDailyWage() ? ($summary['by_staff'][$s->id]['wage'] ?? 0) > 0 : null,
                'balance' => $balances[$s->id]['balance'],
            ]),
        ]);
    }

    public function create(Business $business): Response
    {
        return Inertia::render('staff/form', ['staff' => null, 'types' => $this->types()]);
    }

    public function store(StoreStaffRequest $request, Business $business): RedirectResponse
    {
        $staff = DB::transaction(function () use ($request, $business) {
            $staff = $business->staff()->make([
                ...$request->safe()->only(['name', 'phone']),
                ...$request->terms(),
                'joined_on' => $request->validated('joined_on') ?? now()->toDateString(),
            ]);
            $staff->created_by = $request->user()->id;
            if ($request->hasFile('photo') && ($path = StaffPhoto::store($request->file('photo'), $business->id))) {
                $staff->photo_path = $path;
            }
            $staff->save();

            AuditLog::record($staff, $business->id, $request->user(), AuditAction::Created, null, $this->terms($staff));

            return $staff;
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.staff_saved', ['name' => $staff->name])]);

        return to_route('staff.index', $business);
    }

    public function show(Business $business, Staff $staff): Response
    {
        $this->payments->accrueMonthlySalary($staff);

        return Inertia::render('staff/show', [
            'staff' => [...$this->card($staff), 'has_login' => $staff->user_id !== null, 'login_phone' => $staff->user?->phone],
            'balance' => $this->payments->balances($business, [$staff->id])[$staff->id],
            'month' => $this->reports->staffReport($business, $staff, now()->startOfMonth()->toDateString(), now()->toDateString()),
            'earnings' => $staff->earnings()->active()->latest('period_start')->limit(10)
                ->get(['id', 'type', 'period_start', 'period_end', 'amount', 'days_counted']),
            'payments' => $staff->payments()->active()->latest('date')->latest('id')->limit(10)
                ->get(['id', 'date', 'amount', 'kind', 'payment_method', 'note']),
        ]);
    }

    public function edit(Business $business, Staff $staff): Response
    {
        return Inertia::render('staff/form', [
            'staff' => [
                ...$this->card($staff),
                'phone' => $staff->phone,
                'commission_percent' => $staff->commission_bps ? rtrim(rtrim(number_format($staff->commission_bps / 100, 2, '.', ''), '0'), '.') : '',
                'monthly_salary' => $staff->monthly_salary ? intdiv($staff->monthly_salary, 100) : '',
                'daily_wage' => $staff->daily_wage ? intdiv($staff->daily_wage, 100) : '',
                'joined_on' => $staff->joined_on,
                'is_active' => $staff->is_active,
                'has_login' => $staff->user_id !== null,
                'login_phone' => $staff->user?->phone,
            ],
            'types' => $this->types(),
        ]);
    }

    public function update(StoreStaffRequest $request, Business $business, Staff $staff): RedirectResponse
    {
        DB::transaction(function () use ($request, $business, $staff) {
            $before = $this->terms($staff);

            $staff->fill([
                ...$request->safe()->only(['name', 'phone']),
                ...$request->terms(),
                'joined_on' => $request->validated('joined_on') ?? $staff->joined_on,
            ]);

            // Active/inactive is only for real staff; the owner profile always stays.
            if (! $staff->is_owner && $request->has('is_active')) {
                $active = $request->boolean('is_active');
                if ($staff->is_active && ! $active) {
                    // Count salary up to the day they leave before switching them off.
                    $staff->left_on = now()->toDateString();
                } elseif (! $staff->is_active && $active) {
                    $staff->left_on = null;
                }
                $staff->is_active = $active;
            }

            if ($request->hasFile('photo') && ($path = StaffPhoto::store($request->file('photo'), $business->id))) {
                $staff->photo_path = $path;
            }
            $staff->save();

            $after = $this->terms($staff);
            if ($before !== $after) {
                AuditLog::record($staff, $business->id, $request->user(), AuditAction::StaffTermsChanged, $before, $after);
            }
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.staff_saved', ['name' => $staff->name])]);

        return to_route('staff.show', [$business, $staff]);
    }

    /**
     * Give a staff member their own login. An existing account with that phone is linked
     * as-is (its password is never changed by an owner); otherwise a new one is created.
     */
    public function account(Request $request, Business $business, Staff $staff): RedirectResponse
    {
        abort_if($staff->is_owner, 403);

        $request->merge(['phone' => Phone::normalize($request->input('phone'))]);
        $data = $request->validate([
            'phone' => ['required', 'string', new BangladeshiPhone],
            'password' => ['nullable', 'string', Password::defaults()],
        ]);

        $user = User::where('phone', $data['phone'])->first();

        if ($user && $staff->user_id === $user->id) {
            if (! empty($data['password'])) {
                $user->update(['password' => $data['password']]);
            }
        } elseif ($user) {
            if ($user->id === $business->owner_id || $business->staff()->where('user_id', $user->id)->whereKeyNot($staff->id)->exists()) {
                throw ValidationException::withMessages(['phone' => __('app.staff.phone_taken')]);
            }
            $staff->user()->associate($user)->save();
        } else {
            if (empty($data['password'])) {
                throw ValidationException::withMessages(['password' => __('validation.required', ['attribute' => __('app.auth.password')])]);
            }
            $user = User::create(['name' => $staff->name, 'phone' => $data['phone'], 'password' => $data['password'], 'locale' => 'bn']);
            $staff->user()->associate($user)->save();
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.login_saved')]);

        return back();
    }

    public function attendance(Request $request, Business $business, Staff $staff): RedirectResponse
    {
        $data = $request->validate([
            'date' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'worked' => ['required', 'boolean'],
            'reason' => ['nullable', 'string', 'max:255'],
        ]);
        abort_unless($staff->compensation_type->earnsDailyWage(), 422);

        app(DailyClosingService::class)->assertWritable($business, $data['date'], app(BusinessContext::class), $data['reason'] ?? null);
        $this->payments->setAttendance($business, $staff, $data['date'], (bool) $data['worked'], $request->user(), $data['reason'] ?? null);

        return back();
    }

    /**
     * @return array<string, mixed>
     */
    private function card(Staff $s): array
    {
        return [
            'id' => $s->id,
            'name' => $s->name,
            'photo_url' => $s->photo_url,
            'is_owner' => $s->is_owner,
            'is_active' => $s->is_active,
            'compensation_type' => $s->compensation_type,
            'commission_bps' => $s->commission_bps,
            'monthly_salary' => $s->monthly_salary,
            'daily_wage' => $s->daily_wage,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function terms(Staff $s): array
    {
        return [
            'name' => $s->name,
            'compensation_type' => $s->compensation_type->value,
            'commission_bps' => $s->commission_bps,
            'monthly_salary' => $s->monthly_salary,
            'daily_wage' => $s->daily_wage,
            'joined_on' => $s->joined_on,
            'is_active' => $s->is_active,
        ];
    }

    /**
     * @return list<string>
     */
    private function types(): array
    {
        return array_values(array_diff(CompensationType::values(), [CompensationType::Owner->value]));
    }
}
