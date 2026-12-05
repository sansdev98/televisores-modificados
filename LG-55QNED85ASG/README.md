# LG 55QNED85ASG

The latest recorded state is webOS 25, firmware 33.31.75, with Homebrew Channel, CleanYourTV and two Xuper variants. The complete historical state and recovery instructions are local-only: `local/ESTADO-TV.md`.

## Sources

- [SlopBro](https://github.com/throwaway96/slopbro), commit `21023d56ca424607bb03d2939609cc658c655fc7` (AGPL-3.0).
- [Homebrew Channel 0.7.3](https://github.com/webosbrew/webos-homebrew-channel/tree/v0.7.3) and [CleanYourTV 1.6.12](https://github.com/lasharor/cleanyourtv-WebOS/releases/tag/v1.6.12).
- [XuperTV-webOS](https://github.com/Not-Yitan/XuperTV-webOS), commit `c8de66df0eb608521248353b5615c736c50991af`; [Hydra 3.1.102](https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS/releases/tag/v3.1.102).

## Local changes and status

The user confirmed Win Sports+ playback after the HLS proxy fix. The active proxy's recorded SHA-256 is `59669ac7f99c89f26f03f06e01e9bc7d793573d88104521162310e245911a9fc`; the active file was retrieved from the TV and verified on 2026-12-05. `src/xuper/apply_proxy_patch.py` reconstructs it from the original file only when both SHA-256 checks match; it does not deploy anything. `src/xuper/experimental/hls-manifest.js` is a later experimental snapshot, not an approved or installed release; do not deploy it automatically. The full local-only recovery record is `local/xuper-review/PARCHE.md`.

On 2026-12-05 the user separately confirmed that the Hydra app played Warner HD+ with audio and video. This observation concerns Hydra, not the Not-Yitan proxy patch above; restart persistence was not checked.

The tested Directv Sports PC stream was 8K, exceeding this TV's 4K capability. The user explicitly rejected conversion or transcoding as a workaround. Error code 4 alone does not prove a resolution incompatibility.

## Tests and history

Run `node --test LG-55QNED85ASG/tests/*.test.cjs` from the repository root. These offline tests cover the experimental helper. Run `python LG-55QNED85ASG/tests/test_proxy_patch.py` for the verified patch builder. Neither command deploys to a TV. See [CHANGELOG.md](CHANGELOG.md) and the [release inventory](releases/README.md).
