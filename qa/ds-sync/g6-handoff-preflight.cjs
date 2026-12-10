'use strict';
// 22 G6 transfer preflight. Planning only: never opens game, seeds storage,
// grants rewards, sends account requests, or declares a browser pass.
// Source: RF06 Notion 22(G6) 이관 exact match, 2026-12-10, 21 rows.
// Baseline for static runner review: 100385c4d0dfe83a7501523d483be5e082dd37ae.
const WIDTHS=[1280,390,320];
const RAW=[
  [
    1,
    "540:5425",
    "fresh",
    "새 격리 브라우저 컨텍스트, 저장 없음",
    "첫 화면 캡처→다시 뽑기→이대로 입장",
    "첫 화면/CTA 54px, 닉네임·입장, 재방문 반복 없음"
  ],
  [
    4,
    "543:5353",
    "limit",
    "실제 가방 한도 도달",
    "추가 획득 시도",
    "제한 토스트, 보유량 불변, 성공 토스트와 위치 일치"
  ],
  [
    6,
    "543:5419",
    "fresh",
    "새 격리 컨텍스트, 선물 억제 키 미설정",
    "첫 입장→선물 알림→가방 확인→재방문",
    "#vc-first-gift, 가방 앵커 12px, 지급 1회"
  ],
  [
    8,
    "1794:16064",
    "npc",
    "실제 NPC 접근·대화 세션",
    "대화 선택→응답→후속 메뉴",
    "캔버스 캡처, 말풍선 중복·겹침 없음"
  ],
  [
    12,
    "529:1626",
    "hall",
    "실제 발권·입장·좌석 선택",
    "좌석 클릭→걷기→착석 확인",
    "착석 HUD·영화 보기·기존 이동 제한"
  ],
  [
    13,
    "529:1727",
    "hall",
    "12번 실제 착석 완료",
    "영화 보기→상영 상태",
    "재생 HUD, 캐릭터 UI 미노출·구매 금지"
  ],
  [
    14,
    "529:1828",
    "hall",
    "13번 상영 상태",
    "일시정지→이어보기",
    "상태와 표시 일치, 중복 재생 없음"
  ],
  [
    15,
    "543:5452",
    "hall",
    "13번 상영 상태",
    "재생 상태 전환→토스트 관찰",
    "문구·실제 상태 일치, HUD 가림 없음; 미관찰은 실패/보류 근거"
  ],
  [
    17,
    "531:4370",
    "npc",
    "ACTOR_SESSION 실제 선택",
    "사진 선택→확인/취소 각각",
    "대상 이름, 취소 시 촬영 없음"
  ],
  [
    22,
    "1743:22035",
    "manual",
    "게시판 상세 진입점 존재 여부",
    "실제 목록 진입점 탐색→작품 상세",
    "상영작 안내와 진입 구분; 없으면 blocked, 신규 UI 금지"
  ],
  [
    26,
    "531:6641",
    "quiz",
    "알프레도 NPC 실제 세션",
    "actorUse→openPanel('quiz')→A~D 선택",
    "옛 #pn 마스터 확인, 정오답/재시도 기존 규칙"
  ],
  [
    29,
    "534:5427",
    "phone",
    "기존 루프탑 미션·토큰 보유/미보유 별도",
    "공중전화 진입→닫기/토큰 넣기",
    "Disabled, 4:3 PC640×480/모바일350×262.5, 짧은 화면 CTA"
  ],
  [
    33,
    "531:6692",
    "club",
    "기존 아지트 접근 조건 충족",
    "CineQuest.directory() 경로→명부 확인",
    "실데이터·접근 조건·공용 마스터, 신규 미션 금지"
  ],
  [
    49,
    "531:5102",
    "ticket",
    "격리 계정에서 실제 발권",
    "가방→티켓 탭",
    "실제 티켓 슬롯, 작품/번호 일치 및 빈 상태"
  ],
  [
    51,
    "531:5251",
    "collection",
    "기존 루트로 소품 획득",
    "수집함→소품→상세",
    "실제 ID/이미지·빈/긴 목록, P0 유실 별도 유지"
  ],
  [
    53,
    "531:5397",
    "collection",
    "기존 루트로 패키지 보관",
    "수집함→패키지→상세",
    "원본·종류·보관 데이터 일치, 빈 상태"
  ],
  [
    54,
    "531:5461",
    "photo",
    "실제 카메라 촬영·보관",
    "수집함→사진첩",
    "폴라로이드 날짜·비율·원본, 빈 상태"
  ],
  [
    56,
    "531:6604",
    "photo",
    "54번 실제 저장 사진",
    "사진 선택→닫기→다운로드/삭제 확인",
    "원본 다운로드, 닫기 유지, 삭제 확인(격리 데이터만)"
  ],
  [
    63,
    "534:5336",
    "ticket",
    "49번 실제 발권 티켓",
    "티켓 상세 열기",
    "1683:26811 변형·실제 번호/상영관/작품"
  ],
  [
    76,
    "540:5248",
    "manual",
    "기존 영화 단상 진입점 및 제외 엽서 범위 확인",
    "범위/진입점 확인만",
    "승인 제외 엽서 3종 수정 금지; 불명확 시 blocked"
  ],
  [
    78,
    "531:6563",
    "photo",
    "실제 카메라 촬영",
    "촬영→사진 결과",
    "사진을 찍었어요 창, 보관/닫기·원본"
  ]
];
const CASES=RAW.map(([n,figma,fixture,prerequisite,route,expected])=>({id:'RF06-'+String(n).padStart(2,'0'),figma,fixture,prerequisite,route,expected,status:'not-run'}));
function targets(cases=CASES){return cases.flatMap(c=>WIDTHS.map(width=>({...c,width})));}
function checkEvidence(results,build,cases=CASES){
 const issues=[], seen=new Set(), required=new Set(targets(cases).map(r=>r.id+'@'+r.width));
 if(!build || !/^[a-f0-9]{40}$/i.test(build.sha||'') || build.g5Approved!==true || build.isolated!==true || !build.url)issues.push('build gate missing');
 for(const r of results){
  const key=r.id+'@'+r.width;
  if(!required.has(key))issues.push(key+': unknown target');
  if(seen.has(key))issues.push(key+': duplicate');
  seen.add(key);
  if(r.status!=='pass'||r.openErr||r.actualRoute!==true||r.identityVerified!==true)issues.push(key+': not verified');
  if(r.sha!==build?.sha||r.url!==build?.url)issues.push(key+': wrong build');
  for(const f of ['expected','actual','reviewer','fixtureEvidence'])if(typeof r[f]!=='string'||!r[f].trim())issues.push(key+': missing '+f);
  if(!Array.isArray(r.evidence)||!r.evidence.some(x=>typeof x==='string'&&x.trim()))issues.push(key+': missing evidence');
 }
 for(const key of required)if(!seen.has(key))issues.push(key+': not run');
 return issues;
}
function selfTest(){
 const assert=require('node:assert/strict');
 assert.equal(CASES.length,21);assert.equal(new Set(CASES.map(c=>c.id)).size,21);assert.equal(targets().length,63);
 const build={sha:'a'.repeat(40),url:'http://127.0.0.1:8080',g5Approved:true,isolated:true};
 const records=targets().map(r=>({...r,status:'pass',sha:build.sha,url:build.url,actualRoute:true,identityVerified:true,actual:'synthetic test',reviewer:'synthetic test',fixtureEvidence:'synthetic test',evidence:['synthetic test']}));
 assert.deepEqual(checkEvidence(records,build),[]);
 for(const patch of [{openErr:'route failed'},{actualRoute:false},{identityVerified:false},{status:'blocked'},{fixtureEvidence:''},{sha:'wrong'}])assert.ok(checkEvidence([{...records[0],...patch},...records.slice(1)],build).length);
 assert.ok(checkEvidence(records.slice(1),build).length);assert.ok(checkEvidence([...records,records[0]],build).length);
 assert.ok(checkEvidence(records,{...build,g5Approved:false}).length);
 console.log('PASS: 21 rows / 63 targets; synthetic evidence negative checks only');
}
module.exports={CASES,WIDTHS,targets,checkEvidence,selfTest};
if(require.main===module){
 if(process.argv.includes('--self-test'))selfTest();
 else console.log(JSON.stringify({status:'not-run',targets:targets()},null,2));
}
