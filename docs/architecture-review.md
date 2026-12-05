# Architecture review

Analysis: 2026-12-05, source revision `d8cde17`. Archify TypeScript adapter scanned three JavaScript files; tests were excluded as tests and Python files were not analyzed by this adapter. It reported 0 errors, 44 warnings and 65 informational signals. No rules were suppressed. These are complexity and nesting leads, not confirmed defects or security findings.

Each current signal is listed below. The priority is triage priority, not proof of severity. Function names are analyzer labels for bundled/minified code, not verified public APIs. A single line may contain several functions. The historical baseline is retained in [architecture-findings.md](architecture-findings.md).

| Area | Warnings | Info | Disposition |
| --- | ---: | ---: | --- |
| app | 25 | 29 | Characterize navigation, playback, and catalog behavior before refactoring the minified application; validate runtime-sensitive changes on Tizen. |
| proxy | 1 | 5 | Characterize streaming, redirects, ranges and error behavior before changing the proxy; TLS validation is disabled upstream and remains a separate security issue. |
| service | 1 | 9 | Characterize activation, upstream requests, and error paths before changes; respect the Tizen runtime. |
| third-party | 17 | 22 | Embedded node-forge: retain upstream implementation and license; verify provenance and runtime compatibility before any dependency replacement. |

## Current findings

All remain open as maintainability leads unless independently verified. P1 means a warning in application/proxy/service code, P2 means informational application/proxy/service code, and P3 means embedded third-party code regardless of analyzer severity. This prioritization does not change the analyzer severity or suppress any finding.

| ID | Level | Priority | Area | Function | Complexity | Next action |
| --- | --- | --- | --- | --- | ---: | --- |
| `COMP-51e065fbf2be` | warning | P1 | app | `<anonymous>` | 64 | Map callers and add characterization tests before refactoring. |
| `COMP-2b8971c094f0` | warning | P1 | app | `<anonymous>.<locals>.A` | 27 | Map callers and add characterization tests before refactoring. |
| `COMP-db246e34dd82` | warning | P1 | app | `<anonymous>.<locals>.Ai` | 34 | Map callers and add characterization tests before refactoring. |
| `COMP-c7b0433004d6` | info | P2 | app | `<anonymous>.<locals>.Ci` | 18 | Map callers and add characterization tests before refactoring. |
| `COMP-f356a3bd5a70` | info | P2 | app | `<anonymous>.<locals>.Cn` | 16 | Map callers and add characterization tests before refactoring. |
| `COMP-f1dc4d8020b1` | info | P2 | app | `<anonymous>.<locals>.D` | 13 | Map callers and add characterization tests before refactoring. |
| `COMP-6c714b230bfa` | info | P2 | app | `<anonymous>.<locals>.Dn` | 21 | Map callers and add characterization tests before refactoring. |
| `COMP-815a010b6cce` | info | P2 | app | `<anonymous>.<locals>.Ft` | 16 | Map callers and add characterization tests before refactoring. |
| `COMP-0c3bd9a942a6` | warning | P1 | app | `<anonymous>.<locals>.Ht.<locals>.e` | 29 | Map callers and add characterization tests before refactoring. |
| `COMP-f1e95441cfd4` | warning | P1 | app | `<anonymous>.<locals>.Ii` | 27 | Map callers and add characterization tests before refactoring. |
| `COMP-fb42ce686925` | info | P2 | app | `<anonymous>.<locals>.Ke` | 21 | Map callers and add characterization tests before refactoring. |
| `COMP-9c7390d278f5` | warning | P1 | app | `<anonymous>.<locals>.M` | 47 | Map callers and add characterization tests before refactoring. |
| `COMP-5df75adee24b` | info | P2 | app | `<anonymous>.<locals>.Na` | 21 | Map callers and add characterization tests before refactoring. |
| `COMP-4a83869c77ce` | info | P2 | app | `<anonymous>.<locals>.Pn` | 23 | Map callers and add characterization tests before refactoring. |
| `COMP-8921bb6e1ee3` | warning | P1 | app | `<anonymous>.<locals>.Pt` | 29 | Map callers and add characterization tests before refactoring. |
| `COMP-a76f98b55a1a` | warning | P1 | app | `<anonymous>.<locals>.R` | 59 | Map callers and add characterization tests before refactoring. |
| `COMP-552be8fadff9` | warning | P1 | app | `<anonymous>.<locals>.Rn` | 32 | Map callers and add characterization tests before refactoring. |
| `COMP-f0fa2ad5cf68` | info | P2 | app | `<anonymous>.<locals>.Ut` | 20 | Map callers and add characterization tests before refactoring. |
| `COMP-c83be8648ef7` | warning | P1 | app | `<anonymous>.<locals>.Vn` | 22 | Map callers and add characterization tests before refactoring. |
| `COMP-034f276c886a` | info | P2 | app | `<anonymous>.<locals>.Zt` | 15 | Map callers and add characterization tests before refactoring. |
| `COMP-f41219e60f9c` | info | P2 | app | `<anonymous>.<locals>._` | 20 | Map callers and add characterization tests before refactoring. |
| `COMP-83fa8a8f78fa` | info | P2 | app | `<anonymous>.<locals>._i` | 18 | Map callers and add characterization tests before refactoring. |
| `COMP-c354b3f679ac` | warning | P1 | app | `<anonymous>.<locals>._r` | 36 | Map callers and add characterization tests before refactoring. |
| `COMP-eb0d232c5012` | info | P2 | app | `<anonymous>.<locals>.ar` | 17 | Map callers and add characterization tests before refactoring. |
| `COMP-3e667e02895c` | warning | P1 | app | `<anonymous>.<locals>.br` | 33 | Map callers and add characterization tests before refactoring. |
| `COMP-2c5f534345bf` | info | P2 | app | `<anonymous>.<locals>.dn` | 15 | Map callers and add characterization tests before refactoring. |
| `COMP-8a0134a7c8d4` | warning | P1 | app | `<anonymous>.<locals>.dr` | 27 | Map callers and add characterization tests before refactoring. |
| `COMP-46fa3dc97055` | warning | P1 | app | `<anonymous>.<locals>.ei` | 77 | Map callers and add characterization tests before refactoring. |
| `COMP-caab0a760c80` | info | P2 | app | `<anonymous>.<locals>.ei.<locals>.o._activate.<locals>.n._activate` | 15 | Map callers and add characterization tests before refactoring. |
| `COMP-ef4853e39173` | info | P2 | app | `<anonymous>.<locals>.fr` | 17 | Map callers and add characterization tests before refactoring. |
| `COMP-3cf294391a80` | info | P2 | app | `<anonymous>.<locals>.ft` | 17 | Map callers and add characterization tests before refactoring. |
| `COMP-26338313325b` | info | P2 | app | `<anonymous>.<locals>.gi` | 16 | Map callers and add characterization tests before refactoring. |
| `COMP-62571239e713` | warning | P1 | app | `<anonymous>.<locals>.gn` | 45 | Map callers and add characterization tests before refactoring. |
| `COMP-92bc2e0b6f7a` | info | P2 | app | `<anonymous>.<locals>.gt` | 16 | Map callers and add characterization tests before refactoring. |
| `COMP-a5ff13012382` | warning | P1 | app | `<anonymous>.<locals>.it` | 44 | Map callers and add characterization tests before refactoring. |
| `COMP-8aa556185565` | warning | P1 | app | `<anonymous>.<locals>.pn` | 29 | Map callers and add characterization tests before refactoring. |
| `COMP-4923068cf537` | warning | P1 | app | `<anonymous>.<locals>.pr` | 32 | Map callers and add characterization tests before refactoring. |
| `COMP-0a71e0388577` | info | P2 | app | `<anonymous>.<locals>.pr.<locals>.Ce.ondurationchange` | 15 | Map callers and add characterization tests before refactoring. |
| `COMP-cc00836fbe91` | info | P2 | app | `<anonymous>.<locals>.pr.<locals>.Ce.onerror` | 18 | Map callers and add characterization tests before refactoring. |
| `COMP-08d2b156173d` | info | P2 | app | `<anonymous>.<locals>.pr.<locals>.Ce.onloadedmetadata` | 20 | Map callers and add characterization tests before refactoring. |
| `COMP-429872d2fe79` | info | P2 | app | `<anonymous>.<locals>.pr.<locals>.Ce.onplay` | 19 | Map callers and add characterization tests before refactoring. |
| `COMP-cb8a7017b6b7` | info | P2 | app | `<anonymous>.<locals>.pr.<locals>.Ce.ontimeupdate` | 16 | Map callers and add characterization tests before refactoring. |
| `COMP-7df673ad7d6b` | warning | P1 | app | `<anonymous>.<locals>.qi` | 29 | Map callers and add characterization tests before refactoring. |
| `COMP-4b9954031eac` | info | P2 | app | `<anonymous>.<locals>.rn` | 12 | Map callers and add characterization tests before refactoring. |
| `COMP-59a973d410e5` | warning | P1 | app | `<anonymous>.<locals>.rt` | 59 | Map callers and add characterization tests before refactoring. |
| `COMP-d1e9cd31320a` | warning | P1 | app | `<anonymous>.<locals>.st` | 190 | Map callers and add characterization tests before refactoring. |
| `COMP-b10678f0828f` | info | P2 | app | `<anonymous>.<locals>.tn` | 18 | Map callers and add characterization tests before refactoring. |
| `COMP-61b9bcd47469` | warning | P1 | app | `<anonymous>.<locals>.ur.<locals>.a` | 33 | Map callers and add characterization tests before refactoring. |
| `COMP-62184be764ac` | warning | P1 | app | `<anonymous>.<locals>.ut` | 33 | Map callers and add characterization tests before refactoring. |
| `COMP-e1765e85b341` | info | P2 | app | `<anonymous>.<locals>.vi` | 21 | Map callers and add characterization tests before refactoring. |
| `COMP-9cfb7179b5e1` | info | P2 | app | `<anonymous>.<locals>.vn` | 19 | Map callers and add characterization tests before refactoring. |
| `COMP-30545d5f9f37` | info | P2 | app | `<anonymous>.<locals>.vr` | 16 | Map callers and add characterization tests before refactoring. |
| `COMP-2795b1a352d0` | warning | P1 | app | `<anonymous>.<locals>.xn` | 32 | Map callers and add characterization tests before refactoring. |
| `COMP-a6379e4e34e3` | warning | P1 | app | `<anonymous>.<locals>.yn` | 25 | Map callers and add characterization tests before refactoring. |
| `COMP-69275a39b463` | warning | P1 | service | `initXuperService` | 47 | Trace callers and test behavior before refactoring. |
| `COMP-2e9f6d8bf487` | info | P2 | service | `initXuperService.<locals>.moduleDefs../dnsx.<locals>.prepare` | 20 | Trace callers and test behavior before refactoring. |
| `COMP-86e4cdbd174f` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge` | 121 | Assess upstream dependency and compatibility before replacement. |
| `COMP-94b8d78781c3` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.C` | 70 | Assess upstream dependency and compatibility before replacement. |
| `COMP-e4214fc7033a` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.C` | 27 | Assess upstream dependency and compatibility before replacement. |
| `COMP-4e0a958c9b56` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.decode` | 29 | Assess upstream dependency and compatibility before replacement. |
| `COMP-e33a63606b94` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.decode.<locals>.next` | 20 | Assess upstream dependency and compatibility before replacement. |
| `COMP-a076d9e3ee4a` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.decode_rsa_oaep` | 18 | Assess upstream dependency and compatibility before replacement. |
| `COMP-20c002bf069b` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.encode_rsa_oaep` | 17 | Assess upstream dependency and compatibility before replacement. |
| `COMP-419723d4d7bf` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.equals` | 15 | Assess upstream dependency and compatibility before replacement. |
| `COMP-c95a0be5cd95` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.fromDer.<locals>.e` | 35 | Assess upstream dependency and compatibility before replacement. |
| `COMP-332eeec412d7` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.prettyPrint` | 55 | Assess upstream dependency and compatibility before replacement. |
| `COMP-5098fa20ed87` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.toDer` | 19 | Assess upstream dependency and compatibility before replacement. |
| `COMP-28f008370263` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.validate` | 36 | Assess upstream dependency and compatibility before replacement. |
| `COMP-23d5313fddcb` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.c.rsa.generateKeyPair` | 32 | Assess upstream dependency and compatibility before replacement. |
| `COMP-cb9d1452b0b5` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.c.rsa.setPublicKey.<locals>.r.verify.<locals>.a.verify` | 17 | Assess upstream dependency and compatibility before replacement. |
| `COMP-a7b6deeb92a9` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.c.rsa.stepKeyPairGenerationState` | 26 | Assess upstream dependency and compatibility before replacement. |
| `COMP-91f672804132` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.DataBuffer.prototype.putBytes` | 17 | Assess upstream dependency and compatibility before replacement. |
| `COMP-43a1a96f48b8` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.certificateExtensionFromAsn1` | 27 | Assess upstream dependency and compatibility before replacement. |
| `COMP-953a61053ad0` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.createSignedData.<locals>.e.addSigner` | 22 | Assess upstream dependency and compatibility before replacement. |
| `COMP-3315160e77eb` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.createSignedData.<locals>.e.sign` | 24 | Assess upstream dependency and compatibility before replacement. |
| `COMP-33c993352277` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.pbkdf2` | 25 | Assess upstream dependency and compatibility before replacement. |
| `COMP-d0fb5deca51c` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.divRemTo` | 20 | Assess upstream dependency and compatibility before replacement. |
| `COMP-f198581dd86b` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.fromString` | 18 | Assess upstream dependency and compatibility before replacement. |
| `COMP-64706220f056` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.modInverse` | 24 | Assess upstream dependency and compatibility before replacement. |
| `COMP-a7e70b003a31` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.modPow` | 21 | Assess upstream dependency and compatibility before replacement. |
| `COMP-59cb3338dca0` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.toString` | 16 | Assess upstream dependency and compatibility before replacement. |
| `COMP-5a0c0909f843` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.verifyCertificateChain` | 58 | Assess upstream dependency and compatibility before replacement. |
| `COMP-8205daa0bd1d` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.l.verify` | 26 | Assess upstream dependency and compatibility before replacement. |
| `COMP-6e677c8f1153` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.m` | 18 | Assess upstream dependency and compatibility before replacement. |
| `COMP-aa19c508f10c` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.n.aes.Algorithm.prototype.initialize` | 21 | Assess upstream dependency and compatibility before replacement. |
| `COMP-677b84d0035f` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.r.encode` | 18 | Assess upstream dependency and compatibility before replacement. |
| `COMP-7f29e5c5ac03` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.s.decryptRsaPrivateKey` | 17 | Assess upstream dependency and compatibility before replacement. |
| `COMP-eccfbbd4050c` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.s.pkcs12FromAsn1` | 29 | Assess upstream dependency and compatibility before replacement. |
| `COMP-5046b504792c` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.s.toPkcs12Asn1` | 26 | Assess upstream dependency and compatibility before replacement. |
| `COMP-2432605d8582` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.createConnection` | 17 | Assess upstream dependency and compatibility before replacement. |
| `COMP-e9e677b84275` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.createConnection.<locals>.p` | 22 | Assess upstream dependency and compatibility before replacement. |
| `COMP-2bce485feb96` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.handleAlert` | 26 | Assess upstream dependency and compatibility before replacement. |
| `COMP-239e4f460ddf` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.handleClientHello` | 15 | Assess upstream dependency and compatibility before replacement. |
| `COMP-437235ec8731` | warning | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.parseHelloMessage` | 20 | Assess upstream dependency and compatibility before replacement. |
| `COMP-e3a8bb4907e8` | info | P3 | third-party | `initXuperService.<locals>.moduleDefs../forge.<locals>.y` | 15 | Assess upstream dependency and compatibility before replacement. |
| `COMP-a402d977fc34` | info | P2 | service | `initXuperService.<locals>.moduleDefs../magis.<locals>.collectLiveCflOrigins` | 9 | Trace callers and test behavior before refactoring. |
| `COMP-93edcde5da60` | info | P2 | service | `initXuperService.<locals>.moduleDefs../magis.<locals>.detailEpisodes` | 16 | Trace callers and test behavior before refactoring. |
| `COMP-cdcd998d368c` | info | P2 | service | `initXuperService.<locals>.moduleDefs../magis.<locals>.getLiveChannels.<locals>.request` | 23 | Trace callers and test behavior before refactoring. |
| `COMP-b105325fdb6a` | info | P2 | service | `initXuperService.<locals>.moduleDefs../magis.<locals>.itemFromAsset` | 19 | Trace callers and test behavior before refactoring. |
| `COMP-3309cd9b1673` | info | P2 | service | `initXuperService.<locals>.moduleDefs../magis.<locals>.resolve` | 19 | Trace callers and test behavior before refactoring. |
| `COMP-c76d8d542fc4` | info | P2 | service | `initXuperService.<locals>.moduleDefs../magis.<locals>.search` | 17 | Trace callers and test behavior before refactoring. |
| `COMP-bbf61d897b3c` | info | P2 | service | `initXuperService.<locals>.moduleDefs../magis.<locals>.vodCdns` | 17 | Trace callers and test behavior before refactoring. |
| `COMP-07ffa6dd1370` | info | P2 | proxy | `initXuperService.<locals>.moduleDefs../proxy.<locals>.add` | 15 | Test stream and error paths before proxy changes. |
| `COMP-6a5a4b52bf50` | info | P2 | proxy | `initXuperService.<locals>.moduleDefs../proxy.<locals>.destroyConnection` | 16 | Test stream and error paths before proxy changes. |
| `COMP-84dcdaefa262` | warning | P1 | proxy | `initXuperService.<locals>.moduleDefs../proxy.<locals>.forward` | 34 | Test stream and error paths before proxy changes. |
| `COMP-a8872dee2927` | info | P2 | proxy | `initXuperService.<locals>.moduleDefs../proxy.<locals>.handler` | 18 | Test stream and error paths before proxy changes. |
| `COMP-b0ae4253ba34` | info | P2 | proxy | `initXuperService.<locals>.moduleDefs../proxy.<locals>.resolveHostIp` | 15 | Test stream and error paths before proxy changes. |
| `COMP-af313c0dffa6` | info | P2 | proxy | `initXuperService.<locals>.moduleDefs../proxy.<locals>.sendSubtitle` | 15 | Test stream and error paths before proxy changes. |
| `COMP-33df66a39d63` | info | P2 | service | `initXuperService.<locals>.moduleDefs../ts-indexer.<locals>.create.<locals>.c` | 17 | Trace callers and test behavior before refactoring. |
