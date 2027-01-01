# Design

## Context

`scripts/check-site.mjs` already reads every article source file, drafts included, to validate frontmatter. Drafts are not built, so a check of `dist` would miss them. See proposal.md for motivation.

Probed in memory with the locked `@astrojs/markdown-satteri` 0.5.1:

- A Markdown image without alternative text renders with `alt=""`. An HTML `img` without `alt` renders without the attribute.
- A relative Markdown image renders as an `img` carrying only an `__ASTRO_IMAGE_` attribute, whose JSON value holds `alt` and `src`. `parse5` lowercases the attribute name.
- Image syntax in code and `img` tags in HTML comments produce no `img` element.

## Goals / Non-Goals

**Goals:**

- Judge images as the site's Markdown processor reads them, without a second Markdown parser.

**Non-Goals:**

- Judging whether alternative text is meaningful.
- SVG `image` elements, CSS backgrounds, and images in page templates.

## Decisions

### Inspect each source file's rendered body

Render the body (after the frontmatter) of each file with `createSatteriMarkdownProcessor`, syntax highlighting off, and inspect the `img` elements with `parse5`. Parse the rendered body as the content of a `body` element with scripting disabled (`scriptingEnabled: false`), and walk `template` contents too. The `parse5` default treats `noscript` content as text, which would hide a fallback image, and a template-context fragment drops an image after a stray `col`. `parse5` also drops images inside `select`, which browsers with customizable selects keep, so rename `select` tags before parsing. For a relative image, read `alt` and `src` from the placeholder's JSON. Blank means empty after trimming.

Alternatives: matching the source text with regular expressions misreads code and reference-style images. A processor plugin would depend on how raw HTML reaches plugins, which was not tested.

### Extend the existing site check

Add the check to `scripts/check-site.mjs`, where the source files are already read. Rendering is asynchronous, so the check becomes asynchronous. A separate script would need its own file discovery, frontmatter handling and wiring into `validate`.

### Fail like the other checks

Stop at the first offending image, in sorted file order. The message names the file and a short image source, and states that the image's alternative text is missing or blank. A `data:` URL shows only its media type, and other sources are cut at 80 characters.

## Risks / Trade-offs

- The relative-image placeholder is internal to Astro. If an upgrade changes it, the image has no `alt` attribute to find and the check fails rather than passing. A test with a described relative image catches this.
- The check runs after the build, so a build failure is reported first.
- Any non-blank text passes, including unhelpful text. The review checklist covers quality.
