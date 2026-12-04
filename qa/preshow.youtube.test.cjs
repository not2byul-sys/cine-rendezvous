const test=require('node:test');const assert=require('node:assert');const fs=require('fs');const path=require('path');
const source=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');

test('pre-show news defaults to the requested YouTube video',()=>{
  assert(source.includes("NEWS0='https://youtu.be/f0he6rxMKOg'"));
});

test('pre-show YouTube embed uses documented parameters and starts hidden and non-interactive',()=>{
  for(const k of ['autoplay=1','mute=1','controls=0','disablekb=1','fs=0','iv_load_policy=3','rel=0','playsinline=1','enablejsapi=1','origin=']){
    assert(source.includes(k),k);
  }
  assert(source.includes("el.style.cssText='opacity:0;pointer-events:none'"));
});

test('pre-show YouTube player is shown only while playing and hidden otherwise',()=>{
  assert(source.includes("if(s===1){seen=1;good=performance.now();if(!t1)t1=good;if(!held){show(1);sync()}}"));
  assert(source.includes("else if(s===0)end(1);"));
  assert(source.includes("else{show(0);if(s===2&&!held&&seen)recover()}"));
});

test('pre-show YouTube player fades out before the end screen can appear',()=>{
  assert(source.includes("const YTC={apiMs:10000,startMs:15000,stallMs:12000,lead:2.2,maxMs:900000};"));
  assert(source.includes("if(d>5&&d-c<=YTC.lead){end(0);return}"));
});

test('pause and resume also cover the YouTube pre-show clip',()=>{
  assert(source.includes("document.querySelectorAll('#qa110pre iframe').forEach(f=>{f.__ytPause&&f.__ytPause(!on)})"));
});
