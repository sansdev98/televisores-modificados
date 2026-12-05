# Changelog

This history records observed upstream versions and local changes; it does not claim the existence of independently versioned, reproducible builds.

## Unreleased

### Added

- Added a fail-closed tool to reconstruct the verified local proxy patch from the exact original without deployment.
- Preserved the later HLS helper as an explicitly experimental source snapshot with offline tests.

## 2026-12-04 — Hydra 3.1.102

### Added

- Installed the official Hydra package alongside Not-Yitan 1.5.34. The user confirmed channels working in a point-in-time test.

### Known issues

- The optional FFmpeg relay initially conflicted on port 8787; its operation remains unverified.

## Historical — Not-Yitan 1.5.34 local proxy fix

### Fixed

- Corrected response handling and relative HLS paths. The user confirmed Win Sports+ playback.

### Known issues

- The exact active proxy was recovered and matched to its recorded hash on 2026-12-05; later experimental files are not an approved replacement.
