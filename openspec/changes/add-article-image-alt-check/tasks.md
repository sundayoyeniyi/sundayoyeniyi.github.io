# Tasks

## 1. Image alternative text check

- [x] 1.1 Add tests to `tests/site.test.mjs`: Markdown, relative, HTML and `noscript` fallback images without alternative text fail, in published and draft articles, and each failure names the file and reports missing or blank alternative text; described images, including a relative one and a `noscript` fallback, and image syntax in code or HTML comments pass. Create the fixture articles and assets only in the existing isolated site fixture, leaving the repository's `src/content/writing/` untouched throughout validation. Verify the new tests fail before 1.2, because nothing rejects these images yet.
- [x] 1.2 Add the image check to `scripts/check-site.mjs` as described in design.md, and verify the tests from 1.1 and the existing tests pass with `npm test`.

## 2. Pre-publication review checklist

- [x] 2.1 Add the checklist to `docs/authoring.md`, folding in the existing review paragraph, and verify it against the "Pre-publication review guidance" requirement.

## 3. Integration

- [x] 3.1 Verify `npm run validate` and `npm test` pass, and that no fixture article or asset was written to `src/content/writing/` at any point.
