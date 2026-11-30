# Remaining external bindings and original assets (2026-12-01)

## Scope
The three remaining Notion requests are not completed by this documentation:
- 21 product images and 8 package images from the Notion snack database.
- Cloudflare Pages KV binding and real save/review verification.

## Original images
Source: https://app.notion.com/p/4254e628d9ae81b89090c338dccec8a2
Use the actual attachment files, not the existing rendered thumbnails or search images. The import script contains the exact filenames and Notion page IDs, including the two code IDs (reglisse, cacahuete) checked against index.html.

From the root of the latest test branch:
```sh
node scripts/import-notion-snacks.mjs --dir /absolute/path/to/original-notion-attachments
```
Alternatively run with NOTION_TOKEN already configured in the local environment for an integration that can read those Notion pages:
```sh
node scripts/import-notion-snacks.mjs
```
Never commit the token or signed URLs. The script validates all 29 files before writing, keeps their original formats and preserves the existing item IDs and administrator overrides. It adds the three previously undefined package entries (cone, croi, reglisse) only with the corresponding originals.
Check the actual illustrations, run the complete QA suite, check git diff, then commit index.html and qa95_assets/snack/notion/ together. Do not mark the two image requests complete until this has happened.

## Cloudflare KV
The actual Pages project configuration is not stored in this repository. The existing API requires:
- REVIEWS: the project’s existing review KV namespace.
- SETTINGS: the existing account/configuration KV namespace (save.js otherwise falls back to REVIEWS).
Use the existing namespace IDs rather than creating replacements or binding Preview to production data without approval. Inspect bindings in Cloudflare Pages > cine-rendezvous > Settings > Bindings for the Preview environment. Do not expose credentials or change Production settings during test work. If the appropriate Preview namespace is missing, obtain the account owner's approval before creating one.

After preview redeployment, check read-only API status:
```sh
node scripts/check-preview-storage.mjs https://ui-v545-integrate-20261201.cine-rendezvous.pages.dev
```
A passing read-only check does not prove writes or persistence. Use a dedicated QA account and test film on isolated preview storage for registration, save, reload, review creation/edit and read-back from a second session. Do not modify real users or real film reviews. Report the confirmed deployment URL, commit and results before changing the Notion request status. Do not merge main or deploy production.
