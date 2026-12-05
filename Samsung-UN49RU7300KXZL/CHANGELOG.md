# Changelog

This is a record of local modifications to upstream app version 1.6.15. Hashes identify device-signed historical builds, not public redistribution artifacts. Entries are dated according to their recorded observations.

## Maintenance source snapshot 0.4.0 — 2026-12-05

### Security

- Enabled HTTPS certificate verification, blocked HTTPS-to-HTTP playlist redirects, and added a user-approved exact-host CacheFly identity policy. A private device-signed candidate played a channel, a movie and a series with audio and video. The user's choice trusts the CDN, not the original hostname; HTTP manifests remain unauthenticated. Restart persistence for this candidate remains unverified. See the [TLS review](../docs/tls-review.md).
- Added an offline service generator that validates reviewed input hashes and public CA certificates, and restricts private output to a Git-ignored local directory.

## Maintenance source snapshot 0.3.0 — 2026-12-05

### Changed

- Extracted catalog response error handling and series season grouping into named helpers, with offline characterization tests. A private candidate was installed; the user confirmed channel and movie playback with audio and video, seasons loading and episodes displaying correctly, and operation after restarting the TV.

## Maintenance source snapshot 0.2.0 — 2026-12-05

### Changed

- Split category mapping and catalog item normalization into focused helpers, with characterization tests and independent differential review.
- A device-signed test candidate was installed privately; the user confirmed a channel and a movie play with audio and video. Restart persistence remains unverified.

## Maintenance source snapshot 0.1.0 — 2026-12-05

### Changed

- Split activation, catalog mapping, live resolution, detail mapping, and media request construction into focused helpers. The upstream app version remains 1.6.15.
- A device-signed test package containing these changes was installed privately; the user confirmed a channel and a movie played with audio and video. Restart persistence remains unverified.
- Added focused local tests and independent differential reviews. Static analysis still reports unresolved complexity findings; see the project findings inventory.

### Known issues

- TLS certificate validation remains disabled by the upstream service. The test package is device-specific and is not a public release asset.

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
