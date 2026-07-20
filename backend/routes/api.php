<?php

use App\Http\Controllers\AdminPostController;
use App\Http\Controllers\AdminUserController;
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
    Route::get('/users', [AdminUserController::class, 'index']);
});

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::post('/posts', [AdminPostController::class, 'store']);
    Route::match(['put', 'post'], '/posts/{id}', [AdminPostController::class, 'update'])->whereNumber('id');
    Route::delete('/posts/{id}', [AdminPostController::class, 'destroy'])->whereNumber('id');
    Route::patch('/posts/{id}/publish', [AdminPostController::class, 'publish'])->whereNumber('id');
    Route::patch('/users/{id}/role', [AdminUserController::class, 'updateRole'])->whereNumber('id');
});
