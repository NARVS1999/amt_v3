<?php

use App\Http\Controllers\AdminPostController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;

Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/{slug}', [PostController::class, 'show']);

Route::middleware('throttle:60,1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
});

// Admin routes — GET is viewer-accessible, write operations require admin
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('/posts', [AdminPostController::class, 'index']);
    Route::get('/posts/{id}', [AdminPostController::class, 'show'])->whereNumber('id');
});

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::post('/posts', fn () => response()->json(['message' => 'Created.'], 201));
});
