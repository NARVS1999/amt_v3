<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminPostTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_index_returns_all_posts_newest_first(): void
    {
        $user = User::factory()->admin()->create();
        $older = Post::factory()->published()->create(['created_at' => now()->subDays(2)]);
        $newer = Post::factory()->draft()->create(['created_at' => now()->subDay()]);
        $newest = Post::factory()->published()->create(['created_at' => now()]);

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertOk()
            ->assertJsonStructure([
                'data' => [['id', 'title', 'slug', 'body', 'featured_image', 'status', 'created_at', 'updated_at']],
                'meta' => ['current_page', 'last_page', 'per_page'],
            ])
            ->assertJsonCount(3, 'data')
            ->assertJsonPath('meta.per_page', 20);
        $this->assertEquals($newest->id, $response->json('data.0.id'));
        $this->assertEquals($newer->id, $response->json('data.1.id'));
        $this->assertEquals($older->id, $response->json('data.2.id'));
    }

    public function test_index_includes_drafts(): void
    {
        $user = User::factory()->admin()->create();
        Post::factory()->published()->create(['title' => 'Published Post']);
        Post::factory()->draft()->create(['title' => 'Draft Post']);

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertOk()->assertJsonCount(2, 'data');
    }

    public function test_index_paginates_at_20(): void
    {
        $user = User::factory()->admin()->create();
        Post::factory(25)->published()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertOk()->assertJsonCount(20, 'data')->assertJsonPath('meta.per_page', 20);
    }

    public function test_show_returns_post_by_id(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->published()->create(['title' => 'Edit Me']);

        $this->actingAs($user);

        $response = $this->statefulJson('GET', "/api/admin/posts/{$post->id}");

        $response->assertOk()
            ->assertJsonPath('data.title', 'Edit Me');
    }

    public function test_show_returns_404_for_nonexistent(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/admin/posts/999');

        $response->assertNotFound();
    }

    public function test_viewer_can_access_index(): void
    {
        $user = User::factory()->create();
        Post::factory()->published()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertOk();
    }

    public function test_unauthenticated_gets_401(): void
    {
        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertUnauthorized();
    }
}
