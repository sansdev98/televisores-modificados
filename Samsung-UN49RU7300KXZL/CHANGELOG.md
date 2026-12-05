# Changelog

This is a record of local modifications to upstream app version 1.6.15. Hashes identify device-signed historical builds, not public redistribution artifacts. All observations were recorded on 2026-12-04.

## Hydra activation snapshot — 2026-12-04

### Changed

- Adapted device activation to Hydra 3.1.102 while retaining a separate device session.
- The installed build returned 38 categories, 30 channels and a resolved stream. Visual playback and persistence remain unconfirmed for this build.

## Reconnection snapshot — 2026-12-04

### Fixed

- Bounded activation retries and added session renewal and service error handling. The server still rejected activation at this stage.

## Startup and catalog snapshot — 2026-12-04

### Fixed

- Retried startup and catalog operations and allowed fallback categories to refresh. Categories and banners later appeared after a TV restart with Windows signed out; the PC was not fully powered off.

## Navigation snapshot — 2026-12-04

### Changed

- Added directional navigation between sidebar tabs and the top bar. Physical remote validation was pending at that point.

## Session and local-listener snapshot — 2026-12-04

### Fixed

- Grouped concurrent activation requests and limited two service listeners to loopback. The original service's disabled TLS certificate validation was not changed.
