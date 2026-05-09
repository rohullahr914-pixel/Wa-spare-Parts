<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\TransformsApiModels;
use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ContactMessageController extends Controller
{
    use TransformsApiModels;

    public function store(Request $request): JsonResponse
    {
        $message = ContactMessage::create($request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:255'],
            'subject' => ['nullable', 'string', 'max:255'],
            'message' => ['required', 'string'],
        ]) + ['status' => 'new']);

        return response()->json([
            'data' => $this->contactMessagePayload($message),
            'message' => 'Message received.',
        ], 201);
    }

    public function adminIndex(): JsonResponse
    {
        $messages = ContactMessage::query()->latest()->get();

        return response()->json([
            'data' => $messages->map(fn (ContactMessage $message) => $this->contactMessagePayload($message))->values(),
        ]);
    }

    public function update(Request $request, ContactMessage $contactMessage): JsonResponse
    {
        $contactMessage->update($request->validate([
            'status' => ['required', Rule::in(['new', 'in-review', 'resolved', 'closed'])],
        ]));

        return response()->json([
            'data' => $this->contactMessagePayload($contactMessage),
        ]);
    }
}
