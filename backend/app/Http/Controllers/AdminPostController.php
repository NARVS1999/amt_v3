<?php

namespace App\Http\Controllers;

use App\Http\Resources\PostResource;
use App\Models\Post;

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
}
