# Public Project Management Spec Delta

## Purpose

Give maintainers and readers a single view of planned and delivered work for the engineering website, its technical publications, and its case studies. Keep acceptance criteria and completion evidence traceable to repository issues.

## ADDED Requirements

### Requirement: One repository-linked public Project

The owner SHALL maintain one GitHub Projects v2 project named **Professional Engineering Hub**, owned by the website repository owner and linked to the website repository. The Project SHALL become public only after the owner reviews its contents and approves the visibility change.

#### Scenario: A reader discovers the approved Project

- **WHEN** the owner has approved publication and the Project is public
- **THEN** the repository Projects tab and README lead to the same Project
- **AND** a signed-out reader can access its public views

#### Scenario: Publication has yet to be approved

- **WHEN** the Project is being configured or reviewed for disclosure
- **THEN** the Project remains private and public discovery links are withheld

### Requirement: Repository-scoped issue intake

The Project SHALL admit only issues from the website repository that the maintainer approves for tracking. A new open issue admitted through ordinary intake SHALL enter Backlog. Repeated intake SHALL retain one Project item per issue and preserve existing planning values.

#### Scenario: The maintainer admits an open website issue

- **WHEN** an open website issue receives the maintainer-applied `roadmap` label
- **THEN** it appears once in the Project with Status Backlog
- **AND** Priority and Target Date remain unset until deliberately assigned

#### Scenario: Ineligible work is opened or updated

- **WHEN** an unapproved issue, an issue from another repository, or a pull request is opened or updated
- **THEN** intake does not add it to the Project

#### Scenario: An admitted issue is edited

- **WHEN** an issue already in the Project is updated while it still matches the intake rule
- **THEN** it retains its Project item, status, priority, work type, and target date

### Requirement: Shared planning fields

The Project SHALL use its built-in Status field, single-select Priority and Work Type fields, and an optional Target Date. Repository milestones SHALL group issues by delivery horizon. Issue assignees, labels, and linked pull requests SHALL remain repository metadata.

#### Scenario: The maintainer classifies work

- **WHEN** the maintainer plans an issue
- **THEN** Status offers Backlog, Ready, In Progress, In Review, and Done in that order
- **AND** Priority offers P0, P1, P2, and P3
- **AND** Work Type offers Platform, Publication, Case Study, and Maintenance
- **AND** the issue can belong to an indicative milestone without a Target Date

### Requirement: Saved delivery and publishing views

The Project SHALL present a Delivery Board, Platform Backlog, Editorial Backlog, Roadmap, and Completed Work over the same repository issues.

#### Scenario: A maintainer views open work

- **WHEN** classified open issues exist across the four work types
- **THEN** Delivery Board groups issues by Status
- **AND** Platform Backlog shows Platform and Maintenance issues with milestone and priority available
- **AND** Editorial Backlog shows Publication and Case Study issues with status, priority, milestone, and target date

#### Scenario: A reader views plans and delivered results

- **WHEN** the Project contains dated plans, undated plans, verified completions, and issues closed without delivery
- **THEN** dated open issues appear on the Roadmap at their intended dates
- **AND** undated open issues remain visible in the applicable backlog
- **AND** Completed Work shows only issues closed as completed with Status Done

### Requirement: Evidence-backed completion

The issue SHALL hold the acceptance criteria and verification evidence for the work. Project advancement to Ready, In Progress, and In Review SHALL follow deliberate maintainer decisions. Done SHALL mean that acceptance criteria have been verified and the issue has been closed as completed.

#### Scenario: A change merges before its live outcome is verified

- **WHEN** a pull request for a site change, publication, or case study merges and live verification remains part of acceptance
- **THEN** its issue remains open with Status In Review until the required evidence is recorded

#### Scenario: The live outcome is verified

- **WHEN** the maintainer records the deployed revision or publication evidence and verifies the live result against the acceptance criteria
- **THEN** the issue is closed as completed and the Project item moves to Done

#### Scenario: Work is closed without delivery

- **WHEN** an issue is closed as a duplicate or as not planned
- **THEN** it is excluded from Completed Work and does not move to Done

#### Scenario: Completed work returns for triage

- **WHEN** a tracked issue is reopened
- **THEN** it returns to Backlog for retriage and leaves Completed Work

### Requirement: Consistent issue authoring

The repository SHALL provide Platform Enhancement, Technical Publication, and Engineering Case Study issue templates usable by maintainers and CLI-based agents. Significant changes to website capabilities SHALL reference their OpenSpec change from the issue, with the issue referenced from the change.

#### Scenario: A maintainer or agent prepares an issue

- **WHEN** work is drafted from one of the three templates
- **THEN** it captures the relevant scope, review criteria, and evidence needed for completion
- **AND** publication and case study issues include confidentiality review, editorial approval, and live verification

### Requirement: Public information boundaries

Project items and public supporting artifacts SHALL describe the website's engineering, technical publications, and approved evidence. The owner SHALL review public material before disclosure. Confidential drafts, credentials, private implementation details, and unnecessary personal information SHALL stay outside public artifacts.

#### Scenario: A case study uses evidence from private work

- **WHEN** a case study is prepared for a public issue or repository
- **THEN** its claims, references, and assets are approved and understandable using public material
- **AND** confidential source material is kept outside the public repository and Project

### Requirement: Repeatable setup and verification

The repository SHALL document setup, inspection, and verification of the Project. Repeating setup against a matching configuration SHALL preserve resource identities and create zero duplicate resources. Unexpected state SHALL be reported for review before any corrective mutation.

#### Scenario: The maintainer repeats setup

- **WHEN** the Project, fields, saved views, workflows, labels, and milestones already match their documented configuration
- **THEN** read-back confirms the same resource identities and membership
- **AND** setup performs zero writes

#### Scenario: Setup finds unexpected configuration

- **WHEN** setup finds ambiguous identities, incompatible values, or settings that require UI changes
- **THEN** it reports the specific difference and records the verification or correction needed
