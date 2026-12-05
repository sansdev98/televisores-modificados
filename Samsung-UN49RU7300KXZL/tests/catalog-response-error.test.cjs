const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const source=fs.readFileSync(path.join(__dirname,'../src/js/app.js'),'utf8');
const start=source.indexOf('function catalogResponseError(');
const end=source.indexOf('function A()',start);
const context={};
if(start>=0&&end>start){vm.createContext(context);vm.runInContext(source.slice(start,end),context)}

test('ignores absent and non-object responses',()=>{
  assert.equal(context.catalogResponseError(null),'');
  assert.equal(context.catalogResponseError('error'),'');
  assert.equal(context.catalogResponseError({}),'');
});

test('preserves alternate response codes and messages',()=>{
  assert.equal(context.catalogResponseError({returnCode:401,errorMessage:'Denied'}),'401: Denied');
  assert.equal(context.catalogResponseError({code:'E',message:'Failure'}),'E: Failure');
  assert.equal(context.catalogResponseError({errorCode:4,msg:'Problem'}),'4: Problem');
  assert.equal(context.catalogResponseError({code:123}),'123: La API rechazó la petición');
  assert.equal(context.catalogResponseError({message:'Only message'}),'Only message');
});
