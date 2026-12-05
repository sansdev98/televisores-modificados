# Samsung UN49RU7300KXZL

The latest recorded device is Tizen 5.0, firmware T-MSLUABC-1510.0. Its complete local-only history, signed packages, and recovery copies are in `local/ESTADO-TV.md` and `local/`; the original `G:\Samsung-Xuper` workspace remains unchanged.

## Sources and changes

The port is based on [XuperTV-Samsung-Tizen](https://github.com/CLGxA/XuperTV-Samsung-Tizen), commit `bcc1bea6d3ed168851268b87e1536ac4ae09c026`, with activation adapted from [Hydra for webOS](https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS) 3.1.102. Code licenses, including the bundled node-forge license, are in `licenses/`; they do not necessarily cover third-party artwork or assets.

The source under `src/` contains maintainability changes on top of the upstream-derived snapshot. The user confirmed channel and movie playback on the first maintenance build. A later private test candidate adds category and catalog changes; the user confirmed a channel and a movie play with audio and video. A subsequent candidate containing the catalog error and season grouping refactors was installed; the user confirmed channel and movie playback with audio and video, seasons loading, episodes displaying correctly, and operation after restarting the TV. An additional TLS validation candidate failed channel playback; the previous candidate was restored and playback reconfirmed. These are partial, minified upstream-derived files, not a complete buildable application. Changes include loopback-only listeners, navigation, error recovery and Hydra activation. The restored 0.3.0 service disables TLS certificate validation; the unreleased candidate changes that behavior.

## Tests and history

From the repository root, run `node --test Samsung-UN49RU7300KXZL/tests/*.test.cjs`. These tests use local simulations and do not access a TV or external service. The TLS certificate integration test generates a temporary test certificate and requires Python 3 with `cryptography`; set `XUPER_TLS_PYTHON` to the Python executable if `python3` is unavailable. It reports a skip if that dependency is absent. Tests under `local/` that access real services are excluded. See [CHANGELOG.md](CHANGELOG.md) and the [release inventory](releases/README.md). Signed device-specific packages and credentials must remain private.

The [TLS review](../docs/tls-review.md) identifies the unverified upstream request paths and the evidence required for a safe fix.
