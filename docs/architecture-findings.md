# Archify complexity findings

The 2026-12-05 baseline analysis reported 112 static complexity signals: 49 warnings and 63 informational findings. They are maintenance signals, not confirmed defects. This inventory preserves every original finding; none is marked fixed merely because files moved. The source snapshots have since moved from `codigo/` to `src/`. Refactoring split activation, catalog and detail mapping, live resolution, media request construction, category mapping and catalog normalization. A later scan reported 109 signals (44 warning, 65 info), including 39 in embedded node-forge. See [the current review](architecture-review.md) for subsequent changes and counts. Counts are not a measure of correctness: extracted helpers can also create new signals.

The application snapshot is minified and the service includes third-party node-forge. Tests cover selected behaviors, not all branches or Tizen runtime compatibility. Safely resolving each signal requires identifying upstream source ownership, obtaining maintainable source where available, adding behavioral tests, and validating on the target device. The user confirmed a channel and a movie on both the first maintenance build and the later category and catalog candidate. Restart persistence remains unverified.

The following breakdown describes the original baseline, not the latest scan:

| Area | Warning | Info | Disposition |
| --- | ---: | ---: | --- |
| Minified app snapshot | 26 | 29 | Open: source and behavior need further analysis |
| Embedded node-forge | 17 | 22 | Open: third-party code; verify upstream and dependency strategy |
| Other bundled service code | 6 | 12 | Open: source and behavior need further analysis |

## Original findings

Function names are analyzer labels. IDs and metrics refer to the historical snapshot, not a new analysis of the relocated paths.

| ID | Level | Source | Symbol | Complexity |
| --- | --- | --- | --- | ---: |
| `COMP-44760a57267c` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>` | 64 |
| `COMP-1cdc8909006b` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.A` | 27 |
| `COMP-6d8833c8047d` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ai` | 34 |
| `COMP-fdfede6707fd` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ci` | 18 |
| `COMP-0d9e5943db2e` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Cn` | 16 |
| `COMP-5a1e3bed99d1` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.D` | 13 |
| `COMP-3e99e7115417` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Dn` | 21 |
| `COMP-ac5a834ab491` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ft` | 16 |
| `COMP-8eb5a98e2661` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ht.<locals>.e` | 29 |
| `COMP-d68e08a51a7c` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ht.<locals>.e.<locals>.loadLiveCategories` | 22 |
| `COMP-1ee21546bc45` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ii` | 27 |
| `COMP-2e64a0a83db8` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ke` | 21 |
| `COMP-147dcba98153` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.M` | 47 |
| `COMP-3e7791946690` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Na` | 21 |
| `COMP-67854474f20b` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Pn` | 23 |
| `COMP-392f6354c325` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Pt` | 29 |
| `COMP-89639f955f9b` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.R` | 59 |
| `COMP-e52e08fe69e8` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Rn` | 32 |
| `COMP-1d59c6b153a9` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Ut` | 20 |
| `COMP-11330730ceab` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Vn` | 22 |
| `COMP-4b6b3e19de4d` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.Zt` | 15 |
| `COMP-a605faf0aa38` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>._` | 91 |
| `COMP-5232e66078bb` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>._i` | 18 |
| `COMP-81145577fa13` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>._r` | 36 |
| `COMP-1fecc86e47f1` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.ar` | 17 |
| `COMP-0b8a45943658` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.br` | 33 |
| `COMP-fdfabdf8d4ba` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.dn` | 15 |
| `COMP-c819fd1377fa` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.dr` | 27 |
| `COMP-f128381d0448` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.ei` | 77 |
| `COMP-6b98d137f276` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.ei.<locals>.o._activate.<locals>.n._activate` | 15 |
| `COMP-55322d95fb7c` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.fr` | 17 |
| `COMP-70ed5cf0eaec` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.ft` | 17 |
| `COMP-4c04bdcf88b0` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.gi` | 16 |
| `COMP-7b8a1235233f` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.gn` | 45 |
| `COMP-4074f10cd589` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.gt` | 16 |
| `COMP-b2ab69349540` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.it` | 44 |
| `COMP-135c0104cb2b` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.pn` | 29 |
| `COMP-53b210bbd88d` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.pr` | 32 |
| `COMP-de87028bdc4b` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.pr.<locals>.Ce.ondurationchange` | 15 |
| `COMP-2373c82041e1` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.pr.<locals>.Ce.onerror` | 18 |
| `COMP-588628c1fa80` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.pr.<locals>.Ce.onloadedmetadata` | 20 |
| `COMP-90a5a605fdd1` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.pr.<locals>.Ce.onplay` | 19 |
| `COMP-d330165c15cc` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.pr.<locals>.Ce.ontimeupdate` | 16 |
| `COMP-9470f0691454` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.qi` | 29 |
| `COMP-35319f675635` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.rn` | 12 |
| `COMP-00d30c96ae0e` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.rt` | 59 |
| `COMP-14e73fa89417` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.st` | 190 |
| `COMP-c85bb99a33b5` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.tn` | 18 |
| `COMP-b6bb48e2bad0` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.ur.<locals>.a` | 33 |
| `COMP-644180c52ce3` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.ut` | 33 |
| `COMP-564e3ddc35fd` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.vi` | 21 |
| `COMP-9f52ffa06ce3` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.vn` | 19 |
| `COMP-9041e22a97d0` | info | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.vr` | 16 |
| `COMP-d99fdffc9d51` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.xn` | 32 |
| `COMP-538023d471a4` | warning | `Samsung-UN49RU7300KXZL/src/js/app.js:1` | `<anonymous>.<locals>.yn` | 25 |
| `COMP-4eb354996bbf` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:3` | `initXuperService` | 47 |
| `COMP-205ad404a932` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:26` | `initXuperService.<locals>.moduleDefs../dnsx.<locals>.prepare` | 20 |
| `COMP-92c506f398ec` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:20` | `initXuperService.<locals>.moduleDefs../forge` | 121 |
| `COMP-d41811576db2` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.C` | 70 |
| `COMP-f9afeff1649e` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.C` | 27 |
| `COMP-dad7a6d0d095` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.decode` | 29 |
| `COMP-d4e76907995f` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.decode.<locals>.next` | 20 |
| `COMP-a2279cc9e5d3` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.decode_rsa_oaep` | 18 |
| `COMP-19336ff92e10` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.encode_rsa_oaep` | 17 |
| `COMP-782c420b105f` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.equals` | 15 |
| `COMP-54e21ae965b5` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.fromDer.<locals>.e` | 35 |
| `COMP-843c4885b5ac` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.prettyPrint` | 55 |
| `COMP-606c26aa07ea` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.toDer` | 19 |
| `COMP-637fd65a0de3` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.a.validate` | 36 |
| `COMP-1fa7d68da5ee` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.c.rsa.generateKeyPair` | 32 |
| `COMP-de73dacbe380` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.c.rsa.setPublicKey.<locals>.r.verify.<locals>.a.verify` | 17 |
| `COMP-cc7acb267b95` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.c.rsa.stepKeyPairGenerationState` | 26 |
| `COMP-ea75db7c4c12` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.DataBuffer.prototype.putBytes` | 17 |
| `COMP-372778be8c23` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.certificateExtensionFromAsn1` | 27 |
| `COMP-56d36a7526ca` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.createSignedData.<locals>.e.addSigner` | 22 |
| `COMP-f94c09412f98` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.createSignedData.<locals>.e.sign` | 24 |
| `COMP-739cfd599e2d` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.pbkdf2` | 25 |
| `COMP-14f4f50e55e6` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.divRemTo` | 20 |
| `COMP-c99f9f48b70e` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.fromString` | 18 |
| `COMP-f9888c0d7fb0` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.modInverse` | 24 |
| `COMP-d8ae462ba97f` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.modPow` | 21 |
| `COMP-31d0da39ee28` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.prototype.toString` | 16 |
| `COMP-b8a076bcf241` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.i.verifyCertificateChain` | 58 |
| `COMP-b46cd98eb08e` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.l.verify` | 26 |
| `COMP-55b6d0912f4d` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.m` | 18 |
| `COMP-bf327f931829` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.n.aes.Algorithm.prototype.initialize` | 21 |
| `COMP-17643b9c6436` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.r.encode` | 18 |
| `COMP-0be4e7a388d6` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.s.decryptRsaPrivateKey` | 17 |
| `COMP-ab91ee5c7977` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.s.pkcs12FromAsn1` | 29 |
| `COMP-3fa5899b0f8c` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.s.toPkcs12Asn1` | 26 |
| `COMP-50756b10b62d` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.createConnection` | 17 |
| `COMP-0f5d248b591e` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.createConnection.<locals>.p` | 22 |
| `COMP-d07195374aa1` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.handleAlert` | 26 |
| `COMP-7bed558a9994` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.handleClientHello` | 15 |
| `COMP-c668e902b419` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.u.parseHelloMessage` | 20 |
| `COMP-6e91eed1d3f0` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:22` | `initXuperService.<locals>.moduleDefs../forge.<locals>.y` | 15 |
| `COMP-6d581bf9299f` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.detail` | 32 |
| `COMP-b47d146482bc` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.ensureSessionCore` | 16 |
| `COMP-ac5a9b33974d` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.getLiveChannels.<locals>.request` | 23 |
| `COMP-34a448e22e07` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.itemFromAsset` | 35 |
| `COMP-d61d9866fbe2` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.resolve` | 19 |
| `COMP-abf68e5c27b2` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.resolveLive` | 28 |
| `COMP-c5407a99e6a2` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.search` | 17 |
| `COMP-f6d981dd0de8` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:35` | `initXuperService.<locals>.moduleDefs../magis.<locals>.vodCdns` | 17 |
| `COMP-c5a68affec4e` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:32` | `initXuperService.<locals>.moduleDefs../proxy.<locals>.add` | 15 |
| `COMP-be8d21397dd3` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:32` | `initXuperService.<locals>.moduleDefs../proxy.<locals>.destroyConnection` | 16 |
| `COMP-4d0c908e904e` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:32` | `initXuperService.<locals>.moduleDefs../proxy.<locals>.forward` | 34 |
| `COMP-edbd98db2dac` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:32` | `initXuperService.<locals>.moduleDefs../proxy.<locals>.handler` | 18 |
| `COMP-67fd6a082286` | warning | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:32` | `initXuperService.<locals>.moduleDefs../proxy.<locals>.mediaRequest` | 25 |
| `COMP-eb88fc75f1e7` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:32` | `initXuperService.<locals>.moduleDefs../proxy.<locals>.resolveHostIp` | 15 |
| `COMP-f859cd2288c9` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:32` | `initXuperService.<locals>.moduleDefs../proxy.<locals>.sendSubtitle` | 15 |
| `COMP-3a7713ae2e18` | info | `Samsung-UN49RU7300KXZL/src/service/tizen-service.js:29` | `initXuperService.<locals>.moduleDefs../ts-indexer.<locals>.create.<locals>.c` | 17 |
