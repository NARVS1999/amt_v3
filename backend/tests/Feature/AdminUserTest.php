<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminUserTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_lists_all_users(): void
    {
        $admin = User::factory()->admin()->create();
        User::factory()->count(3)->create();

        $this->actingAs($admin);

        $response = $this->statefulJson('GET', '/api/admin/users');

        $response->assertOk()
            ->assertJsonCount(4, 'data')
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'email', 'role', 'created_at'],
                ],
            ]);
    }

    public function test_updates_user_role(): void
    {
        $admin = User::factory()->admin()->create();
        $user = User::factory()->create();

        $this->actingAs($admin);

        $response = $this->statefulJson('PATCH', "/api/admin/users/{$user->id}/role", [
            'role' => 'admin',
        ]);

        $response->assertOk()
            ->assertJsonPath('data.role', 'admin');

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'role' => 'admin',
        ]);
    }

    public function test_prevents_self_demotion_when_last_admin(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin);

        $response = $this->statefulJson('PATCH', "/api/admin/users/{$admin->id}/role", [
            'role' => 'viewer',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['role']);
    }

    public function test_allows_self_demotion_when_other_admin_exists(): void
    {
        $admin = User::factory()->admin()->create();
        $otherAdmin = User::factory()->admin()->create();

        $this->actingAs($admin);

        $response = $this->statefulJson('PATCH', "/api/admin/users/{$admin->id}/role", [
            'role' => 'viewer',
        ]);

        $response->assertOk()
            ->assertJsonPath('data.role', 'viewer');

        $this->assertDatabaseHas('users', [
            'id' => $admin->id,
            'role' => 'viewer',
        ]);
    }

    public function test_viewer_can_read_users(): void
    {
        $viewer = User::factory()->create();
        User::factory()->count(2)->create();

        $this->actingAs($viewer);

        $response = $this->statefulJson('GET', '/api/admin/users');

        $response->assertOk()
            ->assertJsonCount(3, 'data');
    }

    public function test_viewer_cannot_update_role(): void
    {
        $viewer = User::factory()->create();
        $user = User::factory()->create();

        $this->actingAs($viewer);

        $response = $this->statefulJson('PATCH', "/api/admin/users/{$user->id}/role", [
            'role' => 'admin',
        ]);

        $response->assertForbidden();
    }

    public function test_unauthenticated_cannot_access_users(): void
    {
        $response = $this->statefulJson('GET', '/api/admin/users');

        $response->assertUnauthorized();
    }

    public function test_unauthenticated_cannot_update_role(): void
    {
        $user = User::factory()->create();

        $response = $this->statefulJson('PATCH', "/api/admin/users/{$user->id}/role", [
            'role' => 'admin',
        ]);

        $response->assertUnauthorized();
    }

    public function test_returns_422_for_invalid_role(): void
    {
        $admin = User::factory()->admin()->create();
        $user = User::factory()->create();

        $this->actingAs($admin);

        $response = $this->statefulJson('PATCH', "/api/admin/users/{$user->id}/role", [
            'role' => 'superadmin',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['role']);
    }

    public function test_returns_404_for_nonexistent_user(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin);

        $response = $this->statefulJson('PATCH', '/api/admin/users/999/role', [
            'role' => 'viewer',
        ]);

        $response->assertNotFound();
    }
}
