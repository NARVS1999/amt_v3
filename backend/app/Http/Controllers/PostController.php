<?php

namespace App\Http\Controllers;

use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::published()
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return PostResource::collection($posts);
    }

    public function show(string $slug)
    {
        $post = Post::published()->where('slug', $slug)->first();

        if (! $post) {
            return response()->json(['message' => 'Not found.'], 404);
        }

        return new PostResource($post);
    }
}
