# Modular Monolith over Microservices

DineBook structures the Laravel 12 backend as a Modular Monolith under `app/Modules/` (`Auth`, `FloorPlan`, `Reservation`, `Menu`, `Payment`, `Analytics`) with a shared `app/Shared/` kernel, rather than a flat MVC structure or separate microservices.

- **Considered Options**: Standard Laravel flat MVC (quickly tangles reservation locking, payment webhooks, and analytics); Microservices (adds network latency, distributed transaction complexity around table locking, and heavy EC2 ops overhead).
- **Consequences**: Cross-module communication uses explicit service interfaces or domain events rather than reaching directly into another module's Eloquent models.
