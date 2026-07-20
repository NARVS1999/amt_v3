<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminPostUpdateTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_admin_can_update_post_title_and_body(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create(['title' => 'Original Title', 'body' => '<p>Original body</p>']);

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Updated Title',
            'body' => '<p>Updated body content</p>',
        ]);

        $response->assertOk()
            ->assertJsonPath('data.title', 'Updated Title')
            ->assertJsonPath('data.slug', 'updated-title')
            ->assertJsonPath('data.body', '<p>Updated body content</p>');

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'title' => 'Updated Title',
            'slug' => 'updated-title',
        ]);
    }

    public function test_update_updated_at_timestamp_changes(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create(['title' => 'Original', 'body' => '<p>Body</p>', 'created_at' => now()->subDay(), 'updated_at' => now()->subDay()]);

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Updated',
            'body' => '<p>Updated body</p>',
        ]);

        $response->assertOk();
        $this->assertNotEquals($post->updated_at, $response->json('data.updated_at'));
    }

    public function test_edit_published_post_keeps_it_published(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->published()->create(['title' => 'Published Post', 'body' => '<p>Body</p>']);

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Updated Published',
            'body' => '<p>Updated</p>',
        ]);

        $response->assertOk()
            ->assertJsonPath('data.status', 'published');
    }

    public function test_edit_draft_keeps_it_draft(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->draft()->create(['title' => 'Draft Post', 'body' => '<p>Body</p>']);

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Updated Draft',
            'body' => '<p>Updated</p>',
        ]);

        $response->assertOk()
            ->assertJsonPath('data.status', 'draft');
    }

    public function test_can_replace_featured_image(): void
    {
        Storage::fake('public');

        $user = User::factory()->admin()->create();
        $post = Post::factory()->create([
            'title' => 'With Image',
            'body' => '<p>Body</p>',
            'featured_image' => 'posts/old-image.jpg',
        ]);
        Storage::disk('public')->put('posts/old-image.jpg', 'old-content');

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'With Image',
            'body' => '<p>Body</p>',
            'featured_image' => UploadedFile::fake()->create('new-image.jpg', 100, 'image/jpeg'),
        ]);

        $response->assertOk();

        $newImagePath = $response->json('data.featured_image');
        $this->assertNotNull($newImagePath);
        $this->assertStringStartsWith('posts/', $newImagePath);

        Storage::disk('public')->assertMissing('posts/old-image.jpg');
        Storage::disk('public')->assertExists($newImagePath);
    }

    public function test_keeps_existing_image_when_not_replaced(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create([
            'title' => 'Has Image',
            'body' => '<p>Body</p>',
            'featured_image' => 'posts/existing.jpg',
        ]);

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Updated Title',
            'body' => '<p>Updated</p>',
        ]);

        $response->assertOk()
            ->assertJsonPath('data.featured_image', 'posts/existing.jpg');
    }

    public function test_returns_404_for_nonexistent_post(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', '/api/admin/posts/999', [
            'title' => 'No Post',
            'body' => '<p>Body</p>',
        ]);

        $response->assertNotFound();
    }

    public function test_validation_title_required(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'body' => '<p>Body</p>',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_validation_title_max_255(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => str_repeat('a', 256),
            'body' => '<p>Body</p>',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_validation_body_required(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Test',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['body']);
    }

    public function test_body_html_is_sanitized(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'XSS Update',
            'body' => '<p>Hello</p><script>alert("xss")</script>',
        ]);

        $response->assertOk();

        $stored = $response->json('data.body');
        $this->assertStringNotContainsString('<script>', $stored);
        $this->assertStringContainsString('<p>Hello</p>', $stored);
    }

    public function test_viewer_cannot_update_post(): void
    {
        $user = User::factory()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Hacked',
            'body' => '<p>Evil</p>',
        ]);

        $response->assertStatus(403);
    }

    public function test_unauthenticated_cannot_update_post(): void
    {
        $post = Post::factory()->create();

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Hacked',
            'body' => '<p>Evil</p>',
        ]);

        $response->assertUnauthorized();
    }

    public function test_update_featured_image_validation_must_be_image(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Test',
            'body' => '<p>Body</p>',
            'featured_image' => UploadedFile::fake()->create('document.pdf', 100),
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['featured_image']);
    }

    public function test_update_returns_correct_response_shape(): void
    {
        $user = User::factory()->admin()->create();
        $post = Post::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('PUT', "/api/admin/posts/{$post->id}", [
            'title' => 'Shape Test',
            'body' => '<p>Body</p>',
        ]);

        $response->assertOk()
            ->assertJsonStructure([
                'data' => ['id', 'title', 'slug', 'body', 'featured_image', 'status', 'created_at', 'updated_at'],
            ]);
    }
}
