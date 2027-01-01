# Proposal

## Why

Nothing stops an article image without alternative text from being published, and the review to do before publishing an article is not written down in one place. The collection has no articles yet, so both can be settled before the first one.

https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/issues/39

## What Changes

- Validation fails when an article image has no non-blank alternative text. This covers Markdown images and HTML `img` elements, in published and draft articles. There is no exception for decorative images for now.
- The authoring guide gets a short pre-publication review checklist, which states that committed drafts are public.

Out of scope:

- Automated secret scanning of any kind, including credential patterns, scanner libraries, bypass markers and credential fixtures. Secret scanning is a cross-cutting capability, not a concern of this repository alone. It starts as a separate work stream outside this project and will be delivered separately to meet this project's needs.
- A Git hook for the new check.
- Replacing human confidentiality or editorial approval.
- Automated prose or style scoring.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `technical-writing`: adds requirements for article image alternative text and for pre-publication review guidance.

## Impact

- `scripts/check-site.mjs`, `tests/site.test.mjs` and `docs/authoring.md`.
- No new dependency and no workflow change. `npm run validate` and the Pages workflow already run the site check.
