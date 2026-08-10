<?php

declare(strict_types=1);

namespace App\Modules\Core\Application\Contracts;

use Illuminate\Contracts\Support\Arrayable;

/**
 * @extends Arrayable<string, mixed>
 */
interface DtoInterface extends Arrayable
{
    /**
     * @param  array<string, mixed>  $data
     */
    public static function fromArray(array $data): self;
}
