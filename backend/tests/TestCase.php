<?php

declare(strict_types=1);

namespace Tests;

use App\Modules\Permission\Infrastructure\Models\Permission;
use App\Modules\User\Infrastructure\Models\User;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Laravel\Sanctum\Sanctum;

abstract class TestCase extends BaseTestCase
{
    use CreatesApplication;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutMiddleware(\Illuminate\Routing\Middleware\ThrottleRequests::class);
    }

    /**
     * The four permissions every AbstractCrudController-backed module gates on,
     * following the kit-wide `<table>.<action>` convention.
     *
     * @return list<string>
     */
    protected function crudPermissions(string $table): array
    {
        return ["{$table}.view", "{$table}.create", "{$table}.update", "{$table}.delete"];
    }

    /**
     * Create the given permissions on the api guard and grant them to the user.
     *
     * @param  list<string>  $permissions
     */
    protected function grantPermissions(User $user, array $permissions): User
    {
        foreach ($permissions as $name) {
            Permission::firstOrCreate(['name' => $name, 'guard_name' => 'api']);
        }

        if ($permissions !== []) {
            $user->givePermissionTo($permissions);
        }

        return $user;
    }

    /**
     * Authenticate a fresh user holding exactly the given permissions.
     *
     * Pass an empty array to get an authenticated but wholly unprivileged user,
     * which is what the policies should reject with 403.
     *
     * @param  list<string>  $permissions
     * @param  array<string, mixed>  $attributes
     */
    protected function actingAsUserWith(array $permissions, array $attributes = []): User
    {
        $user = $this->grantPermissions(User::factory()->create($attributes), $permissions);
        Sanctum::actingAs($user);

        return $user;
    }
}
