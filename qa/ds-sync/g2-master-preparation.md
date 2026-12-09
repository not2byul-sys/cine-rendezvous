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
