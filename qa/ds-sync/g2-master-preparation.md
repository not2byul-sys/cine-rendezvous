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



## Modal, rectangular Media, and HUD follow-up

- Modal/Content 9 variants prepared from 566:5765 (header 1), 566:5794 (footer 2), 1012:8887 (structure 1), 506:885 (notice 1), 1514:13975/13978/13981/13984 (content 4). Shared header: 65h with description, 60h without, gap12, bottom16, title 20/25 semibold -.5, description 14/20 regular, close actual Plain 44×44 with original 22px glyph. Shared footer: 62h (top8, XL Button54, gap12). Frame 440×272 source, 24 padding/radius and inside 1px cream 77/255, #281219, body slot gap8. Notice source 440×193, gap28, header bottom8, heading gap6, 32 close, description 15/22 -.3, footer no top padding. Empty 100px source slot sizes used in fixture only; live consumer height is content-driven. Shared description/section/stack/choice groups have 4/8/16/8 gap respectively. Reuse basic Button and Icon button; actual dialog lifecycle, action binding and focus restoration deferred.
- Rectangular Media 7 variants: 1:1 thumbnail/empty, 4:5 thumbnail/empty, 3:4 thumbnail/poster/unavailable. Actual 4:5 outer is 189×236 with clipped inner 189×252 centered at y=-8; preserve outer and inner ratios, original center glyph 32. Figma exported exact empty and unavailable SVG, unique mask IDs. Existing app eclair and poster used as representative artwork, not claimed as identical specimen. Remaining custom Card front/back, Invitation, Photo require exact source artwork/shape integration, not generic rectangular crop.
- HUD 26 variants from 1425:29388, 507:918, 521:981, 521:990, 521:1000, 507:960. Dock 376×64, gap4/pad4, radius32, 5 × 70×54 items; Item 3 states, radius27, 18 icon, 10/14 medium -.1, hover cream 31/255, active cream/wine. Channel 112×36, 12 horizontal padding, 14 glyph, closed/open source icons; options 136×40, radius12, x10, selected cream 36/255; dropdown 144×210, radius16, pad4, 5 × 134×40. Channel and option measured text heights 19/16 for source AUTO line height. HUD action 16 variants (small 36h/12px pad/13-18 text, medium 42h/16px pad/15-20 text, gap6, pill, medium weight). Liquid glass: #2e1a20 .42, white .18 stroke, blur18, inset white .22 at y1, black .28 drop y8 blur24; cream hover31/255/pressed .2. Emphasis cream/#281219, wine .06/.12 overlay. Disabled entire opacity .38. Source glyphs exported for bag states, dock items, channel states, optional action icon. Native focus added. All interaction controls in fixture local only; preserve real channel data, controls, existing HUD mounting and world actions after gate.
- One fixture now represents 186 variants (116 basic + 21 selection + 7 inventory + 9 modal/content + 7 rectangular media + 26 HUD). Ten JS sources including inline script individually and combined parse successfully; 27 unique new CSS external token names defined, missing 0. No browser tests or screenshot comparison run. Figma untouched. Not a passed test count.
- Remaining: custom Media artwork 4, specialized modal lists/content, Overlay, NPC and character/notification/tooltip, editor masters; actual consumer wiring and QA remain gated. Claude can run actual Playwright comparison at 320/390/1280 from the prep branch, share screenshots/failure list and update own assigned QA status. No integration/production ref change.


## World, feedback and editor follow-up

20 additional source variants in shared fixture: Overlay 1 (1267:25357), NPC choice/menu 5 (506:846/853), character nameplate/self/speech 3 (516:958/956/965), tooltip 1 (326:996), Notification/control/gift body 6 (1268:12704, 1399:13514, 521:1118), Editor chip/palette 4 (672:8009, 1407:13714).

- Overlay source 1280×720, dim #10080c 163/255, blur5, pad20, content stack400×593 with gaps24, title20/30 semibold, artwork400 square, item17/24 medium, caption14/21, action gap8 and medium pill outline buttons. Fixture uses existing opening-chocolate.png, not a replacement asset.
- NPC menu 150×142, pad6, radius16, four rows32px, glass matches HUD; source standalone row138×32, x12, r8, text14/22 regular -.28, standard cream, farewell cream65%, hover cream12%. Native buttons, local fixture actions only.
- Character nameplate 27h, gap6, x8, dark #2a141c 224/255, white 12/18 medium; self badge19×19 #edd1cd, dark 10/14 bold; speech min42h, r11, 7/11 pad, white, #2a1418 15/20 regular. Actual 3D rendering and timing/positioning remain deferred; CSS represents visual source, not a replacement for world render path.
- Tooltip32h r999, x12, 14/18 medium; toast44h r999, x20, 16/24 medium -.32, white/dark, drop shadow y2 blur20 alpha .08. Source toast nominal padding12 differs from visible 10px y due fixed height; CSS uses measured visible y10 and grows for wrapped text. Guide190×47 source SVG shape/clip and original glyphs; SVG export blur9 is Figma's exported rendering of source background blur18, browser comparison required. Gift body260×42, pink #f0d5d6, r24, x14, text15/22 medium -.3, action36×36, dismiss28×36 with original 16px SVG; tail14 rotated45°, outer51.799h. Local actions only; no auto-gift or save.
- Editor chips44 square / inner36 r7, 4px pad, None border #c6b6b8 and exact 20px source glyph. Palette source 490×191, wrap gap5, 40 color / 35 pattern reference swatches. Duplicate pattern IDs 4/22/24 and source order preserved, not treated as distinct runtime textures; texture mapping and responsive row count must follow actual approved consumer behavior. Selected outline added solely as functional fixture affordance; not a claimed extra Figma state. Editor Options 3, real character cards and actual runtime pattern assets still unimplemented.
- Total 206 represented variants (116 basic + 90 master). Static checks: 12 JS sources including inline individually and combined parse; fixed duplicate global stack symbol with private fixture scope. 12 external token references in new world CSS defined, missing 0. Browser validation and artwork loading not executed. Remaining custom Media4 / specialized list/content masters / Editor Options3 and live consumer wiring. 14-B Claude to run 3-width actual QA with screenshot and runtime error results; only merge/integrate after gates. No account write, existing PR18/integration/production changes.
