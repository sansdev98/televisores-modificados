const { test } = require('node:test');
const assert = require('node:assert/strict');
const hls = require('../src/xuper/experimental/hls-manifest.js');
test('resolves relative HLS entries against their manifest', () => {
  const input = '#EXTM3U\nsegment.ts\n../next.m3u8';
  const output = hls.rewrite(input, 'https://example.test/live/index.m3u8', url => 'local:' + url);
  assert.equal(output, '#EXTM3U\nlocal:https://example.test/live/segment.ts\nlocal:https://example.test/next.m3u8');
});
test('limits the number of registered resources', () => {
  const record = {};
  for (let i = 0; i < 257; i++) hls.register(record, 'https://example.test/' + i + '.ts');
  assert.equal(record.resourceOrder.length, 256);
  assert.equal(Object.keys(record.resources).length, 256);
});
