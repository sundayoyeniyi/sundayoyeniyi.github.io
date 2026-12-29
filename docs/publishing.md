# GitHub Pages publishing and recovery

## Starting point

- Site URL is `https://sundayoyeniyi.github.io/`.
- The existing source is **Deploy from a branch**, `master`, `/(root)`. GitHub Pages renders the root `README.md` with Jekyll. HTTPS enforcement is off.
- The last successful branch build recorded for this change used `dec44878e259c52740ebaf398ec17f69f990e7bc`. Keep that revision available as the known-good profile and confirm the source and revision again before cutover.
- `PAGES_DEPLOY_ENABLED` is a repository Actions variable. Set it to `true` only when the owner authorizes Pages publication. A missing value keeps deployment disabled.

## Before cutover

Run `npm ci`, `npm run validate`, and `npm test` using the Node.js release in `.nvmrc`. Inspect Home, About, and the Writing fixtures at mobile and desktop widths. The tests exercise draft filtering, the deployment conditions, and the stale revision guard without sending a Pages deployment request.

Build the candidate tree and the recovery tree in isolated previews using the [GitHub Pages Jekyll build](https://github.com/actions/jekyll-build-pages). The recovery tree uses the candidate's tracked files and exclusions with the known-good README. Confirm both render the professional profile at `/`. Inspect the complete output for draft sources, fixtures, OpenSpec documents, and any other non-profile files. Review the full tracked tree against `_config.yml` whenever the candidate or recovery tree changes.

Keep the root README intact and make `_config.yml` the first merge. Validate the exclusions before any Astro files reach `master`. The authoring guide lives in `docs/authoring.md`, which is excluded from the legacy build.

## Authorized first deployment

1. After cutover authorization, merge the reviewed `_config.yml` safeguard to `master` by itself and verify the branch build still serves the profile. Then merge the reviewed Astro revision with the safeguard already in place.
2. Wait for the branch build of that revision. Verify the public homepage still serves the README profile. Check representative excluded paths such as `/tests/site.test.mjs`, `/docs/authoring.html`, and `/openspec/changes/bootstrap-professional-profile/design.html` for 404s. Check the relevant draft paths when the candidate contains drafts. Record these paths for rollback verification.
3. Confirm the `github-pages` deployment environment allows `master`. In **Settings → Pages**, switch the source to **GitHub Actions**. Enable `PAGES_DEPLOY_ENABLED` and manually run the **Pages** workflow from the approved `master` revision. The deploy job rechecks that the candidate is still the branch head before submission.
4. Confirm the deploy job used the artifact from the same successful validation run. Record the workflow run, deployed revision, and published URL from the run summary and Pages deployment. Check `/`, `/about/`, navigation, assets, and any published article routes at the existing site URL. If HTTPS enforcement is separately approved, confirm HTTP redirects to HTTPS.
5. After the Astro site is verified, the README can become the repository overview and link the site and [authoring guide](authoring.md). Future successful runs for an eligible current `master` revision publish automatically while publishing is enabled.

## Cancelled deployment for the current revision

After overlapping publication runs, compare the current `master` commit with the revision in the last successful Pages deployment. If they differ, inspect the **Pages** workflow run for the current revision. A pending deployment can be cancelled when another run reaches the concurrency queue. If the current revision's deployment was cancelled, the revision is still the branch head, publishing is enabled, and no other run for that revision is active or has published it, rerun all jobs for that release from **Actions**. The rerun validates the revision again and rechecks the branch head. Confirm the revision in the successful Pages deployment and verify the public site. [GitHub Actions concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) · [Workflow reruns](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)

## Restore the README profile during the first cutover

1. Disable `PAGES_DEPLOY_ENABLED`. In **Actions**, find every queued or running **Pages** run that can still submit a deployment. Include active runs that have already passed the publishing check but have yet to submit. Cancel those runs and confirm cancellation, wait for them to finish, or confirm that another guard blocks them from submitting for the rest of the rollback. Keep the source unchanged while any run can still submit.
2. Once those jobs cannot submit, refresh the Pages deployment records to catch any late submissions. Correlate them with the deployments in the **Pages** job logs. Check each submitted deployment's [Pages status](https://docs.github.com/en/rest/pages/pages#get-the-status-of-a-github-pages-deployment) and wait for confirmed success, failure, or cancellation. Keep the source unchanged if any deployment can still complete or its state is unknown.
3. Confirm `_config.yml` still excludes all non-profile paths on `master`. Restore `README.md` from the recorded known-good revision if needed. Restore **Deploy from a branch** with `master` and `/(root)`. Wait for the managed branch build of the recovery revision. If the build does not start, request the branch build after confirming the recovery revision at the publishing source.
4. Verify the recovered README profile at `https://sundayoyeniyi.github.io/` and repeat the excluded-path 404 checks from cutover. Keep Astro publication disabled during recovery.

## Recover a later Astro deployment

Pause new deployments and confirm outstanding jobs and Pages submissions have reached the safe states above. Select an earlier known-good site revision from the deployment record and restore its site content through the normal review process on `master`. Keep the Pages source set to GitHub Actions. Validate the recovery revision with publishing disabled, then obtain approval to re-enable publishing and deploy the validated recovery revision. Verify the recorded revision, existing URL, and live routes after deployment.
