# ui545 — V5.45 UI 이식 레이어 (QA484)

기준: `ui-handoff-v5.45-20261129` 브랜치의 `design-handoff/v5.45/cinema-inventory-test-v5.45.html` · `CLAUDE-HANDOFF.md`

## 구성
| 파일 | 내용 |
|---|---|
| `proto.css` | 핸드오프 HTML의 스타일을 그대로 추출(데모용 `html`·`body`·`#preview` 규칙만 제외). 직접 고치지 않는다. |
| `proto.js` | 핸드오프 컴포넌트 그대로: HUD(`createCinemaHUD`), 공통 모달(`createCinemaModal`), 주문 화면(`openCinemaOrder`), 티켓 그림(`cinemaTicketPreview`, Figma 487:5880). |
| `app.css` | 운영 DOM을 핸드오프 디자인에 맞추는 연결 스타일(HUD 자리, 알림, 액션 바, 운영 공용 창 `#pn`, 확인 시트, 좌석표, 후원, 초대장). |
| `app.js` | HUD를 운영 버튼에 연결(운영 `#act`·`#chip`·`#mpbar`·`#hb`를 비춰 누르면 운영 버튼이 눌린다), 도움말·설정. |
| `inv.js` | 가방(간식·티켓·수첩[소문/감상기록]) · 수집함(소품·카드·패키지·사진첩) · 상영작 안내. 저장 위치는 운영 그대로. |
| `panels.js` | 티켓 공용 렌더러·펀칭, 영화 정보, 감상평(별점), 상영 종료, 매점·카페 주문, 매표소·초대장 문구. |

`index.html`에는 맨 끝에 위 파일을 싣는 한 줄과, 새 화면이 끼어들 수 있게 한 3곳(`qa270.openBag/openBook` 경유, `qa270.thumb`, `qa288Open` 경유)만 고쳤다.
서버는 `functions/api/reviews.js`에 별점(`stars` 1~5, 평균 `avg`·인원 `rated`)을 **추가**했다. 기존 좋아요·한줄평 데이터와 응답 필드는 그대로다.

## 끄는 법 · 되돌리는 법
- 주소 뒤에 `?ui545=0` → 이 레이어 전체가 꺼지고 이전 화면으로 열린다(비교·긴급 확인용).
- 완전히 되돌리기: `index.html` 끝의 `ui545/...` 한 줄을 지우면 된다. 데이터 형식은 바꾸지 않았으므로 되돌려도 보유 아이템은 그대로다.
  (별점 기록 `aic.rv.stars`와 서버 `rv[].s`는 이전 화면이 읽지 않을 뿐 남아 있다.)

## 원칙
- 운영의 데이터·서버·3D·동작 함수는 그대로 부른다. 발권(`A.buy`)·펀칭(`punchHere`)·주문(`A.obuy`, 광고 포함)·먹기(`startEat`)·버리기·채널 이동(`A.chsel`)·음악/소리·초대 수락(`A.invaccept`) 모두 운영 함수다.
- 핸드오프 HTML의 샘플 영화·NPC·아이템·감상평, 테스트 버튼, localStorage 시뮬레이션은 들여오지 않았다(`qa/qa484.ui545.test.cjs`가 검사).
