# Samsung TLS validation review

Maintenance source 0.3.0 disables certificate verification globally with `NODE_TLS_REJECT_UNAUTHORIZED=0` and explicitly opts out on multiple HTTPS paths. A network intermediary can therefore impersonate an HTTPS server and read or modify traffic. An unreleased test candidate enabling verification was installed privately, but channel playback failed and the previous build was restored. No completed TLS security fix is claimed yet.

## Affected paths

In the 0.3.0 snapshot of `Samsung-UN49RU7300KXZL/src/service/tizen-service.js` the overrides affect:

- DNS-over-HTTPS lookups.
- The HTTPS connection pool, media requests and subtitle downloads.
- Portal requests, including activation and catalog calls.
- HTTPS playlist downloads, including redirects.
- HTTPS connectivity diagnostics.

Several paths connect to a resolved IP while retaining a separate TLS server name. CacheFly requests force the TLS server name to `cachefly.net` even when the URL and HTTP Host differ. Simply enabling verification with that rule could validate the wrong identity for the requested origin or break CDN access; the intended identity must be established rather than assumed. A fix must validate both the certificate chain and the authorized hostname; an IP address must not be treated as the certificate identity when the original target is a hostname. Plain HTTP origins and HTTPS-to-HTTP redirects are separate issues and do not gain transport security from enabling TLS verification. The existing HTTPS diagnostic regards an HTTP response as success even with certificate validation disabled; it does not prove authenticated TLS.

## Evidence and limitations

On 2026-12-05 all ten hard-coded portal endpoints completed a TLS handshake with certificate verification enabled from the local PC's Node runtime, without submitting credentials. In a separate local check, Node accepted a valid public test certificate and rejected expired, hostname-mismatched and self-signed test certificates. These checks do not establish compatibility with the TV's Node version, trust store, DNS-over-HTTPS providers, streaming CDNs, subtitles, redirects or user-provided playlists. The TV's management bridge lists the device and accepts supported TV management commands, but arbitrary console commands returned `closed`; its Node version and certificate trust store were therefore not verified.

The unreleased candidate enables verification on the seven explicit HTTPS paths, removes the global opt-out, verifies the requested hostname for CacheFly, and blocks HTTPS-to-HTTP playlist redirects and more than five redirects. An ephemeral local test certificate verifies that a trusted origin succeeds and an untrusted or mismatched certificate fails, including when the process environment requests TLS verification be disabled. The user reported that the catalog loaded but no channels opened. The prior candidate was restored and the user confirmed channel playback again. Five subsequently resolved channel URLs used HTTP origins, which did not by itself establish the failed connection or rule out redirects and other runtime paths.

Subsequent temporary diagnostics identified the TV runtime as Node 4.4.3. With a current private CA bundle, portal connections succeeded but one CacheFly media connection failed hostname validation. A local Node 4.4.7 reference verified that the same sampled edge has a valid certificate for `cachefly.net` but not for the requested source hostname. The user reconfirmed normal playback after restoring the previous build.

An uninstalled prototype permits selecting `cachefly.net` as the explicitly trusted CDN identity only for exact hostnames from a private local configuration, when an HTTP source is upgraded to HTTPS port 443. Missing or invalid configuration authorizes no such host; an originally HTTPS URL always retains its own hostname. This is an explicit trust decision about the CDN, not verification that it is authorized for the original host. The original manifest can still arrive over unauthenticated HTTP. The hostname list must come from an independently reviewed source, not automatically from the HTTP manifest or DNS; no such list has been authorized or deployed.

The [Node.js 4 HTTPS documentation](https://nodejs.org/download/release/latest-argon/docs/api/https.html) describes `rejectUnauthorized` and certificate verification, and the [Node.js 4 TLS documentation](https://nodejs.org/download/release/v4.8.2/docs/api/tls.html) describes hostname checks. The TV runtime version must be established independently rather than assumed from these references.

## Safe remediation and validation

1. Identify the TV runtime and its trust roots, and inventory representative portal, DNS, media, subtitle and playlist endpoints without storing credentials or private stream URLs in Git.
2. In an isolated candidate, remove the global opt-out and enable verification on each HTTPS path. Preserve SNI and verify the authorized hostname appropriate to the actual origin; establish the CacheFly identity policy before making any exception. Verify every redirect target and explicitly handle HTTPS-to-HTTP downgrade. Do not silently retry with verification disabled.
3. Add automated checks using a locally trusted test CA, an untrusted certificate, a hostname mismatch, a resolved-IP connection with the original hostname, and redirect/error paths. Confirm untrusted and mismatched certificates fail closed.
4. Compare the candidate with the last confirmed device-signed package and retain that package for rollback. On the TV verify activation, catalog, a channel, a movie, series, subtitles and any configured HTTPS playlist; distinguish endpoint-specific certificate failures from player or resolution errors.
5. Only record the vulnerability as fixed after the tests pass on the actual TV. Keep certificate and stream-specific diagnostics private.
