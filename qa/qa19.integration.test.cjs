const test=require('node:test');const assert=require('node:assert');const fs=require('fs');
const source=require('./lib/index-source.cjs')();
test('QA19 hall follows the reference proportions: narrow room, smaller screen, larger avatars, plush seats',()=>{
  assert(source.includes('HX=8.5/*'));assert(source.includes('SCY=1.9+SCW*9/32'));/* QA127: 상영관·스크린 20% 확장 */assert(source.includes('ADULT=.74727')&&!/\bAVS\b|\bHSC\b/.test(source))/* 331: 캐릭터 배율 단일화 — 성인 공통 .74727, 공간별 배율(AVS·HSC) 없음 */;assert(source.includes('const FURN={')&&!/LOBBY_KD|lobbyShrinkItem|qa435Grow|QA435UP/.test(source))/* 332: 가구·소품 최종 배율은 FURN 표 하나(중복 단계 제거) */;
  assert(source.includes('QA19: 레퍼런스 좌석'));assert(source.includes("walkTo(me,HCX[id],-3.4,'H'+id)"));});
test('QA19 world cup trophy sits on the left bar cart without its pedestal',()=>{
  assert(source.includes('QA19: 좌측 바 카트(탁자) 위에 올림'));assert(source.includes('const px=X-CBW+.7,pz=Z+CBD-1.5'))/* QA303: 안쪽 구석으로 */;});
test('QA19 NPC actions render as a pill row above the bottom nav',()=>{
  assert(!source.includes("bt('actorTalk'"));assert(source.includes("bt('actorGift','giftmenu','선물하기')"));assert(source.includes('#actorMenu:not(.cine-npc-menu){position:fixed;z-index:38;left:50%')/* 14-C-5: NPC 대화 메뉴는 마스터 .cine-npc-menu */);});
test('QA19 every NPC gift line reacts in character and then hints at the club',()=>{
  const st=source.indexOf('const QA18_GIFT={'),body=source.slice(st,source.indexOf('};',st));
  const rows=[...body.matchAll(/'([^']+)':\['([^']*)','([^']*)','([^']*)','(hop|bow)'\]/g)];assert(rows.length>=50);
  rows.forEach(r=>assert(/클럽/.test(r[3]),r[1]));});
test('QA19 mobile camera is game-style and taps show a destination mark',()=>{
  assert(source.includes('QA19: 일반 모바일 게임식'));assert(source.includes('qa19TapMark(h.point,ud.zone)'));assert(source.includes('eatTick(dt,t);qa19TapTick(dt);'));});
test('QA19 avatar floor shadow is hidden',()=>{assert(source.includes('sh.visible=false/* QA19'));});
