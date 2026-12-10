# 22-4 동적 소유권 검사 — 전체 실행 결과 (대상: 통합 612d774 + PR #33 + 동적 검사 브랜치)

- 화면 186개(62화면 × 3폭), 검사한 마스터 요소 4610개, 수집 오류 0, 잘림 0
- 위반 112종: {"index.html<style>":3,"ui545/app.css":56,"ui545/pattern-dialog.css":4,"ui545/proto.css":49}, inline 0
- 뜻: 아래 규칙이 공통 마스터 대신 해당 컴포넌트의 값을 최종 결정한다(마스터를 바꿔도 화면에 반영되지 않는 곳).

| 파일 | @규칙 | 선택자 | 속성 | 값 | 결정당하는 마스터 | 관찰 화면 수 |
|---|---|---|---|---|---|---|
| index.html<style> | - | `button` | font-size | `15px` | cine-icon-btn cine-slot__delete | 18 |
| index.html<style> | - | `button` | font-weight | `500` | cine-icon-btn cine-slot__delete | 18 |
| index.html<style> | - | `button` | line-height | `1` | cine-icon-btn cine-slot__delete | 18 |
| ui545/app.css | - | `.vc-hall-snack` | font | `500 13px/1.4 'Noto Sans KR',sans-serif` | cine-slot | 6 |
| ui545/app.css | - | `.vc-modal .iv-list .cine-tabs` | margin-block-end | `var(--spacing-24)` | cine-tabs | 45 |
| ui545/app.css | - | `.vc-modal .iv-list.cine-notebook > .cine-tabs` | margin-block-end | `var(--spacing-12)` | cine-tabs | 3 |
| ui545/app.css | - | `.vc-modal .vc-modal-body` | padding-left | `var(--modal-padding-x)` | cine-dialog-body cine-list-frame__body | 63 |
| ui545/app.css | - | `.vc-modal .vc-modal-body` | padding-right | `var(--modal-padding-x)` | cine-dialog-body cine-list-frame__body | 63 |
| ui545/app.css | - | `.vc-modal .vc-modal-description` | font-size | `var(--size-modal-body)` | cine-dialog-description | 18 |
| ui545/app.css | - | `.vc-modal .vc-modal-description` | letter-spacing | `var(--type-tracking-15)` | cine-dialog-description | 18 |
| ui545/app.css | - | `.vc-modal .vc-modal-description` | line-height | `var(--type-line-height-22)` | cine-dialog-description | 18 |
| ui545/app.css | - | `.vc-modal .vc-modal-description` | margin-top | `var(--size-dialog-description-gap)` | cine-dialog-description | 21 |
| ui545/app.css | - | `.vc-modal .vc-modal-footer` | padding-left | `var(--modal-padding-x)` | cine-dialog-footer | 45 |
| ui545/app.css | - | `.vc-modal .vc-modal-footer` | padding-right | `var(--modal-padding-x)` | cine-dialog-footer | 45 |
| ui545/app.css | - | `.vc-modal .vc-modal-header` | column-gap | `var(--size-dialog-header-gap)` | cine-dialog-header | 123 |
| ui545/app.css | - | `.vc-modal .vc-modal-header` | padding | `var(--modal-padding-top) var(--modal-padding-x) var(--header-padding-bottom)` | cine-dialog-header | 69 |
| ui545/app.css | - | `.vc-modal .vc-modal-title` | font-size | `var(--header-title-font)` | cine-dialog-title | 129 |
| ui545/app.css | - | `.vc-modal .vc-modal-title` | font-weight | `var(--type-weight-semibold)` | cine-dialog-title | 129 |
| ui545/app.css | - | `.vc-modal .vc-modal-title` | letter-spacing | `var(--header-title-tracking)` | cine-dialog-title | 129 |
| ui545/app.css | - | `.vc-modal .vc-modal-title` | line-height | `var(--header-title-line)` | cine-dialog-title | 129 |
| ui545/app.css | - | `.vc-modal:not(:has(.vc-film-end)) .vc-modal-footer button.cine-btn[data-size][data-style]` | border-radius | `var(--cine-btn-radius)` | cine-btn | 60 |
| ui545/app.css | - | `.vc-modal:not(:has(.vc-film-end)) .vc-modal-footer button.cine-btn[data-size][data-style]` | font-size | `var(--cine-btn-font)` | cine-btn | 60 |
| ui545/app.css | - | `.vc-modal:not(:has(.vc-film-end)) .vc-modal-footer button.cine-btn[data-size][data-style]` | font-weight | `var(--cine-btn-weight)` | cine-btn | 60 |
| ui545/app.css | - | `.vc-modal:not(:has(.vc-film-end)) .vc-modal-footer button.cine-btn[data-size][data-style]` | letter-spacing | `var(--cine-btn-spacing)` | cine-btn | 60 |
| ui545/app.css | - | `.vc-modal:not(:has(.vc-film-end)) .vc-modal-footer button.cine-btn[data-size][data-style]` | line-height | `var(--cine-btn-line)` | cine-btn | 60 |
| ui545/app.css | - | `.vc-modal:not(:has(.vc-film-end)) .vc-modal-footer button.cine-btn[data-size][data-style]` | min-height | `var(--cine-btn-h)` | cine-btn | 60 |
| ui545/app.css | - | `.vc-modal:not(:has(.vc-film-end)) .vc-modal-footer button.cine-btn[data-size][data-style]` | padding | `0 var(--cine-btn-px)` | cine-btn | 60 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-option div` | gap | `4px` | cine-label-row__text | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-option` | gap | `var(--cine-size-list-row-gap,12px)` | cine-label-row | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-option` | padding | `8px var(--cine-size-list-row-padding-x,14px)` | cine-label-row | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-support-head .en-sub` | font | `400 12px/18px 'Noto Sans KR',sans-serif` | cine-content-description__caption | 3 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-support-head h3` | font | `400 15px/22px 'Noto Sans KR',sans-serif` | cine-content-description__body | 3 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-support-head` | gap | `8px` | cine-content-description | 3 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-support-head` | margin-block | `8px` | cine-content-description | 1 |
| ui545/app.css | - | `html.ui545 .vc-modal .ui545-don .en-support-options` | gap | `8px` | cine-content-section__body | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal .vc-settings-row .vc-settings-label` | gap | `calc(var(--ds-p-number-4) * 1px)` | cine-label-row__text | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal .vc-settings-row:has(.vc-settings-label small)` | padding-block | `calc(var(--ds-p-number-8) * 1px)` | cine-label-row | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal :is(.vc-modal-row, .vc-settings-row)` | gap | `var(--cine-size-list-row-gap)` | cine-label-row | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal :is(.vc-modal-row, .vc-settings-row)` | padding | `var(--cine-size-list-row-padding-y) var(--cine-size-list-row-padding-x)` | cine-label-row | 9 |
| ui545/app.css | - | `html.ui545 .vc-modal:has(.vc-modal-body:empty):has(.vc-modal-footer:not(:empty)) .vc-modal-header` | padding-bottom | `var(--size-alert-body-button-gap)` | cine-dialog-header | 3 |
| ui545/app.css | - | `html.ui545 .vc-modal:not(:has(.vc-film-end)) .vc-modal-footer` | column-gap | `var(--cine-live-footer-gap)` | cine-dialog-footer | 54 |
| ui545/app.css | - | `html.ui545 .vc-modal[data-cine-pattern="inventory"] > .cine-dialog-header` | padding | `0 0 var(--ds-rsp-modal-header-gap)` | cine-dialog-header | 48 |
| ui545/app.css | - | `html.ui545 .vc-modal[data-cine-pattern="inventory"]` | padding | `var(--ds-rsp-modal-padding-y) var(--ds-rsp-modal-padding-x)` | cine-dialog-frame | 48 |
| ui545/app.css | - | `html.ui545 body #qa336v[id]` | gap | `12px!important` | cine-overlay | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id] .zb button, html.ui545 body #qa336v[id] .zb button` | border-radius | `999px!important` | cine-btn | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id] .zb button, html.ui545 body #qa336v[id] .zb button` | font | `500 15px/22.5px 'Noto Sans KR',sans-serif!important` | cine-btn | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id] .zb button, html.ui545 body #qa336v[id] .zb button` | height | `48px!important` | cine-btn | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id] .zb button, html.ui545 body #qa336v[id] .zb button` | min-height | `48px!important` | cine-btn | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id] .zb button, html.ui545 body #qa336v[id] .zb button` | padding | `0 20px!important` | cine-btn | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id] .zb, html.ui545 body #qa336v[id] .zb` | gap | `8px!important` | cine-overlay__actions | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id], html.ui545 body #qa336v[id]` | font | `400 14px/1.5 'Noto Sans KR',sans-serif!important` | cine-overlay | 3 |
| ui545/app.css | - | `html.ui545 body #qa338v:where(:not([data-cine-pattern]))[id], html.ui545 body #qa336v[id]` | padding | `20px!important` | cine-overlay | 3 |
| ui545/app.css | - | `html.ui545 body.inhall #qa127map.cine-dialog-frame .g button.cine-seat-cell` | font | `var(--type-weight-medium) var(--type-size-10)/var(--type-line-height-14) var(--type-family-ui)!important` | cine-seat-cell | 6 |
| ui545/app.css | - | `html.ui545 body.inhall #qa127map.cine-dialog-frame .g.cine-seat-map__grid` | gap | `var(--spacing-4)!important` | cine-seat-map__grid | 6 |
| ui545/app.css | - | `html.ui545 body.inhall #qa127map.cine-dialog-frame[data-cine-pattern="seat-map"]:not(.min)` | padding | `var(--ds-rsp-modal-padding-y) var(--ds-rsp-modal-padding-x)!important` | cine-dialog-frame | 6 |
| ui545/app.css | - | `html.ui545 body.inhall #qa127map[id][id]:not(.min) .hd .qa371t` | font | `600 14px/18.2px 'Noto Sans KR',sans-serif!important` | cine-dialog-title | 6 |
| ui545/app.css | - | `html.ui545 body.inhall #qa127map[id][id]:not(.min) .hd` | font | `600 14px/18.2px 'Noto Sans KR',sans-serif!important` | cine-dialog-header | 6 |
| ui545/app.css | - | `html.ui545 body.inhall #qa127map[id][id]:not(.min)` | font | `600 13px/16.9px 'Noto Sans KR',sans-serif!important` | cine-dialog-frame | 6 |
| ui545/app.css | @media (max-width: 480px) | `html.ui545 .vc-modal .ui545-don .en-support-head` | margin-block | `2px` | cine-content-description | 2 |
| ui545/pattern-dialog.css | - | `.vc-modal.cine-dialog-frame[data-cine-pattern="form"]` | padding | `var(--ds-rsp-modal-padding-top) var(--modal-padding-x) var(--modal-padding-bottom)` | cine-dialog-frame | 3 |
| ui545/pattern-dialog.css | - | `.vc-modal[data-cine-pattern="form"] > .cine-dialog-body` | padding | `var(--spacing-0)` | cine-dialog-body | 3 |
| ui545/pattern-dialog.css | - | `.vc-modal[data-cine-pattern="form"] > .cine-dialog-footer` | padding | `var(--ds-rsp-modal-footer-padding-top) var(--spacing-0) var(--spacing-0)` | cine-dialog-footer | 3 |
| ui545/pattern-dialog.css | - | `.vc-modal[data-cine-pattern="form"] > .cine-dialog-header` | padding | `var(--spacing-0) var(--spacing-0) var(--ds-rsp-modal-header-gap)` | cine-dialog-header | 3 |
| ui545/proto.css | - | `.vc-avatar-demo .nm-btns` | gap | `8px` | cine-dialog-footer | 3 |
| ui545/proto.css | - | `.vc-entry .en-sub` | font-size | `12px` | cine-content-description cine-content-description__body cine-content-description__caption cine-film-info__meta | 21 |
| ui545/proto.css | - | `.vc-entry .en-sub` | line-height | `1.6` | cine-content-description cine-content-description__body cine-content-description__caption cine-film-info__meta | 21 |
| ui545/proto.css | - | `.vc-entry h3` | font-size | `17px` | cine-film-info__title | 6 |
| ui545/proto.css | - | `.vc-entry h3` | font-weight | `600` | cine-film-info__title | 6 |
| ui545/proto.css | - | `.vc-entry` | font-size | `14px` | cine-content-stack cine-film-info cine-ticket-booth | 24 |
| ui545/proto.css | - | `.vc-entry` | line-height | `1.5` | cine-content-stack cine-film-info cine-ticket-booth | 24 |
| ui545/proto.css | - | `.vc-extra` | font-size | `14px` | cine-content-stack cine-gift-picker cine-list-module | 9 |
| ui545/proto.css | - | `.vc-extra` | line-height | `1.5` | cine-content-stack cine-gift-picker cine-list-module | 9 |
| ui545/proto.css | - | `.vc-film-end .end-credit small, .vc-film-end p` | font-size | `13px` | cine-cinema-end__author | 18 |
| ui545/proto.css | - | `.vc-film-end .end-credit small, .vc-film-end p` | font-weight | `400` | cine-cinema-end__author | 18 |
| ui545/proto.css | - | `.vc-film-end .end-credit small, .vc-film-end p` | line-height | `1.6` | cine-cinema-end__author | 18 |
| ui545/proto.css | - | `.vc-film-end .end-credit strong` | font-size | `17px` | cine-cinema-end__film | 18 |
| ui545/proto.css | - | `.vc-film-end .end-credit strong` | font-weight | `500` | cine-cinema-end__film | 18 |
| ui545/proto.css | - | `.vc-film-end .end-credit` | gap | `4px` | cine-cinema-end__credits | 18 |
| ui545/proto.css | - | `.vc-film-end .end-credit` | padding | `12px 0` | cine-cinema-end__credits | 18 |
| ui545/proto.css | - | `.vc-film-end h2` | font-size | `22px` | cine-cinema-end__title | 18 |
| ui545/proto.css | - | `.vc-film-end h2` | font-weight | `600` | cine-cinema-end__title | 18 |
| ui545/proto.css | - | `.vc-film-end h2` | line-height | `1.4` | cine-cinema-end__title | 18 |
| ui545/proto.css | - | `.vc-modal` | font | `400 14px/1.5 'Noto Sans KR',sans-serif` | cine-dialog-frame | 147 |
| ui545/proto.css | - | `.vc-modal-body` | padding | `0 24px 16px` | cine-dialog-body cine-list-frame__body | 21 |
| ui545/proto.css | - | `.vc-modal:has(.vc-extra) .vc-modal-body` | padding-bottom | `20px` | cine-dialog-body cine-list-frame__body | 21 |
| ui545/proto.css | - | `.vc-modal:has(.vc-film-end) .vc-modal-body` | padding | `32px 24px 24px` | cine-dialog-body | 18 |
| ui545/proto.css | - | `.vc-modal:has(.vc-film-end) .vc-modal-footer` | gap | `8px` | cine-dialog-footer | 18 |
| ui545/proto.css | - | `.vc-modal:has(.vc-film-end) .vc-modal-footer` | padding | `0 24px 24px` | cine-dialog-footer | 18 |
| ui545/proto.css | - | `.vc-modal:has(.vc-inventory) .vc-modal-body` | padding-bottom | `24px` | cine-dialog-body | 1 |
| ui545/proto.css | - | `.vc-modal:has(.vc-inventory) .vc-modal-header` | padding-bottom | `14px` | cine-dialog-header | 3 |
| ui545/proto.css | - | `.vc-modal:has(.vc-order) .vc-modal-body` | padding-bottom | `14px` | cine-list-frame__body | 9 |
| ui545/proto.css | - | `.vc-settings-group h3` | font-size | `12px` | cine-content-section__title | 6 |
| ui545/proto.css | - | `.vc-settings-group h3` | font-weight | `600` | cine-content-section__title | 6 |
| ui545/proto.css | - | `.vc-settings-group label` | font-size | `14px` | cine-label-row | 6 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) .color-section h3` | font-size | `13px` | cine-editor-options__heading | 6 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) .color-section h3` | font-weight | `600` | cine-editor-options__heading | 6 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) .controls` | gap | `14px` | cine-editor-options | 8 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) .nm-modal .nm-btns button` | border-radius | `12px` | cine-btn | 3 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) .nm-modal .nm-btns button` | height | `48px` | cine-btn | 3 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) h3` | font-size | `14px` | cine-dialog-title cine-editor-options__heading | 15 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) h3` | font-weight | `600` | cine-dialog-title cine-editor-options__heading | 15 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) h3` | margin | `0 0 8px` | cine-dialog-title cine-editor-options__heading | 15 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) nav button` | font-size | `13px` | cine-tab | 24 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) nav button` | font-weight | `600` | cine-tab | 24 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) nav` | gap | `4px` | cine-tabs | 24 |
| ui545/proto.css | - | `dialog:has(> main > .preview > .avatar) nav` | padding | `4px` | cine-tabs | 24 |
| ui545/proto.css | @media (max-width: 480px) | `.iv-list .iv-grid` | gap | `8px` | cine-list-module__grid | 4 |
| ui545/proto.css | @media (max-width: 480px) | `.vc-modal-body` | padding | `0 20px 14px` | cine-dialog-body cine-list-frame__body | 42 |
| ui545/proto.css | @media (max-width: 480px) | `.vc-modal:has(.vc-inventory) .vc-modal-body` | padding-bottom | `20px` | cine-dialog-body | 2 |
| ui545/proto.css | @media (max-width: 760px) | `dialog:has(> main > .preview > .avatar) .controls` | gap | `8px` | cine-editor-options | 16 |
| ui545/proto.css | @media (max-width: 760px) | `dialog:has(> main > .preview > .avatar) .nm-modal .nm-btns` | margin-top | `8px` | cine-dialog-footer | 2 |
| ui545/proto.css | @media (max-width: 760px) | `dialog:has(> main > .preview > .avatar) .options` | padding | `0 1px` | cine-editor-options__scroll | 16 |
