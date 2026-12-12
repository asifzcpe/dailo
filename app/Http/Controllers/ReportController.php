<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Models\Staff;
use App\Services\ReportService;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function __construct(private ReportService $reports) {}

    public function daily(Request $request, Business $business): Response
    {
        $date = $request->validate(['date' => ['nullable', 'date_format:Y-m-d', 'before_or_equal:today']])['date'] ?? now()->toDateString();

        return Inertia::render('reports/daily', [
            'date' => $date,
            'summary' => $this->reports->daySummary($business, $date),
            'staff' => $business->staff()->get(['id', 'name'])->pluck('name', 'id'),
            'isClosed' => $business->isClosedOn($date),
        ]);
    }

    public function monthly(Request $request, Business $business): Response
    {
        $month = $request->validate(['month' => ['nullable', 'date_format:Y-m']])['month'] ?? now()->format('Y-m');

        return Inertia::render('reports/monthly', [
            'report' => $this->reports->monthReport($business, CarbonImmutable::createFromFormat('Y-m-d', $month.'-01')),
        ]);
    }

    public function yearly(Request $request, Business $business): Response
    {
        $year = (int) ($request->validate(['year' => ['nullable', 'integer', 'min:2000', 'max:'.now()->year]])['year'] ?? now()->year);

        return Inertia::render('reports/yearly', [
            'report' => $this->reports->yearReport($business, $year),
        ]);
    }

    public function staff(Request $request, Business $business, ?Staff $staff = null): Response
    {
        $range = $request->validate([
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:from'],
        ]);
        $from = $range['from'] ?? now()->startOfMonth()->toDateString();
        $to = $range['to'] ?? now()->toDateString();

        $all = $business->staff()->orderByDesc('is_active')->orderByDesc('is_owner')->orderBy('name')->get();

        return Inertia::render('reports/staff', [
            'from' => $from,
            'to' => $to,
            'rows' => $staff
                ? [$this->row($business, $staff, $from, $to)]
                : $all->where('is_active', true)->map(fn (Staff $s) => $this->row($business, $s, $from, $to))->values(),
            'selected' => $staff?->id,
            'staffList' => $all->map(fn (Staff $s) => ['id' => $s->id, 'name' => $s->name]),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function row(Business $business, Staff $staff, string $from, string $to): array
    {
        return [
            'id' => $staff->id,
            'name' => $staff->name,
            'photo_url' => $staff->photo_url,
            'is_owner' => $staff->is_owner,
            'compensation_type' => $staff->compensation_type,
            ...$this->reports->staffReport($business, $staff, $from, $to),
        ];
    }
}
