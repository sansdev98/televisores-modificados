# Samsung XuperTV maintenance source snapshot 0.1.0

This is a source-only snapshot of local maintainability changes based on XuperTV Samsung **1.6.15**. It is not a new upstream app version and does not include an installable WGT, images, proprietary assets, device credentials or signing certificates.

The snapshot separates activation, catalog and detail mapping, live resolution and media request construction into named helpers. Local automated tests passed, and independent differential reviews compared the modified behavior with the previous snapshot. A privately signed test package containing this source was installed on the Samsung UN49RU7300KXZL; the user confirmed a channel and a movie played with image and sound. Restart persistence has not been verified, and perceived speed has not been measured.

The upstream service disables TLS certificate verification; this release does not change that behavior. Static analysis still reports unresolved complexity signals, including embedded third-party node-forge. Source files alone are not a complete buildable application.

The attached archive contains the modified app and service source snapshots, tests, and the applicable upstream and node-forge license notices. The device-specific signed package remains private. See the device changelog and release inventory in the repository for the history and hashes.
