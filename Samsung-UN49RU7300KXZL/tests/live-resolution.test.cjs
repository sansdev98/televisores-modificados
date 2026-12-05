const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '../src/service/tizen-service.js'), 'utf8');
const target = src.indexOf('function resolveLive(');
const helpers = src.indexOf('function selectLicensedLiveAddress(');
const start = helpers >= 0 && helpers < target ? helpers : target;
const end = src.indexOf('module.exports=', target);
assert(start >= 0 && end > target);
function contextFor(responses){
 const calls=[];
 const c={liveResolveCache:{},LIVE_RESOLVE_CACHE_MS:30000,Date,Math,Error,setTimeout:fn=>fn(),ensureSession:cb=>cb(null),slbBean:()=>({}),bareHost:s=>s,signO3:()=> 'signed',text:s=>String(s||''),call:(name,body,cb)=>{calls.push(name); const r=responses.shift();cb(r instanceof Error?r:null,r instanceof Error?null:r)}};
 vm.createContext(c);vm.runInContext(src.slice(start,end),c);return {c,calls};
}
test('cached live stream avoids network calls',()=>{
 const {c,calls}=contextFor([]);const stream={url:'cached'};c.liveResolveCache.abc={at:Date.now(),stream};let out;c.resolveLive('abc',(e,v)=>{assert.ifError(e);out=v});assert.equal(out,stream);assert.equal(calls.length,0);
});
test('missing license reports an error',()=>{
 const {c,calls}=contextFor([{liveAddressList:[{playCode:'abc'}]}]);let error;c.resolveLive('abc',e=>error=e);assert(error);assert.match(error.message,/licencia/);assert.equal(calls.length,1);
});
test('missing live CDN reports an error',()=>{
 const {c,calls}=contextFor([{liveAddressList:[{playCode:'abc',license:'L'}]},{cdn_list:[]}]);let error;c.resolveLive('abc',e=>error=e);assert(error);assert.match(error.message,/CDN/);assert.equal(calls.length,2);
});
test('selects a licensed channel and live CDN then caches the result',()=>{
 const {c,calls}=contextFor([{name:'Channel',liveAddressList:[{playCode:'bad'},{playCode:'good',license:'L'}]},{cdn_list:[{tag:'live',main_addr:'cdn.test',url_list:[{sign_type:'cfl',url:'https://auth.test/?token=0123456789abcdef0123456789abcdef'}]}]}]);let result;c.resolveLive('abc',(e,v)=>{assert.ifError(e);result=v});
 assert.equal(result.url,'http://cdn.test/live/good.m3u8');assert.equal(result.headers['Content-License'],'L');assert.equal(result.name,'Channel');assert.equal(calls.length,2);assert.equal(c.liveResolveCache.abc.stream,result);
});
test('session errors are returned without requesting a stream',()=>{
 const {c,calls}=contextFor([]);c.ensureSession=cb=>cb(new Error('session unavailable'));let error;c.resolveLive('abc',e=>error=e);assert.equal(error.message,'session unavailable');assert.equal(calls.length,0);
});
test('playback request errors are returned',()=>{
 const {c,calls}=contextFor([new Error('playback failed')]);let error;c.resolveLive('abc',e=>error=e);assert.equal(error.message,'playback failed');assert.equal(calls.length,1);
});
test('CDN request errors are returned',()=>{
 const {c,calls}=contextFor([{liveAddressList:[{playCode:'abc',license:'L'}]},new Error('CDN failed')]);let error;c.resolveLive('abc',e=>error=e);assert.equal(error.message,'CDN failed');assert.equal(calls.length,2);
});
