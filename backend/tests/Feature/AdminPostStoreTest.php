<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminPostStoreTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_admin_can_create_draft_post(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test Post Title',
            'body' => '<p>Test body content</p>',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'data' => ['id', 'title', 'slug', 'body', 'featured_image', 'status', 'created_at', 'updated_at'],
            ])
            ->assertJsonPath('data.title', 'Test Post Title')
            ->assertJsonPath('data.slug', 'test-post-title')
            ->assertJsonPath('data.status', 'draft')
            ->assertJsonPath('data.featured_image', null);

        $this->assertDatabaseHas('posts', [
            'title' => 'Test Post Title',
            'slug' => 'test-post-title',
            'status' => 'draft',
        ]);
    }

    public function test_admin_can_create_and_publish_post(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Published Post',
            'body' => '<p>Ready to go live</p>',
            'status' => 'published',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('data.status', 'published');

        $this->assertDatabaseHas('posts', [
            'title' => 'Published Post',
            'status' => 'published',
        ]);
    }

    public function test_validation_title_required(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'body' => '<p>Test body</p>',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_validation_title_max_255(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => str_repeat('a', 256),
            'body' => '<p>Test body</p>',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_validation_body_required(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test Post',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['body']);
    }

    public function test_validation_featured_image_must_be_image(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test Post',
            'body' => '<p>Body</p>',
            'featured_image' => UploadedFile::fake()->create('document.pdf', 100),
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['featured_image']);
    }

    public function test_validation_featured_image_max_5mb(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test Post',
            'body' => '<p>Body</p>',
            'featured_image' => UploadedFile::fake()->create('photo.jpg', 6000),
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['featured_image']);
    }

    public function test_viewer_cannot_create_post(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test',
            'body' => '<p>Body</p>',
        ]);

        $response->assertStatus(403);
    }

    public function test_unauthenticated_cannot_create_post(): void
    {
        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test',
            'body' => '<p>Body</p>',
        ]);

        $response->assertStatus(401);
    }

    public function test_slug_auto_generated_from_title(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'My Amazing Post Title!',
            'body' => '<p>Body</p>',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('data.slug', 'my-amazing-post-title');
    }

    public function test_body_html_is_sanitized(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'XSS Test',
            'body' => '<p>Hello</p><script>alert("xss")</script>',
        ]);

        $response->assertStatus(201);

        $stored = $response->json('data.body');
        $this->assertStringNotContainsString('<script>', $stored);
        $this->assertStringContainsString('<p>Hello</p>', $stored);
    }

    public function test_featured_image_is_stored_correctly(): void
    {
        Storage::fake('public');

        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Post with Image',
            'body' => '<p>Body</p>',
            'featured_image' => UploadedFile::fake()->create('header.jpg', 100, 'image/jpeg'),
        ]);

        $response->assertStatus(201);

        $imagePath = $response->json('data.featured_image');
        $this->assertNotNull($imagePath);
        $this->assertStringStartsWith('posts/', $imagePath);

        Storage::disk('public')->assertExists($imagePath);
    }
}
