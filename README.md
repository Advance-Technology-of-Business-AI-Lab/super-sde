# SuperEngineer / SuperOne · v0.7

Understand systems. Direct intelligence.

**SuperEngineer** combines system-level judgment with AI-assisted execution to turn uncertain needs into reliable, verifiable and maintainable systems. They connect software, compute and model capabilities and remain accountable for the decisions and outcomes across those boundaries. **SuperOne** is its visual exploration.

**[中文 · 学术版](https://advance-technology-of-business-ai-lab.github.io/super-sde/?lang=zh&theme=academic)** · **[English](https://advance-technology-of-business-ai-lab.github.io/super-sde/?theme=academic)** · [Concept specification](docs/CONCEPT.md)

## Content model

| Key | Domain | Evidence expected |
| --- | --- | --- |
| B | Backend services | APIs, durable state, concurrency, transactions and recovery |
| C | Cloud and CI/CD | Repeatable deployment, release, monitoring and rollback |
| I | AI infrastructure | Model execution, latency, throughput, memory and capacity |
| M | MaaS engineering | Model access, tenants, routing, quotas and usage attribution |

For a claimed domain, explain design, implementation, operation and verification. AI assistance, open-source tools and team collaboration can support that work.

The five combinations 1110, 1101, 1011, 0111 and 1111 meet the proposed three-domain minimum. Every code reads B/C/I/M from left to right. Other positions describe smaller combinations and development paths. This is an open concept, not an industry standard, certification or automatic assessment of a person. Coverage does not replace evidence of depth or delivery quality.

The sixteen-position diagram shows capability names directly. Click a name or vertex to open its definition, concrete capabilities, problem, knowledge, deliverables, evidence and next steps. The page also introduces the five qualifying profile combinations and the distinct boundaries of AI Infra and MaaS.

## Appearance and navigation

Academic is the default, with warm paper, green linework and serif typography. Technology provides a violet-blue hero and translucent hypercube. The header switch remembers the choice and preserves the selected position, angle and pause state.

The diagram begins stationary for reading. Drag or use the rotation controls to change the view. On mobile, scroll the diagram horizontally or use the position index. Enter and Space activate labels. Chapter links, a reading-progress rule, original favicons, touch icons and a social preview are included.

Copy position link includes model=bcim and the selected four-bit code. Opening a valid current link restores the profile and opens its definition. Old S/A/O/P links show a migration notice and require re-selection. A browser clipboard failure exposes a selectable link field.

## Develop

Use Node.js 24 and npm. Disable Astro CLI telemetry with ASTRO_TELEMETRY_DISABLED=1 in your environment.

    npm ci
    npm run dev

For validation and a production preview run the following.

    npm run check
    npm test
    npm run build
    npm run preview

A root build can be exported with node scripts/offline.mjs. Regenerate brand assets with node scripts/brand-assets.mjs after npm ci. It uses Sharp from Astro's installed image pipeline.

## Source

- src/concept/domains.ts defines the BCIM domains, three-domain rule and evidence expectations.
- src/concept/positions.ts defines all sixteen positions and the five integrated delivery profiles.
- src/concept/content.ts supplies the position titles, principles and official reference links.
- src/concept/model.ts implements tesseract geometry and projections.
- src/concept/labels.ts lays out the two label columns.
- src/concept/theme.ts resolves appearance preferences.
- src/app.ts connects the content and geometry to the static portal.
- scripts/model.test.mjs checks geometry, domain rules, content, label layout and share-code behavior.

Astro provides static output with TypeScript and SVG. Starlight remains installed for compatibility with the original project. The old reader URLs redirect to the homepage. No independent backend, user assessment service, external icon CDN or analytics is used.

## Deploy and discuss

The existing GitHub Pages workflow derives SITE_URL and BASE_PATH from the repository. Pushes and pull requests validate. Future publication remains manual through workflow_dispatch on main with publish enabled. Pages must use GitHub Actions as its source.

Discuss a domain boundary, an integration case or a better evidence requirement in a [GitHub issue](https://github.com/Advance-Technology-of-Business-AI-Lab/super-sde/issues/new?title=SuperEngineer%20BCIM%20discussion). Read CONTRIBUTING.md for source changes.

Code is Apache-2.0. Original editorial content is CC BY 4.0. External sources retain their own terms. See LICENSE and CONTENT-LICENSE.md. Names are working names and name clearance has not been assessed.
