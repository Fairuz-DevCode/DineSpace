# Polling over WebSockets for Live Floor Map

The Admin & Staff live floor map uses TanStack Query polling (10-second interval) combined with optimistic updates on status mutations instead of a dedicated WebSocket server (Laravel Reverb/Pusher).

- **Considered Options**: Laravel Reverb WebSockets (adds a stateful WebSocket container, Nginx proxy upgrade rules, and connection management on EC2 for a single-restaurant staff team).
- **Consequences**: Floor map status changes made by other staff members may take up to 10 seconds to appear without manual refresh, which is acceptable for restaurant host-stand operations.
