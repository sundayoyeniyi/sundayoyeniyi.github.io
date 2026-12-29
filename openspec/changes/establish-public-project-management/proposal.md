# Proposal

## Why

The engineering website is live, and upcoming site improvements, technical articles, and case studies need a shared place for prioritisation and delivery. A public GitHub Project will show planned work and verified outcomes for the website and its technical publications.

## What Changes

- Establish **Professional Engineering Hub**, one GitHub Projects v2 project owned by `sundayoyeniyi` and linked to `sundayoyeniyi/sundayoyeniyi.github.io`. Prepare it privately and publish it after the owner approves the public contents and visibility.
- Define a common status model, priority, work type, optional target dates, five milestone horizons, and saved delivery, backlog, roadmap, and completion views.
- Add three Markdown issue templates and a minimal label taxonomy. Use a maintainer-applied `roadmap` label to admit repository issues through native Project automation.
- Keep issue requirements in GitHub Issues and significant software capability changes in OpenSpec. Record deployment or publication evidence before closing work that depends on a live outcome.
- Document CLI-first setup, the settings maintained in the GitHub UI, and read-back checks in a single repository guide. Limit rollout to approved work needed to verify the setup. Introduce the wider backlog as routine issue management after rollout.

## Capabilities

### New Capabilities

- `public-project-management` — Repository-scoped intake, planning, progress tracking, and evidence-backed completion for website engineering and technical publishing.

### Modified Capabilities

## Impact

Implementation adds Project configuration and GitHub issue metadata, three files under `.github/ISSUE_TEMPLATE/`, `docs/project-management.md`, and a README link. It uses the existing Astro authoring, validation, and Pages deployment paths. Site navigation changes, custom Actions, and changes to the underlying publishing workflow are outside this rollout.

[Issue #22](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/issues/22) provides bootstrap context and is a candidate for reconciliation in the foundations milestone.
