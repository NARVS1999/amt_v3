<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminPostDeleteTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_admin_can_delete_post(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('DELETE', "/api/admin/posts/{$post->id}");

        $response->assertOk()
            ->assertJsonPath('message', 'Post deleted.');

        $this->assertDatabaseMissing('posts', ['id' => $post->id]);
    }

    public function test_delete_removes_featured_image_from_storage(): void
    {
        Storage::fake('public');

        $user = User::factory()->admin()->create();
        $post = Post::factory()->create([
            'featured_image' => 'posts/to-delete.jpg',
        ]);
        Storage::disk('public')->put('posts/to-delete.jpg', 'content');

        $this->actingAs($user);

        $response = $this->statefulJson('DELETE', "/api/admin/posts/{$post->id}");

        $response->assertOk();

        Storage::disk('public')->assertMissing('posts/to-delete.jpg');
        $this->assertDatabaseMissing('posts', ['id' => $post->id]);
    }

    public function test_delete_works_for_post_without_image(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create(['featured_image' => null]);

        $this->actingAs($user);

        $response = $this->statefulJson('DELETE', "/api/admin/posts/{$post->id}");

        $response->assertOk();
        $this->assertDatabaseMissing('posts', ['id' => $post->id]);
    }

    public function test_delete_returns_404_for_nonexistent_post(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('DELETE', '/api/admin/posts/999');

        $response->assertNotFound();
    }

    public function test_viewer_cannot_delete_post(): void
    {
        $user = User::factory()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('DELETE', "/api/admin/posts/{$post->id}");

        $response->assertStatus(403);
        $this->assertDatabaseHas('posts', ['id' => $post->id]);
    }

    public function test_unauthenticated_cannot_delete_post(): void
    {
        $post = Post::factory()->create();

        $response = $this->statefulJson('DELETE', "/api/admin/posts/{$post->id}");

        $response->assertUnauthorized();
        $this->assertDatabaseHas('posts', ['id' => $post->id]);
    }
}
