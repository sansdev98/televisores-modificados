# Samsung XuperTV 1.6.15 maintenance source v0.2.0

This source-only snapshot adds category mapping and catalog item normalization helpers to the earlier maintenance snapshot. The underlying upstream app version remains 1.6.15. The included files are partial upstream-derived sources, tests and license notices, not a complete buildable application or an installable TV package.

The private device-signed test candidate containing the same app and service files was installed on the Samsung UN49RU7300KXZL. The user confirmed that a channel and a movie played with audio and video. Persistence after a TV restart has not been verified.

The original service disables TLS certificate validation; this known issue remains unchanged. Device credentials and signed WGT files are not included.

- Source archive SHA-256: `76e035a436d09aba2996c81081635dfd00860a01cd402e818796481c04191c7e`
- App source SHA-256: `3c87d44541e1a00d1e928700977c1fe712c3de2e145c6ca32dbc9134943e6610`
- Service source SHA-256: `bc52bd4e8af4f4301a55f8efc1e8755861714d791b88dd15217de5c5a4c6dba6`

See the [changelog](https://github.com/sansdev98/televisores-modificados/blob/main/Samsung-UN49RU7300KXZL/CHANGELOG.md), [release inventory](https://github.com/sansdev98/televisores-modificados/blob/main/Samsung-UN49RU7300KXZL/releases/README.md), and [architecture review](https://github.com/sansdev98/televisores-modificados/blob/main/docs/architecture-review.md).
