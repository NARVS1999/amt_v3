<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
    {
        return $this->withHeader('Origin', 'http://localhost:3000')
            ->json($method, $uri, $data);
    }

    public function test_user_can_register(): void
    {
        $response = $this->statefulJson('POST', '/api/register', [
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertCreated()
            ->assertJsonStructure([
                'message',
                'data' => ['id', 'email', 'role'],
            ])
            ->assertJsonPath('data.email', 'newuser@example.com')
            ->assertJsonPath('data.role', 'viewer');

        $this->assertDatabaseHas('users', [
            'email' => 'newuser@example.com',
            'role' => 'viewer',
        ]);

        $this->assertAuthenticated();
    }

    public function test_registration_validates_email_format(): void
    {
        $response = $this->statefulJson('POST', '/api/register', [
            'email' => 'not-an-email',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['email']);
    }

    public function test_registration_validates_email_uniqueness(): void
    {
        User::factory()->create(['email' => 'taken@example.com']);

        $response = $this->statefulJson('POST', '/api/register', [
            'email' => 'taken@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['email']);
    }

    public function test_registration_validates_password_length(): void
    {
        $response = $this->statefulJson('POST', '/api/register', [
            'email' => 'newuser@example.com',
            'password' => 'short',
            'password_confirmation' => 'short',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['password']);
    }

    public function test_registration_validates_password_confirmation(): void
    {
        $response = $this->statefulJson('POST', '/api/register', [
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'different',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['password']);
    }

    public function test_user_can_login(): void
    {
        User::factory()->create([
            'email' => 'user@example.com',
            'password' => bcrypt('password123'),
        ]);

        $response = $this->statefulJson('POST', '/api/login', [
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $response->assertOk()
            ->assertJsonStructure([
                'message',
                'data' => ['id', 'email', 'role'],
            ])
            ->assertJsonPath('data.email', 'user@example.com');
    }

    public function test_login_returns_422_for_bad_credentials(): void
    {
        $response = $this->statefulJson('POST', '/api/login', [
            'email' => 'nonexistent@example.com',
            'password' => 'wrongpassword',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['email']);
    }

    public function test_login_does_not_reveal_which_field_is_wrong(): void
    {
        $response = $this->statefulJson('POST', '/api/login', [
            'email' => 'nonexistent@example.com',
            'password' => 'wrongpassword',
        ]);

        $response->assertUnprocessable();
        $errors = $response->json('errors');
        $this->assertStringContainsString('Invalid email or password.', $errors['email'][0]);
    }

    public function test_user_can_logout(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user);

        $response = $this->statefulJson('POST', '/api/logout');

        $response->assertOk()
            ->assertJsonPath('message', 'Logged out.');

        $this->assertGuest('web');
    }

    public function test_logout_requires_authentication(): void
    {
        $response = $this->statefulJson('POST', '/api/logout');

        $response->assertUnauthorized();
    }

    public function test_authenticated_user_can_fetch_self(): void
    {
        $user = User::factory()->create([
            'email' => 'self@example.com',
        ]);

        $this->actingAs($user);

        $response = $this->statefulJson('GET', '/api/user');

        $response->assertOk()
            ->assertJsonPath('data.email', 'self@example.com');
    }

    public function test_register_creates_user_with_viewer_role(): void
    {
        $response = $this->statefulJson('POST', '/api/register', [
            'email' => 'viewer@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertCreated();
        $this->assertEquals('viewer', $response->json('data.role'));
    }

    public function test_unauthenticated_user_cannot_fetch_self(): void
    {
        $response = $this->statefulJson('GET', '/api/user');

        $response->assertUnauthorized();
    }
}
