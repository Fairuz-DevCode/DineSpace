# Coordinate-Based SVG Floor Map over Drag-and-Drop Builder

The interactive 2D floor plan renders seeded restaurant zones and tables on an SVG canvas using `pos_x` and `pos_y` coordinates, with Admin table CRUD and real-time status toggles, deferring a full drag-and-drop floor plan editor to post-v1.

- **Considered Options**: Full drag-and-drop canvas builder in Admin Dashboard (high frontend complexity with minimal value for a single-restaurant v1 launch); Simple card/grid list per area (loses spatial context of window/corner/VIP placement).
- **Consequences**: Table layout adjustments in v1 are done by editing coordinates in the Admin table form or seeders rather than dragging on-screen.
