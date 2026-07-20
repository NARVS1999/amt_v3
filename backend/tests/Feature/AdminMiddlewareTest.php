<?php

namespace Tests\Feature;

use App\Enums\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminMiddlewareTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_admin_can_access_admin_routes(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertOk();
    }

    public function test_viewer_can_access_admin_read_routes(): void
    {
        $user = User::factory()->create(['role' => Role::Viewer]);

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertOk();
    }

    public function test_admin_can_access_write_routes(): void
    {
        $user = User::factory()->admin()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test Post',
            'body' => 'Test body',
        ]);

        $response->assertCreated();
    }

    public function test_viewer_gets_403_on_admin_write_routes(): void
    {
        $user = User::factory()->create(['role' => Role::Viewer]);

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/admin/posts', [
            'title' => 'Test Post',
            'body' => 'Test body',
        ]);

        $response->assertForbidden();
    }

    public function test_unauthenticated_gets_401_on_admin_routes(): void
    {
        $response = $this->statefulJson('GET', '/api/admin/posts');

        $response->assertUnauthorized();
    }

    public function test_viewer_can_access_own_user_endpoint(): void
    {
        $user = User::factory()->create(['role' => Role::Viewer]);

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/user');

        $response->assertOk();
    }
}
