<?php

namespace App\Http\Controllers;

use App\Enums\EarningType;
use App\Models\Business;
use App\Models\Staff;
use App\Models\StaffEarning;
use App\Services\DailyClosingService;
use App\Services\ReportService;
use App\Support\Digits;
use App\Support\Money;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ClosingController extends Controller
{
    public function show(Business $business, ReportService $reports, ?string $date = null): Response
    {
        $date = $this->validDate($date);
        $summary = $reports->daySummary($business, $date);
        $closing = $business->dailyClosings()->with('closer:id,name')->where('date', $date)->first();

        $worked = StaffEarning::active()->where('business_id', $business->id)
            ->where('type', EarningType::DailyWage)->where('period_start', $date)->pluck('staff_id');

        $staff = $business->staff()
            ->where(fn ($q) => $q->where('is_active', true)->orWhereIn('id', array_keys($summary['by_staff'])))
            ->orderByDesc('is_owner')->orderBy('name')->get();

        return Inertia::render('closing/show', [
            'date' => $date,
            'today' => now()->toDateString(),
            'summary' => $summary,
            'debts' => $reports->staffDebts($business),
            'closing' => $closing,
            'staff' => $staff->map(fn (Staff $s) => [
                'id' => $s->id,
                'name' => $s->name,
                'photo_url' => $s->photo_url,
                'is_owner' => $s->is_owner,
                'is_daily' => $s->compensation_type->earnsDailyWage() && $s->is_active,
                'daily_wage' => $s->daily_wage,
                // Before closing, daily-wage staff start ticked; the owner unticks anyone absent.
                'worked' => $worked->contains($s->id) || (! $closing && $s->compensation_type->earnsDailyWage()),
                ...($summary['by_staff'][$s->id] ?? ['income' => 0, 'commission' => 0, 'wage' => 0, 'entries' => 0]),
            ]),
        ]);
    }

    public function store(Request $request, Business $business, DailyClosingService $closings, string $date): RedirectResponse
    {
        $date = $this->validDate($date);
        $request->merge(['counted_cash' => is_string($request->input('counted_cash')) ? str_replace([',', ' '], '', Digits::toLatin($request->input('counted_cash'))) : $request->input('counted_cash')]);

        $data = $request->validate([
            'attendance' => ['array'],
            'attendance.*' => ['boolean'],
            'counted_cash' => ['nullable', 'integer', 'min:0', 'max:'.Money::MAX_TAKA],
            'note' => ['nullable', 'string', 'max:255'],
        ]);

        $dailyIds = $business->staff()->active()->where('compensation_type', 'daily')->pluck('id')->all();
        $attendance = collect($data['attendance'] ?? [])
            ->only($dailyIds)
            ->map(fn ($v) => (bool) $v)
            ->all();

        $closings->close(
            $business,
            $date,
            $request->user(),
            $attendance,
            isset($data['counted_cash']) ? Money::fromTaka((int) $data['counted_cash']) : null,
            $data['note'] ?? null,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.day_closed')]);

        return to_route('closing.show', [$business, $date]);
    }

    private function validDate(?string $date): string
    {
        $today = now()->toDateString();

        if ($date === null) {
            return $today;
        }

        abort_unless(preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) && strtotime($date) !== false && $date <= $today, 404);

        return $date;
    }
}
