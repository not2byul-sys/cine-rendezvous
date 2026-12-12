# 43 타이포 T1 기준선 (1단계) — 측정 `b2f0211` + 보정된 측정기, 2026-12-11

측정: `qa/ds-sync/token-coverage.cjs` (실제 화면에서 이긴 선언 기준, 62화면). 부품 내부 변수는 정의를 끝까지 따라가 `tokens.css` 변수로만 이뤄지면 연결로 계산. `inherit` 등 구조값은 세지 않음.

| 폭 | 글자 승자 선언 | 토큰 연결 | 고정값 | 미해결 내부 변수 | T1 적용률 | 미연결 종류 |
|---|---|---|---|---|---|---|
| 1280 | 3786 | 3265 | 466 | 55 | 86.2% | 81 |
| 390 | 3764 | 3249 | 460 | 55 | 86.3% | 81 |
| 320 | 3748 | 3233 | 460 | 55 | 86.3% | 81 |

측정하지 못한 것(통과로 치지 않음): hover · focus · disabled · pressed 상태, 3D 캔버스에 그리는 글자(이름표 · 말풍선 · 간판), 화면 `534:5336`(열기 실패), Figma 값 일치율(F1), 62화면에 없는 옛 패널 · 관리자 창.

## 미연결 목록 (파일 → 선택자 → 속성 = 값 · 대표 요소 · 건수 1280/390/320)

### ui545/proto.css

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `.vc-hud` | font-family | `'Noto Sans KR',sans-serif` | 고정값 | `div.vc-hud` | 48/48/48 | 01 · 로비 / 기본 토스트 |
| `.vc-hud` | font-weight | `600` | 고정값 | `div.vc-hud` | 48/48/48 | 01 · 로비 / 기본 토스트 |
| `.vc-hud` | line-height | `1.3` | 고정값 | `div.vc-hud` | 48/48/48 | 01 · 로비 / 기본 토스트 |
| `.vc-modal` | font | `400 14px/1.5 'Noto Sans KR',sans-serif` | 고정값 | `dialog.vc-modal.cine-dialog-frame` | 31/31/31 | 가방 / 간식 |
| `dialog:has(> main > .preview > .avatar) nav button` | font-size | `13px` | 고정값 | `button.cine-tab` | 24/24/24 | Frame |
| `dialog:has(> main > .preview > .avatar) nav button` | font-weight | `600` | 고정값 | `button.cine-tab` | 24/24/24 | Frame |
| `dialog:has(> main > .preview > .avatar) > main > footer button` | font-size | `15px` | 고정값 | `button.reset` | 16/16/16 | Frame |
| `dialog:has(> main > .preview > .avatar) > main > footer button` | font-weight | `600` | 고정값 | `button.reset` | 16/16/16 | Frame |
| `dialog:has(> main > .preview > .avatar)` | font | `400 14px/1.5 'Noto Sans KR',sans-serif` | 고정값 | `dialog.vc-avatar-demo` | 8/8/8 | Frame |
| `dialog:has(> main > .preview > .avatar) h2` | font-weight | `600` | 고정값 | `h2#editor-title` | 8/8/8 | Frame |
| `.vc-entry` | font-size | `14px` | 고정값 | `div.vc-entry` | 6/6/6 | 극장 후원 |
| `.vc-entry` | line-height | `1.5` | 고정값 | `div.vc-entry` | 6/6/6 | 극장 후원 |
| `.vc-settings-chevron` | font-size | `22px` | 고정값 | `span.vc-settings-chevron` | 6/6/6 | 관람 모드 |
| `dialog:has(> main > .preview > .avatar) > header h2` | font-size | `18px` | 고정값 | `h2#editor-title` | 0/8/8 | Frame |
| `dialog:has(> main > .preview > .avatar) > header h2` | line-height | `26px` | 고정값 | `h2#editor-title` | 0/8/8 | Frame |
| `dialog:has(> main > .preview > .avatar) h3` | font-size | `14px` | 고정값 | `h3.cine-editor-options__heading` | 5/5/5 | 액세서리 / 가방 |
| `dialog:has(> main > .preview > .avatar) h3` | font-weight | `600` | 고정값 | `h3.cine-editor-options__heading` | 5/5/5 | 액세서리 / 가방 |
| `.vc-settings-label small, .vc-settings-account small` | font-size | `12px` | 고정값 | `small` | 4/4/4 | 설정 |
| `.vc-entry .en-sub` | font-size | `12px` | 고정값 | `p.en-sub` | 3/3/3 | 송금하기 |
| `.vc-entry .en-sub` | line-height | `1.6` | 고정값 | `p.en-sub` | 3/3/3 | 송금하기 |
| `.vc-settings-label strong` | font-size | `14px` | 고정값 | `strong` | 3/3/3 | 설정 |
| `.vc-settings-label strong` | font-weight | `600` | 고정값 | `strong` | 3/3/3 | 설정 |
| `dialog:has(> main > .preview > .avatar) .color-section h3` | font-size | `13px` | 고정값 | `h3.editor-part-heading.cine-editor-o` | 3/3/3 | 색상 / 상의 |
| `dialog:has(> main > .preview > .avatar) .color-section h3` | font-weight | `600` | 고정값 | `h3.editor-part-heading.cine-editor-o` | 3/3/3 | 색상 / 상의 |
| `dialog:has(> main > .preview > .avatar) h2` | font-size | `20px` | 고정값 | `h2#editor-title` | 8/0/0 | Frame |
| `dialog:has(> main > .preview > .avatar) h2` | line-height | `29px` | 고정값 | `h2#editor-title` | 8/0/0 | Frame |
| `dialog:has(> main > .preview > .avatar) > header p` | font-size | `13px` | 고정값 | `p` | 8/0/0 | Frame |
| `.vc-settings-group h3` | font-size | `12px` | 고정값 | `h3.cine-content-section__title` | 2/2/2 | 설정 |
| `.vc-settings-group h3` | font-weight | `600` | 고정값 | `h3.cine-content-section__title` | 2/2/2 | 설정 |
| `.vc-settings-group label` | font-size | `14px` | 고정값 | `label.cine-label-row.vc-quality-row` | 2/2/2 | 설정 |
| `.vc-extra` | font-size | `14px` | 고정값 | `div.vc-extra.cine-content-stack` | 2/2/2 | 관람 모드 |
| `.vc-extra` | line-height | `1.5` | 고정값 | `div.vc-extra.cine-content-stack` | 2/2/2 | 관람 모드 |
| `dialog:has(> main > .preview > .avatar) .color-picker-title` | font-size | `13px` | 고정값 | `div.color-picker-title` | 2/2/2 | 색상 / 상의 |
| `dialog:has(> main > .preview > .avatar) .color-picker-title` | font-weight | `600` | 고정값 | `div.color-picker-title` | 2/2/2 | 색상 / 상의 |
| `.vc-zone-hud .vc-zone-left button, .vc-zone-hud .vc-place` | font-size | `12px` | 고정값 | `button.vc-glass.cine-hud-glass-contr` | 0/2/2 | 06 · 아지트 / 영화클럽 |
| `.vc-entry h3` | font-size | `17px` | 고정값 | `h3` | 1/1/1 | 준비 중인 상영관 |
| `.vc-entry h3` | font-weight | `600` | 고정값 | `h3` | 1/1/1 | 준비 중인 상영관 |
| `.en-tag` | font-size | `12px` | 고정값 | `span.en-tag` | 1/1/1 | 매표소 · 티켓 |
| `.vc-extra .muted` | font-size | `12px` | 고정값 | `p.muted` | 1/1/1 | 상영 중 내 간식 |
| `.vc-extra .muted` | line-height | `1.6` | 고정값 | `p.muted` | 1/1/1 | 상영 중 내 간식 |
| `.vc-film-end h2` | font-size | `22px` | 고정값 | `h2.cine-cinema-end__title` | 1/1/1 | 상영 종료 |
| `.vc-film-end h2` | font-weight | `600` | 고정값 | `h2.cine-cinema-end__title` | 1/1/1 | 상영 종료 |
| `.vc-film-end h2` | line-height | `1.4` | 고정값 | `h2.cine-cinema-end__title` | 1/1/1 | 상영 종료 |
| `.vc-film-end .end-credit strong` | font-size | `17px` | 고정값 | `strong.cine-cinema-end__film` | 1/1/1 | 상영 종료 |
| `.vc-film-end .end-credit strong` | font-weight | `500` | 고정값 | `strong.cine-cinema-end__film` | 1/1/1 | 상영 종료 |
| `.vc-film-end .end-credit small, .vc-film-end p` | font-size | `13px` | 고정값 | `small.cine-cinema-end__author` | 1/1/1 | 상영 종료 |
| `.vc-film-end .end-credit small, .vc-film-end p` | font-weight | `400` | 고정값 | `small.cine-cinema-end__author` | 1/1/1 | 상영 종료 |
| `.vc-film-end .end-credit small, .vc-film-end p` | line-height | `1.6` | 고정값 | `small.cine-cinema-end__author` | 1/1/1 | 상영 종료 |
| `dialog:has(> main > .preview > .avatar) .nm-modal small` | font-size | `12px` | 고정값 | `small#nm-hint` | 1/1/1 | 이름 수정 |
| `.iv-qty` | font-weight | `600` | 고정값 | `span.iv-qty` | 1/1/1 | 가방 / 간식 |
| `.iv-locked .iv-image span` | font-family | `serif` | 고정값 | `span` | 1/1/1 | 수집함 / 카드 |
| `.iv-locked .iv-image span` | font-size | `36px` | 고정값 | `span` | 1/1/1 | 수집함 / 카드 |
| `.iv-locked .iv-image span` | font-weight | `400` | 고정값 | `span` | 1/1/1 | 수집함 / 카드 |
| `.vc-zone-hud .vc-zone-left button, .vc-zone-hud .vc-place` | font-size | `13px` | 고정값 | `button.vc-glass.cine-hud-glass-contr` | 2/0/0 | 06 · 아지트 / 영화클럽 |
| `.iv-list .iv-qty` | font-size | `10px` | 고정값 | `span.iv-qty` | 0/1/1 | 가방 / 간식 |
| `.iv-qty` | font-size | `12px` | 고정값 | `span.iv-qty` | 1/0/0 | 가방 / 간식 |

### ui545/app.css

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `#ui545 .vc-hud` | font-size | `13px` | 고정값 | `div.vc-hud` | 48/48/48 | 01 · 로비 / 기본 토스트 |
| `html.ui545 .vc-modal .vc-settings-row .vc-settings-label small` | line-height | `16px` | 고정값 | `small` | 3/3/3 | 설정 |
| `html.ui545 body.inhall #qa127map[id][id]:not(.min)` | font | `600 13px/16.9px 'Noto Sans KR',sans-serif` | 고정값 | `div#qa127map.cine-dialog-frame` | 2/2/2 | 상영관 · 착석 전 |
| `html.ui545 body.inhall #qa127map[id][id]:not(.min) .hd` | font | `600 14px/18.2px 'Noto Sans KR',sans-serif` | 고정값 | `div.hd.cine-dialog-header` | 2/2/2 | 상영관 · 착석 전 |
| `html.ui545 body.inhall #qa127map[id][id]:not(.min) .hd .qa371t` | font | `600 14px/18.2px 'Noto Sans KR',sans-serif` | 고정값 | `b.qa371t.cine-dialog-title` | 2/2/2 | 상영관 · 착석 전 |
| `html.ui545 .vc-modal .ui545-don .en-option b` | font | `500 14px/20px 'Noto Sans KR',sans-serif` | 고정값 | `b` | 2/2/2 | 송금하기 |
| `html.ui545 .vc-modal .ui545-don .en-option small` | font | `400 12px/16px 'Noto Sans KR',sans-serif` | 고정값 | `small` | 2/2/2 | 송금하기 |
| `html.ui545 body #pn#pn#pn#pn:not(.leg) .pin :is(input:not([type]), input[type="text"], input[type="email"], in` | font-size | `16px` | 고정값 | `select.vc-modal-select` | 0/2/2 | 설정 |
| `.vc-hall-snack button` | font | `500 13px 'Noto Sans KR',sans-serif` | 고정값 | `button` | 1/1/1 | 상영 중 내 간식 |
| `html.ui545 .vc-modal .ui545-don .en-support-head h3` | font | `400 15px/22px 'Noto Sans KR',sans-serif` | 고정값 | `h3.cine-content-description__body` | 1/1/1 | 극장 후원 |
| `html.ui545 .vc-modal .ui545-don .en-support-head .en-sub` | font | `400 12px/18px 'Noto Sans KR',sans-serif` | 고정값 | `p.en-sub.cine-content-description__c` | 1/1/1 | 극장 후원 |

### ui545/components/button.css

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `.cine-btn` | letter-spacing | `var(--cine-btn-spacing)` | 내부 변수 | `button.cine-btn` | 44/44/44 | Frame |

### index.html<style>

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `button` | font-size | `15px` | 고정값 | `button.cine-icon-btn` | 6/6/6 | 가방 / 간식 |
| `button` | font-weight | `500` | 고정값 | `button.cine-icon-btn` | 6/6/6 | 가방 / 간식 |
| `#qa127map .x` | font | `400 15px/1 sans-serif` | 고정값 | `button.x` | 2/2/2 | 상영관 · 착석 전 |
| `.tc3` | font-family | `'Noto Sans KR',sans-serif` | 고정값 | `div.tc3.ui545-tc3.vc-entry` | 1/1/1 | 매표소 · 티켓 |
| `.iv2-title` | font | `400 11.2cqw/1 'Yellowtail',cursive` | 고정값 | `div.iv2-title` | 1/1/1 | Frame |
| `.iv2-msg` | font | `400 4.3cqw/1.5 'Noto Sans KR',sans-serif` | 고정값 | `div.iv2-msg` | 1/1/1 | Frame |

### ui545/components/special-content.css

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `.cine-film-info__title` | letter-spacing | `var(--cine-type-film-heading-tracking)` | 내부 변수 | `h3.cine-film-info__title` | 2/2/2 | 상영작 정보 · 상세 |
| `.cine-film-info__synopsis` | font | `var(--type-weight-medium) var(--type-size-14)/var(` | 내부 변수 | `p.cine-film-info__synopsis` | 2/2/2 | 상영작 정보 · 상세 |
| `.cine-screening__name` | line-height | `var(--cine-type-overlay-action-primary-line)` | 내부 변수 | `strong.cine-screening__name` | 1/1/1 | 상영작 안내 |
| `.cine-cinema-end__title` | letter-spacing | `var(--cine-type-cinema-end-heading-tracking)` | 내부 변수 | `h2.cine-cinema-end__title` | 1/1/1 | 상영 종료 |
| `.cine-cinema-end__film` | letter-spacing | `var(--cine-type-film-heading-tracking)` | 내부 변수 | `strong.cine-cinema-end__film` | 1/1/1 | 상영 종료 |

### inline

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `(inline)` | font-size | `14px` | 고정값 | `span` | 2/2/2 | 설정 |
| `(inline)` | font-weight | `600` | 고정값 | `span` | 2/2/2 | 설정 |

### ui545/components/special-list.css

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `.cine-special-media__back-title` | font-size | `var(--cine-type-artwork-back-heading-size)` | 내부 변수 | `h2.cine-special-media__back-title` | 1/1/1 | Frame |
| `.cine-special-media__back-title` | line-height | `var(--cine-type-artwork-back-heading-line)` | 내부 변수 | `h2.cine-special-media__back-title` | 1/1/1 | Frame |
| `.cine-special-media__back-story` | font-size | `var(--cine-type-artwork-back-story-size)` | 내부 변수 | `p.cine-special-media__back-story` | 1/1/1 | Frame |
| `.cine-special-media__back-story` | line-height | `var(--cine-type-artwork-back-story-line)` | 내부 변수 | `p.cine-special-media__back-story` | 1/1/1 | Frame |

### unknown

| 선택자 | 속성 | 값 | 분류 | 대표 요소 | 건수 | 화면 예 |
|---|---|---|---|---|---|---|
| `dialog` | font-family | `'Noto Sans KR',sans-serif` | 고정값 | `dialog.nm-modal` | 1/1/1 | 이름 수정 |
