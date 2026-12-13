<?php

declare(strict_types=1);

namespace App\DTOs\Generated;

readonly class ReservationDto
{
    public function __construct(
        public string $id,
        public string $customerName,
        public int $guests,
        public string $dateTime,
        public string $status,
    ) {}
}
