const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync(require('path').join(__dirname, '../codigo/js/app.js'),'utf8');
const start=code.indexOf('function L(e,t,i){'),end=code.indexOf('function k(e){',start);assert(start>=0&&end>start);
let attempts=0, callbacks=0, launches=0;
function XHR(){this.readyState=0;this.status=0;this.responseText='';this.open=function(){};this.setRequestHeader=function(){};this.send=function(){let self=this;attempts++;setImmediate(()=>{self.readyState=4;if(attempts===1){self.status=0;self.onreadystatechange();self.onerror()}else{self.status=200;self.responseText='{"ok":true}';self.onreadystatechange()}})}}
const ctx={XMLHttpRequest:XHR,p:{timeoutMs:1000,headers:{}},window:{__launchXuperService(){launches++}},setTimeout:fn=>setImmediate(fn)};vm.createContext(ctx);vm.runInContext(code.slice(start,end),ctx);
ctx.L('http://local/ping',(error,result)=>{callbacks++; if(error){console.error('FAIL: error prematuro antes del reintento:',error);process.exitCode=1;return;} try{assert.strictEqual(result.ok,true);assert.strictEqual(attempts,2);assert.strictEqual(launches,1)}catch(e){console.error(e.message);process.exitCode=1}});
setTimeout(()=>{if(callbacks!==1){console.error('FAIL: el callback se ejecutó '+callbacks+' veces');process.exitCode=1}else if(!process.exitCode)console.log('PASS: reintento de arranque y una sola respuesta');},50);
