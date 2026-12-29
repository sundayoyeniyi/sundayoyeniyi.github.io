# Authoring articles

Use the Node.js version in `.nvmrc` for local work. Run `nvm use`, `npm ci`, and `npm run dev` from the repository root. Astro prints the local preview URL. `npm run validate` checks the production build, which omits drafts.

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

Review all copy, figures, screenshots, and claims before putting them in the public repository. Keep confidential drafts, personal details, and private project material outside this repository. The draft flag controls site generation. The source and its history are publicly accessible.

Set `draft: false` after approval, then run `npm run validate` and `npm test`. Follow the normal pull request and merge process. Live publication follows the Pages workflow after the authorized cutover. The [publishing instructions](publishing.md) cover activation and recovery.
