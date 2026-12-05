const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const url=require('node:url');
const source=fs.readFileSync(path.join(__dirname,'../src/service/tizen-service.js'),'utf8');
const start=source.indexOf('function fetchM3u('),end=source.indexOf('var liveResolveCache=',start);
assert(start>=0&&end>start);

function setup(location){
  let httpCalls=0,httpsCalls=0;
  const request=()=>({on(){return this},setTimeout(){return this},abort(){}});
  const context={url,dnsx:{prepare:(opts,cb)=>cb(null,opts)},http:{get(opts,cb){httpCalls++;process.nextTick(()=>cb({statusCode:500}));return request()}},https:{get(opts,cb){httpsCalls++;process.nextTick(()=>cb({statusCode:httpsCalls>6?500:302,headers:{location},resume(){}}));return request()}}};
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);
  return {context,counts:()=>({httpCalls,httpsCalls})};
}
test('rejects a playlist redirect from HTTPS to HTTP',async()=>{
  const {context,counts}=setup('http://unsafe.test/list');
  const error=await new Promise(resolve=>context.fetchM3u('https://safe.test/list',resolve));
  assert(error instanceof Error || (error&&error.message));
  assert.equal(counts().httpCalls,0);
});
test('stops an HTTPS playlist redirect loop',async()=>{
  const {context,counts}=setup('https://safe.test/list');
  const error=await new Promise(resolve=>context.fetchM3u('https://safe.test/list',resolve));
  assert(error instanceof Error || (error&&error.message));
  assert(counts().httpsCalls<=6);
});
test('uses HTTPS for an uppercase HTTPS URL and rejects a downgrade',async()=>{
  const {context,counts}=setup('http://unsafe.test/list');
  const error=await new Promise(resolve=>context.fetchM3u('HTTPS://safe.test/list',resolve));
  assert(error instanceof Error || (error&&error.message));
  assert.equal(counts().httpCalls,0);
  assert.equal(counts().httpsCalls,1);
});
