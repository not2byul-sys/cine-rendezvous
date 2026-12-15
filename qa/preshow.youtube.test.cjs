const test=require('node:test');const assert=require('node:assert');const fs=require('fs');const path=require('path');
const source=require('./lib/index-source.cjs')();

test('pre-show news defaults to the requested YouTube video',()=>{
  assert(source.includes("NEWS0='https://youtu.be/f0he6rxMKOg'"));
});

test('pre-show YouTube embed uses documented parameters and starts hidden and non-interactive',()=>{
  /* 205(12/15 02:52 서인님): 상영 전 뉴스도 유튜브 UI(controls=1) · 조작 가능 *//* 272(12/16 서인님): 유튜브 UI 숨김 — 우리 재생/멈춤 버튼만 */for(const k of ['autoplay=1','mute=1','controls=0','disablekb=1','fs=0','iv_load_policy=3','rel=0','playsinline=1','enablejsapi=1','origin=']){
    assert(source.includes(k),k);
  }
  assert(source.includes("el.style.cssText='opacity:0'/* 205"));
});

test('pre-show YouTube player is shown only while playing and hidden otherwise',()=>{
  assert(source.includes("if(s===1){seen=1;if(tap){tap=0;el.style.pointerEvents=''/* 205: 재생이 시작돼도 유튜브 UI 조작은 그대로 */}good=performance.now();if(!t1)t1=good;if(!held){show(1);sync()}}"));
  assert(source.includes("else if(s===0)end(1);"));
  /* 12/11 서인님 지시(칸반 26): 관객이 직접 일시정지한 동안(held)만 보던 화면을 남긴다. 그 밖의 비재생 상태는 그대로 숨김 */
  assert(source.includes("else{if(!(held&&seen&&s===2))show(0)"));
  assert(source.includes("if(s===2&&!held&&seen)recover()}"));
  assert(source.includes("if(p){pl.pauseVideo();if(!seen)show(0)}"));
});

/* 12/05: 예외 — 아이폰·아이패드에서 자동 재생이 막혀 한 번도 시작하지 못하면(저전력 모드 등) 플레이어를 드러내 직접 누르게 한다. 그 밖의 기기·재생이 시작된 뒤에는 위 규칙 그대로 */
test('on iOS a blocked pre-show autoplay reveals the player for a manual tap, and only before it has ever played',()=>{
  assert(source.includes("if(NOAUTO&&!seen&&!tap&&!held&&now-T0>3000){tap=1;good=now;shown=1;el.style.transition='';el.style.opacity='1';el.style.pointerEvents='auto'}"));
  assert(source.includes("if(!on&&tap&&!seen)return"));
  assert(!source.includes("if(!seen&&!tap&&!held&&now-T0>3000)"),'iOS가 아닌 기기에서는 재생 전 플레이어를 드러내지 않는다');
});

test('pre-show YouTube player fades out before the end screen can appear',()=>{
  assert(source.includes("const YTC={apiMs:10000,startMs:15000,stallMs:12000,lead:2.2,maxMs:900000};"));
  assert(source.includes("if(d>5&&d-c<=YTC.lead){end(0);return}"));
});

test('pause and resume also cover the YouTube pre-show clip',()=>{
  assert(source.includes("document.querySelectorAll('#qa110pre iframe').forEach(f=>{f.__ytPause&&f.__ytPause(!on)})"));
});
