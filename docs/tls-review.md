# Samsung TLS validation review

The Samsung service disables certificate verification globally with `NODE_TLS_REJECT_UNAUTHORIZED=0` and explicitly opts out on multiple HTTPS paths. A network intermediary can therefore impersonate an HTTPS server and read or modify traffic. This issue remains present in maintenance source 0.3.0 and the installed candidate; no TLS security fix is claimed.

## Affected paths

In `Samsung-UN49RU7300KXZL/src/service/tizen-service.js` the overrides affect:

- DNS-over-HTTPS lookups.
- The HTTPS connection pool, media requests and subtitle downloads.
- Portal requests, including activation and catalog calls.
- HTTPS playlist downloads, including redirects.
- HTTPS connectivity diagnostics.

Several paths connect to a resolved IP while retaining a separate TLS server name. CacheFly requests force the TLS server name to `cachefly.net` even when the URL and HTTP Host differ. Simply enabling verification with that rule could validate the wrong identity for the requested origin or break CDN access; the intended identity must be established rather than assumed. A fix must validate both the certificate chain and the authorized hostname; an IP address must not be treated as the certificate identity when the original target is a hostname. Plain HTTP origins and HTTPS-to-HTTP redirects are separate issues and do not gain transport security from enabling TLS verification. The existing HTTPS diagnostic regards an HTTP response as success even with certificate validation disabled; it does not prove authenticated TLS.

## Evidence and limitations

On 2026-12-05 all ten hard-coded portal endpoints completed a TLS handshake with certificate verification enabled from the local PC's Node runtime, without submitting credentials. In a separate local check, Node accepted a valid public test certificate and rejected expired, hostname-mismatched and self-signed test certificates. These checks do not establish compatibility with the TV's Node version, trust store, DNS-over-HTTPS providers, streaming CDNs, subtitles, redirects or user-provided playlists. The TV's management bridge lists the device and accepts supported TV management commands, but arbitrary console commands returned `closed`; its Node version and certificate trust store were therefore not verified.

An unreleased candidate enabling certificate verification and changing CDN identity handling was installed for a device test. The user reported that the catalog loaded but no channels opened. The previous candidate was restored successfully, and the user confirmed channel playback with audio and video again. The root cause of the failure is not yet established; the changes affected multiple HTTPS paths, so the outcome does not isolate a certificate, CDN, network or runtime issue. Five subsequently resolved channel URLs had HTTP origins according to a local diagnostic; those observations do not establish which connection failed on the TV. TLS verification remains disabled in the restored build.

A second, temporary diagnostic candidate reproduced the strict-TLS configuration and recorded only connection categories and predefined error codes. On the TV, some portal and DNS requests failed with `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`; other connections were authorized and some portal responses returned HTTP 200. The diagnostic also recorded successful `resolveLive` callbacks and proxy errors whose detailed code was not captured. The issuer error proves a certificate chain could not be validated, but it does not by itself distinguish a missing trusted root on the TV from an incomplete chain served by an endpoint, nor does it prove which error blocked a specific channel. The diagnostic package was removed and the user reconfirmed normal playback after rollback. No hostnames, media URLs or credentials were included in the diagnostic output.

A checksum-verified Node 4.4.7 reference on the PC reproduced issuer failures on two portal servers and one DNS-over-HTTPS provider. Supplying the 118 public roots bundled with the local Node 24.22.3 made all ten portal and three DNS providers validate in that reference test; expired, hostname-mismatched and self-signed controls remained rejected. Supplying only the two roots associated with the failures caused a different, previously working portal to fail, because an explicit `ca` list replaces the runtime defaults. This does not identify the TV's runtime or prove the unexplained proxy error is fixed. A private candidate with the complete local reference trust list has been prepared and reviewed but not yet tested on the TV; its certificate bundle remains outside Git.

The [Node.js 4 HTTPS documentation](https://nodejs.org/download/release/latest-argon/docs/api/https.html) describes `rejectUnauthorized` and certificate verification, and the [Node.js 4 TLS documentation](https://nodejs.org/download/release/v4.8.2/docs/api/tls.html) describes hostname checks. The TV runtime version must be established independently rather than assumed from these references.

## Safe remediation and validation

1. Identify the TV runtime and its trust roots, and inventory representative portal, DNS, media, subtitle and playlist endpoints without storing credentials or private stream URLs in Git.
2. In an isolated candidate, remove the global opt-out and enable verification on each HTTPS path. Preserve SNI and verify the authorized hostname appropriate to the actual origin; establish the CacheFly identity policy before making any exception. Verify every redirect target and explicitly handle HTTPS-to-HTTP downgrade. Do not silently retry with verification disabled.
3. Add automated checks using a locally trusted test CA, an untrusted certificate, a hostname mismatch, a resolved-IP connection with the original hostname, and redirect/error paths. Confirm untrusted and mismatched certificates fail closed.
4. Compare the candidate with the last confirmed device-signed package and retain that package for rollback. On the TV verify activation, catalog, a channel, a movie, series, subtitles and any configured HTTPS playlist; distinguish endpoint-specific certificate failures from player or resolution errors.
5. Only record the vulnerability as fixed after the tests pass on the actual TV. Keep certificate and stream-specific diagnostics private.
