const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const source=fs.readFileSync(path.join(__dirname,'../src/js/app.js'),'utf8');
const start=source.indexOf('function groupCatalogSeasons(');
const end=source.indexOf('function M(',start);
const context={k:item=>item.group||null,o:title=>title.toLowerCase()};
if(start>=0&&end>start){vm.createContext(context);vm.runInContext(source.slice(start,end),context)}
const plain=value=>JSON.parse(JSON.stringify(value));

test('preserves standalone and single-season items',()=>{
  const items=[{id:'film'},{id:'solo',group:{title:'Solo',number:1}}];
  assert.deepEqual(plain(context.groupCatalogSeasons(items)),items);
});

test('groups seasons in number order and combines categories',()=>{
  const items=[{id:'s2',category:'drama',group:{title:'Show',number:2}},{id:'s1',category:'action,drama',group:{title:'show',number:1}}];
  const groups=plain(context.groupCatalogSeasons(items));
  assert.equal(groups.length,1);
  assert.equal(groups[0].id,'s1');
  assert.equal(groups[0].title,'Show');
  assert.deepEqual(groups[0].seasons.map(x=>x.id),['s1','s2']);
  assert.equal(groups[0].category,'action,drama');
  assert.equal(groups[0]._seriesGroup,true);
});
