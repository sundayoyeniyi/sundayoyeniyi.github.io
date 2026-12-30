# Professional Profile Spec Delta

## Purpose

Give prospective employers and technical readers a clear, accessible account of Sunday Oyeniyi's professional background, engineering focus, and public work.

## ADDED Requirements

### Requirement: Professional identity and focus
The homepage SHALL identify Sunday Oyeniyi as a Software Engineer & Architect and present the focus areas in the approved order.

#### Scenario: Visitor opens the homepage
- **WHEN** a visitor opens `/`
- **THEN** the page shows the professional introduction and links to About and approved public profiles
- **AND** the focus areas appear in this order: Trading Software Architecture, AI-Native Engineering, Cloud & DevOps, and Engineering Excellence
- **AND** Trading Software Architecture is described as a focus of independent engineering work

### Requirement: About and public evidence
The site SHALL provide an About page grounded in owner-approved professional information. Public summaries of private work SHALL stand on their own and use only material approved for public release.

#### Scenario: Visitor reads the biography
- **WHEN** a visitor opens `/about/`
- **THEN** the page describes the professional background, technical experience, engineering philosophy, and approach to AI-native engineering using the README and other owner-approved information as sources

#### Scenario: A private project is represented publicly
- **WHEN** an approved summary of a private project appears on the site
- **THEN** the summary is understandable without private repository access and any links used as evidence lead to approved public material

#### Scenario: Evidence is unavailable at launch
- **WHEN** the owner has approved no featured article or project summary
- **THEN** the homepage displays no empty featured section or placeholder evidence

### Requirement: Responsive and accessible reading
Public pages SHALL present readable content and usable navigation at mobile and desktop widths with semantic structure and visible keyboard focus.

#### Scenario: Visitor navigates with a keyboard
- **WHEN** a visitor tabs through the homepage and follows the About link using the keyboard
- **THEN** focus remains visible and the destination has identifiable navigation, main content, and a descriptive heading

#### Scenario: Visitor reads at a narrow viewport
- **WHEN** a visitor views a public page at a mobile width
- **THEN** navigation remains usable and the page stays within the viewport, with any wide article table or code block contained within its own scrollable area

### Requirement: Public page metadata
Every indexable page SHALL have a page-specific title and description, a canonical URL, and Open Graph metadata. The sitemap SHALL list the published indexable pages.

#### Scenario: The generated site is inspected
- **WHEN** the generated Home, About, or published article HTML is inspected
- **THEN** each page has its own metadata and a canonical URL at `https://sundayoyeniyi.github.io/` for its route
- **AND** the sitemap contains those public URLs and excludes unpublished pages
