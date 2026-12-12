// First-visit gift arrives 1.2 s after the lobby is ready. Exercise both orders.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const start = html.indexOf("(function(){const K='aic.tipAvatar'");
const tip = html.slice(start,html.indexOf('/* QA245:',start));
function lobby(given=false) {
  const storage = new Map(given ? [['aic.openchoc','{}']] : []);
  const nodes = new Map(), callbacks=[];
  const anchor={offsetParent:{},getBoundingClientRect:()=>({left:180,width:48,top:564}),addEventListener(){}};
  let covered=false;
  const document={
    documentElement:{classList:{contains:k=>k==='ui545-cover'&&covered}},
    getElementById:id=>nodes.get(id), querySelectorAll:()=>[anchor],
    createElement:()=>({style:{},offsetWidth:178,append(){},classList:{add(){},remove(){}}}),
    head:{appendChild(){}},body:{appendChild:e=>nodes.set(e.id,e)}
  };
  vm.runInNewContext(tip,{document,me:{},window:{UI545:{}},performance,innerWidth:320,
    requestAnimationFrame:f=>callbacks.push(f),
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}});
  return {storage,nodes,cover:v=>{covered=v},tick:()=>callbacks.splice(0).forEach(f=>f())};
}
test('first gift, welcome and bag precede the avatar hint, even with a delayed reward',()=>{
  const {storage,nodes,cover,tick}=lobby();
  tick();
  assert.equal(storage.has('aic.tipAvatar'),false);
  storage.set('aic.openchoc','{}');
  nodes.set('vc-first-gift',{});
  tick();
  assert.equal(nodes.has('qa244tip'),false);
  nodes.delete('vc-first-gift');
  cover(true);
  tick();
  assert.equal(storage.has('aic.tipAvatar'),false);
  cover(false);
  tick();
  assert.equal(nodes.has('qa244tip'),true);
  assert.equal(storage.get('aic.tipAvatar'),'1');
});
test('a returning visitor with a gift can see the hint without waiting for a second gift',()=>{
  const {nodes}=lobby(true);
  assert.equal(nodes.has('qa244tip'),true);
});
