# Technical Writing Spec Delta

## Purpose

Let the owner publish and maintain technical articles through a content-only workflow while keeping public article URLs and discovery consistent.

## ADDED Requirements

### Requirement: Validated Markdown articles
The site SHALL allow the owner to add or edit an article in Markdown without editing page or component code. Each article SHALL have a title, description, publication date, a primary focus area, an explicit draft flag, and a unique stable URL slug. It SHALL support optional tags, an updated date, and featured status.

#### Scenario: A valid article is previewed
- **WHEN** the owner adds a Markdown article with valid metadata
- **THEN** the documented local preview displays the article with its title, date, and primary focus area

#### Scenario: Invalid metadata is detected
- **WHEN** article validation encounters a missing required field, an invalid date or focus area, or a duplicate slug
- **THEN** validation fails with an error that identifies the affected entry and the invalid metadata

### Requirement: Stable article routes and index
The public Writing index SHALL list published articles in reverse publication-date order. Every published article SHALL have a detail page at `/writing/<slug>/`, with the slug independent of the display title and primary focus area.

#### Scenario: Approved articles are published
- **WHEN** the production site is built with two or more publishable articles
- **THEN** `/writing/` lists them in reverse publication-date order and links to their detail pages

#### Scenario: An article title or focus area changes
- **WHEN** an existing published article changes its title or primary focus area and retains its slug
- **THEN** the article remains available at its existing URL

### Requirement: Homepage featured writing
The homepage SHALL show up to three published articles marked as featured, ordered by publication date from newest to oldest. It SHALL omit the featured-writing section when there are no published articles marked as featured.

#### Scenario: More than three published articles are marked featured
- **WHEN** the production site is built with four published articles marked featured on distinct dates and another published article without the featured flag
- **THEN** the homepage featured-writing section links to the three most recent featured articles, newest first

#### Scenario: One published article is marked featured
- **WHEN** the production site is built with one published article marked featured
- **THEN** the homepage shows the featured-writing section with a link to that article

#### Scenario: Published articles exist with none marked featured
- **WHEN** the production site is built with published articles and none is marked featured
- **THEN** the Writing index remains available and the homepage omits the featured-writing section

### Requirement: Draft exclusion
The production build SHALL exclude draft articles from generated routes, lists, featured content, and the sitemap. The local authoring preview SHALL allow the owner to read drafts for review.

#### Scenario: A draft is marked as featured
- **WHEN** an article is still a draft and marked as featured
- **THEN** it is available in local preview but absent from all public output, including the homepage and the sitemap

### Requirement: Launch without published articles
Home and About SHALL remain usable when no article is ready. The production site SHALL expose Writing in public navigation only when there is a publishable article.

#### Scenario: The collection is empty or contains only drafts
- **WHEN** the owner builds the site without a publishable article
- **THEN** the build succeeds and Home and About are generated
- **AND** no Writing link, empty public Writing index, or placeholder article is emitted
