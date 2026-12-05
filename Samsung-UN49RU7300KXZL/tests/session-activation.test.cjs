const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../src/service/tizen-service.js'), 'utf8');
const start = source.indexOf('function ensureSession(e)');
const end = source.indexOf('function itemFromAsset(', start);
assert(start >= 0 && end > start);
function createContext(respond) {
  const timers = [];
  const calls = [];
  const context = {pendingSession:null,session:{ready:false,userId:'',userToken:'',sn:''}, FINGERPRINT_FIXED:{}, SNTOKEN_SALT:'salt',FIXED_MAC:'mac',HOSTS:['a','b'],crypto,console,trim:v=>String(v||'').trim(),randomHex:n=>'a'.repeat(n*2),setTimeout:fn=>timers.push(fn),call:(name,body,opts,cb)=>{calls.push({name,body});respond(name,cb,calls.length);}};
  context.global = context;
  vm.createContext(context);
  vm.runInContext(source.slice(start,end), context);
  return {context,timers,calls};
}
test('missing token retries once and returns an error', () => {
  const {context,timers,calls} = createContext((name,cb)=>cb(null,{}));
  let error;context.ensureSession(err=>{error=err});
  assert.equal(timers.length,1);timers.shift()();
  assert(error instanceof Error || (error && error.message));
  assert.equal(calls.length,2);assert.equal(context.session.ready,false);
});
test('supplied serial is normalized and activated', () => {
  const {context,calls} = createContext((name,cb)=>cb(null,name==='v3/snToken'?{snToken:'token',sn:'ABCDEF'}:{userId:'user',userToken:'auth'}));
  let result;context.ensureSession((err,session)=>{assert.ifError(err);result=session});
  assert.equal(result.sn,'abcdef');assert.equal(result.ready,true);assert.equal(calls.length,2);
});
test('missing serial is derived and ready sessions do not call network', () => {
  const {context,calls} = createContext((name,cb)=>cb(null,name==='v3/snToken'?{snToken:'token'}:{userId:'user',userToken:'auth'}));
  let result;context.ensureSession((err,session)=>{assert.ifError(err);result=session});
  assert.equal(result.sn,crypto.createHash('md5').update('tokensalt').digest('hex'));
  context.ensureSession(err=>assert.ifError(err));assert.equal(calls.length,2);
});
