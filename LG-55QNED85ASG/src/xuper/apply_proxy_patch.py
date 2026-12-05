"""Reconstruct the verified local 1.5.34 proxy patch without deploying it."""
import argparse
import hashlib
from pathlib import Path

ORIGINAL_SHA256 = 'eea41d066b27d013c600009ebe3ea7ec692116bc6ba9a0850934fbda5d17d510'
ACTIVE_SHA256 = '59669ac7f99c89f26f03f06e01e9bc7d793573d88104521162310e245911a9fc'
REQUEST_OLD = 'e.on("close",l),e.on("aborted",l)'
REQUEST_NEW = 'e.on("aborted",l)'
RESPONSE_OLD = 'n.on("error",function(){l()}),n.on("close",function(){l()}),n.on("end",function(){l()}),n.pipe(t)'
RESPONSE_NEW = 'n.on("error",function(){l()}),n.on("close",function(){n.complete||l()}),n.pipe(t)'
HLS_OLD = '-1!==i.url.indexOf(".m3u8")||-1===a.indexOf(".m3u8")?forward(e,t,i,s):sendVirtualHls(e,t,s,i)'
HLS_NEW = 'if(-1!==i.url.indexOf(".m3u8")&&a&&"stream.m3u8"!==a)return forward(e,t,{url:urlmod.resolve(i.url,e.url.slice(("/media/"+s+"/").length)),headers:i.headers},s);' + HLS_OLD


def patch_source(source: str) -> str:
    for old, new in ((REQUEST_OLD, REQUEST_NEW), (RESPONSE_OLD, RESPONSE_NEW), (HLS_OLD, HLS_NEW)):
        if source.count(old) != 1:
            raise ValueError('Unexpected upstream proxy: handler is missing or ambiguous')
        source = source.replace(old, new, 1)
    return source


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('original', type=Path, help='Original 1.5.34 proxy.js')
    parser.add_argument('output', type=Path, help='New output file; must not exist')
    args = parser.parse_args()
    original = args.original.read_bytes()
    if hashlib.sha256(original).hexdigest() != ORIGINAL_SHA256:
        raise SystemExit('Original SHA-256 does not match the inspected version')
    patched = patch_source(original.decode('utf-8')).encode('utf-8')
    if hashlib.sha256(patched).hexdigest() != ACTIVE_SHA256:
        raise SystemExit('Patched SHA-256 does not match the verified active proxy')
    with args.output.open('xb') as output:
        output.write(patched)
    print('Reconstructed verified proxy:', ACTIVE_SHA256)


if __name__ == '__main__':
    main()
