# Design

## Context

The current checkout contains the README-based profile and OpenSpec scaffolding. The repository has no application, build, or custom workflow files. GitHub Pages reports branch publishing from `master` at `/`, with HTTPS available and enforcement off. See [the proposal](proposal.md) for the approved scope and [the publication spec](specs/github-pages-publication/spec.md) for deployment behaviour.

## Goals / Non-Goals

**Goals**

- Keep authoring independent of presentation and keep the output portable as static files.
- Use the same build and validation commands locally and in CI. Keep the first deployment reversible at the existing public URL.

**Non-Goals**

- Defer integrations for remote content, advanced discovery, and server-side services. Keep authoring guidance in `docs/authoring.md` and link it from the README after cutover. Use OpenSpec for significant capability changes.

## Decisions

### Use a single root Astro application and a small custom layout

Use Astro's static output, TypeScript for schemas and component interfaces, and an npm lockfile with the same supported Node.js LTS release selected for local development and CI. The root layout owns navigation, the document head, and shared accessibility structure. A separate article layout owns reading typography and article metadata. Use system fonts, a restrained light palette, and CSS for responsive behaviour. Keep site assets local and avoid runtime dependencies on private sources. The official Astro Blog starter is a viable alternative with RSS and MDX preconfigured. A custom layout suits the Home and About launch and gives the owner a smaller presentation surface to maintain. [Astro project structure](https://docs.astro.build/en/basics/project-structure/) · [Astro Blog starter](https://astro.build/themes/details/blog/)

| Path | Responsibility |
|---|---|
| `src/pages/` | Home, About, and build-time routes for the Writing index and article detail pages. |
| `src/layouts/`, `src/components/`, `src/styles/` | Site and article shells, navigation, metadata, and typography and layout styles. |
| `src/content.config.ts`, `src/content/writing/` | Article metadata schema and Markdown entries. |
| `public/` | Approved static files served verbatim. |
| `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig.json` | Static site settings, dependencies, and shared build commands. |
| `.github/workflows/pages.yml` | Validation and Pages artifact deployment. |
| `_config.yml` | Jekyll exclusions for the README-based site before cutover and during rollback. |
| `docs/authoring.md` | Authoring instructions kept out of the branch-published profile. |
| `README.md`, `openspec/` | Public profile until cutover, repository overview thereafter, and planning for significant site changes. |

Configure the site origin as `https://sundayoyeniyi.github.io/` with Astro's root base. Keep Home at `/` and About at `/about/`. Set the page-specific metadata in the shared layout and generate a sitemap from indexable output. A site built in the root of this user Pages repository needs no project-path prefix. [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)

### Keep one local writing collection

Use a build-time Astro content collection for Markdown and a validated, single-segment slug as the stable article path. Use the four display areas from the [professional profile spec](specs/professional-profile/spec.md) as the allowed primary topics and permit optional tags for cross-cutting articles. A collection-wide check reports slug collisions with the affected entries. In production, use a rest-parameter route under `src/pages/writing/` to emit each published article and emit the index path only when publishable entries exist. Order the index by descending publication date. Use the same published-entry selection for navigation visibility and to pick up to three articles marked featured for the homepage, newest by publication date first. Omit the featured-writing section when that selection is empty. Generate the sitemap from the emitted public routes and include drafts in local development preview. [Astro content collections](https://docs.astro.build/en/guides/content-collections/) · [Astro rest-parameter routing](https://docs.astro.build/en/guides/routing/#rest-parameters)

A page-per-file Markdown setup would be smaller for a few articles, but consistent metadata and a shared filter matter across the index, article routes, homepage, and sitemap. A single collection covers those needs. Profile copy starts in page content, and multi-collection models and MDX can follow when approved content needs them.

### Validate one build and deploy that artifact

Use one workflow for pull requests, pushes to `master`, and a manual run from `master` for the first deployment. Give validation read-only repository access. Use a locked install, `astro check`, and the production build. Check required routes, internal links, and draft exclusion against the exact candidate `dist/` before any upload. Use that candidate's validated entry metadata to distinguish published slugs from drafts independently of the renderer's route selection. Compare the publication state against emitted article routes, Writing and featured listings, and the sitemap. Exercise the same output check on isolated fixture builds with a leaked draft route or discovery entry and verify that the failure prevents upload. Deploy the validated artifact from the eligible default-branch run in a separate job using the `github-pages` environment. Grant Pages and OIDC write permissions only to that job. Use GitHub Pages artifacts in place of a generated publishing branch so the repository remains the source history. [Astro type checking](https://docs.astro.build/en/guides/typescript/#type-checking) · [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Use a repository variable, `PAGES_DEPLOY_ENABLED`, to keep deployment off until the approved cutover and to pause it during recovery. Treat an unset value as disabled. Limit deployment to `master` and serialize production runs without automatically cancelling an active deployment. After acquiring the deployment slot and immediately before submitting to Pages, check that the successful candidate is still the default-branch head. Record a superseded run as skipped even when the newer revision fails validation. In that case the superseded run leaves the live artifact in service. Use the Actions run and Pages deployment records to correlate a revision with its validation result, deployment status, and live URL. Use a public smoke check at cutover to detect serving regressions. [GitHub Actions variables](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts#vars-context) · [GitHub Actions concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)

GitHub's default single-pending concurrency queue can cancel a pending job when an older revision reaches the queue late. After overlapping publication runs, compare the current `master` revision with the latest successful Pages deployment and inspect the Actions run for that revision. If its deployment job was cancelled and no other run for that revision is active or has published it, rerun the whole workflow for that revision while it is still the `master` head and publishing is enabled. Confirm the successful Pages deployment reports that revision. The rerun repeats validation and the pre-deployment head check. [GitHub Actions concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) · [GitHub Actions reruns](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)

## Risks / Trade-offs

- **A draft or private detail enters public output** → Require owner review before content or assets enter the public repository. Verify the draft flag in the generated output. Keep confidential drafts outside the repository because source and Git history are public.
- **Writing looks unfinished at launch** → Generate and link the index only when a public article exists. Exercise the empty and draft-only states and use isolated fixtures to test article templates.
- **The first deployment interrupts the live profile** → Keep the README profile available while validating, record the current publishing settings and known-good revision, and prepare recovery before switching the source.
- **CI misses a layout or accessibility regression** → Complement build, type, and link checks with a narrow and wide viewport review, keyboard navigation, focus and contrast checks, and a check of article tables and code blocks.

## Migration Plan

1. Record the existing `master` root publishing settings and known-good README revision. Prepare a root `_config.yml` that retains Jekyll's README rendering and excludes every non-profile source path from the branch build. Cover `src/` including drafts, `public/`, test and fixture paths, `openspec/`, `docs/`, workflows, package and Astro configuration, and generated output. Check the entire tracked tree against those exclusions before merging the Astro revision and again before rollback. Keep the approved README and any legacy profile assets in the branch build. Keep authoring instructions in excluded `docs/authoring.md` during this phase. Use a GitHub Pages-compatible Jekyll preview of the candidate tree and rollback tree to verify the rendered profile and the absence of non-profile output, including draft, fixture, and OpenSpec paths. [GitHub Pages and Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll) · [Testing a Pages site locally](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll)
2. Keep deployment disabled during Astro validation. Verify pull-request, failed-validation, and disabled-publication skips and exercise the head guard with supplied current and stale revisions in local fixtures. Model the superseded success with a failing newer revision in the fixture checks. Check Home and About, public links and assets, Writing states, metadata, and internal links using the built site.
3. After cutover authorization, merge the Jekyll safeguard to `master` first without changing the profile README. Confirm the branch build still serves the profile before merging any Astro files. Merge the reviewed Astro revision with the safeguard in place, then wait for the branch build of that revision and verify `/` still serves the README profile and representative draft, fixture, and OpenSpec URLs return 404. Only then switch the Pages source to GitHub Actions, enable deployment, and run the workflow for the reviewed `master` head. Confirm that the deployed artifact is from the same successful validation run and that Pages reports its revision and URL. Verify the live root, About, navigation, assets, and published article routes. If HTTPS enforcement is approved, verify the HTTP-to-HTTPS redirect. After a successful cutover, make the README the development entry point, link the authoring instructions, and keep a short profile summary and site link there. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Pages HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
4. If first-cutover recovery is needed, disable new Astro deployments and inspect Actions for every queued or running job that could still submit a Pages deployment. Include running jobs that passed the publishing check and have yet to submit. Before restoring branch publishing, confirm that each such job has finished, was cancelled, or is blocked from submitting for the rest of the rollback. Then recheck Pages for deployments submitted while Actions jobs were stopping and confirm that all submitted deployments have reached a terminal state. Before restoring branch publishing, confirm `_config.yml` still excludes every non-profile path on `master` and restore the known-good README content as needed. Restore branch publishing from `master` at `/`, wait for the branch build, and verify the restored profile at the same URL and 404 responses for representative draft, fixture, and OpenSpec URLs. For later Astro recovery, restore the known-good site revision through the default branch and run its validation and deployment before verifying the same URL.

## Open Questions

- Which final introduction, public links, and optional project summary does the owner approve? Use owner-approved README-derived profile copy as the baseline.
- Will an approved first article be available by cutover? The default launch plan works with Home and About alone.
- When will the owner authorize the cutover, and should HTTPS enforcement be enabled with it? Both decisions can be made after the site has passed validation.
