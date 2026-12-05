# Release inventory

The following are historical observations, not newly built or independently published releases. No installable binary for the local proxy fix is included. A source-only patch builder is available; it needs the separately obtained upstream proxy and does not install it. Verify provenance and license before redistribution.

| Component | Version / snapshot | Evidence | Status |
| --- | --- | --- | --- |
| Not-Yitan XuperTV-webOS | 1.5.34 original | Package SHA-256 `812fbba5a9b8337bf09a57821c1993075b1f94d2d0995ac88fe55f6ebe591358` | Upstream package installed; local proxy subsequently modified |
| Local HLS proxy | 1.5.34 modified | Active proxy SHA-256 `59669ac7f99c89f26f03f06e01e9bc7d793573d88104521162310e245911a9fc` | User confirmed Win Sports+; active file recovered from TV and hash-verified on 2026-12-05 |
| Xuper Hydra | 3.1.102 official | Package SHA-256 `868f40f34f09033ce018cea1d17448c95a193569fced7be34e6354c52e9f2f18` | Installed and user tested; optional relay conflict unresolved |

See the [device changelog](../CHANGELOG.md) and local-only state for details. The source under `src/xuper/experimental/` is not the verified installed proxy and must not be published as one.
