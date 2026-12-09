# G2 basic component implementation contract (preparation, not runtime approval)

Sources: Figma file jzgUUNCrSDmACH3dWpoxgT, Button 506:862, Input 531:1830, Icon button 521:1016 (read-only live component inspection); code 54a8517, ui545/proto.css and ui545/tokens/tokens.css; Claude inventory [4e671c4 qa/ds-sync/component-map.md](https://github.com/not2byul-sys/cine-rendezvous/blob/4e671c4/qa/ds-sync/component-map.md).

## Verified variant matrix
Button: 96 variants = 4 sizes × 2 shapes × 3 styles × 4 states.
| Size | Height | Horizontal padding | Gap |
|---|---:|---:|---:|
| Small | 36 | 12 | 6 |
| Medium | 42 | 16 | 6 |
| Large | 44 | 20 | 6 |
| XLarge | 54 | 24 | 6 |
Rounded radius 12; Pill radius 999. Outline sample width is 2px greater than filled equivalent; do not infer border implementation without reading stroke alignment. Style Primary/Secondary/Outline, State Default/Disabled/Hover/Pressed. Native focus-visible is an accessibility requirement, not a fifth Figma variant. Text Label, Show icon, Icon swap, Show hit area are properties. No fixed widths from sample labels.
Input has exactly five variants (not full Cartesian product): text field 320×48 default/focus/error (531:1831,1077:890,1077:892), name field 206×48 default (654:7227), text area 390×100 default (516:969). Text field outer radius 0 is not proof of inner input radius; inspect internal layers before implementing. Text area radius 12 and padding 12. Name field radius 12, left padding 10. Width is sample/constraint, not a fixed width for every consumer.
Icon button: 15 variants; Glass 36/34/32 × Default/Hover/Disabled; Plain and Danger 32 × same 3 states. Glass and Danger radius 999; Plain radius 12. Icon swap and Show hit area. Do not manufacture absent combinations.

## Proposed implementation order and scope
1. Read resolved variable aliases, text layers, fill layers, strokes, effects and responsive modes of each actual variant; compare existing token generation snapshot. Freeze verified semantic mappings. Current --cine-modal-button-height =42 while existing modal footer CSS is 48. Figma shared footer 566:5794 actually contains XLarge Rounded 54px buttons (566:5796, 566:5799, 566:5801). Gap 12px, top padding 8px; do not change existing runtime 48px during G1. --cine-size-field-height=48 and field padding-x=12 exist; inspect component layers and usage first.
2. Use a single opt-in basic button style contract (proposed .cine-btn with explicit size/shape/style data attributes, not global button selector). Native button for actions, existing link semantics for navigation; preserve handlers, ids, names, type, disabled, aria, keyboard activation and focus. Avoid changing label, form submission, event delegation or gameplay timing. No runtime import or legacy rule removal until G1 verified and G2 migration gate.
3. Add real production component implementation and isolated validation page importing the SAME implementation, no duplicate preview CSS. Validate all 96 Figma combinations plus icon property, keyboard focus, disabled activation, long Korean labels and width behavior. Test 320/390/1280, reduced motion, hover capability. Compare screenshot with Figma and computed sizes, typography, states, colors, border and effects.
4. Migrate one low-risk existing consumer first, after confirming actual Figma instance: modal footer (.vc-modal-footer primary/secondary), current proto.css 96/100/425 has overrides; 48px is not represented in base Button size set. Actual Figma master footer uses XLarge 54px. The current 48px runtime differs from the new Figma target: preserve legacy runtime until an individually approved G2 migration and visual verification; do not invent a 48px Figma variant. Compare original behavior and visual intent. Keep old class names until handlers checked. Do not replace account forms during P0 safety patch.
5. Input: use existing native input/textarea and preserve validity, password semantics, autocomplete, id and submission; start with non-account consumer only after resolving name-field edit behavior. Existing .vc-name-field input opens edit, not generic editable text field. Avoid conflating.
6. Icon button: preserve actual SVG assets and accessible names, hit area separate from visual geometry. No migration of HUD/3D controls until G3/G4, unless individually reviewed.
7. Then master composition, patterns, screens; no bulk regex replacement of 673 button rule occurrences. No deletion of legacy CSS until coverage proven and G5.

## Gate and blockers
- Isolated Button implementation and fixture added on this draft branch; existing application imports, handlers and runtime unchanged. No new design values or assumption that all 96 variants are consumed.
- G1 #12–17 screenshot/interaction validation and integration still pending. P0 account safety independent.
- Button state paint, typography, stroke and footer instance geometry measured. Input/Icon button detailed paints/effects and other master/patterns still pending; current Figma and older token snapshot differ. Do not invent mapping.
- Existing duplicate Pattern / Overlay / Detail sets 1484:13692 and 1683:26798 need source instance comparison; not part of basic component implementation.
- Real browser and screenshot validation not performed by author.
- Production main, deployment, account/security settings and data remain separate authorization.


## 2026-12-09 · Button implementation checkpoint
Source: Figma live Button 506:862 (96 variants), Medium Rounded profiles 1456:30164–1456:30208 and four sizes; shared footer 566:5794. No changes to the Figma design or existing runtime.

| Size | Height | X padding | Font/line height | Weight | Tracking |
|---|---:|---:|---|---:|---:|
| Small | 36 | 12 | 13/18 | 500 | 0 |
| Medium | 42 | 16 | 15/20 | 500 | 0 |
| Large | 44 | 20 | 17/22 | 500 | 0 |
| XLarge | 54 | 24 | 17/22 | 600 | -0.3px |

Noto Sans KR. Gap 6px; icon slot 18×18; Rounded 12px/Pill 999px; Outline 1px INSIDE and included in layout (intrinsic width +2 vs filled). No effects. Primary default #f5ebdf / #1d0d12; hover/pressed wine overlay 6%/12%; disabled #625c56 / #dad6d1. Secondary #39252c / #f6f0ea; cream overlay 6%/12%; disabled #2e1a20 / #c6b6b8. Outline transparent/cream, stroke #f5ebdf at 77/255 alpha; hover cream at 31/255, pressed 20%; disabled stroke #625c56, ink #c6b6b8. Keep exact Figma values even where older CSS snapshot lacks an exact token; do not replace old global tokens.

### Consumer inventory and first migration gate
| Current height | Existing selectors (54a8517 app.css) | Current geometry / typography | Decision |
|---|---|---|---|
| 36 | L101 .pin .rw button; L247 .pin .cnote button; L541 #vc-first-gift .vc-gift-open/.vc-gift-close | row/note min-height 36, padding 6px 14px, 13px/500, pill | Investigate actual matching Figma master before any adoption; similar height alone is insufficient. |
| 44 | L47/L487 #ctxbar button; L141/L487 #actorMenu button; L178 .pin button.iv-ok; L549 .cine-pov-token | HUD/action uses mixed padding 13/18/20/22 and weights 500/600 | HUD/3D controls deferred to G3/G4. |
| 48 | L96 .pin button.p; L109 .ui545-pn-foot button.sec; L120 .qa134 .r button; L243/L284 quiz choices | 48 height; typically 8px 14px, 15px/500–600; quiz gaps 10px | Existing footer 48 versus Figma XL 54 confirmed; don't silently alter. Account-related consumers excluded during P0. |
| 54 | Figma shared footer | XL54, gap 12, top inset 8, widths fill/equal | Target only once migration is approved; exact Figma baseline. |

High-specificity `html.ui545 body #pn#pn#pn#pn` / `!important` legacy rules override an ordinary class. Do not escalate specificity globally. After G1, trace one non-account consumer and replace only its relevant scoped legacy declarations; preserve event selectors, ids, labels and native semantics. No blanket CSS replacement.

### Implemented in this branch
- `ui545/components/button.css`: opt-in native Button with size/shape/style, actual hover/active/disabled, focus-visible, label/icon slot. Same-value snapshot variables where verified; missing exact values preserved as literals. A long label may expand height rather than clip (accessibility exception, not a new size). Native disabled blocks activation; aria-disabled styling alone does not block link actions; actual link integration must retain existing guards.
- `qa/ds-sync/g2-button-preview.html`: isolated 96-variant matrix imports the exact component CSS and existing tokens, computed-style assertions for size, text, state and colors, native disabled click check, footer 54px example, long label and keyboard test. No service/account API or app entrypoint import. Preview-only fixture layout and forced state selectors. The page loads Noto Sans KR 600 explicitly; existing index font request has 400/500/700 only, so verify real 600 before migrating XL.
- Actual SVG/hit-area property and Input/Icon button implementation still pending. Browser screenshot comparison, font load, 320/390/1280 checks, keyboard/hover and consumer behavior still require browser verification; fixture is not a passing test report.
- G1 #12–14 passed Claude screen verification; #15–17 still collecting at 13:31 KST report. G2 adoption into existing runtime remains gated. No main/production merge/deploy.


## 2026-12-09 · 13-A Input / Icon button checkpoint

Figma read-only measurements: Input 531:1830 (5 variants), Icon button 521:1016 (15 variants), including nested Base/label/icon layers. No Figma mutation.

| Component | Geometry | Paint / typography |
|---|---|---|
| Text field (default/focus/error) | sample 320×48; Base radius 12, inside 1px stroke, x padding 12 | transparent; default stroke cream 77/255, focus cream 100%, error RGB 94%/40%/36%; placeholder #b8a5a9 → #e5d7c6 on focus/error; Noto Sans KR 14/20, 400, tracking -0.28px |
| Name field | sample 206×48; radius 12, inside stroke 1px, left 10; edit target 42×46, pencil 16 | cream stroke 30%, ink #f6f0ea, Noto Sans KR 14/21, 600, tracking -0.28px |
| Text area | sample 390×100; radius 12, padding 12 | same default field paint and label typography |
| Glass icon | 36/34/32 square, radius 999, icon 18 | #2e1a20 42%, white 18% 1px stroke, background blur 18, inset white 22% at y1, black 28% y8 blur24; hover cream overlay 31/255; disabled overall opacity .38 |
| Plain icon | 32 square, radius 12, close glyph 22 | transparent, hover cream overlay 31/255, disabled .38; no stroke/effects |
| Danger icon | 32 square, radius 999, trash glyph 16 | #281219 70%, cream stroke 50%, hover overall .85, disabled .38; no effects |

- Added opt-in `ui545/components/input.css` and `ui545/components/icon-button.css`. Only use snapshot variables whose values match Figma; missing exact variables stay literal. Figma Name field is an edit action, not a freely editable field. Existing app event handlers, account APIs, production imports, and existing CSS remain untouched.
- The same isolated `qa/ds-sync/g2-button-preview.html` now loads all three actual component styles and shows 96+5+15=116 Figma variants, native keyboard/click/focus controls, 44px reserved icon hit target, button icon property, long-label and footer example. `g2-icon-assets.js` uses exported source SVG geometry from Figma 521:1018, 506:883, 1244:2041, 791:9023 (not substitute glyphs); fixture only. `g2-input-icon-fixture.js` checks state, size, text, paint, icon dimensions, disabled activation, and overflow. Exact height comparison replaces rounding. FontFaceSet explicitly loads and checks Noto Sans KR 400/500/600 with Korean sample text; loading failure is a reported failure, not a pass.
- Accessibility decisions: separate live field, textarea focus feedback/vertical resize, native disabled buttons, explicit accessible names, keyboard focus outline, and 44px reserved native hit target for the 32px icon visual. No extra Figma variant is claimed. Name edit fixture only reports a click; actual bottom sheet remains unchanged. Button hit-area visual/property mapping and all service consumer integrations remain deferred until actual instance and layout verification.
- Browser execution, Figma screenshot comparison including glass compositing, actual Noto Sans KR load, responsive 320/390/1280, real keyboard/hover and service consumer migration remain unverified. 116 is the number of variants represented, not a passed test count. G1 integration and P0 account safety remain gates; no merge/production deployment.


## 13-A follow-up · 2026-12-09

- Updated the isolated prep branch from f121d4c to include latest test integration c55ea36. Verified the resulting two-parent commit b0778c8: exactly the 7 original G2 additions against c55ea36, and exactly the 6 integration files against f121d4c; no overlapping path, no modification of the integration ref.
- Checked exact values against c55ea36 `ui545/tokens/tokens.css`. Bound existing weight 400/500/600, tracking -0.28/-0.3, numeric 1/8/16/18/22/24 and exact cream hover/pressed colors `#f5ebdf1f`/`#f5ebdf33`, plus text field's 77/255-alpha border `--cine-editor-line-field` (#f5ebdf4d). Did not reuse a differently scoped editor field token for the Button outline, or round Name field 0.30 to 77/255. Keep measured 34px/44px, #b8a5a9, error RGB(94%,40%,36%), #2e1a20/#281219 and exact alpha literals where no matching snapshot primitive exists; no global token changes.
- Runtime 600-font import remains an explicit consumer-integration task; changing index.html now is out of scope. Source SVGs remain fixture-only; real consumer icon mapping and textarea focus confirmation remain open.
- Independent 10-B source check: integration c55ea36 and previously compared f152900 have exactly the same Git blob SHA for `ui545/app.css`: 6063175040d54f40f0ef2193900074a10ecde875. This is repository evidence only, not verification of the deployed asset, browser rendering, or interaction. Browser connection and public URL fetch failed in this session, so 3-width screenshots, actual hover/focus/seat/`?ui545=0`, deployment hash, and live font checks remain unverified. No account writes performed.
