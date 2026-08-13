<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserModuleSmokeTest extends TestCase
{
    use RefreshDatabase;

    public function test_users_routes_exist(): void
    {
        $this->actingAsUserWith(['users.view']);

        $response = $this->getJson('/api/v1/users');
        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'data',
                'meta',
                'links',
            ])
            ->assertJson([
                'status' => 'success',
                'message' => 'Users retrieved successfully',
            ]);
    }
}
