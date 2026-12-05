const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '../src/service/tizen-service.js'), 'utf8');
const item = src.indexOf('function itemFromAsset(');
const helpers = src.indexOf('function assetIsSeries(');
const start = helpers >= 0 && helpers < item ? helpers : item;
const end = src.indexOf('var treeCache=', item);
assert(start >= 0 && end > item);
const context = {trim:v=>v == null ? '' : String(v).trim(),text:v=>v == null ? '' : String(v),genresOf:e=>e.genres || '',imageOf:(e,k)=>e[k] || ''};
vm.createContext(context); vm.runInContext(src.slice(start,end),context);
function plain(value){return JSON.parse(JSON.stringify(value));}
test('rejects missing identifiers',()=>{assert.equal(context.itemFromAsset(null,'',null),null);assert.equal(context.itemFromAsset({contentId:' '},'',null),null)});
test('maps a movie with empty optional fields',()=>{
 const item=plain(context.itemFromAsset({contentId:' 42 ',name:'Film'},'',null));
 assert.equal(item.id,'42');assert.equal(item.kind,'película');assert.equal(item.type,'movie');assert.equal(item.score,'—');assert.equal(item.year,'—');assert.equal(item.volumeCount,0);assert.equal(item.updateCount,0);
});
test('preserves series, metadata, image and count fallbacks',()=>{
 const item=plain(context.itemFromAsset({contentId:'7',title:'Series',programType:'series',releaseDate:'2025-01-02',volumnCount:'3',updateCount:'2',score:0,poster:'poster',stage:'stage',genres:'drama'},'tv',null));
 assert.equal(item.kind,'serie');assert.equal(item.type,'teleplay');assert.equal(item.year,'2025');assert.equal(item.score,'0');assert.equal(item.poster,'poster');assert.equal(item.landscape,'poster');assert.equal(item.backdrop,'stage');assert.equal(item.volumeCount,3);assert.equal(item.updateCount,2);assert.equal(item.category,'tv');
});
test('supports alternate volume count and an explicit kind',()=>{
 const item=plain(context.itemFromAsset({contentId:'9',volumeCount:'4',moreAudio:0,moreSubtitle:1},'','custom'));
 assert.equal(item.volumeCount,4);assert.equal(item.kind,'custom');assert.equal(item.moreAudio,0);assert.equal(item.moreSubtitle,1);
});
