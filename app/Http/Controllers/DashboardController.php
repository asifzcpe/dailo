<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Models\Staff;
use App\Services\ReportService;
use App\Support\BusinessContext;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Business $business, BusinessContext $context, ReportService $reports): Response|RedirectResponse
    {
        if (! $context->isOwner()) {
            return to_route('me', $business);
        }

        $today = now()->toDateString();
        $summary = $reports->daySummary($business, $today);

        $staff = $business->staff()->active()->orderByDesc('is_owner')->orderBy('name')
            ->get(['id', 'name', 'photo_path', 'is_owner', 'compensation_type'])
            ->map(fn (Staff $s) => [
                'id' => $s->id,
                'name' => $s->name,
                'photo_url' => $s->photo_url,
                'is_owner' => $s->is_owner,
                'income' => $summary['by_staff'][$s->id]['income'] ?? 0,
            ]);

        return Inertia::render('dashboard/index', [
            'today' => $today,
            'summary' => $summary,
            'debts' => $reports->staffDebts($business),
            'staff' => $staff,
            'recent' => $reports->presentFeed($business, $reports->feed($business, ['from' => now()->subDays(6)->toDateString()], 8)->items()),
            'isClosed' => $business->isClosedOn($today),
        ]);
    }
}
