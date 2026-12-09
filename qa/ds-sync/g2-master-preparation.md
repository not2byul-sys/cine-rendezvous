# G2 master preparation / 14 · 2026-12-09

Scope: read-only Figma inspection, isolated code preparation; no app imports, no merge or deployment. Gate: 10-C actual QA, 11 account safety, 13-B real QA, A-02 approval. Base: PR18 snapshot 01bc987, integration c55ea36. Preserve all existing handlers and data. Current Figma library 505:948 → 1259:12385 → 1273:12704. Old link 1091:1007 no longer resolves.

## First measured family: selection (21 Figma variants, not pass count)

| Original set | Variants | Measured design | Existing consumer candidates (not approved mappings) |
|---|---:|---|---|
| Chip / Selection 654:7221 | 2 | 66×36 sample, pad x6, radius999, cream outline 56/255 default, 100% selected; text cream 65% medium/cream semibold, 12/18, -0.12 tracking | .chip, editor options; distinguish editor Color chip |
| Tab 531:1835 | 6 | pill 36h/r8/pad x6, #f6f0ea or muted #e5d7c6; selected cream fill/#281219 ink. Underline 39h, label area 37h (8/2/10/2), 2px bottom; default #e5d7c6, selected cream. 13/19 semibold -0.26 | .iv-tabs, .iv-note-tabs, editor |
| Tabs 568:6250 | 7 | count3/4, active each index, sample 590×44, pad4 gap4 r12 #39252c, equal fill child width | existing inventory and editor tab groups |
| Row / Choice 1245:9945 | 3 | 320×48 sample, pad 10/14, gap10 r12, inside 1px cream 77/255, default muted, wrong rgb(94%,40%,36%), correct cream/wine; letter 22w 12/18, label 14/21, medium | .ui545-quiz, .en-option candidates; do not conflate donation choice |
| Seat cell 1428:29681 | 3 | 36×24, r4, 10/14 medium -0.1; Empty #493238 border cream .30, Taken #382a2d no stroke, Mine #f3e4c4 ink/stroke #1d0d12 | active .cineseat, legacy .vc-zone-seats |

Hidden guide layers on Chip/Tab (44px hit area and Chip Hover) verified invisible in source. Do not show them in a Figma comparison. Native focus-visible added for accessibility; seat Taken is a data-driven disabled state in fixture, not a new opacity. Preserve real booking/quiz state and handlers, and reserve hit targets without overlapping neighboring controls.

## Remaining families / source mapping (read from actual current masters, compared with existing component-map.md at 4e671c4 and integration app.css c55ea36)

| Family | Figma IDs | Code candidates / dependency |
|---|---|---|
| Empty | 1244:2045 | .iv-empty |
| Label/value, list row | 531:1823,1438:29979 | .vc-settings-row/.vc-modal-row; .iv-list/.iv-item; reuse Button and Icon button |
| Media, Slot | 1562:14528,568:6345 | .iv-image/.vc-order-visual/.iv-full-art; .iv-card/.iv-locked/.iv-grid; reuse Media, Button, Icon button; distinguish photo/poster/card ratios |
| Modal common | 566:5765,566:5794,1012:8887,506:885 | .vc-modal-header/title/close/footer/body; reuse Icon button and XL Button; old #qa338v/.qa134/#qa336v/#pn retained until approved migration |
| Cinema End | 574:6486 | .vc-film-end/.vc-end-*; reuse Large outline pill Button |
| List modules | 1301:11623,1432:29713,1432:29715,1432:29716,1341:25475,1305:45466 | .iv-list/.iv-content/.iv-ticket/.iv-note*; Tabs, Slot, empty, Media Detail, row, Name Input, Editor Options |
| Content | 1514:13975,1514:13978,1514:13981,1514:13984,1545:14261,1545:14264,1545:14267,1580:15000,1580:15563 | .vc-modal-description/.iv-section/.vc-settings-group/.iv-film-*/.vc-film-info/#qa68photo/.vc-booth/#qa127map; shared content primitives, Media, Seat |
| Overlay | 1267:25357 | #qa338v.rw and .iv-full-view; detail Media and medium pill Button |
| HUD | 1425:29388,507:918,521:981,521:990,521:1000,507:960 | .vc-dock/.vc-hud/.vc-action/.vc-channel/.vc-channel-menu, #ctxbar legacy; actual geometry/stroke/blur require measured states |
| NPC choice | 506:846,506:853 | #actorMenu; do not replace functional actions |
| Character | 516:958,516:956,516:965 | 3D rendering path not confirmed, do not assume DOM |
| Tooltip, Notification | 326:996,1268:12704,1399:13514,521:1118 | #qa244tip, #toast/.vc-toast/.vc-gift; distinguish gift control and transient feedback |
| Editor | 672:8009,1407:13714,654:8093 | #ui545-editor, .color-chip/.color-picker/.color-section/.part-picker; uses Tabs, Slot, Chip, Palette |

Only first selection family has measured CSS. Other families are mapping candidates, not completed components. Keep legacy/hidden review content untouched. Integrate into one existing G2 fixture, verify actual 3 widths, keyboard/native semantics, geometry/paint/real fonts and Figma reference; browser validation delegated to Claude if ChatGPT environment unavailable. No production merge or live connection before gate.


## Inventory family follow-up

7 source variants prepared: Empty 1244:2045 (578×200 specimen, 50/12 pad, centered 14/21 regular); Label/value 531:1824 (320×58, inside 1px cream 77/255, 14px pad, gap12, r12, 14/21 medium, chevron 16); List line 1244:2028 (430×75, pad14 + inside stroke 1, gap12, text gap6, radius12, 20% cream stroke; existing small Button 36); List bubble 1436:13583 (430×68, pad14, gap12, text gap4, r18, white background, source title #9b805f 12 bold/auto measured 14px; description #281219 14/160%; Small Button instance inverted burgundy/cream). Hidden tail/chevron/delete/hover guide not shown as default. Bubble auto line may differ fractionally in browser; recorded for source comparison, not silently rounded.

Slot 568:6345 (Default/Hover/Selected: 189×250 sample, square artwork, label area 61px with 10/12/12 padding, gap2, 13/19 semibold and 12/18 regular, radius12, #493238). Hover inside 1px cream 77/255 and visible Delete at x148.668/y8, selected inside 2px cream and no delete. CSS inset outline keeps media/label geometry unchanged. Uses actual existing app asset qa95_assets/snack/notion/eclair.webp as a representative real item, not the precise Figma specimen image. Fixture uses real Button/Icon CSS; label-row chevron is a measured vector approximation pending original icon verification. No account/inventory mutations. Separate selection and delete targets must be integrated with existing handlers only after gate. Remaining Media 11 source variants not implemented: 4:5 None specimen has 236px outer/252px child mismatch (1379:14267); card front/back, photo and invitation have artwork-specific proportions and source artwork. Confirm with Figma, no generic crop or fabricated assets. Single fixture now 144 represented variants (116+21+7), not passed cases. Browser QA still outstanding.

