# 사용하지 않는 것으로 보이는 CSS 규칙 후보 (2026-12-11, 브랜치 refactor/ds-replace-action-button-20261211)

- 방법: 선택자에 들어 있는 id · class 이름이 index.html · ui545/*.js · functions 어디에서도 "만들어지는 이름"(앞에 `#` `.`이 붙지 않은 형태)으로 나오지 않으면 후보로 분류. `:not()` 안의 이름은 제외.
- 한계: 정적 분석. 문자열을 이어 붙여 만드는 이름(`'jt-'+x` 등)은 후보로 잘못 잡힐 수 있음. 삭제 전 확인 필요. index.html은 `<style>` 블록과 `createElement('style')`가 있는 줄만 대상.
- 건수: ui545/app.css 21 · ui545/proto.css 205 · index.html 108 · 합계 334

| 파일 | 줄 | 선택자 | 없는 이름 |
|---|---|---|---|
| ui545/app.css | 24 | `#ui545 .vc-zone-vol input` | vc-zone-vol |
| ui545/app.css | 124 | `#ui545-none` | ui545-none |
| ui545/app.css | 142 | `.ui545-booth-meta` | ui545-booth-meta |
| ui545/app.css | 144 | `.ui545-booth-note` | ui545-booth-note |
| ui545/app.css | 145 | `.ui545-booth-meta` | ui545-booth-meta |
| ui545/app.css | 145 | `.ui545-booth-note` | ui545-booth-note |
| ui545/app.css | 145 | `html.ui545 body #pn#pn#pn#pn:not(.leg) .pin .ui545-booth-meta .en-between` | ui545-booth-meta |
| ui545/app.css | 146 | `html.ui545 body #pn#pn#pn#pn:not(.leg) .pin .ui545-booth-meta .en-tag` | ui545-booth-meta |
| ui545/app.css | 147 | `html.ui545 body #pn#pn#pn#pn:not(.leg) .pin .ui545-booth-note p` | ui545-booth-note |
| ui545/app.css | 186 | `html.ui545 body.inhall #qa127map[id][id] .vc-zone-screen-label` | vc-zone-screen-label |
| ui545/app.css | 245 | `.ui545-don-head` | ui545-don-head |
| ui545/app.css | 246 | `.ui545-don-head strong` | ui545-don-head |
| ui545/app.css | 247 | `html.ui545 body #qa266[id][id] .ui545-don-x` | ui545-don-x |
| ui545/app.css | 248 | `.ui545-don-heart` | ui545-don-heart |
| ui545/app.css | 249 | `.ui545-don-heart svg` | ui545-don-heart |
| ui545/app.css | 454 | `#vc-first-gift:not(.cine-gift) .vc-gift-copy` | vc-gift-copy |
| ui545/app.css | 455 | `#vc-first-gift:not(.cine-gift) .vc-gift-copy b` | vc-gift-copy |
| ui545/app.css | 456 | `#vc-first-gift:not(.cine-gift) .vc-gift-copy span` | vc-gift-copy |
| ui545/app.css | 520 | `#vc-first-gift:not(.cine-gift) .vc-gift-copy b` | vc-gift-copy |
| ui545/app.css | 761 | `#vc-first-gift:not(.cine-gift) .vc-gift-copy` | vc-gift-copy |
| ui545/app.css | 762 | `#vc-first-gift:not(.cine-gift) .vc-gift-copy b` | vc-gift-copy |
| ui545/proto.css | 61 | `.vc-channel-check` | vc-channel-check |
| ui545/proto.css | 97 | `.vc-modal-list` | vc-modal-list |
| ui545/proto.css | 97 | `.vc-modal-row` | vc-modal-row |
| ui545/proto.css | 97 | `.vc-modal-row span` | vc-modal-row |
| ui545/proto.css | 97 | `.vc-modal-row strong` | vc-modal-row |
| ui545/proto.css | 97 | `.vc-modal-empty` | vc-modal-empty |
| ui545/proto.css | 101 | `.vc-modal-row strong` | vc-modal-row |
| ui545/proto.css | 101 | `.vc-modal-row span` | vc-modal-row |
| ui545/proto.css | 105 | `.vc-settings-input` | vc-settings-input |
| ui545/proto.css | 105 | `.vc-settings-input::placeholder` | vc-settings-input |
| ui545/proto.css | 105 | `.vc-settings-hint` | vc-settings-hint |
| ui545/proto.css | 129 | `.iv-fallback` | iv-fallback |
| ui545/proto.css | 134 | `.iv-section` | iv-section |
| ui545/proto.css | 135 | `.iv-section:first-child` | iv-section |
| ui545/proto.css | 135 | `.iv-detail` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image[data-fit=card]` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image[data-fit=photo]` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image[data-fit=ticket]` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image[data-fit=ticket] img` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image[data-fit=film]` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image img` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-image:not([data-fit=contain]) img` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-card-back` | iv-card-back, iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-card-back h3` | iv-card-back, iv-detail |
| ui545/proto.css | 136 | `.iv-detail p` | iv-detail |
| ui545/proto.css | 136 | `.iv-detail .iv-flip` | iv-detail, iv-flip |
| ui545/proto.css | 136 | `.iv-film-card` | iv-film-card |
| ui545/proto.css | 137 | `.iv-film-content` | iv-film-content |
| ui545/proto.css | 137 | `.iv-film-content h3` | iv-film-content |
| ui545/proto.css | 137 | `.iv-film-content small` | iv-film-content |
| ui545/proto.css | 137 | `.iv-film-content p` | iv-film-content |
| ui545/proto.css | 137 | `.iv-film-content .iv-film-more` | iv-film-content, iv-film-more |
| ui545/proto.css | 137 | `.iv-closed` | iv-closed |
| ui545/proto.css | 137 | `.iv-closed strong` | iv-closed |
| ui545/proto.css | 137 | `.iv-closed p` | iv-closed |
| ui545/proto.css | 137 | `.iv-closed button` | iv-closed |
| ui545/proto.css | 154 | `.iv-list .iv-film-grid` | iv-film-grid |
| ui545/proto.css | 154 | `.iv-film-group` | iv-film-group |
| ui545/proto.css | 155 | `.iv-detail .iv-image[data-fit=card]` | iv-detail |
| ui545/proto.css | 156 | `.iv-film-list .iv-film-group + .iv-film-group` | iv-film-group |
| ui545/proto.css | 162 | `.iv-full-confirm` | iv-full-confirm |
| ui545/proto.css | 162 | `.iv-full-confirm h2` | iv-full-confirm |
| ui545/proto.css | 162 | `.iv-full-confirm p` | iv-full-confirm |
| ui545/proto.css | 162 | `.iv-full-confirm .iv-full-buttons:where(:not(.cine-overlay *)) button` | iv-full-confirm |
| ui545/proto.css | 225 | `.iv-list[data-tab=photo] .iv-image .iv-image-note,.iv-list[data-tab=photo] .iv-image .iv-sample` | iv-image-note, iv-sample |
| ui545/proto.css | 225 | `.iv-list[data-tab=photo] .iv-fallback` | iv-fallback |
| ui545/proto.css | 236 | `dialog:has(>main>.preview>.avatar) .shortcuts` | shortcuts |
| ui545/proto.css | 236 | `dialog:has(>main>.preview>.avatar) .shortcuts button` | shortcuts |
| ui545/proto.css | 236 | `dialog:has(>main>.preview>.avatar) .color-target-btn` | color-target-btn |
| ui545/proto.css | 237 | `dialog:has(>main>.preview>.avatar) .nm-view` | nm-view |
| ui545/proto.css | 237 | `dialog:has(>main>.preview>.avatar) .nm-label` | nm-label |
| ui545/proto.css | 240 | `.vc-avatar-demo .demo-note` | demo-note |
| ui545/proto.css | 240 | `.vc-avatar-demo .preview .demo-note` | demo-note |
| ui545/proto.css | 240 | `.vc-avatar-demo .grid:where(:not(.cine-editor-options__slots)) .demo-glyph` | demo-glyph |
| ui545/proto.css | 240 | `.vc-avatar-demo .preview .demo-note` | demo-note |
| ui545/proto.css | 244 | `dialog:has(>main>.preview>.avatar) .color-picker-title .color-target-btn` | color-target-btn |
| ui545/proto.css | 256 | `dialog:has(>main>.preview>.avatar) .color-section .color-default` | color-default |
| ui545/proto.css | 257 | `dialog:has(>main>.preview>.avatar) .color-section .color-default::before` | color-default |
| ui545/proto.css | 258 | `dialog:has(>main>.preview>.avatar) .color-section .color-default::after` | color-default |
| ui545/proto.css | 259 | `dialog:has(>main>.preview>.avatar) .color-section .color-default svg,dialog:has(>main>.preview>.avatar) .color-section .` | color-default |
| ui545/proto.css | 260 | `dialog:has(>main>.preview>.avatar) .color-section .color-default[aria-pressed=true]` | color-default |
| ui545/proto.css | 262 | `.vc-world-demo` | vc-world-demo |
| ui545/proto.css | 266 | `.vc-world-stage` | vc-world-stage |
| ui545/proto.css | 266 | `.vc-world-stage>img` | vc-world-stage |
| ui545/proto.css | 266 | `.vc-world-tag` | vc-world-tag |
| ui545/proto.css | 266 | `.vc-world-tag .me` | vc-world-tag |
| ui545/proto.css | 266 | `.vc-world-stage .vc-world-tag` | vc-world-stage, vc-world-tag |
| ui545/proto.css | 266 | `.vc-world-stage .me-tag` | me-tag, vc-world-stage |
| ui545/proto.css | 266 | `.vc-world-stage .npc-tag` | npc-tag, vc-world-stage |
| ui545/proto.css | 266 | `.vc-world-bubble` | vc-world-bubble |
| ui545/proto.css | 266 | `.vc-world-bubble[hidden]` | vc-world-bubble |
| ui545/proto.css | 266 | `.vc-world-controls` | vc-world-controls |
| ui545/proto.css | 266 | `.vc-world-controls button` | vc-world-controls |
| ui545/proto.css | 266 | `.vc-world-note` | vc-world-note |
| ui545/proto.css | 266 | `.vc-modal:has(.vc-shop)` | vc-shop |
| ui545/proto.css | 266 | `.vc-modal:has(.vc-shop) .vc-modal-body` | vc-shop |
| ui545/proto.css | 266 | `.vc-shop` | vc-shop |
| ui545/proto.css | 266 | `.vc-shop-intro` | vc-shop-intro |
| ui545/proto.css | 266 | `.vc-shop-grid` | vc-shop-grid |
| ui545/proto.css | 266 | `.vc-modal .vc-shop-card` | vc-shop-card |
| ui545/proto.css | 266 | `.vc-modal .vc-shop-card:not(:disabled):hover` | vc-shop-card |
| ui545/proto.css | 266 | `.vc-modal .vc-shop-card[aria-pressed=true]` | vc-shop-card |
| ui545/proto.css | 266 | `.vc-modal .vc-shop-card:disabled` | vc-shop-card |
| ui545/proto.css | 266 | `.vc-shop-visual` | vc-shop-visual |
| ui545/proto.css | 266 | `.vc-shop-img` | vc-shop-img |
| ui545/proto.css | 266 | `.vc-shop-check` | vc-shop-check |
| ui545/proto.css | 266 | `.vc-shop-check svg` | vc-shop-check |
| ui545/proto.css | 266 | `.vc-shop-card[aria-pressed=true] .vc-shop-check` | vc-shop-card, vc-shop-check |
| ui545/proto.css | 266 | `.vc-shop-card[aria-pressed=true] .vc-shop-check svg` | vc-shop-card, vc-shop-check |
| ui545/proto.css | 266 | `.vc-shop-name` | vc-shop-name |
| ui545/proto.css | 266 | `.vc-shop-desc` | vc-shop-desc |
| ui545/proto.css | 266 | `.vc-shop-meta` | vc-shop-meta |
| ui545/proto.css | 266 | `.vc-shop-reset` | vc-shop-reset |
| ui545/proto.css | 266 | `.vc-modal:has(.vc-world-demo)` | vc-world-demo |
| ui545/proto.css | 266 | `.vc-world-stage .vc-world-bubble` | vc-world-bubble, vc-world-stage |
| ui545/proto.css | 266 | `.vc-shop-grid` | vc-shop-grid |
| ui545/proto.css | 266 | `.vc-shop-name` | vc-shop-name |
| ui545/proto.css | 266 | `.vc-shop-desc` | vc-shop-desc |
| ui545/proto.css | 266 | `.vc-world-stage` | vc-world-stage |
| ui545/proto.css | 266 | `.vc-world-bubble` | vc-world-bubble |
| ui545/proto.css | 279 | `dialog:has(>main>.preview>.avatar) .nm-view` | nm-view |
| ui545/proto.css | 292 | `dialog:has(>main>.preview>.avatar) .color-section:first-of-type:where(:not(:has(>.cine-editor-palette))) .color-default` | color-default |
| ui545/proto.css | 293 | `dialog:has(>main>.preview>.avatar) .color-section:first-of-type:where(:not(:has(>.cine-editor-palette))) .color-default:` | color-default |
| ui545/proto.css | 294 | `dialog:has(>main>.preview>.avatar) .color-section:first-of-type:where(:not(:has(>.cine-editor-palette))) .color-default[` | color-default |
| ui545/proto.css | 318 | `dialog:has(>main>.preview>.avatar) .shortcuts button:hover` | shortcuts |
| ui545/proto.css | 319 | `dialog:has(>main>.preview>.avatar) .color-picker-title>.cp-t` | cp-t |
| ui545/proto.css | 320 | `dialog:has(>main>.preview>.avatar) .color-section .color-default span` | color-default |
| ui545/proto.css | 321 | `dialog:has(>main>.preview>.avatar) .color-section .color-default` | color-default |
| ui545/proto.css | 329 | `dialog:has(>main>.preview>.avatar) .color-section:first-of-type:where(:not(:has(>.cine-editor-palette))) .color-default` | color-default |
| ui545/proto.css | 330 | `dialog:has(>main>.preview>.avatar) .color-section:first-of-type:where(:not(:has(>.cine-editor-palette))) .color-default:` | color-default |
| ui545/proto.css | 344 | `.vc-world-stage .vc-self-hit` | vc-self-hit, vc-world-stage |
| ui545/proto.css | 345 | `.vc-world-stage .vc-self-hit:focus-visible` | vc-self-hit, vc-world-stage |
| ui545/proto.css | 345 | `.vc-world-stage .vc-self-pop` | vc-world-stage |
| ui545/proto.css | 345 | `.vc-world-stage .me-tag` | me-tag, vc-world-stage |
| ui545/proto.css | 345 | `.vc-world-stage .vc-self-pop` | vc-world-stage |
| ui545/proto.css | 345 | `.vc-world-stage .vc-self-pop button` | vc-world-stage |
| ui545/proto.css | 345 | `.vc-world-stage .vc-self-hit:active` | vc-self-hit, vc-world-stage |
| ui545/proto.css | 345 | `#ui545 .vc-zone-scene` | vc-zone-scene |
| ui545/proto.css | 350 | `.vc-zone-scene .room-art` | room-art, vc-zone-scene |
| ui545/proto.css | 350 | `.vc-zone-scene .room-label` | room-label, vc-zone-scene |
| ui545/proto.css | 350 | `.vc-zone-switch` | vc-zone-switch |
| ui545/proto.css | 350 | `.vc-zone-switch button` | vc-zone-switch |
| ui545/proto.css | 350 | `.vc-zone-switch button[aria-pressed=true]` | vc-zone-switch |
| ui545/proto.css | 350 | `.vc-zone-switch button:focus-visible` | vc-zone-switch |
| ui545/proto.css | 350 | `.vc-zone-hud .vc-zone-vol` | vc-zone-vol |
| ui545/proto.css | 350 | `.vc-zone-vol input` | vc-zone-vol |
| ui545/proto.css | 350 | `.vc-zone-vol output` | vc-zone-vol |
| ui545/proto.css | 350 | `.vc-zone-hud .vc-zone-audio` | vc-zone-audio |
| ui545/proto.css | 350 | `.vc-zone-audio[aria-pressed=false]::after` | vc-zone-audio |
| ui545/proto.css | 350 | `.vc-zone-hud .vc-zone-seats` | vc-zone-seats |
| ui545/proto.css | 350 | `.vc-zone-seats header` | vc-zone-seats |
| ui545/proto.css | 350 | `.vc-zone-seats header button` | vc-zone-seats |
| ui545/proto.css | 350 | `.vc-zone-screen` | vc-zone-screen |
| ui545/proto.css | 350 | `.vc-zone-screen-label` | vc-zone-screen-label |
| ui545/proto.css | 350 | `.vc-seatgrid` | vc-seatgrid |
| ui545/proto.css | 350 | `.vc-seatgrid button` | vc-seatgrid |
| ui545/proto.css | 350 | `.vc-seatgrid button:disabled` | vc-seatgrid |
| ui545/proto.css | 350 | `.vc-seatgrid button:not(:disabled):hover,.vc-seatgrid button[aria-pressed=true]` | vc-seatgrid |
| ui545/proto.css | 350 | `.vc-seatgrid i` | vc-seatgrid |
| ui545/proto.css | 350 | `.vc-seat-legend` | vc-seat-legend |
| ui545/proto.css | 350 | `.vc-zone-hud .vc-zone-toast` | vc-zone-toast |
| ui545/proto.css | 351 | `.vc-zone-switch` | vc-zone-switch |
| ui545/proto.css | 351 | `.vc-zone-switch button` | vc-zone-switch |
| ui545/proto.css | 351 | `.vc-zone-hud .vc-zone-vol input,.vc-zone-hud .vc-zone-vol output` | vc-zone-vol |
| ui545/proto.css | 351 | `.vc-zone-hud .vc-zone-vol` | vc-zone-vol |
| ui545/proto.css | 351 | `.vc-zone-hud .vc-zone-toast` | vc-zone-toast |
| ui545/proto.css | 351 | `.vc-zone-hud .vc-zone-seats` | vc-zone-seats |
| ui545/proto.css | 351 | `.vc-zone-scene .room-art` | room-art, vc-zone-scene |
| ui545/proto.css | 351 | `.vc-zone-hud .vc-zone-vol .vc-zone-audio` | vc-zone-audio, vc-zone-vol |
| ui545/proto.css | 352 | `.vc-zone-hud .vc-zone-vol` | vc-zone-vol |
| ui545/proto.css | 352 | `.vc-zone-scene.is-wide .room-art` | is-wide, room-art, vc-zone-scene |
| ui545/proto.css | 352 | `.vc-zone-hud .vc-system .vc-zone-audio` | vc-zone-audio |
| ui545/proto.css | 352 | `.vc-zone-hud .vc-system .vc-zone-audio:not(.vc-glass)` | vc-zone-audio |
| ui545/proto.css | 352 | `.vc-zone-hud .vc-zone-vol .vc-zone-audio` | vc-zone-audio, vc-zone-vol |
| ui545/proto.css | 380 | `.vc-zone-scene .room-label` | room-label, vc-zone-scene |
| ui545/proto.css | 426 | `.vc-zone-switch .vc-end-test` | vc-end-test, vc-zone-switch |
| ui545/proto.css | 426 | `.iv-film-youtube` | iv-film-youtube |
| ui545/proto.css | 426 | `.iv-film-youtube:hover` | iv-film-youtube |
| ui545/proto.css | 437 | `.vc-zone-hud .vc-zone-seats` | vc-zone-seats |
| ui545/proto.css | 441 | `.vc-zone-hud .vc-zone-seats` | vc-zone-seats |
| ui545/proto.css | 446 | `.en-divider` | en-divider |
| ui545/proto.css | 446 | `.en-details` | en-details |
| ui545/proto.css | 446 | `.en-details div` | en-details |
| ui545/proto.css | 446 | `.en-details dt` | en-details |
| ui545/proto.css | 446 | `.en-details dd` | en-details |
| ui545/proto.css | 446 | `.en-notice` | en-notice |
| ui545/proto.css | 446 | `.en-entry-cta` | en-entry-cta |
| ui545/proto.css | 446 | `.vc-entry .en-link svg` | en-link |
| ui545/proto.css | 446 | `.en-board-empty` | en-board-empty |
| ui545/proto.css | 458 | `.vc-hud .vc-npc-actions` | vc-npc-actions |
| ui545/proto.css | 459 | `.vc-npc-actions button` | vc-npc-actions |
| ui545/proto.css | 460 | `.vc-npc-actions[hidden],.npc-demo[hidden]` | npc-demo, vc-npc-actions |
| ui545/proto.css | 460 | `.npc-demo` | npc-demo |
| ui545/proto.css | 461 | `.npc-demo .npc-inner` | npc-demo, npc-inner |
| ui545/proto.css | 461 | `.npc-demo .npc-portrait` | npc-demo, npc-portrait |
| ui545/proto.css | 461 | `.npc-demo .npc-name` | npc-demo, npc-name |
| ui545/proto.css | 461 | `.npc-demo .npc-line` | npc-demo, npc-line |
| ui545/proto.css | 461 | `.npc-demo .npc-exit` | npc-demo, npc-exit |
| ui545/proto.css | 461 | `.npc-demo .npc-hint` | npc-demo, npc-hint |
| ui545/proto.css | 462 | `.vc-extra .gift-slot` | gift-slot |
| ui545/proto.css | 462 | `.vc-extra .gift-slot:hover` | gift-slot |
| ui545/proto.css | 462 | `.vc-extra .gift-slot[aria-pressed=true]` | gift-slot |
| ui545/proto.css | 462 | `.vc-extra .gift-image` | gift-image |
| ui545/proto.css | 462 | `.vc-extra .gift-image img` | gift-image |
| ui545/proto.css | 462 | `.vc-extra .gift-image[data-kind=card] img` | gift-image |
| ui545/proto.css | 462 | `.vc-extra .gift-image .noimg` | gift-image, noimg |
| ui545/proto.css | 462 | `.vc-extra .invite-card` | invite-card |
| ui545/proto.css | 462 | `.vc-extra .invite-card strong` | invite-card |
| ui545/proto.css | 462 | `.vc-extra .seal` | seal |
| ui545/proto.css | 462 | `.vc-extra .archive-img` | archive-img |
| ui545/proto.css | 462 | `.vc-extra .shop-placeholder` | shop-placeholder |
| ui545/proto.css | 462 | `.vc-extra .shop-placeholder svg` | shop-placeholder |
| ui545/proto.css | 462 | `.vc-extra .shop-placeholder span` | shop-placeholder |
| ui545/proto.css | 463 | `.vc-npc-actions button` | vc-npc-actions |
| ui545/proto.css | 463 | `.vc-extra .gift-slot` | gift-slot |
| ui545/proto.css | 463 | `#ui545 .vc-zone-scene[data-zone=hall][data-screen-mode=video] .room-art` | room-art, vc-zone-scene |
| ui545/proto.css | 483 | `.vc-film-end .vc-end-rating` | vc-end-rating |
| ui545/proto.css | 486 | `.vc-film-end .vc-end-question` | vc-end-question |
| ui545/proto.css | 486 | `.vc-end-choices` | vc-end-choices |
| ui545/proto.css | 486 | `.vc-end-choice` | vc-end-choice |
| ui545/proto.css | 486 | `.vc-end-choice[aria-pressed=true]` | vc-end-choice |
| ui545/proto.css | 486 | `.vc-film-end .vc-end-status:empty` | vc-end-status |
| ui545/proto.css | 486 | `.vc-film-end .vc-end-status` | vc-end-status |
| ui545/proto.css | 486 | `.vc-end-choice:focus-visible` | vc-end-choice |
| index.html | 20 | `.jt-main` | jt-main |
| index.html | 22 | `.jt-inw` | jt-inw |
| index.html | 25 | `.jt-lw` | jt-lw |
| index.html | 26 | `.jt-line` | jt-line |
| index.html | 26 | `.jt-save` | jt-save |
| index.html | 27 | `.jt-save input` | jt-save |
| index.html | 28 | `.jt-save input:checked::after` | jt-save |
| index.html | 28 | `.jt-go` | jt-go |
| index.html | 29 | `.jt-go:hover` | jt-go |
| index.html | 30 | `.jt-go:active` | jt-go |
| index.html | 30 | `.jt-dash` | jt-dash |
| index.html | 31 | `.jt-stub` | jt-stub |
| index.html | 32 | `.jt-stub span` | jt-stub |
| index.html | 68 | `.tc .sb span.ad1` | ad1 |
| index.html | 74 | `#pn .qa88-hand` | qa88-hand |
| index.html | 80 | `#ad .adt` | adt |
| index.html | 93 | `.ticket .dice` | dice |
| index.html | 96 | `.ticket .stub` | stub |
| index.html | 97 | `.ticket .stub span` | stub |
| index.html | 99 | `.ticket .lb.lbq` | lbq |
| index.html | 99 | `.ticket .stub span.nth` | nth, stub |
| index.html | 102 | `.tkw.tkw2` | tkw2 |
| index.html | 103 | `.tkw2 .hole,.tkw2 .pc` | tkw2 |
| index.html | 103 | `.tkw2.go .tc` | tkw2 |
| index.html | 103 | `.tkw2 .pc` | tkw2 |
| index.html | 103 | `#npcb` | npcb |
| index.html | 104 | `#npcb a` | npcb |
| index.html | 154 | `.admtab` | admtab |
| index.html | 155 | `.admtab button` | admtab |
| index.html | 194 | `.admtab button.p` | admtab |
| index.html | 202 | `#ad .adx` | adx |
| index.html | 205 | `#ad .mkr` | mkr |
| index.html | 205 | `#ad .mki` | mki |
| index.html | 205 | `#ad .mks` | mks |
| index.html | 206 | `#ad .mks.dn .spn` | mks |
| index.html | 208 | `#ad .adt` | adt |
| index.html | 271 | `.admtab` | admtab |
| index.html | 272 | `.admtab button` | admtab |
| index.html | 318 | `.iv-ground` | iv-ground |
| index.html | 319 | `.iv-svg` | iv-svg |
| index.html | 320 | `.iv-back` | iv-back |
| index.html | 321 | `.iv-cardw` | iv-cardw |
| index.html | 325 | `.iv-kicker` | iv-kicker |
| index.html | 326 | `.iv-title` | iv-title |
| index.html | 327 | `.iv-rule` | iv-rule |
| index.html | 328 | `.iv-rule::before,.iv-rule::after` | iv-rule |
| index.html | 329 | `.iv-rule::after` | iv-rule |
| index.html | 330 | `.iv-recipient` | iv-recipient |
| index.html | 331 | `.iv-message` | iv-message |
| index.html | 332 | `.iv-signature` | iv-signature |
| index.html | 333 | `.iv-front` | iv-front |
| index.html | 334 | `.iv-seal` | iv-seal |
| index.html | 335 | `.iv-seal svg` | iv-seal |
| index.html | 336 | `.iv-sheen` | iv-sheen |
| index.html | 341 | `.iv-cardw` | iv-cardw |
| index.html | 397 | `.iv2-brand` | iv2-brand |
| index.html | 400 | `.iv2-foot` | iv2-foot |
| index.html | 416 | `.tc3-hole` | tc3-hole |
| index.html | 444 | `#pn .vtop` | vtop |
| index.html | 449 | `#pn:not(.leg) .pin .poll button.po.po:not(.x):not(.tc3):not(.qo):disabled` | po |
| index.html | 453 | `#pn .pfoot` | pfoot |
| index.html | 454 | `#pn .pfoot .plk` | pfoot |
| index.html | 653 | `#pn .rvb` | rvb |
| index.html | 653 | `#pn .rvb button` | rvb |
| index.html | 653 | `#pn .rvb .rvcnt` | rvb, rvcnt |
| index.html | 653 | `#pn .rvtop` | rvtop |
| index.html | 653 | `#pn:not(.leg) .rvtop` | rvtop |
| index.html | 669 | `.qa-sit-icon` | qa-sit-icon |
| index.html | 677 | `#npcb,#npcb *` | npcb |
| index.html | 701 | `#cine-first-load .cine-load-emblem` | cine-load-emblem |
| index.html | 702 | `#cine-first-load .cine-load-emblem svg` | cine-load-emblem |
| index.html | 703 | `#cine-first-load .cine-load-title` | cine-load-title |
| index.html | 704 | `#cine-first-load .cine-load-name` | cine-load-name |
| index.html | 705 | `#cine-first-load .cine-load-rule` | cine-load-rule |
| index.html | 728 | `.qa13-punch-hole` | qa13-punch-hole |
| index.html | 5662 | `.qa130-act` | qa130-act |
| index.html | 5663 | `.qa130-act button` | qa130-act |
| index.html | 6402 | `.qa200b` | qa200b |
| index.html | 6402 | `.qa194fly.in .qa200b` | qa200b |
| index.html | 6941 | `#qa288` | qa288 |
| index.html | 6942 | `#qa288 .dlg` | qa288 |
| index.html | 6943 | `#qa288 header` | qa288 |
| index.html | 6944 | `#qa288 h2` | qa288 |
| index.html | 6945 | `#qa288 header p` | qa288 |
| index.html | 6946 | `#qa288 .close` | qa288 |
| index.html | 6947 | `#qa288 .close:hover` | qa288 |
| index.html | 6948 | `#qa288 .body` | qa288 |
| index.html | 6949 | `#qa288 .rv` | qa288 |
| index.html | 6950 | `#qa288 .rv b` | qa288 |
| index.html | 6951 | `#qa288 .rv p` | qa288 |
| index.html | 6952 | `#qa288 .empty` | qa288 |
| index.html | 6953 | `#qa288 footer` | qa288 |
| index.html | 6954 | `#qa288 input` | qa288 |
| index.html | 6955 | `#qa288 input:focus` | qa288 |
| index.html | 6956 | `#qa288 .send` | qa288 |
| index.html | 6957 | `#qa288 .note` | qa288 |
| index.html | 6959 | `#qa288 .dlg` | qa288 |
| index.html | 6959 | `#qa288 header` | qa288 |
| index.html | 6959 | `#qa288 .body` | qa288 |
| index.html | 6959 | `#qa288 footer,#qa288 .note` | qa288 |
| index.html | 7092 | `#ctxbar .qa341st` | qa341st |
| index.html | 7093 | `#ctxbar .qa341st b` | qa341st |
| index.html | 7093 | `#ctxbar .qa341st button` | qa341st |
| index.html | 7094 | `#qa270 .qa341s` | qa341s |
| index.html | 7094 | `.qa341c` | qa341c |
| index.html | 7920 | `.rooftop-phone img` | rooftop-phone |
| index.html | 7920 | `.rooftop-phone p` | rooftop-phone |
| index.html | 5634 | `.qa121-r` | qa121-r |
