# Release inventory

All rows refer to local builds of upstream XuperTV 1.6.15. The packages were signed for a specific device and are retained locally only; hashes identify them but do not make them redistributable or reproducible. A separate source-only maintenance release is available on GitHub.

| Snapshot | SHA-256 | Observed status |
| --- | --- | --- |
| Concurrent session fix | `E14D708B4ECA7AD653C09D8B60C86F836E617A91F20839AE6BB4BF182E92E284` | Catalog returned; subsequent visual playback was confirmed before navigation changes |
| Top-bar navigation | `BC6FBF16C56299033681357651D98FD76691EBDE5EF12CDC062F9CAF211C1C56` | Installed; physical remote test pending at that stage |
| Startup and catalog recovery | `DB880F7692920AFBBB70A0779C842348751515DE8BCBC6A7825A48CB1F7CBCD1` | Categories and banners confirmed after restart with Windows signed out |
| Reconnection and error handling | `A43653D160A018C24F49BD9DEA5C48C1D3FCEEC4FF81273142DB85BF74E06DCC` | Installed; activation still rejected at that stage |
| Hydra activation adaptation | `DA40A8BCCFF4F13C24FB2655766915A6B0C94985A5C9B501D8DB5B043AE9F8DE` | Signal resolved; visual playback and persistence were pending at that stage |
| Maintenance test package (source snapshot 0.1.0) | `863D4A2A5040F5655F4262E8B730C5FFE05DEB831669F68B5FF6FF3C31FB9251` | Installed privately; user confirmed a channel and a movie, restart persistence pending |
| Maintenance test candidate 3 (source snapshot 0.2.0) | `237639E14B1403CA9E0DDE5F64260228799FF134DB14DE7ECA981D3C12812683` | Installed privately; user confirmed channel and movie audio and video, restart persistence unverified |
| Maintenance test candidate 4 (source snapshot 0.3.0) | `3DC3BF34E0A4FE0049EFF168771CF5754172FE094C73A6CC4C9431D0E6BC5B40` | Installed privately; user confirmed channel and movie audio and video, seasons load, episodes display, and TV operation after restart |
| TLS test candidate 5 (unreleased, rolled back) | `E0BE770980603BA2CA52D71F27F3BD4FCEC3CA2882CD1475985F9D2243CDCD46` | Catalog loaded but user reported channels failed to open; candidate 4 restored and channel playback reconfirmed |
| TLS CDN diagnostic candidate 12 | `DDE4C154FEE130CD944F3E72116AC163203FB77B40C14A381D8702477E066CCE` | User confirmed channel, movie and series audio and video; diagnostic showed authenticated TLS connections |
| TLS CDN candidate 13 (source snapshot 0.4.0) | `A35587DD2A55EDAD4C7CACB03FC3DA092479E7E3538C98003BE474A402A3945D` | Equivalent to candidate 12 without diagnostics; user confirmed channel, movie and series audio and video; restart persistence unverified |

See the [device changelog](../CHANGELOG.md) and local-only state for details. Publishing a release asset requires a separately reviewed, distributable, non-personal build.

Source release notes: [maintenance snapshot 0.2.0](samsung-xuper-1.6.15-maintenance-source-v0.2.0.md), [maintenance snapshot 0.3.0](samsung-xuper-1.6.15-maintenance-source-v0.3.0.md), [maintenance snapshot 0.4.0](samsung-xuper-1.6.15-maintenance-source-v0.4.0.md).
