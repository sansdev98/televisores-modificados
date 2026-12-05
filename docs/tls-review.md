# Samsung TLS validation review

Maintenance source 0.3.0 disabled certificate verification globally and on multiple HTTPS paths. The later private candidate enables chain and hostname verification, with the user-approved CacheFly identity policy described below. The user confirmed a channel, a movie and a series play with audio and video. This improves authentication of HTTPS connections but does not authenticate HTTP manifests or prove that the CDN is authorized for the original hostname.

## Affected paths

In the 0.3.0 snapshot of `Samsung-UN49RU7300KXZL/src/service/tizen-service.js` the overrides affect:

- DNS-over-HTTPS lookups.
- The HTTPS connection pool, media requests and subtitle downloads.
- Portal requests, including activation and catalog calls.
- HTTPS playlist downloads, including redirects.
- HTTPS connectivity diagnostics.

Several paths connect to a resolved IP while retaining a separate TLS server name. Ordinary HTTPS origins retain their original hostname. For two explicitly configured private hostnames, the user chose to authenticate `cachefly.net` as the CDN identity instead. This does not establish a cryptographic delegation from the original hostname. The candidate blocks HTTPS-to-HTTP playlist redirects; an origin initially supplied as HTTP remains unauthenticated. The old connectivity diagnostic did not prove authenticated TLS when certificate checks were disabled.

## Evidence and limitations

On 2026-12-05 all ten hard-coded portal endpoints completed a TLS handshake with certificate verification enabled from the local PC's Node runtime, without submitting credentials. In a separate local check, Node accepted a valid public test certificate and rejected expired, hostname-mismatched and self-signed test certificates. Those PC checks alone do not establish compatibility with the TV or all external endpoints.

The first strict-TLS trial enabled verification on the seven explicit HTTPS paths, removed the global opt-out, verified the original hostname for CacheFly, and blocked HTTPS-to-HTTP playlist redirects and more than five redirects. An ephemeral local test certificate verifies that a trusted origin succeeds and an untrusted or mismatched certificate fails, including when the process environment requests TLS verification be disabled. The user reported that the catalog loaded but no channels opened. The prior candidate was restored and the user confirmed channel playback again. Five subsequently resolved channel URLs used HTTP origins, which did not by itself establish the failed connection or rule out redirects and other runtime paths.

Temporary diagnostics then recorded `UNABLE_TO_GET_ISSUER_CERT_LOCALLY` on some portal and DNS requests, while other requests were authorized. Successful channel-resolution callbacks and proxy errors with unspecified codes were also observed. These results did not by themselves establish whether the issuer problem was caused by a missing trusted root or an incomplete server chain, nor which error blocked a specific channel.

A checksum-verified Node 4.4.7 reference on the PC reproduced issuer failures on two portal servers and one DNS-over-HTTPS provider. The 118 public roots bundled with local Node 24.22.3 made all ten portal and three DNS providers validate in that reference test; expired, hostname-mismatched and self-signed controls remained rejected. Supplying only two roots caused a different portal to fail because an explicit `ca` list replaces the runtime defaults. This PC experiment does not by itself prove TV compatibility.

Subsequent temporary diagnostics identified the TV runtime as Node 4.4.3. With a current private CA bundle, portal connections succeeded but one CacheFly media connection failed hostname validation. A local Node 4.4.7 reference verified that the same sampled edge has a valid certificate for `cachefly.net` but not for the requested source hostname. The user reconfirmed normal playback after restoring the previous build.

The installed non-diagnostic candidate selects `cachefly.net` as the trusted CDN identity only for two exact hostnames from private configuration on HTTPS port 443. Missing or invalid configuration authorizes no such host; unconfigured HTTPS URLs retain their own hostname. This follows the user's informed decision to trust CacheFly, but it is not verification that CacheFly is authorized for the original host. The original manifest can still arrive over unauthenticated HTTP. The two configured hostnames were observed from provider data, including an HTTP manifest, and are not independent proof of origin delegation. The list may require maintenance if the provider changes hosts.

The [Node.js 4 HTTPS documentation](https://nodejs.org/download/release/latest-argon/docs/api/https.html) describes `rejectUnauthorized` and certificate verification, and the [Node.js 4 TLS documentation](https://nodejs.org/download/release/v4.8.2/docs/api/tls.html) describes hostname checks. Temporary TV diagnostics identified Node 4.4.3 and showed authorized portal and CDN connections. The diagnostic endpoint was removed from the installed non-diagnostic candidate.

## Private service preparation

`Samsung-UN49RU7300KXZL/src/prepare_tls_service.py` prepares the service without deploying it. It requires Git, Python 3 and `cryptography>=42`; provide reviewed JSON files containing public CA PEMs and exact approved CDN hostnames, plus independently checked SHA-256 values for both inputs and the source. Output must be a new direct child of the device's Git-ignored `local/` directory. The tool checks X.509 CA status and validity, rejects private keys and malformed host lists, and does not overwrite existing output. Git ignore prevents normal accidental commits, but does not encrypt files, restrict inherited Windows ACLs or prevent `git add -f`.

```text
python Samsung-UN49RU7300KXZL/src/prepare_tls_service.py --source <service.js> --roots <private-roots.json> --hosts <private-hosts.json> --output-dir <device/local/new-directory> --source-sha256 <reviewed-source-hash> --roots-sha256 <reviewed-roots-hash> --hosts-sha256 <reviewed-hosts-hash>
```

The hashes verify the supplied bytes, not the authority or provenance of the input lists. The 118-root reference bundle used for the private device candidate came from local Node 24.22.3 and stays outside Git; one legacy root triggers a `cryptography` deprecation warning and future versions may reject it. Review trust sources and renew the bundle rather than suppressing certificate failures.

## Remaining validation

The user confirmed channel, movie and series playback with audio and video on the non-diagnostic candidate; restart persistence, subtitles, additional channels and configured playlists have not all been verified. Keep the previous signed package for rollback. Do not silently retry failed HTTPS requests with certificate verification disabled.
