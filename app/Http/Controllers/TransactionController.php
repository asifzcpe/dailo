<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Services\ReportService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TransactionController extends Controller
{
    public function __invoke(Request $request, Business $business, ReportService $reports): Response
    {
        $filters = $request->validate([
            'type' => ['nullable', 'in:income,expense,payment,owner'],
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d'],
            'staff_id' => ['nullable', 'integer'],
        ]);

        $page = $reports->feed($business, $filters);

        return Inertia::render('transactions/index', [
            'filters' => $filters,
            'rows' => $reports->presentFeed($business, $page->items()),
            'nextPage' => $page->nextPageUrl(),
            'prevPage' => $page->previousPageUrl(),
            'closedDates' => $business->dailyClosings()->whereIn('date', collect($page->items())->pluck('date')->unique())->pluck('date'),
        ]);
    }
}
