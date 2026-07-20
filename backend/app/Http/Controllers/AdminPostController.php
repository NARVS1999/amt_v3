<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePostRequest;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class AdminPostController extends Controller
{
    public function index()
    {
        $posts = Post::orderBy('created_at', 'desc')->paginate(20);

        return PostResource::collection($posts);
    }

    public function show(int $id)
    {
        $post = Post::find($id);

        if (! $post) {
            return response()->json(['message' => 'Not found.'], 404);
        }

        return new PostResource($post);
    }

    public function store(StorePostRequest $request)
    {
        $validated = $request->validated();

        $imagePath = null;
        if ($request->hasFile('featured_image')) {
            $imagePath = $request->file('featured_image')->store('posts', 'public');
        }

        $body = clean($validated['body']);

        $post = Post::create([
            'title' => $validated['title'],
            'slug' => Str::slug($validated['title']),
            'body' => $body,
            'featured_image' => $imagePath,
            'status' => $validated['status'] ?? 'draft',
        ]);

        return (new PostResource($post))->response()->setStatusCode(201);
    }
}
