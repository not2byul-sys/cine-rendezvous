const test=require('node:test');const assert=require('node:assert');const fs=require('fs');const path=require('path');
const source=require('./lib/index-source.cjs')();
test('QA477 americano and tarte tatin off the menus, café allongé in the club café, parfait renamed',()=>{
  const m=source.match(/const MENU=\{[\s\S]*?\};/)[0].replace(/\/\*[\s\S]*?\*\//g,'');
  assert(!/'americano'|'tarte'/.test(m));assert(m.includes("cbcafe:['allonge','chocchaud','liegeois','cake','croi']"));assert(m.includes("cbsnack:['crokm']"));
  assert(source.includes("parfait:['🍫','파르페 랑데부']"));assert(source.includes("allonge:['☕','카페 알롱제']"));assert(source.includes("k==='allonge'"));});
