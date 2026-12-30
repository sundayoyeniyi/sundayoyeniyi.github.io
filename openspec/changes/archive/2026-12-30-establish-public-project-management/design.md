# Design

## Context

The exploration found one open repository issue, no milestones, and no linked Projects. The owner account had no Project with the proposed title. The existing Pages workflow publishes the validated default-branch revision, and the authoring guide already covers preview and disclosure review. The bootstrap change is complete and its specification deltas remain in the change directory. This change introduces a distinct project management capability. [Proposal](proposal.md) · [Authoring guide](../../../docs/authoring.md) · [Publishing guide](../../../docs/publishing.md)

## Goals / Non-Goals

**Goals** — Provide a reproducible setup and a single operating guide that a maintainer or coding agent can follow. Pair public delivery claims with repository evidence.

**Non-Goals** — Site navigation changes, Pages workflow changes, an account-wide issue taxonomy, custom Actions, and population of the full editorial and platform backlog.

## Decisions

### Configure one Project under the existing owner

Use the owner `sundayoyeniyi`, repository `sundayoyeniyi/sundayoyeniyi.github.io`, title **Professional Engineering Hub**, and description “Development, technical publishing and continuous evolution of my professional engineering website.” The shared Project gives all work a common planning model and keeps views independent. Separate Projects would require their own fields, workflows, and lifecycle checks.

Use `gh project create`, `edit`, and `link` for the Project and repository association. Keep it private through setup. Confirm public contents and obtain owner approval for visibility before changing it to public. Add the public README link after signed-out verification. The repository Projects tab and README are the discovery paths for this rollout.

### Use local planning fields and existing issue metadata

| Field | Values and conventions |
| --- | --- |
| Status | Reuse the built-in field. **Backlog** awaits selection. **Ready** has clear scope and acceptance criteria. **In Progress** means work has started. **In Review** includes review and any pending deployment, publication, or verification. **Done** requires verified completion and issue closure as completed. |
| Priority | **P0** essential or immediate, **P1** high priority, **P2** valuable enhancement, **P3** optional or exploratory. Leave unset on intake. |
| Work Type | **Platform** covers website capabilities, **Publication** covers technical articles, **Case Study** covers evidence-led engineering accounts, and **Maintenance** covers upkeep. GitHub supports account-level issue types, and the repository already exposes Task, Bug, and Feature. The Project-local single select limits the four new values to this roadmap. |
| Target Date | Optional item date for a credible delivery or publication target. Preserve the actual publication date in article frontmatter. |
| Repository fields | Reuse milestone, labels and assignee. Use the built-in Linked pull requests field where automatic closure at merge fits the acceptance criteria. Record ordinary PR references in the issue when verification follows merge. |

Keep five repository milestones as indicative horizons. Leave `due_on` unset and state the horizon in each description. Dates on individual issues can change as plans firm up. The foundations phase can close after the owner confirms bootstrap completion and dispositions any specific remaining gaps. [Issue #22](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/issues/22) · [Milestone API](https://docs.github.com/en/rest/issues/milestones?apiVersion=2026-03-10)

| Milestone | Indicative horizon | Outcomes |
| --- | --- | --- |
| Platform & Authoring Foundations | December 2026 | Credit the delivered Astro site, Markdown authoring, article rendering, validation and Pages delivery. Track concrete accessibility or publication-quality gaps where identified. |
| Site Presentation & Foundational Writing | January 2027 | Improve presentation of the engineering website and publish foundational technical writing. |
| AI-Native Engineering Practices | February–March 2027 | Publish approved technical material on AI-native workflows, the Engineering Handbook, AI Workspace, portable capabilities and lifecycle governance. |
| Architecture & Engineering Excellence | April–May 2027 | Publish architecture, Cloud & DevOps, production engineering and engineering excellence material and case studies. |
| Applied AI Engineering & Evolution | June 2027 onwards | Define and deliver an initial set of applied AI publications or experiments on agentic systems, LLM application architecture and evaluations. |

Retain the existing labels. Use these additional labels for concerns that the Project fields do not express.

| Colour | Labels and descriptions |
| --- | --- |
| `1D76DB` | `area:architecture` — software and trading systems architecture. `area:ai-native` — AI-native engineering. `area:cloud-devops` — cloud, delivery and operations. `area:engineering-excellence` — quality, review and standards. |
| `0E8A16` | `accessibility` — accessible interaction and reading. `performance` — speed and efficiency. `security` — public-safe security work. `seo` — indexing and metadata. `authoring` — writing tools and experience. `ci-cd` — validation and delivery. `documentation` — repository guides and references. |
| `5319E7` | `openspec` — work governed by an OpenSpec change. |
| `B60205` | `blocked` — progress awaits a stated prerequisite. |
| `FBCA04` | `roadmap` — issue approved by the maintainer for the Project. |

### Define and verify five views

All views include the repository filter `repo:sundayoyeniyi/sundayoyeniyi.github.io is:issue`. Treat the filter in each row as additional criteria. Resolve custom field qualifiers from GitHub and validate them with approved issues.

| View | Display and filter |
| --- | --- |
| Delivery Board | Board with Status columns. Show Priority, Milestone and Work Type. Keep all work types and unclassified intake visible. Archive closed unplanned or duplicate items where needed to keep the board clear. |
| Platform Backlog | Table of open Platform or Maintenance issues, with Status, Priority and Milestone. Support temporary milestone and priority filters. |
| Editorial Backlog | Table of open Publication or Case Study issues, including unscheduled items. Show Status, Priority, Milestone and Target Date. |
| Roadmap | Timeline of dated open issues with Target Date as the date binding. Use Milestone for grouping where supported. Milestones without due dates do not supply dated markers. |
| Completed Work | Table with `is:closed reason:completed status:Done`. Show Work Type and Milestone, with evidence reachable from the issue. |

### Use CLI-first setup and a repository runbook

Record the intended configuration, commands, read-back checks and UI procedures in `docs/project-management.md`. The README can point to this guide and the public Project. The existing authoring and publishing guides supply content and release procedures. A bootstrap script or manifest would add maintenance for a one-repository setup. Revisit it if repeated use justifies it.

| Operation | Method |
| --- | --- |
| Project, repository link, fields, and items | Use native `gh project` commands. Use GraphQL `updateProjectV2Field` for in-place Status option updates. Preserve existing option IDs and verify any defaults being renamed. Resolve IDs from live reads. |
| Labels and milestones | Use `gh label` for labels and REST milestone endpoints via `gh api`. Compare exact name, colour or horizon, and description before creating or updating. |
| Create and read views | Use REST API version `2026-03-10` for user-owned view creation where sorting or grouping is needed. Discover numeric user and field IDs for REST and node IDs for GraphQL. Use GraphQL for view inventory and supported in-place updates to name, layout, filter and visible fields. |
| UI settings | Set Roadmap date fields and applicable markers, adjust existing view sorting or grouping where needed, and configure native workflows. Verify the saved settings in the UI and read back the parts exposed through GraphQL. |

Discover before creating, including closed Projects and milestones. Reuse a verified match and report ambiguous matches or drift before making corrective changes. Keep stable resource IDs, compare values before writing, and leave matching entries untouched. The owner can use the authenticated `gh` session with owner access, `project` and appropriate repository permissions. Repository changes follow normal review and merge. The personal Project REST view endpoint requires a compatible user credential. [GitHub CLI Projects](https://cli.github.com/manual/gh_project) · [REST Project views](https://docs.github.com/en/rest/projects/views?apiVersion=2026-03-10) · [GraphQL Projects](https://docs.github.com/en/graphql/reference/projects)

### Gate intake and close only on evidence

| Event | Behaviour |
| --- | --- |
| An issue is approved for the roadmap | Select the website repository in the native auto-add workflow and filter by `is:issue is:open label:roadmap`. Configure Item added to set Backlog. Add approved historical issues explicitly when needed. Use the issue URL to check membership before retrying. |
| Work is selected, started, or submitted for review | Move to Ready, In Progress, or In Review deliberately. Create issues from the repository chooser or CLI so a filtered Project view does not supply unintended defaults. |
| Work passes acceptance | Record the evidence and close as Completed. Set Done explicitly by default. Enable close-to-Done automation only if the rule can reliably isolate completed issues and passes the pilot. |
| Work is cancelled, duplicated, or reopened | Use the matching GitHub reason for cancellation or duplication. Leave those items out of Completed Work. Configure Item reopened to set Backlog. If a reopened item was archived, restore it for retriage when needed. |

Disable PR-merged completion, PR-link-driven Project transitions, status-triggered auto-close and bidirectional issue-status sync. Native workflows cover intake and reopening while keeping advancement and evidence review under maintainer control. A custom Action would require a separate credential for the user-owned Project. [Built-in workflows](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations) · [Filtered intake](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/adding-items-automatically)

### Reuse existing authoring, specification and delivery workflows

Use Markdown templates so both the web chooser and CLI users can follow the same prompts. Agents can supply a reviewed issue body with `gh issue create --body-file`. YAML forms offer browser validation, while Markdown makes the same structure directly usable by agents. Leave `roadmap` off template defaults.

| Template | Prompts |
| --- | --- |
| Platform Enhancement | Context, problem or opportunity, objective, scope, exclusions, acceptance criteria, OpenSpec applicability and references. |
| Technical Publication | Proposed title, focus area, reader objective, topics, technical depth and references. Checklist for outline, draft, accuracy, diagrams where useful, confidentiality review, editorial approval, publication and live verification. |
| Engineering Case Study | Problem, context and constraints, approach, alternatives, trade-offs, implementation experience, outcomes, evidence and lessons. Checklist for evidence approval, technical review, confidentiality review, editorial approval, publication and live verification. |

For significant software changes, bridge the issue and OpenSpec using the issue URL and change ID. Use the applicable existing specification review, PR review and merge workflows. For ordinary content edits and article authoring, follow the authoring guide and standard PR review. For work requiring live evidence, use a non-closing PR reference and record the workflow run, revision and public URL on the issue after verifying the result. A deployment failure or delayed publication leaves the issue in review.

## Risks / Trade-offs

- **Unexpected public disclosure** — Review metadata and issue content before Project publication, and review anything placed in the public repository before it is pushed. Keep private evidence, credentials and confidential drafts outside both surfaces. Use approved, public-safe summaries and assets.
- **A closure or PR event implies delivery before verification** — Start with explicit verified closure and a deliberate Done update. Test a cancelled or duplicate issue and a separate reopened issue path. Re-read both issue and item if either update fails.
- **Saved UI settings drift from the runbook** — Verify workflow settings, roadmap dates, sorting and grouping where they are saved. Report discrepancies and reconcile through the documented method.
- **Roadmap placement with only a target date** — Test a dated issue and an undated issue before publication. If the expected behaviour is unavailable, record the observed limitation for owner disposition before marking the Roadmap complete.

## Migration Plan

1. Once implementation is authorised, inventory the repository and owner Project state. Reconcile the match by owner, title and association. Configure the privately staged Project, fields, labels, milestones, views and workflows.
2. Add the three templates and operating guide through repository review. Verify the chooser and CLI body path using up to two maintainer-approved real issues representing platform and editorial work. Verify non-matching items remain outside the Project. Reconcile the bootstrap issue as historical work only after checking the deployment evidence and obtaining the owner's disposition.
3. Repeat the configuration check and capture the zero-write comparison. After owner approval for public visibility, publish the Project, verify signed-out access and repository association, then add and verify the README link.
4. To pause a rollout, turn off intake and keep or return the Project to private as authorised. Revert the repository discovery link through normal review if needed. Keep issue history and existing Project values available for recovery.
