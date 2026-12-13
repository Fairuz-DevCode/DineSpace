# Pessimistic Locking and Temporary Hold for Double-Booking Prevention

Table reservations wrap slot availability checks and hold creation in a MySQL transaction using `lockForUpdate()`, paired with a 15-minute temporary hold released by a Redis-backed Laravel Queue/Scheduler job if payment is not completed.

- **Considered Options**: Optimistic locking only (fails mid-checkout when two guests pick the same table concurrently); Holding tables indefinitely until webhook arrival (locks inventory on abandoned Midtrans Snap popups).
- **Consequences**: MySQL must remain the single source of truth for slot locks, and the Redis queue worker + Laravel scheduler must run continuously in production.
