<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateUserRoleRequest;
use App\Http\Resources\UserResource;
use App\Models\User;

class AdminUserController extends Controller
{
    public function index()
    {
        $users = User::orderBy('created_at', 'desc')->get();

        return UserResource::collection($users);
    }

    public function updateRole(int $id, UpdateUserRoleRequest $request)
    {
        $user = User::find($id);

        if (! $user) {
            return response()->json(['message' => 'Not found.'], 404);
        }

        if ((int) $request->user()->id === $user->id && $request->role !== $user->role->value) {
            $adminCount = User::where('role', 'admin')->count();

            if ($adminCount <= 1) {
                return response()->json([
                    'message' => 'At least one admin must exist.',
                    'errors' => [
                        'role' => ['At least one admin must exist.'],
                    ],
                ], 422);
            }
        }

        $user->update([
            'role' => $request->role,
        ]);

        return new UserResource($user);
    }
}
