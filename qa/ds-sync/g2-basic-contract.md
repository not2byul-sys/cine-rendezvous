# G2 basic component implementation contract (preparation, not runtime approval)

Sources: Figma file jzgUUNCrSDmACH3dWpoxgT, Button 506:862, Input 531:1830, Icon button 521:1016 (read-only live component inspection); code 54a8517, ui545/proto.css and ui545/tokens/tokens.css; Claude inventory 4e671c4 qa/ds-sync/component-map.md.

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
1. Read resolved variable aliases, text layers, fill layers, strokes, effects and responsive modes of each actual variant; compare existing token generation snapshot. Freeze verified semantic mappings. Current --cine-modal-button-height =42 while existing modal footer CSS is 48 and Figma Large=44/XLarge=54. Never assume same semantic size. --cine-size-field-height=48 and field padding-x=12 exist; inspect component layers and usage first.
2. Use a single opt-in basic button style contract (proposed .cine-btn with explicit size/shape/style data attributes, not global button selector). Native button for actions, existing link semantics for navigation; preserve handlers, ids, names, type, disabled, aria, keyboard activation and focus. Avoid changing label, form submission, event delegation or gameplay timing. No runtime import or legacy rule removal until G1 verified and G2 migration gate.
3. Add real production component implementation and isolated validation page importing the SAME implementation, no duplicate preview CSS. Validate all 96 Figma combinations plus icon property, keyboard focus, disabled activation, long Korean labels and width behavior. Test 320/390/1280, reduced motion, hover capability. Compare screenshot with Figma and computed sizes, typography, states, colors, border and effects.
4. Migrate one low-risk existing consumer first, after confirming actual Figma instance: modal footer (.vc-modal-footer primary/secondary), current proto.css 96/100/425 has overrides; 48px is not represented in base Button size set. If actual master uses its own geometry, preserve through explicit master composition/size exception, not an invented base variant. Compare original behavior and visual intent. Keep old class names until handlers checked. Do not replace account forms during P0 safety patch.
5. Input: use existing native input/textarea and preserve validity, password semantics, autocomplete, id and submission; start with non-account consumer only after resolving name-field edit behavior. Existing .vc-name-field input opens edit, not generic editable text field. Avoid conflating.
6. Icon button: preserve actual SVG assets and accessible names, hit area separate from visual geometry. No migration of HUD/3D controls until G3/G4, unless individually reviewed.
7. Then master composition, patterns, screens; no bulk regex replacement of 673 button rule occurrences. No deletion of legacy CSS until coverage proven and G5.

## Gate and blockers
- Preparation only; runtime code unchanged. No new design values, no assumption that all 96 variants are currently consumed.
- G1 #12–17 screenshot/interaction validation and integration still pending. P0 account safety independent.
- Need detailed Figma paint/text/effect/variable and instance checks; new Figma values and old token snapshot differ. Do not invent mapping.
- Existing duplicate Pattern / Overlay / Detail sets 1484:13692 and 1683:26798 need source instance comparison; not part of basic component implementation.
- Real browser and screenshot validation not performed by author.
- Production main, deployment, account/security settings and data remain separate authorization.
