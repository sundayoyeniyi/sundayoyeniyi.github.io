# Spec Delta

## ADDED Requirements

### Requirement: Article images have alternative text
Article validation SHALL fail when an article, published or draft, contains an image without non-blank alternative text, whether written as a Markdown image or an HTML `img` element. The failure SHALL identify the article file and state that an image has missing or blank alternative text.

#### Scenario: A Markdown image has no alternative text
- **WHEN** validation runs on an article containing a Markdown image with empty or blank alternative text
- **THEN** validation fails, identifies the article file, and reports the missing or blank alternative text

#### Scenario: An HTML image has no alternative text
- **WHEN** validation runs on an article containing an HTML `img` element whose `alt` attribute is missing, empty, or blank
- **THEN** validation fails, identifies the article file, and reports the missing or blank alternative text

#### Scenario: A noscript fallback image has no alternative text
- **WHEN** validation runs on an article containing an HTML `img` element without non-blank alternative text inside a `noscript` element
- **THEN** validation fails, identifies the article file, and reports the missing or blank alternative text

#### Scenario: A draft has an image without alternative text
- **WHEN** validation runs with a draft article containing an image without alternative text
- **THEN** validation fails, identifies the draft file, and reports the missing or blank alternative text

#### Scenario: Every image is described
- **WHEN** validation runs on articles whose images, including `noscript` fallbacks, all have non-blank alternative text
- **THEN** the image check passes

#### Scenario: Image syntax is shown as code or commented out
- **WHEN** an article shows image syntax inside inline code, a code block, or an HTML comment
- **THEN** the image check does not treat it as an image

### Requirement: Pre-publication review guidance
The authoring guide SHALL give a pre-publication review checklist covering confidentiality, technical accuracy, assets and their alternative text, and editorial approval. It SHALL state that committed drafts are public. It SHALL NOT present automated checks as detecting secrets or as showing that content is safe to publish.

#### Scenario: The owner prepares an article for publication
- **WHEN** the owner follows the authoring guide before publishing an article
- **THEN** one checklist lists the reviews to complete
- **AND** it states that a draft file is public once committed, because the repository and its history are public
