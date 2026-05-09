<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\TransformsApiModels;
use App\Http\Controllers\Controller;
use App\Models\WholesaleRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class WholesaleRequestController extends Controller
{
    use TransformsApiModels;

    public function store(Request $request): JsonResponse
    {
        $wholesaleRequest = WholesaleRequest::create($request->validate([
            'company_name' => ['required', 'string', 'max:255'],
            'contact_name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'product_need' => ['required', 'string', 'max:255'],
            'quantity' => ['required', 'integer', 'min:1'],
            'message' => ['nullable', 'string'],
        ]) + ['status' => 'new']);

        return response()->json([
            'data' => $this->wholesaleRequestPayload($wholesaleRequest),
            'message' => 'Wholesale request received.',
        ], 201);
    }

    public function adminIndex(): JsonResponse
    {
        $requests = WholesaleRequest::query()->latest()->get();

        return response()->json([
            'data' => $requests->map(fn (WholesaleRequest $request) => $this->wholesaleRequestPayload($request))->values(),
        ]);
    }

    public function update(Request $request, WholesaleRequest $wholesaleRequest): JsonResponse
    {
        $wholesaleRequest->update($request->validate([
            'status' => ['required', Rule::in(['new', 'quoted', 'closed', 'in-review'])],
        ]));

        return response()->json([
            'data' => $this->wholesaleRequestPayload($wholesaleRequest),
        ]);
    }
}
