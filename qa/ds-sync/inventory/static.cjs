/* 코드 쪽 UI 구조 현황: 부품 계열별 규칙 수·파일 분산·상태 선택자, 같은 역할이 몇 곳에서 따로 구현됐는지 */
const fs=require('fs'),path=require('path'),postcss=require('postcss');const ROOT=require('path').resolve(__dirname,'../../..');
const sources=[];for(const f of ['ui545/tokens/tokens.css','ui545/proto.css','ui545/app.css','ui545/onboarding.css'])sources.push({file:f,css:fs.readFileSync(path.join(ROOT,f),'utf8')});
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');let m,i=0;const re=/<style[^>]*>([\s\S]*?)<\/style>/g;while((m=re.exec(html)))sources.push({file:'index.html<style#'+(++i)+'>',css:m[1]});
/* JS가 실행 중 넣는 스타일 문자열은 제외(정적 분석 한계) */
const fam=c=>{if(/^vc-/.test(c))return 'vc-'+c.split('-')[1];if(/^iv2?-/.test(c))return 'iv';if(/^en-/.test(c))return 'en';if(/^qa\d+/.test(c))return 'qa(번호)';if(/^ui545/.test(c))return 'ui545';return c.length<=3?'짧은 이름('+c+')':c.split('-')[0]};
const F={},stateRe=/:(hover|active|focus-visible|focus|disabled|checked)|\[(aria-(?:pressed|selected|current|disabled|expanded|checked)|disabled|data-state|data-active|open)[^\]]*\]|\.(on|active|selected|sel|is-[a-z]+|disabled|locked|done|cur)\b/g;
const roles={button:/(^|[\s>+~,(])button\b|\.btn\b|\.p\b|\.primary\b|\.secondary\b|\.sec\b|\[role=button\]/,input:/(^|[\s>+~,(])(input|textarea|select)\b/,modal:/\.vc-modal\b|#pn\b|\.pbox\b|dialog\b|\.qa134\b/,tab:/tab|\.iv-tabs/,toast:/#toast|\.vc-toast/,card:/card|tile|\.iv-item/};
const R={};let rules=0;const btnDecl={};
for(const s of sources){let root;try{root=postcss.parse(s.css)}catch(e){continue}
 root.walkRules(r=>{if(r.parent&&r.parent.type==='atrule'&&/keyframes/.test(r.parent.name))return;rules++;
  const props=new Set();r.walkDecls(d=>props.add(d.prop));
  for(const sel of r.selectors||[]){
   const classes=[...sel.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map(x=>x[1]);const ids=[...sel.matchAll(/#([a-zA-Z_][\w-]*)/g)].map(x=>x[1]);
   const keys=new Set([...classes.map(fam),...ids.map(x=>'#'+x)]);
   const st=[...sel.matchAll(stateRe)].map(x=>x[1]?':'+x[1]:x[2]?'['+x[2]+']':'.'+x[3]);
   for(const k of keys){const o=F[k]=F[k]||{sel:0,files:new Set(),states:{},important:0};o.sel++;o.files.add(s.file.replace(/#\d+>/,'>'));st.forEach(x=>o.states[x]=(o.states[x]||0)+1)}
   for(const [role,rx] of Object.entries(roles))if(rx.test(sel)){const o=R[role]=R[role]||{sel:0,files:new Set(),blocks:new Set(),height:new Set(),radius:new Set(),font:new Set(),pad:new Set()};o.sel++;o.files.add(s.file.replace(/#\d+>/,'>'));o.blocks.add(s.file);
    r.walkDecls(d=>{const v=d.value.replace(/\s*!important/,'').trim();if(d.prop==='height'||d.prop==='min-height')o.height.add(v);if(d.prop==='border-radius')o.radius.add(v);if(d.prop==='font'||d.prop==='font-size')o.font.add(v);if(d.prop==='padding')o.pad.add(v)})}
  }
  r.walkDecls(d=>{if(d.important){for(const sel of r.selectors||[]){for(const c of [...sel.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map(x=>fam(x[1]))){if(F[c])F[c].important++}}}})
 })}
const famOut=Object.entries(F).filter(([k])=>!k.startsWith('#')).map(([k,o])=>({family:k,selectors:o.sel,files:[...o.files],important:o.important,states:o.states})).sort((a,b)=>b.selectors-a.selectors);
const idOut=Object.entries(F).filter(([k])=>k.startsWith('#')).map(([k,o])=>({id:k,selectors:o.sel,files:o.files.size,states:o.states})).sort((a,b)=>b.selectors-a.selectors).slice(0,40);
const roleOut=Object.fromEntries(Object.entries(R).map(([k,o])=>[k,{selectors:o.sel,files:[...o.files],styleBlocks:o.blocks.size,heights:[...o.height].slice(0,60),heightCount:o.height.size,radiusCount:o.radius.size,radii:[...o.radius].slice(0,60),fontCount:o.font.size,fonts:[...o.font].slice(0,80),paddingCount:o.pad.size}]));
fs.writeFileSync(require('path').join(__dirname,'static.json'),JSON.stringify({rules,families:famOut,ids:idOut,roles:roleOut},null,1));
console.log('rules',rules,'families',famOut.length);console.log(famOut.slice(0,28).map(f=>f.family+' '+f.selectors+' files'+f.files.length+' !'+f.important+' st:'+Object.keys(f.states).join('')).join('\n'));
for(const [k,o] of Object.entries(roleOut))console.log(k,o.selectors,'blocks',o.styleBlocks,'heights',o.heightCount,'radii',o.radiusCount,'fonts',o.fontCount,'pads',o.paddingCount);
