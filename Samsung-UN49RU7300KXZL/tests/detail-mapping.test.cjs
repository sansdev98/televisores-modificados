const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/service/tizen-service.js'),'utf8');
const target=src.indexOf('function detail('),helpers=src.indexOf('function detailEpisodes(');
const start=helpers>=0&&helpers<target?helpers:target,end=src.indexOf('function slbBean(',target);
assert(start>=0&&end>target);
function create(response,cache){
 const calls=[];const c={itemCache:cache||{},FIXED_MAC:'mac',trim:v=>v==null?'':String(v).trim(),text:v=>v==null?'':String(v),ensureSession:cb=>cb(null),call:(name,body,cb)=>{calls.push(name);cb(response instanceof Error?response:null,response instanceof Error?null:response)},itemFromAsset:(asset,category)=>({id:String(asset.contentId),category:category||'',row:''}),remember:item=>{c.itemCache[item.id]=item}};
 vm.createContext(c);vm.runInContext(src.slice(start,end),c);return {c,calls};
}
test('rejects an empty identifier',()=>{const {c,calls}=create({});let error;c.detail(' ',e=>error=e);assert(error);assert.equal(calls.length,0)});
test('uses a cached item when the portal reports a missing item',()=>{const error=new Error('missing');error.portalCode='portal100006';const cached={id:'42',category:'tv'};const {c}=create(error,{'42':cached});let value;c.detail('42',(err,result)=>{assert.ifError(err);value=result});assert.equal(value.item,cached);assert.equal(value.episodes.length,0)});
test('maps episodes and seasons while keeping cached classification',()=>{const response={assetData:{contentId:'42',simpleProgramList:[{contentId:'1',name:'Episode',duration:20},{contentId:'2',name:'Second',seriesNumber:8}],sameSeasonSeriesList:[{contentId:'10',seasonNumber:1}]}};const {c}=create(response,{'42':{id:'42',row:'Featured',category:'tv'}});let value;c.detail('42',(err,result)=>{assert.ifError(err);value=result});assert.equal(value.item.row,'Featured');assert.equal(value.item.category,'tv');assert.equal(value.episodes.length,2);assert.equal(value.episodes[0].number,1);assert.equal(value.episodes[1].number,8);assert.equal(value.seasons[0].id,'10');});
test('returns an error when no asset or cached item is available',()=>{const {c}=create({});let error;c.detail('42',err=>error=err);assert(error)});
test('returns a session error before calling the portal',()=>{const {c,calls}=create({});c.ensureSession=cb=>cb(new Error('session failed'));let error;c.detail('42',err=>error=err);assert.equal(error.message,'session failed');assert.equal(calls.length,0)});
test('ignores null episodes and empty season identifiers',()=>{const {c}=create({assetData:{contentId:'42',simpleProgramList:[null,{contentId:'1',name:'Episode'}],sameSeasonSeriesList:[null,{contentId:' '},{contentId:'10',seasonNumber:2}]}});let value;c.detail('42',(err,result)=>{assert.ifError(err);value=result});assert.equal(value.episodes.length,1);assert.equal(value.episodes[0].number,2);assert.equal(value.seasons.length,1);assert.equal(value.seasons[0].id,'10')});
