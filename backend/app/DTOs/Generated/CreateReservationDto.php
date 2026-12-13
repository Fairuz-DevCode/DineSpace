<?php

declare(strict_types=1);

namespace App\DTOs\Generated;

readonly class CreateReservationDto
{
    public function __construct(
        public string $customerName,
        public int $guests,
        public string $dateTime,
    ) {}
}
