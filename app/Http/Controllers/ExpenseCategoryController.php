<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Models\ExpenseCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ExpenseCategoryController extends Controller
{
    public const ICONS = ['store', 'zap', 'droplet', 'wrench', 'package', 'hammer', 'utensils', 'bus', 'ellipsis', 'scissors', 'shirt', 'sofa', 'phone', 'wifi', 'truck', 'sparkles', 'circle'];

    public function index(Business $business): Response
    {
        return Inertia::render('categories/index', [
            'categories' => $business->expenseCategories()->orderBy('archived_at')->orderBy('sort')->orderBy('id')->get()
                ->map(fn (ExpenseCategory $c) => ['id' => $c->id, 'label' => $c->label, 'icon' => $c->icon, 'is_default' => $c->key !== null, 'archived' => $c->archived_at !== null]),
            'icons' => self::ICONS,
        ]);
    }

    public function store(Request $request, Business $business): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:60'],
            'icon' => ['required', 'in:'.implode(',', self::ICONS)],
        ]);

        $business->expenseCategories()->create([...$data, 'sort' => 500]);

        return back();
    }

    /**
     * Categories are archived, never deleted, so old expenses keep their label.
     */
    public function update(Request $request, Business $business, ExpenseCategory $expenseCategory): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:60'],
            'icon' => ['sometimes', 'required', 'in:'.implode(',', self::ICONS)],
            'archived' => ['sometimes', 'boolean'],
        ]);

        if (array_key_exists('archived', $data)) {
            $expenseCategory->archived_at = $data['archived'] ? now() : null;
        }
        if (isset($data['name']) && $expenseCategory->key === null) {
            $expenseCategory->name = $data['name'];
        }
        if (isset($data['icon'])) {
            $expenseCategory->icon = $data['icon'];
        }
        $expenseCategory->save();

        return back();
    }
}
