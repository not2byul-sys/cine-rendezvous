'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ctx=vm.createContext({NPCS:[],CLUBN:[],zoneOf:(x,z,lvl)=>lvl===1?'L1':x>10?'B':'L0'});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../qa11-navigation.js'),'utf8'),ctx);
const tests=[
 ['clear distant',[-1,1,1,1,0,0],true],
 ['cross peer',[-1,0,1,0,0,0],false],
 ['approach',[-1,0,-.4,0,0,0],false],
 ['exact gap',[-1,.55,1,.55,0,0],true],
 ['escape overlap',[.39,0,.44,0,0,0],true],
 ['worsen overlap',[.39,0,.3,0,0,0],false],
 ['escape through peer',[.39,0,-.9,0,0,0],false],
 ['overlap stationary',[.39,0,.39,0,0,0],false],
 ['stationary clear',[1,0,1,0,0,0],true]
];
for(const [name,args,expected] of tests)test(name,()=>assert.equal(ctx.qa11NpcSegmentClear(...args),expected));
const actor=(x,z,lvl=0,props={})=>({position:{x,z},visible:true,userData:{npc:true,lvl,...props}});
test('only visible standing local NPC on same floor and zone constrains motion',()=>{
 const c=actor(-1,0),peer=actor(0,0);
 ctx.NPCS=[c,peer];ctx.CLUBN=[];
 assert.equal(ctx.qa11NpcPeerClear(c,1,0,'L0',0),false);
 for(const props of [{seat:{}},{sitAnim:{}},{counterStaff:true},{remote:true},{lvl:1}]){
  ctx.NPCS=[c,actor(0,0,0,props)];assert.equal(ctx.qa11NpcPeerClear(c,1,0,'L0',0),true);
 }
 peer.visible=false;ctx.NPCS=[c,peer];assert.equal(ctx.qa11NpcPeerClear(c,1,0,'L0',0),true);
});
test('club NPCs participate in spacing',()=>{
 const c=actor(11,0),p=actor(12,0);ctx.NPCS=[];ctx.CLUBN=[c,p];
 assert.equal(ctx.qa11NpcPeerClear(c,13,0,'B',0),false);
});
