# Samsung XuperTV 1.6.15 maintenance source v0.4.0

This source-only snapshot enables certificate validation for HTTPS service requests, blocks HTTPS-to-HTTP playlist redirects, and supports a user-approved exact-host CacheFly identity policy. It includes offline tests and a generator for a device-private TLS service. The upstream app version remains 1.6.15. These partial upstream-derived sources, tests and license notices are not a complete buildable application or an installable TV package.

The user confirmed that a channel, a movie and a series played with audio and video on the non-diagnostic device-signed candidate. Restart persistence has not been verified for that candidate. An earlier diagnostic candidate showed authorized portal and CDN TLS connections.

The user explicitly chose to trust the CacheFly identity for specific configured hosts. That validates the CDN certificate, not independent authorization of the original hostname. Some original manifests use HTTP and remain unauthenticated. The reviewed public CA bundle and device-specific hostname configuration remain local-only; they are required to reconstruct the private service. Device credentials and signed WGT files are not included. The archive is a source inventory, not a Git checkout: use the full repository checkout with its `.gitignore` and a private `local/` directory to run the generator.

- Source archive SHA-256: `114ed0f5f32dcf18a857f19b1efc2ca26f207d0d777549187c1f8ec8bcf73990`
- The generator requires independently reviewed SHA-256 values for the exact source and private input files; hashes alone do not establish input provenance.

See the [TLS review](https://github.com/sansdev98/televisores-modificados/blob/main/docs/tls-review.md), [changelog](https://github.com/sansdev98/televisores-modificados/blob/main/Samsung-UN49RU7300KXZL/CHANGELOG.md), and [release inventory](https://github.com/sansdev98/televisores-modificados/blob/main/Samsung-UN49RU7300KXZL/releases/README.md).
