# LG Xuper proxy patch tool v1.0.0

This source-only release reconstructs the locally verified proxy correction for Not-Yitan XuperTV-webOS **1.5.34**. It is a tool release, not a new XuperTV application version or an installable IPK. The original upstream application and its proxy are not included.

The builder accepts only the inspected original proxy with SHA-256 `eea41d066b27d013c600009ebe3ea7ec692116bc6ba9a0850934fbda5d17d510` and writes a new file only if the result matches the verified active proxy SHA-256 `59669ac7f99c89f26f03f06e01e9bc7d793573d88104521162310e245911a9fc`. It refuses to overwrite an existing file and never deploys to a TV.

The active proxy was read from the LG TV and matched the recorded hash on 2026-12-05. Local tests of HLS manifest delivery, relative segments, and MP4 passed against that recovered file. The user confirmed a channel played before this release; a later experimental HLS helper is not part of this verified patch.

Usage with Python 3:

```shell
python apply_proxy_patch.py /path/to/original/proxy.js /path/to/new/proxy.js
```

Obtain and inspect the original file separately from the upstream [Not-Yitan/XuperTV-webOS](https://github.com/Not-Yitan/XuperTV-webOS) package. This tool does not grant rights to redistribute the upstream package. Do not deploy the output without independently reviewing it for the intended device.
