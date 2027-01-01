# Authoring articles

Use the Node.js version in `.nvmrc` for local work. Run `nvm use`, `npm ci`, and `npm run dev` from the repository root. Astro prints the local preview URL. `npm run validate` checks the production build, which omits drafts, and checks the images in every article, drafts included.

Create a Markdown file in `src/content/writing/` with this frontmatter. Replace the example values with your approved content.

```yaml
---
title: "Article title"
description: "One sentence explaining what the reader will learn."
published: "2026-01-15"
area: "Trading Software Architecture"
draft: true
slug: "article-title"
tags: [architecture]
featured: false
---
```

`title`, `description`, `published`, `area`, `draft`, and `slug` are required. `tags`, `featured`, and `updated` are optional. Use quoted calendar dates in `YYYY-MM-DD` format. Choose one of Trading Software Architecture, AI-Native Engineering, Cloud & DevOps, or Engineering Excellence for `area`.

Use lowercase letters, digits, and hyphens for the slug. The public path is `/writing/<slug>/`. Keep the slug when you rename or reclassify a published article. The Writing index sorts by publication date, and the homepage shows up to three of the newest published articles marked `featured: true`.

Open `/writing/<slug>/` on the development server to preview a draft. Start article body headings at `##` so the title stays the page heading. Review the rendered text, links, and attached assets at narrow and wide widths. The development Writing index marks drafts so you can find them during review.

## Review before you publish

A draft file is public once you commit it, because this repository and its history are public. The draft flag only controls site generation. Keep confidential drafts, personal details, and private project material outside this repository.

Complete the confidentiality and asset reviews before you commit, and the rest before you set `draft: false`.

- [ ] **Confidentiality:** all copy, claims, examples, figures, and screenshots are safe to make public, and evidence is approved for release.
- [ ] **Technical accuracy:** claims, trade-offs, diagrams, and examples are correct and verified.
- [ ] **Assets:** you may publish each image and attachment, and each image's alternative text says what a reader needs from it.
- [ ] **Editorial approval:** the article is approved for publication.

`npm run validate` fails when an article image has missing or blank alternative text, in drafts too. There is no exception for decorative images. It cannot judge whether the text is useful, and passing it does not show that the content is safe to publish.

Set `draft: false` after approval, then run `npm run validate` and `npm test`. Follow the normal pull request and merge process. Live publication follows the Pages workflow after the authorized cutover. The [publishing instructions](publishing.md) cover activation and recovery.
