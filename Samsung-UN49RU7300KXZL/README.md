# Samsung UN49RU7300KXZL

The latest recorded device is Tizen 5.0, firmware T-MSLUABC-1510.0. Its complete local-only history, signed packages, and recovery copies are in `local/ESTADO-TV.md` and `local/`; the original `G:\Samsung-Xuper` workspace remains unchanged.

## Sources and changes

The port is based on [XuperTV-Samsung-Tizen](https://github.com/CLGxA/XuperTV-Samsung-Tizen), commit `bcc1bea6d3ed168851268b87e1536ac4ae09c026`, with activation adapted from [Hydra for webOS](https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS) 3.1.102. Code licenses, including the bundled node-forge license, are in `licenses/`; they do not necessarily cover third-party artwork or assets.

The source under `src/` contains maintainability changes on top of the upstream-derived snapshot. A private device-signed test package containing these changes was installed and the user confirmed a channel and a movie worked; restart persistence remains unverified. They are partial, minified upstream-derived files, not a complete buildable application. Changes include loopback-only listeners, navigation, error recovery and Hydra activation. The last device test returned categories, channels and a resolved stream; visual playback and persistence were still pending. The original service disables TLS certificate validation; that behavior remains unchanged.

## Tests and history

From the repository root, run `Get-ChildItem Samsung-UN49RU7300KXZL/tests/*.cjs | ForEach-Object { node $_.FullName }` in PowerShell. These eight tests use local simulations and do not access a TV or external service. Tests under `local/` that access real services are excluded. See [CHANGELOG.md](CHANGELOG.md) and the [release inventory](releases/README.md). Signed device-specific packages and credentials must remain private.
