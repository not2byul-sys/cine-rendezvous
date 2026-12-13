# 151 · Cream 레거시 명칭 · 참조 전수 조사

기준 SHA: HEAD(작업 트리), 대상: ui545/**(.css .js .svg .html, tokens.css 정의는 정의 열에만) · index.html · editor/**

## A. 이름에 cream / f5ebdf 가 들어간 CSS 변수 — 25개

| 이름 | 정의(토큰층) | 계산값 | 참조 수 | 참조 파일(상위 6) |
| --- | --- | --- | --- | --- |
| `--cine-3d-lobby-floor-cream` | `var(--ds-color-3d-primitive-color-e1dbd1)` | `#e1dbd1` | 0 |  |
| `--cine-3d-scene-cream` | `var(--ds-color-3d-primitive-color-f6ecc8)` | `#f6ecc8` | 0 |  |
| `--cine-cream` | `var(--ds-color-semantic-surface-light)` | `#f0e9dc` | 53 | ui545/app.css×23, ui545/components/hud-master.css×7, ui545/components/selection.css×7, ui545/proto.css×4, ui545/components/special-content.css×4, ui545/components/world-feedback.css×3 |
| `--cine-cream-muted` | `var(--ds-color-semantic-text-on-light-muted)` | `#725d52` | 1 | ui545/app.css×1 |
| `--cine-cream-primary-ink` | `var(--ds-p-color-fff5e6)` | `#fff5e6` | 0 |  |
| `--cine-cream-secondary` | `var(--ds-p-color-e8d7b6)` | `#e8d7b6` | 0 |  |
| `--cinema-cream` | `#f3e4c4` | `#f3e4c4` | 2 | ui545/app.css×1, ui545/components/selection.css×1 |
| `--color-border-cream-22` | `var(--ds-color-color-cream-22)` | `#f5ebdf38` | 1 | ui545/components/special-content.css×1 |
| `--color-border-cream-30` | `var(--ds-color-semantic-border-default)` | `#f5ebdf4d` | 18 | ui545/app.css×8, ui545/proto.css×3, ui545/components/special-content.css×2, ui545/components/input.css×2, ui545/components/modal-master.css×1, ui545/components/selection.css×1 |
| `--ds-color-color-cream-22` | `#f5ebdf38` | `#f5ebdf38` | 0 |  |
| `--ds-color-color-cream-30` | `#f5ebdf4d` | `#f5ebdf4d` | 0 |  |
| `--ds-color-color-f5ebdf1f-exact` | `#f5ebdf1f` | `#f5ebdf1f` | 0 |  |
| `--ds-color-color-f5ebdf2e` | `#f5ebdf2e` | `#f5ebdf2e` | 0 |  |
| `--ds-color-color-f5ebdf38` | `#f5ebdf38` | `#f5ebdf38` | 0 |  |
| `--ds-color-color-f5ebdf4d` | `#f5ebdf4d` | `#f5ebdf4d` | 2 | ui545/app.css×1, ui545/components/selection.css×1 |
| `--ds-color-color-f5ebdfa6` | `#f5ebdfa6` | `#f5ebdfa6` | 0 |  |
| `--ds-p-color-f5ebdf` | `var(--ds-pal-secondary-200)` | `#f0e9dc` | 7 | ui545/components/hud-master.css×2, ui545/app.css×1, ui545/components/button.css×1, ui545/components/selection.css×1, ui545/components/special-list.css×1, ui545/components/inventory.css×1 |
| `--ds-p-color-f5ebdf1f` | `#f5ebdf1f` | `#f5ebdf1f` | 1 | ui545/components/special-content.css×1 |
| `--ds-p-color-f5ebdf33` | `#f5ebdf33` | `#f5ebdf33` | 1 | ui545/components/hud-master.css×1 |
| `--ds-pal-exact-f5ebdf-0` | `#f5ebdf00` | `#f5ebdf00` | 0 |  |
| `--ds-pal-exact-f5ebdf-1200` | `#f5ebdf1f` | `#f5ebdf1f` | 0 |  |
| `--ds-pal-exact-f5ebdf-5000` | `#f5ebdf80` | `#f5ebdf80` | 0 |  |
| `--ds-pal-exact-f5ebdf-600` | `#f5ebdf0f` | `#f5ebdf0f` | 1 | ui545/components/inventory.css×1 |
| `--iv-cream` | `(로컬/파일 내 정의)` | `` | 1 | ui545/proto.css×1 |
| `--vc-cream` | `(로컬/파일 내 정의)` | `` | 2 | ui545/proto.css×2 |

## B. 직접 지정 Cream 값(#F5EBDF · rgba(245,235,223,…)) — 18종

| 값 | 참조 수 | 파일 |
| --- | --- | --- |
| `#f5ebdf` | 97 | ui545/proto.css×32, ui545/legacy-inline/04-before-proto.css×28, ui545/app.css×22, ui545/onboarding.css×7, index.html×7, editor/editor.css×1 |
| `rgba(245,235,223,.5)` | 12 | ui545/proto.css×8, ui545/app.css×4 |
| `rgba(245,235,223,.3)` | 3 | ui545/app.css×2, ui545/proto.css×1 |
| `#f5ebdf80` | 3 | ui545/proto.css×3 |
| `rgba(245,235,223,.12)` | 2 | ui545/app.css×1, ui545/proto.css×1 |
| `rgba(245,235,223,.1)` | 2 | ui545/proto.css×1, ui545/components/world-feedback.css×1 |
| `rgba(245,235,223,.16)` | 2 | ui545/proto.css×2 |
| `rgba(245,235,223,.93)` | 2 | ui545/proto.css×2 |
| `#f5ebdf4d` | 1 | ui545/app.css×1 |
| `rgba(245,235,223,1)` | 1 | ui545/app.css×1 |
| `rgba(245,235,223,.1215686275)` | 1 | ui545/app.css×1 |
| `rgba(245,235,223,.94)` | 1 | ui545/proto.css×1 |
| `rgba(245,235,223,.14)` | 1 | ui545/proto.css×1 |
| `rgba(245,235,223,.18)` | 1 | ui545/proto.css×1 |
| `#f5ebdf33` | 1 | ui545/proto.css×1 |
| `#f5ebdf24` | 1 | ui545/proto.css×1 |
| `#f5ebdf26` | 1 | ui545/proto.css×1 |
| `#f5ebdf0f` | 1 | ui545/components/inventory.css×1 |
