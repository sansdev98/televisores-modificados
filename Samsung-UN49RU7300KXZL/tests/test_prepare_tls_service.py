import hashlib
import importlib.util
import json
import pathlib
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

DEVICE = pathlib.Path(__file__).resolve().parents[1]
MODULE = DEVICE / "src" / "prepare_tls_service.py"
SPEC = importlib.util.spec_from_file_location("prepare_tls_service", MODULE)
builder = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(builder)


def digest(data):
    return hashlib.sha256(data).hexdigest()


class PrepareTlsServiceTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = pathlib.Path(self.temp.name)
        self.project = self.root / "project"
        self.project.mkdir()
        subprocess.run(["git", "init", "-q", str(self.project)], check=True)
        (self.project / ".gitignore").write_text("**/local/\n", encoding="utf-8")
        self.private_root = self.project / "device" / "local"
        self.private_root.mkdir(parents=True)
        self.source = DEVICE / "src" / "service" / "tizen-service.js"
        self.roots = self.root / "roots.json"
        self.hosts = self.root / "hosts.json"
        self.cert_dir = self.root / "cert"
        self.cert_dir.mkdir()
        subprocess.run([sys.executable, str(DEVICE / "tests" / "tls-test-cert.py"), str(self.cert_dir)], check=True)
        self.roots.write_text(json.dumps([(self.cert_dir / "cert.pem").read_text(encoding="utf-8")]), encoding="utf-8")
        self.hosts.write_text(json.dumps(["media.example"]), encoding="utf-8")
        self.output = self.private_root / "output"

    def prepare(self, **kwargs):
        return builder.prepare(self.source, self.roots, self.hosts, self.output,
                               kwargs.get("source_hash", digest(self.source.read_bytes())),
                               kwargs.get("root_hash", digest(self.roots.read_bytes())),
                               kwargs.get("host_hash", digest(self.hosts.read_bytes())),
                               private_root=self.private_root)

    def test_generates_strict_service_and_copies_private_configuration(self):
        self.prepare()
        generated = (self.output / "tizen-service.js").read_text(encoding="utf-8")
        self.assertIn('require("./trust-roots.json")', generated)
        self.assertIn("ca:tlsTrustRoots", generated)
        self.assertNotIn("NODE_TLS_REJECT_UNAUTHORIZED = \"0\"", generated)
        self.assertEqual((self.output / "trust-roots.json").read_bytes(), self.roots.read_bytes())
        self.assertEqual((self.output / "trusted-cdn-hosts.json").read_bytes(), self.hosts.read_bytes())
        with self.assertRaises(FileExistsError):
            self.prepare()

    def test_rejects_wrong_hash_before_creating_output(self):
        with self.assertRaises(ValueError):
            self.prepare(root_hash="0" * 64)
        self.assertFalse(self.output.exists())

    def test_rejects_invalid_hostname_and_private_key(self):
        self.hosts.write_text(json.dumps(["*.example"]), encoding="utf-8")
        with self.assertRaises(ValueError):
            self.prepare()
        self.assertFalse(self.output.exists())
        self.hosts.write_text(json.dumps(["media.example"]), encoding="utf-8")
        marker = "PRIVATE" + " KEY"
        self.roots.write_text(json.dumps(["-----BEGIN " + marker + "-----\nsecret\n-----END " + marker + "-----"]), encoding="utf-8")
        with self.assertRaises(ValueError):
            self.prepare()
        self.assertFalse(self.output.exists())

    def test_rejects_non_certificates_and_non_ca_certificates(self):
        self.roots.write_text(json.dumps(["-----BEGIN CERTIFICATE-----\nAQID\n-----END CERTIFICATE-----\n"]), encoding="utf-8")
        with self.assertRaises(ValueError):
            self.prepare()
        leaf_dir = self.root / "leaf"
        leaf_dir.mkdir()
        subprocess.run([sys.executable, str(DEVICE / "tests" / "tls-test-cert.py"), str(leaf_dir), "leaf"], check=True)
        self.roots.write_text(json.dumps([(leaf_dir / "cert.pem").read_text(encoding="utf-8")]), encoding="utf-8")
        with self.assertRaises(ValueError):
            self.prepare()
        self.assertFalse(self.output.exists())

    def test_rejects_output_outside_private_ignored_directory(self):
        self.output = self.project / "public-output"
        with self.assertRaises(ValueError):
            self.prepare()
        self.assertFalse(self.output.exists())

    def test_rejects_private_directory_when_not_git_ignored(self):
        (self.project / ".gitignore").write_text("", encoding="utf-8")
        with self.assertRaises(ValueError):
            self.prepare()
        self.assertFalse(self.output.exists())

    def test_cleans_partial_output_if_private_copy_fails(self):
        original = pathlib.Path.write_bytes

        def fail_on_roots(path, data):
            if path.name == "trust-roots.json":
                raise OSError("simulated write failure")
            return original(path, data)

        with mock.patch.object(pathlib.Path, "write_bytes", fail_on_roots):
            with self.assertRaises(OSError):
                self.prepare()
        self.assertFalse(self.output.exists())


if __name__ == "__main__":
    unittest.main()
