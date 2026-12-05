const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../src/service/tizen-service.js'),'utf8');
const start=source.indexOf('    var nativeRequire = require;');
const end=source.indexOf('    var modulesCache = {};',start);
assert(start>=0&&end>start);
function load(value){const ctx={require:()=>{if(value instanceof Error)throw value;return value}};vm.createContext(ctx);vm.runInContext(source.slice(start,end),ctx);return Array.from(ctx.trustedCdnHosts)}
test('absent and malformed configuration does not authorize a host',()=>{
  assert.deepEqual(load(new Error('missing')),[]);
  assert.deepEqual(load({hostname:'media.example'}),[]);
  assert.deepEqual(load(['*.example','https://media.example/path','bad host']),[]);
  assert.deepEqual(load(['valid.example','*.invalid.example']),[]);
});
test('only exact valid hostnames from the private configuration are authorized',()=>{
  assert.deepEqual(load(['  MEDIA.EXAMPLE  ','other.example']),['media.example','other.example']);
});
