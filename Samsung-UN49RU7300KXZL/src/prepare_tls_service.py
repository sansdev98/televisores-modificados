"""Prepare a device-private TLS service without deploying it to a TV."""
import argparse
import datetime
import hashlib
import hmac
import ipaddress
import json
import pathlib
import re
import subprocess

from cryptography import x509


HOST = re.compile(r"^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9-]{2,63}$")


def checked_bytes(path, expected):
    data = pathlib.Path(path).read_bytes()
    actual = hashlib.sha256(data).hexdigest()
    if not re.fullmatch(r"[a-fA-F0-9]{64}", expected or "") or not hmac.compare_digest(actual, expected.lower()):
        raise ValueError("Input SHA-256 does not match the expected value")
    return data


def prepare(source, roots, hosts, output, source_hash, root_hash, host_hash, private_root=None):
    source_data = checked_bytes(source, source_hash)
    root_data = checked_bytes(roots, root_hash)
    host_data = checked_bytes(hosts, host_hash)
    certificates = json.loads(root_data.decode("utf-8"))
    names = json.loads(host_data.decode("utf-8"))
    if not isinstance(certificates, list) or not certificates or len(certificates) > 500:
        raise ValueError("Root list must be a nonempty array of certificates")
    for pem in certificates:
        if (not isinstance(pem, str) or "PRIVATE KEY" in pem or
                not pem.strip().startswith("-----BEGIN CERTIFICATE-----") or
                not pem.strip().endswith("-----END CERTIFICATE-----") or
                pem.count("-----BEGIN CERTIFICATE-----") != 1 or
                pem.count("-----END CERTIFICATE-----") != 1):
            raise ValueError("Root list must contain public certificates only")
        try:
            certificate = x509.load_pem_x509_certificate(pem.encode("ascii"))
            if not certificate.extensions.get_extension_for_class(x509.BasicConstraints).value.ca:
                raise ValueError("Certificate is not a CA")
            now = datetime.datetime.now(datetime.timezone.utc)
            if not certificate.not_valid_before_utc <= now <= certificate.not_valid_after_utc:
                raise ValueError("Certificate is not currently valid")
        except (ValueError, TypeError, UnicodeError, x509.ExtensionNotFound) as exc:
            raise ValueError("Invalid certificate in root list") from exc
    if not isinstance(names, list) or not names or len(names) > 100:
        raise ValueError("CDN host list must be a nonempty array")
    for value in names:
        if not isinstance(value, str) or not HOST.fullmatch(value.strip().lower()):
            raise ValueError("Invalid exact hostname in CDN list")
        try:
            ipaddress.ip_address(value.strip())
        except ValueError:
            continue
        raise ValueError("IP addresses are not valid CDN hostnames")

    text = source_data.decode("utf-8")
    marker = "rejectUnauthorized:!0"
    if text.count(marker) != 6:
        raise ValueError("Unexpected service TLS option layout")
    text = text.replace(marker, marker + ",ca:tlsTrustRoots")
    pairs = [
        ('n.rejectUnauthorized=!0,n.method="GET"', 'n.rejectUnauthorized=!0,n.ca=tlsTrustRoots,n.method="GET"'),
        ('    var nativeRequire = require;', '    var tlsTrustRoots = require("./trust-roots.json");\n    var nativeRequire = require;'),
    ]
    for before, after in pairs:
        if text.count(before) != 1:
            raise ValueError("Unexpected service source layout")
        text = text.replace(before, after)
    if "NODE_TLS_REJECT_UNAUTHORIZED" in text or "tlsDiagnostic" in text:
        raise ValueError("Source must not disable TLS or include diagnostics")

    private = pathlib.Path(private_root) if private_root is not None else pathlib.Path(__file__).resolve().parents[1] / "local"
    if private.name.lower() != "local" or not private.is_dir() or private.resolve() != private.parent.resolve() / private.name:
        raise ValueError("Private local directory must exist and must not be a link")
    out = pathlib.Path(output).absolute()
    if out.parent.resolve() != private.resolve():
        raise ValueError("Output must be a new direct child of the private local directory")
    result = subprocess.run(["git", "-C", str(private.parent.parent), "check-ignore", "--no-index", "-q", "--", str(out)],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
    if result.returncode != 0:
        raise ValueError("Output is not excluded by Git")
    out.mkdir(mode=0o700)
    filenames = ("tizen-service.js", "trust-roots.json", "trusted-cdn-hosts.json")
    try:
        (out / filenames[0]).write_bytes(text.encode("utf-8"))
        (out / filenames[1]).write_bytes(root_data)
        (out / filenames[2]).write_bytes(host_data)
    except OSError:
        for filename in filenames:
            path = out / filename
            if path.exists():
                path.unlink()
        out.rmdir()
        raise
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True)
    parser.add_argument("--roots", required=True)
    parser.add_argument("--hosts", required=True)
    parser.add_argument("--output-dir", required=True)
    parser.add_argument("--source-sha256", required=True)
    parser.add_argument("--roots-sha256", required=True)
    parser.add_argument("--hosts-sha256", required=True)
    args = parser.parse_args()
    prepare(args.source, args.roots, args.hosts, args.output_dir,
            args.source_sha256, args.roots_sha256, args.hosts_sha256)
    print("Private TLS service prepared; nothing was deployed.")


if __name__ == "__main__":
    main()
