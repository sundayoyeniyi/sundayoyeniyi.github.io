# Proposal

## Why

The README establishes a public engineering profile, but a single page offers limited space for a professional introduction, technical writing, and curated evidence of engineering work. A small static site gives prospective employers and technical readers a stable place to find the profile and lets new writing be published independently of site changes.

## What Changes

- Establish a responsive Astro profile in the existing repository with Home, About, and approved public links. Keep **Software Engineer & Architect** as the overall positioning. Present **Trading Software Architecture** first, followed by **AI-Native Engineering**, **Cloud & DevOps**, and **Engineering Excellence**.
- Establish a Markdown-based Writing capability with validated metadata, stable article URLs, local preview, and a chronological index. Expose Writing in the public navigation when an approved article is available. Launching Home and About does not depend on authoring an article.
- Separate content, routes, layouts, styles, and assets. Document how to preview, review, and publish public content. Provide essential page metadata and validate the generated site.
- Plan one GitHub Actions workflow for validation and deployment. Preserve `https://sundayoyeniyi.github.io/` through a controlled switch from branch publishing to GitHub Actions, with a recorded recovery procedure.
- Defer a standalone Selected Work section, TradeAlpha and AI-native framework case studies, a public CV, topic pages, advanced publishing features, and a custom domain. The bootstrap uses owner-approved public material and remains independent of private project repositories.

## Capabilities

### New Capabilities

- `professional-profile` — A public Home and About experience, professional positioning, ordered focus areas, public evidence, and accessible navigation.
- `technical-writing` — Validated Markdown articles, stable routes, chronological discovery, and publication filtering.
- `github-pages-publication` — Validation of generated output, controlled publishing from the default branch, and recovery at the existing public URL.

### Modified Capabilities

## Impact

- The existing repository becomes the home of one static Astro application. The profile README remains the factual baseline and becomes the local development and authoring entry point after cutover.
- GitHub Pages publishing changes only at an authorized cutover. Home and About can launch with the current public URL and owner-approved content. The final introduction, public links and project summaries, first article timing, and HTTPS enforcement remain launch decisions.
