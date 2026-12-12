<?php

namespace App\Http\Middleware;

use App\Support\BusinessContext;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureBusinessOwner
{
    public function __construct(private BusinessContext $context) {}

    public function handle(Request $request, Closure $next): Response
    {
        abort_unless($this->context->isOwner(), 403);

        return $next($request);
    }
}
