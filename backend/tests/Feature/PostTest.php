<?php

namespace Tests\Feature;

use App\Models\Post;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PostTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_returns_paginated_published_posts(): void
    {
        Post::factory(15)->published()->create();

        $response = $this->getJson('/api/posts');

        $response->assertOk()
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'title', 'slug', 'body', 'featured_image', 'status', 'created_at', 'updated_at'],
                ],
                'meta' => ['current_page', 'last_page', 'per_page'],
            ])
            ->assertJsonCount(10, 'data')
            ->assertJsonPath('meta.per_page', 10)
            ->assertJsonPath('meta.current_page', 1);
    }

    public function test_index_returns_newest_first(): void
    {
        $older = Post::factory()->published()->create(['created_at' => now()->subDays(2)]);
        $newer = Post::factory()->published()->create(['created_at' => now()->subDay()]);
        $newest = Post::factory()->published()->create(['created_at' => now()]);

        $response = $this->getJson('/api/posts');

        $response->assertOk();
        $this->assertEquals($newest->slug, $response->json('data.0.slug'));
        $this->assertEquals($newer->slug, $response->json('data.1.slug'));
        $this->assertEquals($older->slug, $response->json('data.2.slug'));
    }

    public function test_index_excludes_drafts(): void
    {
        Post::factory()->published()->create(['title' => 'Published Post']);
        Post::factory()->draft()->create(['title' => 'Draft Post']);

        $response = $this->getJson('/api/posts');

        $response->assertOk();
        $this->assertCount(1, $response->json('data'));
        $this->assertEquals('Published Post', $response->json('data.0.title'));
    }

    public function test_index_respects_pagination_page(): void
    {
        Post::factory(12)->published()->create();

        $page1 = $this->getJson('/api/posts?page=1');
        $page2 = $this->getJson('/api/posts?page=2');

        $page1->assertOk()->assertJsonCount(10, 'data');
        $page2->assertOk()->assertJsonCount(2, 'data');
        $this->assertNotEquals(
            $page1->json('data.0.slug'),
            $page2->json('data.0.slug')
        );
    }

    public function test_show_returns_published_post_by_slug(): void
    {
        $post = Post::factory()->published()->create([
            'title' => 'Test Post',
            'slug' => 'test-post',
        ]);

        $response = $this->getJson('/api/posts/test-post');

        $response->assertOk()
            ->assertJsonPath('data.title', 'Test Post')
            ->assertJsonPath('data.slug', 'test-post');
    }

    public function test_show_returns_404_for_draft(): void
    {
        Post::factory()->draft()->create(['slug' => 'draft-post']);

        $response = $this->getJson('/api/posts/draft-post');

        $response->assertNotFound();
    }

    public function test_show_returns_404_for_nonexistent_slug(): void
    {
        $response = $this->getJson('/api/posts/nonexistent-slug');

        $response->assertNotFound();
    }

    public function test_show_response_shape(): void
    {
        $post = Post::factory()->published()->create();

        $response = $this->getJson("/api/posts/{$post->slug}");

        $response->assertOk()
            ->assertJsonStructure([
                'data' => ['id', 'title', 'slug', 'body', 'featured_image', 'status', 'created_at', 'updated_at'],
            ]);
    }
}
