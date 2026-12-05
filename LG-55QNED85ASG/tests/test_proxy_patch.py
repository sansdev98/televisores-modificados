import importlib.util
import unittest
from pathlib import Path

path = Path(__file__).resolve().parents[1] / 'src' / 'xuper' / 'apply_proxy_patch.py'
spec = importlib.util.spec_from_file_location('apply_proxy_patch', path)
patcher = importlib.util.module_from_spec(spec)
spec.loader.exec_module(patcher)

class ProxyPatchTests(unittest.TestCase):
    def test_transforms_all_three_reviewed_handlers(self):
        original = '\n'.join([patcher.REQUEST_OLD, patcher.RESPONSE_OLD, patcher.HLS_OLD])
        result = patcher.patch_source(original)
        self.assertEqual(result, '\n'.join([patcher.REQUEST_NEW, patcher.RESPONSE_NEW, patcher.HLS_NEW]))
    def test_rejects_missing_or_duplicate_handlers(self):
        for original in ('', '\n'.join([patcher.REQUEST_OLD, patcher.REQUEST_OLD, patcher.RESPONSE_OLD, patcher.HLS_OLD])):
            with self.subTest(original=original), self.assertRaises(ValueError):
                patcher.patch_source(original)

if __name__ == '__main__':
    unittest.main()
