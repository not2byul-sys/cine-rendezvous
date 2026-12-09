# 13-A 추가 증거 — 안쪽 아이콘 선의 색 · 두께 전파(실제 견본 화면)

Basic 계약(1,644) 밖의 확인이다. 전파 검사 숫자에 더하지 않는다.

| 폭 | 대상 | 요소 | 칠해지는 선 | 색 변수 | 두께 변수 | 결과 | Figma 근거 |
|---:|---|---:|---:|---|---|---|---|
| 1280 | `.cine-icon-btn[data-style="glass"]` | 11 | 11 | `--cine-cream` | `--cine-hud-icon-stroke` | 통과 | I521:1018;791:9007;128:2307 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918) |
| 1280 | `.cine-icon-btn[data-style="plain"]` | 9 | 9 | `--cine-cream` | `--cine-hud-icon-stroke` | 통과 | I506:883;791:9005;128:2935 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918) |
| 1280 | `.cine-icon-btn[data-style="danger"]` | 8 | 8 | `--ds-color-semantic-action-delete-ink` | `1px(고정)` | 통과 | I1244:2041;1238:1967 stroke → semantic/action/delete-ink(1659:1414), strokeWeight 1(미바인딩) |
| 1280 | `.cine-name-field__edit` | 2 | 2 | `--cine-modal-ink` | `--cine-hud-icon-stroke` | 통과 | I791:9023;128:1995 stroke → semantic/modal-ink(1659:968), strokeWeight → size/hud-icon-stroke(505:918) |
| 390 | `.cine-icon-btn[data-style="glass"]` | 11 | 11 | `--cine-cream` | `--cine-hud-icon-stroke` | 통과 | I521:1018;791:9007;128:2307 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918) |
| 390 | `.cine-icon-btn[data-style="plain"]` | 9 | 9 | `--cine-cream` | `--cine-hud-icon-stroke` | 통과 | I506:883;791:9005;128:2935 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918) |
| 390 | `.cine-icon-btn[data-style="danger"]` | 8 | 8 | `--ds-color-semantic-action-delete-ink` | `1px(고정)` | 통과 | I1244:2041;1238:1967 stroke → semantic/action/delete-ink(1659:1414), strokeWeight 1(미바인딩) |
| 390 | `.cine-name-field__edit` | 2 | 2 | `--cine-modal-ink` | `--cine-hud-icon-stroke` | 통과 | I791:9023;128:1995 stroke → semantic/modal-ink(1659:968), strokeWeight → size/hud-icon-stroke(505:918) |
| 320 | `.cine-icon-btn[data-style="glass"]` | 11 | 11 | `--cine-cream` | `--cine-hud-icon-stroke` | 통과 | I521:1018;791:9007;128:2307 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918) |
| 320 | `.cine-icon-btn[data-style="plain"]` | 9 | 9 | `--cine-cream` | `--cine-hud-icon-stroke` | 통과 | I506:883;791:9005;128:2935 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918) |
| 320 | `.cine-icon-btn[data-style="danger"]` | 8 | 8 | `--ds-color-semantic-action-delete-ink` | `1px(고정)` | 통과 | I1244:2041;1238:1967 stroke → semantic/action/delete-ink(1659:1414), strokeWeight 1(미바인딩) |
| 320 | `.cine-name-field__edit` | 2 | 2 | `--cine-modal-ink` | `--cine-hud-icon-stroke` | 통과 | I791:9023;128:1995 stroke → semantic/modal-ink(1659:968), strokeWeight → size/hud-icon-stroke(505:918) |
