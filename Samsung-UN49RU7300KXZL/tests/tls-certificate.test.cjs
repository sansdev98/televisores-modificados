const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const https=require('node:https');
const url=require('node:url');
const {spawnSync}=require('node:child_process');

const python=process.env.XUPER_TLS_PYTHON||'python3';
const available=spawnSync(python,['-c','import cryptography'],{stdio:'ignore'}).status===0;
test('media TLS accepts trusted origin and rejects untrusted or mismatched certificates', {skip:available?false:'Python cryptography is required; set XUPER_TLS_PYTHON'}, async()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'xuper-tls-test-'));
  let server;
  try {
    const generated=spawnSync(python,[path.join(__dirname,'tls-test-cert.py'),dir],{encoding:'utf8'});
    assert.equal(generated.status,0,generated.stderr);
    const cert=fs.readFileSync(path.join(dir,'cert.pem'));
    server=https.createServer({key:fs.readFileSync(path.join(dir,'key.pem')),cert},(req,res)=>res.end('ok'));
    await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
    const port=server.address().port;
    const source=fs.readFileSync(path.join(__dirname,'../src/service/tizen-service.js'),'utf8');
    const start=source.indexOf('function mediaRequestResolvedAddress('),end=source.indexOf('function sourceLength(',start);
    assert(start>=0&&end>start);
    const context={urlmod:url,dnsx:{cached:()=>null,dial:(host,ips)=>ips[0]},isCacheFlyIp:()=>false,trustedCdnHosts:[],httpsAgent:false,httpAgent:false};
    vm.createContext(context);vm.runInContext(source.slice(start,end),context);
    const options=context.mediaRequest({url:`https://good.test:${port}/`,headers:{}},'GET',{},'127.0.0.1').options;
    const request=opts=>new Promise(resolve=>{const req=https.request(opts,res=>{res.resume();res.on('end',()=>resolve({status:res.statusCode}))});req.on('error',error=>resolve({error}));req.end()});
    assert.equal((await request({...options,ca:cert})).status,200);
    assert.equal((await request(options)).error.code,'DEPTH_ZERO_SELF_SIGNED_CERT');
    assert.equal((await request({...options,ca:cert,servername:'wrong.test'})).error.code,'ERR_TLS_CERT_ALTNAME_INVALID');
    context.trustedCdnHosts=['edge.swzablvpm.example'];
    context.isCacheFlyIp=()=>true;
    const cdn=context.mediaRequest({url:'http://edge.swzablvpm.example:80/',headers:{}},'GET',{},'127.0.0.1').options;
    assert.equal(cdn.servername,'cachefly.net');
    assert.equal((await request({...cdn,port,ca:cert})).status,200);
    assert.equal((await request({...cdn,port})).error.code,'DEPTH_ZERO_SELF_SIGNED_CERT');
    assert.equal((await request({...cdn,port,ca:cert,servername:'wrong.test'})).error.code,'ERR_TLS_CERT_ALTNAME_INVALID');
    const cdnHttps=context.mediaRequest({url:'https://edge.swzablvpm.example/',headers:{}},'GET',{},'127.0.0.1').options;
    assert.equal(cdnHttps.servername,'cachefly.net');
    assert.equal((await request({...cdnHttps,port,ca:cert})).status,200);
    assert.equal((await request({...cdnHttps,port})).error.code,'DEPTH_ZERO_SELF_SIGNED_CERT');
    const previous=process.env.NODE_TLS_REJECT_UNAUTHORIZED;
    try {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED='0';
      assert.equal((await request(options)).error.code,'DEPTH_ZERO_SELF_SIGNED_CERT');
    } finally {
      if(previous===undefined)delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
      else process.env.NODE_TLS_REJECT_UNAUTHORIZED=previous;
    }
  } finally {
    if(server)await new Promise(resolve=>server.close(resolve));
    for(const name of ['key.pem','cert.pem']){
      const file=path.join(dir,name);
      if(fs.existsSync(file))fs.unlinkSync(file);
    }
    fs.rmdirSync(dir);
  }
});
