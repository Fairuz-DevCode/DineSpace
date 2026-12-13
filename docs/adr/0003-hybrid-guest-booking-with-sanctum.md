# Hybrid Guest Booking with Sanctum Auth

Customers can complete reservations and manage them (lookup, e-receipt, reschedule, cancel) as guests using a booking code plus email/WhatsApp verification, with optional customer login; Laravel Sanctum primarily secures Admin/Staff and optional Customer sessions.

- **Considered Options**: Mandatory customer registration before booking (increases drop-off during table checkout); Pure guest-only system with no customer accounts (prevents returning diners from viewing past bookings).
- **Consequences**: Self-service endpoints must enforce strict rate limiting and match both booking code and contact identifier to prevent enumeration.
