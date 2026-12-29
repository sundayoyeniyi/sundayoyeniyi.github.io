# Tasks

## 1. Private Project and repository metadata

- [x] 1.1 After implementation approval, check `gh` authentication, Project access and repository permissions. Inventory owner Projects including closed Projects, linked Projects, all-state issues and milestones, and labels. Record the exact matches and any differences in the setup results.
- [x] 1.2 Create or reuse the private **Professional Engineering Hub** and link it to the website repository. Read back its owner, title, description, visibility and repository association. Confirm only one intended Project.
- [x] 1.3 Configure the built-in Status options and order, Priority, Work Type and Target Date. Read back names, data types and options. Confirm one Status field and preserve any reused IDs.
- [x] 1.4 Create the agreed labels and five milestones. Confirm the existing labels, new names, descriptions, colours and indicative horizons, and verify that due dates are unset.
- [x] 1.5 Document the inventory, creation and verification commands for these resources in the project-management guide. Run the documented read commands and confirm they identify the configured resources.

## 2. Saved views and workflows

- [x] 2.1 Create or configure the five views. Read back their names, layouts, filters and available field settings. Check Status grouping and the Roadmap date binding in the UI.
- [x] 2.2 Configure the website-repository auto-add rule, Backlog default and reopening workflow. Verify saved repository, filter, enabled states and status targets. Check that workflows that infer completion from merge or generic closure and bidirectional sync are disabled under the baseline.
- [x] 2.3 Document view and workflow setup, API coverage and the remaining UI steps. Verify the configuration from fresh reads and the saved settings screens.

## 3. Repository guidance and pilot

- [ ] 3.1 Add the three Markdown issue templates. Verify the headings and checklists against the design and preview the issue chooser on the default branch after review and merge. Check the CLI body-file path with an approved issue.
- [x] 3.2 Complete the operating guide with entry criteria, issue and OpenSpec references, progress and closure rules, public disclosure, and the existing authoring and publishing links. Review the guide for consistency with the saved configuration and check its links.
- [ ] 3.3 Use up to two maintainer-approved website issues for a platform and editorial pilot. Verify admission on `roadmap`, one item per issue, retention of planning values after an issue edit, and exclusion of unapproved issues, other repositories, and PRs. Confirm the views separate the work types and that dated and undated items appear where intended. Use the saved repository filter and read-back evidence for negative cases that do not warrant creating a new item.
- [ ] 3.4 Verify deliberate progress and verified completion. Check the non-closing PR-reference path and confirm that a merge cannot complete an issue whose live verification is pending. Verify a completed issue enters Done and Completed Work, a reopened issue returns to Backlog, and a closure without delivery is excluded. Use approved work or approved lifecycle checks and leave the editorial pilot open if its publication is still pending.
- [x] 3.5 Review #22 with the owner. If approved for historical inclusion and closure, link the bootstrap deployment and verification evidence, associate the issue with the foundations milestone, and verify its issue reason and Project status. Record the disposition if the owner keeps it open or outside the Project.

## 4. Rollout verification and public visibility

- [ ] 4.1 Repeat the documented setup checks across all configured resources. Record stable identities, any reported drift and zero writes for a matching configuration. Close any outstanding acceptance gaps before requesting the visibility decision.
- [ ] 4.2 Have the owner review the Project and pilot contents, then publish only after explicit visibility approval. Verify public visibility through the API and check the repository Projects tab and all five views signed out.
- [ ] 4.3 Add the repository README links to the guide and public Project through normal review. Verify that both resolve and that the Project link reaches the same public Project as the repository Projects tab.

## Private rollout evidence

- Setup read-back confirmed one linked private Project, five saved views, five undated milestones, 14 added labels, and three enabled workflows. The original eight labels were retained. Two read-only inventories returned identical resource IDs and membership with zero writes. The GitHub UI confirmed the saved Roadmap binding and workflow targets.
- Issue #22 entered Backlog through the native `roadmap` rule. It retained one Project item and its planning values after the issue was updated. The platform view included it and the editorial view excluded it. A temporary Target Date placed it on the Roadmap and was cleared after verification. The issue was closed as completed with delivery evidence and verified in Completed Work with Status Done.
- The owner deferred the editorial pilot. A positive editorial matching check and live reopen and non-delivery checks remain pending. The three local Markdown templates passed frontmatter and content checks. The default-branch chooser and new issue creation check remain pending repository review and an approved pilot. Public visibility and the README discovery link remain pending owner approval.
