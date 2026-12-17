/* Shared furniture-aware navigation; loaded after the scene and its colliders. */
function qa11Route(c,x,z,zone){
 if(!OBS)obsBuild();
 const level=c.userData.lvl,origin={x:c.position.x,z:c.position.z},goal={x,z};
 const inBounds=p=>{const b=bounds(zone,p.x,p.z);return !!b&&zoneOf(p.x,p.z,level)===zone&&p.x>=b[0]&&p.x<=b[1]&&p.z>=b[2]&&p.z<=b[3]},free=p=>inBounds(p)&&!blocked(p.x,p.z,level);
 if(!free(goal))return null;
 const rectangles=OBS.filter(r=>r[4]===level),solid=r=>r[5]||r;
 const hits=(a,b,r)=>{let lo=0,hi=1;for(const [at,delta,min,max] of [[a.x,b.x-a.x,r[0]+1e-6,r[1]-1e-6],[a.z,b.z-a.z,r[2]+1e-6,r[3]-1e-6]]){if(Math.abs(delta)<1e-9){if(at<=min||at>=max)return false;continue}let t0=(min-at)/delta,t1=(max-at)/delta;if(t0>t1)[t0,t1]=[t1,t0];lo=Math.max(lo,t0);hi=Math.min(hi,t1);if(lo>=hi)return false}return hi>0&&lo<1};
 const clear=(a,b,raw=false)=>{if(rectangles.some(r=>hits(a,b,raw?solid(r):r)))return false;const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.16));for(let k=1;k<=n;k++)if(!inBounds({x:a.x+(b.x-a.x)*k/n,z:a.z+(b.z-a.z)*k/n}))return false;return true};
 let start=origin,prefix=[];
 if(!free(origin)){
  /* A standing avatar can overlap the safety padding around its chair.
     Escape only through empty physical space, never through the furniture. */
  /* 212(12/15 서인님 「일어나 걸을 때 순간이동」): 소파 앞 발 자리가 소파 몸체 상자 가장자리 안에 걸리면 길을 못 찾아 1.5초 뒤 빈자리로 순간이동하던 문제 — 지금 서 있는 상자만 빼고(앞으로 빠져나오는 길) 다른 가구는 그대로 피함 */
  const inside=rectangles.filter(r=>{const b=solid(r);return origin.x>b[0]&&origin.x<b[1]&&origin.z>b[2]&&origin.z<b[3]});
  /* 가구 깊숙이(가장자리에서 0.2m 넘게) 들어가 있으면 기존처럼 길 없음 — 앞 가장자리에 발끝만 걸친 경우만 빠져나옴 */if(inside.some(r=>{const b=solid(r);return Math.min(origin.x-b[0],b[1]-origin.x,origin.z-b[2],b[3]-origin.z)>.2}))return null;
  const clearEsc=(a,b)=>{if(rectangles.some(r=>!inside.includes(r)&&hits(a,b,solid(r))))return false;const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.16));for(let k=1;k<=n;k++)if(!inBounds({x:a.x+(b.x-a.x)*k/n,z:a.z+(b.z-a.z)*k/n}))return false;return true};
  let escape=null;for(const radius of (inside.length?[.15,.3,.45,.65,.9,1.2]:[.15,.3,.45,.65])){const options=[];for(let k=0;k<32;k++){const angle=k*Math.PI/16,p={x:origin.x+Math.sin(angle)*radius,z:origin.z+Math.cos(angle)*radius};if(free(p)&&(inside.length?clearEsc(origin,p):clear(origin,p,true)))options.push(p)}if(options.length){options.sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z));escape=options[0];break}}
  if(!escape)return null;start=escape;prefix=[escape];
 }
 if(clear(start,goal))return prefix.concat([goal]);
 const search=(step,limit)=>{
  const nodes=new Map(),open=[],push=n=>{open.push(n);let i=open.length-1;while(i){const p=(i-1)>>1;if(open[p].f<=n.f)break;open[i]=open[p];i=p}open[i]=n},pop=()=>{const root=open[0],last=open.pop();if(open.length){let i=0;while(i*2+1<open.length){let k=i*2+1;if(k+1<open.length&&open[k+1].f<open[k].f)k++;if(open[k].f>=last.f)break;open[i]=open[k];i=k}open[i]=last}return root};
  const root={i:0,j:0,p:start,g:0,f:Math.hypot(x-start.x,z-start.z),parent:null};nodes.set('0,0',root);push(root);let end=null,visited=0;
  while(open.length&&visited++<limit){const n=pop();if(n.closed)continue;n.closed=true;if(Math.hypot(n.p.x-x,n.p.z-z)<step*1.8&&clear(n.p,goal)){end=n;break}
   for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const i=n.i+di,j=n.j+dj,key=i+','+j,p={x:start.x+i*step,z:start.z+j*step};if(!free(p)||!clear(n.p,p))continue;const old=nodes.get(key),g=n.g+step*Math.hypot(di,dj);if(old&&old.g<=g)continue;const next={i,j,p,g,f:g+Math.hypot(x-p.x,z-p.z),parent:n};nodes.set(key,next);push(next)}}
  if(!end)return null;const path=[goal];for(let n=end;n.parent;n=n.parent)path.unshift(n.p);const out=[];let anchor=start;while(path.length){let k=path.length-1;while(k>0&&!clear(anchor,path[k]))k--;anchor=path[k];out.push(anchor);path.splice(0,k+1)}return prefix.concat(out);
 };
 return search(.22,18000)||search(.12,32000);
}

function qa11Destination(c,x,z,zone,nearest=false){
 const direct=qa11Route(c,x,z,zone);if(direct||!nearest)return direct;
 /* An occupied destination resolves to the nearest reachable edge. */
 const options=[];for(const radius of [.35,.7,1.1,1.5,2,2.8])for(let k=0;k<24;k++){const angle=k*Math.PI/12,p={x:x+Math.sin(angle)*radius,z:z+Math.cos(angle)*radius};if(zoneOf(p.x,p.z,c.userData.lvl)===zone&&!blocked(p.x,p.z,c.userData.lvl))options.push({...p,cost:radius*4+Math.hypot(c.position.x-p.x,c.position.z-p.z)*.03})}
 options.sort((a,b)=>a.cost-b.cost);for(const p of options.slice(0,16)){const route=qa11Route(c,p.x,p.z,zone);if(route)return route}return null;
}

function qa11Retry(c){const u=c.userData,n=u.navRequest;if(!n||curZone(c)!==n.zone||n.retries>=3)return false;OBS=null;n.retries++;const path=qa11Destination(c,n.x,n.z,n.zone,n.nearest);if(!path?.length)return false;u.path=path;return true}

/* Standing up may leave the occupied chair, but must not step into its table. */
/* 84 재수정: 좌석이 속한 배치 가구 id(좌석 메시가 그 가구의 오브젝트 아래에 있을 때만 — 모르면 null = 자기 가구 예외 없음) */
function qa84SeatItem(sp){if(sp._it84!==undefined)return sp._it84;let id=null;try{const m=(typeof spotMeshes!=='undefined'?spotMeshes:[]).find(x=>x.userData.spot===sp);if(m&&typeof LAYI!=='undefined'){const it=LAYI.find(it=>!it.del&&it.objs.some(e=>{for(let x=m;x;x=x.parent)if(x===e.o)return true;return false}));if(it)id=it.id}}catch(e){}sp._it84=id;return id}
function qa11SeatExit(c,sp){
 if(!OBS)obsBuild();const sid=qa84SeatItem(sp),level=c.userData.lvl,origin={x:sp.x,z:sp.z},rects=OBS.filter(r=>{const b=r[5]||r;if(r[4]!==level)return false;if(sp.x>=b[0]&&sp.x<=b[1]&&sp.z>=b[2]&&sp.z<=b[3])return false;/* 84(GPT 7697674925 (나)): 좌석 점이 충돌 패딩 안이고 그 사각형 중심이 좌석 뒤쪽이면 앉은 가구 자신의 몸체(둥근 섬형 소파 등) — 앞쪽 테이블은 그대로 막음. 84 재수정(GPT 7699907603): 같은 배치 가구(좌석이 속한 가구)의 사각형일 때만 — 뒤쪽 다른 가구(소파 뒤 커피 테이블 등)는 그대로 막음 */if(sid&&r[6]===sid&&sp.x>=r[0]&&sp.x<=r[1]&&sp.z>=r[2]&&sp.z<=r[3]&&((r[0]+r[1])/2-sp.x)*Math.sin(sp.rot||0)+((r[2]+r[3])/2-sp.z)*Math.cos(sp.rot||0)<0)return false;return true});
 /* 12/12 서인님(앉고 설 때 크기가 달라 보임): 옆으로 0.8m 비켜 서면 카메라와의 거리가 바뀌어 커 보였다 → 앉기 전 섰던 자리(의자 앞 발 위치)를 먼저, 막혀 있을 때만 옆 · 뒤로 */
 const sc=(c.scale&&c.scale.x)||1,foot=Math.max(0,(sp.seatFront==null?.26:sp.seatFront)-.30*sc)+.385*sc;
 const tries=[[foot,0]];for(const radius of [.8,1,1.3,1.6])for(const turn of [Math.PI/2,-Math.PI/2,0,Math.PI,.45,-.45,2.3,-2.3])tries.push([radius,turn]);
 /* 84(12/14 피클 7695868980): 설계 발 자리는 좌석 자신의 가구 사각형을 빼고 판정(전역 blocked 는 그 사각형까지 막아 29석이 0.8~0.9m 옆으로 섰음) — 다른 가구는 그대로 막음 */
 const own=(x,z,m=.15)=>rects.some(r=>x>r[0]-m&&x<r[1]+m&&z>r[2]-m&&z<r[3]+m)/* 다른 가구와는 0.15m 여유 — 테이블 · 벽이 바로 앞이면 기존처럼 옆 · 뒤로 */;
 for(const [radius,turn] of tries){const angle=sp.rot+turn,x=sp.x+Math.sin(angle)*radius,z=sp.z+Math.cos(angle)*radius,b=bounds(sp.zone,x,z);
  if(!b||zoneOf(x,z,level)!==sp.zone||x<b[0]||x>b[1]||z<b[2]||z>b[3]||(radius===foot&&turn===0?own(x,z):blocked(x,z,level)))continue;
  const steps=Math.ceil(radius/.04);let clear=true;for(let k=1;k<=steps&&clear;k++){const px=origin.x+(x-origin.x)*k/steps,pz=origin.z+(z-origin.z)*k/steps;if(rects.some(r=>px>r[0]&&px<r[1]&&pz>r[2]&&pz<r[3]))clear=false}
  if(clear){c.position.x=x;c.position.z=z;return true}
 }
 /* QA252: 앞이 막혀도 가구 안에 갇히지 않게 — 실제 가구를 통과하지 않는 가장 가까운 빈 바닥으로 */
 for(const radius of [.9,1.2,1.5,1.9,2.4])for(let k=0;k<24;k++){const angle=sp.rot+k*Math.PI/12,x=sp.x+Math.sin(angle)*radius,z=sp.z+Math.cos(angle)*radius,b=bounds(sp.zone,x,z);if(b&&zoneOf(x,z,level)===sp.zone&&x>=b[0]&&x<=b[1]&&z>=b[2]&&z<=b[3]&&!blocked(x,z,level)){const n=Math.ceil(radius/.04);let ok=true;for(let i=1;i<=n&&ok;i++){const px=sp.x+(x-sp.x)*i/n,pz=sp.z+(z-sp.z)*i/n;if(rects.some(r=>{const q=r[5]||r;return px>q[0]&&px<q[1]&&pz>q[2]&&pz<q[3]}))ok=false}if(ok){c.position.x=x;c.position.z=z;return true}}}
 return false;
}

/* 19.1: autonomous standing NPC clearance; does not change player/seat/staff paths. */
function qa11NpcSegmentClear(ax,az,bx,bz,px,pz,gap=.55){
 const dx=bx-ax,dz=bz-az,rx=ax-px,rz=az-pz,d2=dx*dx+dz*dz,start=rx*rx+rz*rz,min=gap*gap;
 if(d2<1e-12)return start>=min-1e-9;
 const dot=rx*dx+rz*dz;
 // An existing overlap may escape only along a non-approaching segment.
 if(start<min-1e-9)return dot>=-1e-9&&(rx+dx)**2+(rz+dz)**2>start+1e-9;
 const t=Math.max(0,Math.min(1,-dot/d2));
 return (rx+t*dx)**2+(rz+t*dz)**2>=min-1e-9;
}
function qa11NpcPeerClear(c,x,z,zone,level){
 const peers=[...NPCS,...(typeof CLUBN!=='undefined'?CLUBN:[])];
 for(const p of peers){
  const u=p.userData;
  if(p===c||!p.visible||!u?.npc||u.remote||u.counterStaff||u.seat||u.sitAnim||u.lvl!==level||zoneOf(p.position.x,p.position.z,u.lvl)!==zone)continue;
  if(!qa11NpcSegmentClear(c.position.x,c.position.z,x,z,p.position.x,p.position.z))return false;
 }
 return true;
}
