# GitHub Pages Publication Spec Delta

## Purpose

Validate and publish the professional site from the existing repository while preserving its public URL and a recoverable deployment process.

## ADDED Requirements

### Requirement: Validate the generated site
Pull requests and publication candidates SHALL run equivalent dependency, type, content, build, and generated-output checks. The checks SHALL cover required routes, internal links, and draft exclusion on the exact generated output that would be uploaded for deployment.

#### Scenario: A proposed change builds successfully
- **WHEN** a pull request produces valid output with the required pages and working internal links
- **THEN** the validation result is visible on the pull request
- **AND** the pull request run does not deploy to the live site

#### Scenario: The candidate has a broken link or leaked draft
- **WHEN** validation of the candidate output detects a broken internal link, a missing required route, or a draft route or discovery entry
- **THEN** the run identifies the failed check and skips artifact upload and deployment

### Requirement: Publish the validated default-branch artifact
After the owner authorizes the cutover and enables publication, a successful run on the default branch SHALL deploy its validated artifact to GitHub Pages only if its revision is still the default-branch head at the pre-deployment check. Deployment privileges SHALL be scoped to the deployment job and production deployments SHALL run serially.

#### Scenario: The owner has not enabled Astro publishing
- **WHEN** the default branch is built before cutover
- **THEN** validation can run and the workflow does not replace the live profile
- **AND** branch publishing continues to serve the README-based profile without serving draft Markdown, fixtures, OpenSpec documents, or other non-profile files, including after the Astro files are merged

#### Scenario: An approved revision is published
- **WHEN** publication is enabled, a default-branch run passes the required checks, and its revision is still the branch head at the pre-deployment check
- **THEN** the workflow deploys that run's validated artifact at `https://sundayoyeniyi.github.io/`
- **AND** the deployment result identifies the revision, workflow run, and published URL

#### Scenario: A successful run is superseded
- **WHEN** a successful run's revision is no longer the default-branch head at the pre-deployment check
- **THEN** the workflow records the run as superseded and skips deployment even if the newer revision fails validation
- **AND** the superseded run leaves the live artifact in service

#### Scenario: A validation check fails
- **WHEN** any required check fails for a default-branch candidate
- **THEN** the workflow reports the failure and leaves the previously deployed artifact in service

### Requirement: Preserve the public URL through migration and recovery
The publishing procedure SHALL preserve the existing root URL and document how to verify the new site, restore the prior README-based profile during the first cutover, and recover a known-good Astro release afterwards. Branch publishing SHALL serve only the legacy profile and its approved assets before cutover and after first-deployment rollback.

#### Scenario: The first deployment is verified
- **WHEN** the first authorized Astro artifact is deployed
- **THEN** the operator can verify the public root, About, navigation, assets, and any published article routes on the existing host

#### Scenario: The first deployment needs to be rolled back
- **WHEN** the first cutover leaves the public profile unavailable or unusable
- **THEN** the operator disables new Astro deployments and confirms queued and running Actions jobs that could still submit to Pages have finished, were cancelled, or are blocked from submitting through the rollback
- **AND** the operator then confirms that all submitted Pages deployments have reached a terminal state before restoring branch publishing
- **AND** the operator restores the known-good README content as needed and confirms the branch-publishing exclusions on the recovery revision before restoring the recorded source settings
- **AND** after the branch build, the same URL serves the README-based profile and representative draft, fixture, and OpenSpec URLs return 404

#### Scenario: A later release needs to be rolled back
- **WHEN** a later Astro deployment needs recovery
- **THEN** the operator can recover a known-good Astro revision through a validated build and an authorized deployment at the same URL
