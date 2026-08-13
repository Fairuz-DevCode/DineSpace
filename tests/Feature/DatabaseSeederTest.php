<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\User\Infrastructure\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/**
 * Guards the seeder against drifting away from the policies.
 *
 * The seeded permission names must match what the module policies check;
 * when they diverge the seeded users silently get 403 everywhere, which is
 * invisible to tests that hand-roll their own permissions.
 */
class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_seeded_super_admin_can_reach_every_module(): void
    {
        Sanctum::actingAs(User::where('email', 'admin@example.com')->firstOrFail());

        $this->getJson('/api/v1/users')->assertStatus(200);
        $this->getJson('/api/v1/roles')->assertStatus(200);
        $this->getJson('/api/v1/permissions')->assertStatus(200);
    }

    public function test_seeded_viewer_can_read_but_not_write(): void
    {
        Sanctum::actingAs(User::where('email', 'viewer@example.com')->firstOrFail());

        $this->getJson('/api/v1/roles')->assertStatus(200);
        $this->postJson('/api/v1/roles', ['name' => 'Nope', 'guard_name' => 'api'])->assertStatus(403);
    }

    public function test_seeded_editor_can_write_but_not_delete(): void
    {
        Sanctum::actingAs(User::where('email', 'editor@example.com')->firstOrFail());

        $this->postJson('/api/v1/roles', ['name' => 'Fresh Role', 'guard_name' => 'api'])->assertStatus(201);

        $roleId = \App\Modules\Role\Infrastructure\Models\Role::where('name', 'Viewer')->firstOrFail()->id;
        $this->deleteJson("/api/v1/roles/{$roleId}")->assertStatus(403);
    }
}
