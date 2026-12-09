# G4 screen structure checker (preparation)

81 screen cases, 243 width combinations (320/390/1280) before confirmed exclusions. Eight preliminary role contracts use observed Figma names and existing shared CSS rules. Exact source component IDs, per-screen variant/route identity, approved exclusions, case-specific role counts and remaining mappings are unresolved; all 81 runtimeRoute fields deliberately null, so actual coverage cannot pass yet. CSSOM checks verify shared stylesheet rule exists and matches visible DOM, computed property and nested children, not cascade provenance for every property. This is not screenshot or functional QA. Synthetic observations tested through the actual validator in JS execution; no Playwright/Node CLI/browser run. G3 approval required before live integration; admin 19 and non-exposed postcard 3 excluded from runtime edits, explicit case exclusions require approval references. No runtime files edited.

Results: {"cases":81,"roles":8,"casesWithKnownRoles":41,"unresolvedRoutes":81,"checks":21}

- PASS normal accepted
- PASS missing root
- PASS duplicate root
- PASS wrong route identity
- PASS missing master
- PASS duplicate master
- PASS class-only clone
- PASS wrong variant
- PASS overridden display
- PASS missing child
- PASS detached child
- PASS child CSS missing
- PASS wrong width
- PASS wrong URL
- PASS duplicate role
- PASS three widths accepted
- PASS missing viewport rejected
- PASS duplicate rejected
- PASS unapproved route rejected
- PASS unmapped role rejected
- PASS real inventory cannot pass without routes
