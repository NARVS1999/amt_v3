<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminPostPublishTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_publishes_draft_post(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->draft()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");

        $response->assertOk()
            ->assertJsonPath('data.status', 'published');

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'status' => 'published',
        ]);
    }

    public function test_unpublishes_published_post(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->published()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");

        $response->assertOk()
            ->assertJsonPath('data.status', 'draft');

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'status' => 'draft',
        ]);
    }

    public function test_can_toggle_back_and_forth(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->draft()->create();

        $this->actingAs($user);

        $draftToPublished = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");
        $draftToPublished->assertJsonPath('data.status', 'published');

        $publishedToDraft = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");
        $publishedToDraft->assertJsonPath('data.status', 'draft');

        $draftAgain = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");
        $draftAgain->assertJsonPath('data.status', 'published');
    }

    public function test_returns_404_for_nonexistent_post(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PATCH', '/api/admin/posts/999/publish');

        $response->assertNotFound();
    }

    public function test_viewer_cannot_publish(): void
    {
        $user = User::factory()->create();
        $post = Post::factory()->draft()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");

        $response->assertStatus(403);
    }

    public function test_unauthenticated_cannot_publish(): void
    {
        $post = Post::factory()->draft()->create();

        $response = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");

        $response->assertUnauthorized();
    }

    public function test_publish_returns_correct_response_shape(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->draft()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PATCH', "/api/admin/posts/{$post->id}/publish");

        $response->assertOk()
            ->assertJsonStructure([
                'data' => ['id', 'title', 'slug', 'body', 'featured_image', 'status', 'created_at', 'updated_at'],
            ]);
    }
}
