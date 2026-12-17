'use strict';
const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=require('./lib/index-source.cjs')(),pan=read('ui545/panels.js');
function cut(s,a,b){const x=s.indexOf(a),y=s.indexOf(b,x+1);assert.ok(x>=0&&y>x,a);return s.slice(x,y)}
const stow=cut(html,'function qa363Stow(w,done)','function showPunch(tk)');
for(const mode of ['finish','cancel','timeout','reduced','no-animation','throw']){
 test('ticket stow settles exactly once: '+mode,()=>{
  let count=0,timer;const anim={},w={getBoundingClientRect:()=>({left:0,top:0,width:10,height:10}),animate:()=>{if(mode==='throw')throw Error('interrupted');return anim}};
  if(mode==='no-animation')delete w.animate;
  const fn=vm.runInNewContext(stow+'\nqa363Stow',{document:{querySelector:()=>null},innerWidth:390,innerHeight:844,matchMedia:()=>({matches:mode==='reduced'}),setTimeout:f=>{timer=f;return 1},clearTimeout:()=>{}});
  fn(w,()=>count++);
  if(mode==='finish'){anim.onfinish();anim.oncancel();timer()}
  if(mode==='cancel'){anim.oncancel();anim.onfinish();timer()}
  if(mode==='timeout'){timer();anim.onfinish()}
  assert.equal(count,1);
 });
}
test('review entry is disabled before reading or writing any data',async()=>{
 const rev=cut(pan,'async function openReviews(f,back,personal)','U.openReviews=');
 const f=vm.runInNewContext(rev+'\nopenReviews',{window:{CINE_REVIEWS_VISIBLE:false}});
 assert.equal(await f({id:'test'}),false);
});
test('file film ending contains only return to lobby, no rating UI',()=>{
 const end=cut(pan,'function showFilmEnd(f)','U.showFilmEnd=');
 let cfg;const E=(tag,cls,t)=>({tag,cls,text:t,children:[],append(...nodes){this.children.push(...nodes)}});
 const f=vm.runInNewContext(end+'\nshowFilmEnd',{E,modal:{open:o=>{cfg=o;return null}},okUrl:()=>false,safe:()=>{},window:{}});
 f({title:'앨리스의 저녁',credit:'SEOIN LEE',info:{},hallId:1});
 assert.equal(cfg.buttons.length,1);assert.equal(cfg.buttons[0].label,'로비로 돌아가기');
 assert.doesNotMatch(JSON.stringify(cfg.content),/별점|평가|감상평/);
});
