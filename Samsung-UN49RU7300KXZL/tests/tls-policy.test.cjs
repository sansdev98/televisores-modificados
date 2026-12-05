const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/service/tizen-service.js'),'utf8');

test('service does not disable certificate verification globally or per request',()=>{
  assert.doesNotMatch(source,/NODE_TLS_REJECT_UNAUTHORIZED\s*=\s*["']0["']/);
  assert.doesNotMatch(source,/rejectUnauthorized\s*[:=]\s*(?:!1|false|0)\b/);
});
