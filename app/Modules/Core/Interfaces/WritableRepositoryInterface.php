<?php

declare(strict_types=1);

namespace App\Modules\Core\Interfaces;

use Illuminate\Database\Eloquent\Model;

interface WritableRepositoryInterface
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): ?Model;

    /**
     * @param  array<int, array<string, mixed>>  $data
     */
    public function insert(array $data): bool;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(int|string $id, array $data): ?Model;

    public function delete(int|string $id): bool;
}
