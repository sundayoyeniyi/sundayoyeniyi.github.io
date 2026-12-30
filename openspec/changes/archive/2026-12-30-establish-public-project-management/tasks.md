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

- [x] 3.1 Add the three Markdown issue templates. Verify the headings and checklists against the design and preview the issue chooser on the default branch after review and merge. Check the CLI body-file path with an approved issue.
- [x] 3.2 Complete the operating guide with entry criteria, issue and OpenSpec references, progress and closure rules, public disclosure, and the existing authoring and publishing links. Review the guide for consistency with the saved configuration and check its links.
- [x] 3.3 Use one maintainer-approved platform issue for the pilot. Verify admission on `roadmap`, one item per issue, retention of planning values after an issue edit, and exclusion of unapproved issues, other repositories, and PRs. Verify the platform issue appears in Platform Backlog and stays outside Editorial Backlog, and that dated and undated items appear where intended. Use the saved repository filter and read-back evidence for negative cases that do not warrant creating a new item.
- [x] 3.4 Verify deliberate progress and verified completion with the approved platform issue. Check the non-closing PR-reference path and confirm the issue remains open at merge while verification is pending. Verify that a closure without delivery is excluded from Completed Work, reopening moves the issue to Backlog, and verified completion puts it in Done and Completed Work.
- [x] 3.5 Review #22 with the owner. If approved for historical inclusion and closure, link the bootstrap deployment and verification evidence, associate the issue with the foundations milestone, and verify its issue reason and Project status. Record the disposition if the owner keeps it open or outside the Project.

## 4. Rollout verification and public visibility

- [x] 4.1 Repeat the documented setup checks across all configured resources. Record stable identities, any reported drift and zero writes for a matching configuration. Close any outstanding acceptance gaps before requesting the visibility decision.
- [x] 4.2 Have the owner review the Project and pilot contents, then publish only after explicit visibility approval. Verify public visibility through the API and check the repository Projects tab and all five views signed out.
- [x] 4.3 Add the repository README links to the guide and public Project through normal review. Verify that both resolve and that the Project link reaches the same public Project as the repository Projects tab.

## Rollout evidence

- Setup read-back confirmed one linked private Project, five saved views, five undated milestones, 14 added labels, and three enabled workflows. The original eight labels were retained. Two read-only inventories returned identical resource IDs and membership with zero writes. The GitHub UI confirmed the saved Roadmap binding and workflow targets.
- Issue #22 entered Backlog through the native `roadmap` rule. It retained one Project item and its planning values after the issue was updated. The platform view included it and the editorial view excluded it. A temporary Target Date placed it on the Roadmap and was cleared after verification. The issue was closed as completed with delivery evidence and verified in Completed Work with Status Done.
- The three Markdown templates landed in [PR #26](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/pull/26). GitHub returned the expected template bodies from `master`, and all three forms populated correctly from the issue chooser. The CLI body-file path was verified by creating approved platform issue [#28](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/issues/28).
- The owner approved making [Professional Engineering Hub](https://github.com/users/sundayoyeniyi/projects/4) public. GitHub's API confirmed public visibility and the repository association. Signed-out checks opened all five views and confirmed that the loaded [repository Projects tab](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/projects) lists the Hub and links to Project #4.
- [PR #27](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/pull/27) added the Hub link to the [default-branch README](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/blob/master/README.md). The rendered link was verified signed out and matches the Projects tab destination. [PR #29](https://github.com/sundayoyeniyi/sundayoyeniyi.github.io/pull/29) added the operating guide link. Both links were verified in the rendered README while signed out, and the guide opened successfully.
- The approved platform issue stayed out of the Project before it received `roadmap` and entered Backlog once after admission. It appeared in Platform Backlog and stayed outside Editorial Backlog. An issue edit preserved its item ID, work type, and status. Closing it as not planned left it outside Completed Work. Reopening returned it to Backlog. It stayed open in In Review when PR #29 merged, then entered Done and appeared in Completed Work after signed-out README verification.
- Two final read-only inventories matched across the public Project, repository association, views, workflow states, fields, labels, milestones, and membership. They required zero writes. Editorial matching is deferred to the follow-up below.

## Deferred follow-up

- When the maintainer approves a real technical article or engineering case study, create its issue using the matching template. Apply `roadmap`, set Work Type to Publication or Case Study, and verify that one item appears in Editorial Backlog and is excluded from Platform Backlog. Confirm it stays open through review and merge when publication verification is pending. Record the live article URL and deployment evidence before closing as completed and setting Done. This editorial pilot is carried forward beyond this change's archive.
