<?php

declare(strict_types=1);

namespace App\Modules\User\Infrastructure\Policies;

use App\Modules\User\Infrastructure\Models\User;

/**
 * Authorization policy for User.
 *
 * Registered via UserModuleServiceProvider::getModuleConfig() and invoked by
 * AbstractCrudController on every CRUD action. Permissions follow the kit-wide
 * `<table>.<action>` convention and are seeded by DatabaseSeeder.
 *
 * Users may always read and update their own record without holding
 * `users.view` / `users.update`; everything else is permission-gated.
 */
class UserPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('users.view');
    }

    public function view(User $user, User $model): bool
    {
        return $user->id === $model->id || $user->hasPermissionTo('users.view');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('users.create');
    }

    public function update(User $user, User $model): bool
    {
        return $user->id === $model->id || $user->hasPermissionTo('users.update');
    }

    public function delete(User $user, User $model): bool
    {
        return $user->hasPermissionTo('users.delete');
    }

    public function restore(User $user, User $model): bool
    {
        return $user->hasPermissionTo('users.delete');
    }

    public function forceDelete(User $user, User $model): bool
    {
        return $user->hasPermissionTo('users.delete');
    }
}
