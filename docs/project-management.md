# Project management

**Professional Engineering Hub** tracks engineering work on the website, technical publications, and case studies. GitHub Issues hold the requirements and completion evidence. The Project holds prioritisation and scheduling. OpenSpec defines significant software capabilities and changes.

## Intake and delivery

1. Start from Platform Enhancement, Technical Publication, or Engineering Case Study in the repository's issue chooser. From the CLI, fill the same headings in a reviewed Markdown body and use `gh issue create --repo "$repo" --title "$issue_title" --body-file "$issue_body"`. Supply a body file with the template's frontmatter removed. Include only information suitable for the public repository.
2. Apply the `roadmap` label after maintainer approval. Native automation admits matching open issues from this repository to Backlog. To backfill an approved existing issue, check membership before using `gh project item-add "$project" --owner "$owner" --url "$issue_url"`. Keep one Project item per issue. Leave Priority and Target Date unset until triage.
3. Set Work Type and a milestone when appropriate. Move to Ready once scope and acceptance criteria are clear, then to In Progress when work starts. In Review covers review and any pending deployment, publication, or live verification. Apply `blocked` only when the issue records the prerequisite.
4. Record the verification evidence on the issue, close it as completed, and explicitly set its Project status to Done. If either update fails, re-read the issue and its Project item and reconcile the incomplete update. Use the corresponding GitHub close reason for duplicates or unplanned work. Reopening a tracked issue returns it to Backlog. Restore an archived item if it needs to be worked on again.

For a significant software capability or architectural change, put the issue URL in the OpenSpec proposal and the change ID in the issue. Follow the normal PR review and validation process. Use an ordinary PR reference such as `Refs #22` when acceptance depends on a live result. Closing keywords and Development links can close issues at merge. Verify the Pages run, deployed revision, and live routes before closing any issue that requires deployment or publication. [PR linking and closure](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)

For articles and case studies, review the outline, technical accuracy, evidence and assets, confidentiality, and editorial approval before publication. Confirm the live article or case study and record its URL and deployment evidence on the issue. The article frontmatter contains the actual publication date. [Authoring guide](authoring.md) · [Publishing guide](publishing.md)

Keep issue and Project text, milestone descriptions, repo files, PRs, comments, and Actions output suitable for public disclosure. Use approved public evidence and sanitised descriptions. Keep confidential drafts, private implementation details, credentials, and unnecessary personal information outside the repository and Project. Astro's draft flag controls site generation. Repository files and Git history are public.

## Intended configuration

Use one GitHub Projects v2 project owned by `sundayoyeniyi`, linked to `sundayoyeniyi/sundayoyeniyi.github.io`. Use the title **Professional Engineering Hub** and description “Development, technical publishing and continuous evolution of my professional engineering website.” Prepare it privately. The owner approves the contents and the visibility change before publication.

| Field | Configuration |
| --- | --- |
| Status | Built-in. Backlog → Ready → In Progress → In Review → Done. Keep this option order. |
| Priority | Single select. P0 essential or immediate, P1 high priority, P2 valuable enhancement, P3 optional or exploratory. |
| Work Type | Single select. Platform, Publication, Case Study, Maintenance. |
| Target Date | Optional, indicative date for the intended delivery or publication. It is a planning aid, not a commitment. Leave it unset on issues for now. |
| Milestone, labels, assignee, linked PRs | Built-in repository metadata. |

| Milestone | Horizon in the description |
| --- | --- |
| Platform & Authoring Foundations | December 2026. Astro bootstrap, Markdown authoring, article rendering, validation and Pages delivery. |
| Site Presentation & Foundational Writing | January 2027. Engineering site presentation and foundational technical writing. |
| AI-Native Engineering Practices | February–March 2027. AI-native workflows, Engineering Handbook, AI Workspace, portable capabilities and lifecycle governance. |
| Architecture & Engineering Excellence | April–May 2027. Architecture, Cloud & DevOps, production engineering and engineering excellence. |
| Applied AI Engineering & Evolution | June 2027 onwards. Applied AI engineering publications and experiments, including agents, LLM applications and evaluations. |

Plan dates on a rolling basis. Near-term milestones, those being delivered now and next, have a target completion date set as the GitHub due date. Longer-term milestones stay undated until their delivery is close. The Project is public, so a date can read as a delivery commitment, and a missed one shows the milestone as overdue. The public roadmap should show deliberate planning without creating unnecessary pressure.

Review the dated milestones against progress. Move a date when the plan changes, and date the next milestone as its delivery approaches.

Preserve existing labels and descriptions. Use the following added labels.

| Colour | Labels |
| --- | --- |
| `1D76DB` | `area:architecture`, `area:ai-native`, `area:cloud-devops`, `area:engineering-excellence` |
| `0E8A16` | `accessibility`, `performance`, `security`, `seo`, `authoring`, `ci-cd`, `documentation` |
| `5319E7` | `openspec` — work governed by an OpenSpec change |
| `B60205` | `blocked` — progress awaits a stated prerequisite |
| `FBCA04` | `roadmap` — issue approved by the maintainer for the Project |

Every view starts with `repo:sundayoyeniyi/sundayoyeniyi.github.io is:issue`.

| View | Additional filter | Display |
| --- | --- | --- |
| Delivery Board | None | Board with Status columns. Show Priority, Milestone, and Work Type. |
| Platform Backlog | `is:open work-type:Platform,Maintenance` | Table with Title, Status, Priority, and Milestone. Sort by Priority ascending. |
| Editorial Backlog | `is:open work-type:Publication,"Case Study"` | Table with Title, Status, Priority, Milestone, and Target Date. Sort by Target Date ascending. |
| Roadmap | `is:open has:target-date` | Roadmap grouped by Milestone. Bind Target date to Target Date and leave Start date unset. |
| Completed Work | `is:closed reason:completed status:Done` | Table with Title, Work Type, and Milestone. |

## Inspect and set up the Project

Use the owner-authorised `gh` session with Project and repository permissions. Scan the owner's open and closed Projects for the exact title and verify the repository association before reusing it. If more than one matches, or one matches with unexpected access, association, or contents, report the difference before changing anything. The same rule applies to field types and options, views, labels, and milestones.

```sh
owner=sundayoyeniyi
repo=sundayoyeniyi/sundayoyeniyi.github.io

gh project list --owner "$owner" --closed --limit 100 --format json \
  --jq '{totalCount, matching: [.projects[] | select(.title == "Professional Engineering Hub")]}'
gh api --paginate "repos/$repo/labels?per_page=100"
gh api --paginate "repos/$repo/milestones?state=all&per_page=100"
gh api --paginate "repos/$repo/issues?state=all&per_page=100" \
  --jq '[.[] | select(has("pull_request") | not) | {number, state, labels: [.labels[].name], milestone: .milestone.title}]'
```

If the owner has more than 100 Projects, paginate the GraphQL `user.projectsV2` connection to check for duplicate names. When inventory confirms the Project is missing, create it with `gh project create --owner "$owner" --title "Professional Engineering Hub" --format json` and confirm `public: false` before further setup. Set `project` to the returned number. Use `gh project edit "$project" --owner "$owner" --description "$description"` and `gh project link "$project" --owner "$owner" --repo "$repo"` only when required.

```sh
gh project view "$project" --owner "$owner" --format json
gh project field-list "$project" --owner "$owner" --limit 100 --format json
gh project item-list "$project" --owner "$owner" --limit 100 --format json

gh api graphql -F number="$project" -f owner="$owner" -f query='
  query($owner: String!, $number: Int!) {
    user(login: $owner) {
      projectV2(number: $number) {
        id title shortDescription public
        repositories(first: 20) { nodes { nameWithOwner } }
        views(first: 30) {
          nodes {
            id number name layout filter
            configuration { visibleFields(first: 20) { nodes { ... on ProjectV2FieldCommon { name } } } }
            verticalGroupByFields(first: 10) { nodes { ... on ProjectV2FieldCommon { name } } }
            groupByFields(first: 10) { nodes { ... on ProjectV2FieldCommon { name } } }
            sortByFields(first: 10) { nodes { direction field { ... on ProjectV2FieldCommon { name } } } }
          }
        }
        workflows(first: 30) { nodes { id name enabled } }
      }
    }
  }' --jq '.data.user.projectV2'
```

For missing custom fields, use `gh project field-create` with `--data-type SINGLE_SELECT --single-select-options P0,P1,P2,P3` for Priority, `--data-type SINGLE_SELECT --single-select-options 'Platform,Publication,Case Study,Maintenance'` for Work Type, and `--data-type DATE` for Target Date. For Status, use `updateProjectV2Field` through `gh api graphql` with the field node ID and complete ordered option set. Include existing IDs for preserved options. In a fresh default Project, rename Todo to Backlog and preserve the In Progress and Done options. Compare the resulting option IDs and order with the preflight inventory.

Use `gh label create "$label" --repo "$repo" --color "$color" --description "$description"` for missing labels. For missing milestones use `gh api --method POST "repos/$repo/milestones" -f title="$milestone" -f description="$description"`. Resolve IDs from live reads after creation. [Field commands](https://cli.github.com/manual/gh_project_field-create) · [Project GraphQL reference](https://docs.github.com/en/graphql/reference/projects) · [Milestone API](https://docs.github.com/en/rest/issues/milestones)

Reuse the default view for Delivery Board. Use GraphQL `updateProjectV2View` for its name, filter and layout. Use `createProjectV2View` for each missing view, then `updateProjectV2View` to set its filter. Specify visible field node IDs in `configuration.visibleFieldIds` for table and board layouts. The documented personal Project REST view creation endpoint returned 404 during setup with the owner CLI session, so this setup uses GraphQL for view creation and the UI for sorting, grouping and date bindings. Use **View → Save view → Save** to persist each UI change, then reopen the view to verify it. [REST view API](https://docs.github.com/en/rest/projects/views?apiVersion=2026-03-10) · [Roadmap layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout)

### Workflow settings

| Setting | Expected state |
| --- | --- |
| Auto-add to project | On. Select `sundayoyeniyi.github.io` and filter with `is:issue is:open label:roadmap`. |
| Item added to project | On. Issues only → Backlog. |
| Item reopened | On. Issues only → Backlog. |
| Auto-add sub-issues, auto-close issue, item closed, PR linked, PR merged | Off. |
| Issue status sync, auto-archive, code review transitions | Off. |

In **Workflows**, edit the three enabled rules, save, reopen each rule, and inspect its repository, filter, and target as applicable. For the rules that are off, inspect the toggles and confirm only the three intended workflows are enabled through GraphQL. Auto-add handles newly created or updated issues. It does not backfill unchanged issues. [Auto-add](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/adding-items-automatically) · [Built-in workflows](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations)

## Verify the rollout

- Compare two inventories using the setup reads and saved UI settings. Check the single Project association, field and option IDs, views and filters, workflows, label metadata, milestone descriptions and dates, and Project item membership. For a matching setup, report zero writes and preserve the existing IDs. Paginate if a connection or result limit is reached.
- For approved pilot issues, verify that adding `roadmap` admits an issue once, an edit preserves planning fields, open backlog views show only the applicable work types, and the Roadmap displays dated issues. Confirm a completed issue becomes visible in Completed Work after evidence and closure. Verify reopen and non-delivery cases when authorised.
- Keep the Project private until the owner approves the visibility change. After approval, verify `public: true` through the API, open the linked Project and its five views signed out, and verify the README links after repository review and merge.
