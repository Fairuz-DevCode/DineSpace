<?php

declare(strict_types=1);

namespace App\Modules\Permission\Infrastructure\Policies;

use App\Modules\Permission\Infrastructure\Models\Permission;
use App\Modules\User\Infrastructure\Models\User;

/**
 * Authorization policy for Permission.
 *
 * Registered via PermissionModuleServiceProvider::getModuleConfig() and invoked
 * by AbstractCrudController on every CRUD action. Permissions follow the
 * kit-wide `<table>.<action>` convention and are seeded by DatabaseSeeder.
 */
class PermissionPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('permissions.view');
    }

    public function view(User $user, Permission $permission): bool
    {
        return $user->hasPermissionTo('permissions.view');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('permissions.create');
    }

    public function update(User $user, Permission $permission): bool
    {
        return $user->hasPermissionTo('permissions.update');
    }

    public function delete(User $user, Permission $permission): bool
    {
        return $user->hasPermissionTo('permissions.delete');
    }

    public function restore(User $user, Permission $permission): bool
    {
        return $user->hasPermissionTo('permissions.delete');
    }

    public function forceDelete(User $user, Permission $permission): bool
    {
        return $user->hasPermissionTo('permissions.delete');
    }
}
