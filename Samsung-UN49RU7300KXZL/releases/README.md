# Release inventory

All rows refer to local builds of upstream XuperTV 1.6.15, recorded on 2026-12-04. The packages were signed for a specific device and are retained locally only; hashes identify them but do not make them redistributable or reproducible. No binaries are attached here.

| Snapshot | SHA-256 | Observed status |
| --- | --- | --- |
| Concurrent session fix | `E14D708B4ECA7AD653C09D8B60C86F836E617A91F20839AE6BB4BF182E92E284` | Catalog returned; subsequent visual playback was confirmed before navigation changes |
| Top-bar navigation | `BC6FBF16C56299033681357651D98FD76691EBDE5EF12CDC062F9CAF211C1C56` | Installed; physical remote test pending at that stage |
| Startup and catalog recovery | `DB880F7692920AFBBB70A0779C842348751515DE8BCBC6A7825A48CB1F7CBCD1` | Categories and banners confirmed after restart with Windows signed out |
| Reconnection and error handling | `A43653D160A018C24F49BD9DEA5C48C1D3FCEEC4FF81273142DB85BF74E06DCC` | Installed; activation still rejected at that stage |
| Hydra activation adaptation | `DA40A8BCCFF4F13C24FB2655766915A6B0C94985A5C9B501D8DB5B043AE9F8DE` | Latest recorded installation; signal resolved, visual playback and persistence pending |
| Maintenance test package (source snapshot 0.1.0) | `863D4A2A5040F5655F4262E8B730C5FFE05DEB831669F68B5FF6FF3C31FB9251` | Installed privately; user confirmed a channel and a movie, restart persistence pending |

See the [device changelog](../CHANGELOG.md) and local-only state for details. Publishing a release asset requires a separately reviewed, distributable, non-personal build.
