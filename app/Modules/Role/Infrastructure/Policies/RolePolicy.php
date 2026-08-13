<?php

declare(strict_types=1);

namespace App\Modules\Role\Infrastructure\Policies;

use App\Modules\Role\Infrastructure\Models\Role;
use App\Modules\User\Infrastructure\Models\User;

/**
 * Authorization policy for Role.
 *
 * Registered via RoleModuleServiceProvider::getModuleConfig() and invoked by
 * AbstractCrudController on every CRUD action. Permissions follow the kit-wide
 * `<table>.<action>` convention and are seeded by DatabaseSeeder.
 */
class RolePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('roles.view');
    }

    public function view(User $user, Role $role): bool
    {
        return $user->hasPermissionTo('roles.view');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('roles.create');
    }

    public function update(User $user, Role $role): bool
    {
        return $user->hasPermissionTo('roles.update');
    }

    public function delete(User $user, Role $role): bool
    {
        return $user->hasPermissionTo('roles.delete');
    }

    public function restore(User $user, Role $role): bool
    {
        return $user->hasPermissionTo('roles.delete');
    }

    public function forceDelete(User $user, Role $role): bool
    {
        return $user->hasPermissionTo('roles.delete');
    }
}
