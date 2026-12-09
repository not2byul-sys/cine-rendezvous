# RF05 / 18 — Screening list specification audit

Read-only review; Figma TO-BE, code AS-IS. No design, runtime or approval changes.

Specification node 1733:14336 says card 217 px, poster 189×252 (3:4), horizontal carousel, no shrink. Source master 1545:14261 is 390×432, horizontal gap 12 (809:9119), two visible frames:

| Source | Card | Artwork frame | Label area | Action |
|---|---|---|---|---|
| 1476:42546 Slot 1 | 248×432 | 220×293 | 189×69 | 220×42 |
| 1682:23045 Slot 4 | 217×432 | 189×293 | 189×69 | 189×42 |

Both have 14 px padding bound to 809:9113, radius bound to 568:6228, fill 1659:1218. The width itself is not bound in either card. Both use visible Medium Rounded Secondary Basic instances (1456:30180); prior fixture 47a88f7 uses Primary. Both delete instances hidden. The 189×293 unavailable artwork frame is not a 3:4 poster; check its inner artwork before attributing distortion. Do not normalize widths from AS-IS or silently change the source. The written specification and component geometry disagree; preserve both findings, clarify whether the intended 217 rule covers available and unavailable cards before changing the source or implementation. Existing code fixture uses 248/217 flex-basis; no deployment. Subsequent work: inspect nested artwork, pattern and screen instance dimensions, then update specification evidence. 13-A and 14-A dependencies remain unchanged.
