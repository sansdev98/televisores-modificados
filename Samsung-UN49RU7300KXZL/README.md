# Samsung UN49RU7300KXZL

The latest recorded device is Tizen 5.0, firmware T-MSLUABC-1510.0. Its complete local-only history, signed packages, and recovery copies are in `local/ESTADO-TV.md` and `local/`; the original `G:\Samsung-Xuper` workspace remains unchanged.

## Sources and changes

The port is based on [XuperTV-Samsung-Tizen](https://github.com/CLGxA/XuperTV-Samsung-Tizen), commit `bcc1bea6d3ed168851268b87e1536ac4ae09c026`, with activation adapted from [Hydra for webOS](https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS) 3.1.102. Code licenses, including the bundled node-forge license, are in `licenses/`; they do not necessarily cover third-party artwork or assets.

The source under `src/` contains maintainability changes on top of the upstream-derived snapshot. The user confirmed channel and movie playback, seasons loading, episodes displaying correctly, and operation after restarting the 0.3.0 maintenance build. A later private TLS candidate with the user-approved CacheFly identity policy also played a channel, a movie and a series with audio and video; its behavior after restart remains unverified. These are partial, minified upstream-derived files, not a complete buildable application. Changes include loopback-only listeners, navigation, error recovery and Hydra activation. TLS verification is enabled in the private candidate, but HTTP manifests remain unauthenticated and the CDN identity does not independently prove ownership of the original hostname.

## Tests and history

From the repository root, run `node --test Samsung-UN49RU7300KXZL/tests/*.test.cjs`. These tests use local simulations and do not access a TV or external service. The TLS certificate integration test generates a temporary test certificate and requires Python 3 with `cryptography`; set `XUPER_TLS_PYTHON` to the Python executable if `python3` is unavailable. It reports a skip if that dependency is absent. Tests under `local/` that access real services are excluded. See [CHANGELOG.md](CHANGELOG.md) and the [release inventory](releases/README.md). Signed device-specific packages and credentials must remain private.

The [TLS review](../docs/tls-review.md) explains the CDN trust decision, private inputs, limitations, tests and offline service preparation.
