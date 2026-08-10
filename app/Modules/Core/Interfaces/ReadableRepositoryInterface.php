<?php

declare(strict_types=1);

namespace App\Modules\Core\Interfaces;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;

interface ReadableRepositoryInterface
{
    /**
     * @param  array<int, string>  $with
     * @return Collection<int, Model>
     */
    public function all(array $with = []): Collection;

    /**
     * @param  array<int, string>  $with
     */
    public function find(int|string $id, array $with = []): ?Model;

    /**
     * @param  array<int, string>  $with
     */
    public function findOrFail(int|string $id, array $with = []): Model;

    /**
     * @param  array<int, string>  $with
     */
    public function findBy(string $column, mixed $value, array $with = []): ?Model;

    /**
     * @param  array<int, string>  $with
     * @return \Illuminate\Pagination\LengthAwarePaginator<int, Model>
     */
    public function paginate(int $perPage = 15, array $with = []): \Illuminate\Pagination\LengthAwarePaginator;
}
