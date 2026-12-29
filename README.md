# SuperEngineer / SuperOne · v0.5

One mind. Multiple dimensions.

SuperEngineer is a proposed engineering concept connecting systems understanding, AI collaboration, lifecycle ownership and problem framing. SuperOne is its interactive visual exploration.

**[Explore the concept](https://advance-technology-of-business-ai-lab.github.io/super-sde/)** · **[中文](https://advance-technology-of-business-ai-lab.github.io/super-sde/?lang=zh)** · [Concept and model notes](docs/CONCEPT.md)

The model is a working proposal with no validated scoring scheme. Its four axes and sixteen scenario labels are open to discussion. Related sources supply background and do not validate or endorse the model.

## Identity and navigation

The page includes theme-aware SVG favicons, PNG and ICO fallbacks, an Apple touch icon, a pinned-tab mark, a web manifest and a 1200 × 630 social preview. All artwork is original and hosted with the project. Regenerate it with node scripts/brand-assets.mjs after npm ci.

Use the chapter strip to move between the diagram, definition, commitments and research notes. The thin progress line follows reading position. The four-axis ribbon links to each axis. Copy position link shares the current four-bit coordinate together with language and appearance. Opening a valid v=1000 link, for example, selects systems design and opens its definition. If clipboard access is unavailable, select and copy the displayed link.

## Appearance

Academic is the default, with warm paper, green linework and serif typography. Technology has a redesigned violet-blue hero and a translucent hypercube. Use the Academic / Technology switch in the header. Your browser remembers the choice. Switching preserves the selected vertex, camera angle and pause state.

- [Academic](https://advance-technology-of-business-ai-lab.github.io/super-sde/?theme=academic)
- [Technology](https://advance-technology-of-business-ai-lab.github.io/super-sde/?theme=technology)
- [中文 · 学术](https://advance-technology-of-business-ai-lab.github.io/super-sde/?lang=zh&theme=academic)
- [中文 · 科技](https://advance-technology-of-business-ai-lab.github.io/super-sde/?lang=zh&theme=technology)

An explicit theme query overrides the saved preference. The switch updates the URL for sharing. No external fonts, imagery or analytics are loaded.

## Explore

Read all sixteen capability labels on a four-dimensional hypercube. Select a label or vertex to open its own definition and four concrete capability statements. The diagram starts stationary for reading and can be rotated using the controls. On mobile, scroll the wide diagram horizontally or use the position index below it. Select one of sixteen vertices or change a capability scope. Inspect its four coordinates and read the working definition, commitments and references. Keyboard users can tab to a vertex and press Enter or Space. The position index provides an alternative to the moving figure. Pause, reset and reduced-motion support are included.

## Develop

Use Node.js 24 and npm.

    npm ci
    npm run dev

Open the local URL printed by Astro. For production checks run these commands with ASTRO_TELEMETRY_DISABLED=1 set in your environment.

    npm run check
    npm test
    npm run build
    npm run preview

Run node scripts/offline.mjs after a root build to create preview.html. This portable preview includes the same model and bilingual content.

## Source

- src/concept/model.ts implements vertices, edges, four-dimensional rotation and perspective projection.
- src/concept/positions.ts defines the sixteen capability names, definitions and scope-specific statements in both languages.
- src/concept/labels.ts lays out the two annotation columns.
- src/concept/theme.ts resolves appearance preferences with URL precedence and an academic default.
- src/concept/content.ts defines the four axes, sixteen position labels, commitments and references in English and Chinese.
- src/app.ts connects the model to the page and its controls.
- src/style.css contains the responsive visual design.
- scripts/model.test.mjs checks topology, rotation invariance, finite projections and content coverage.
- docs/CONCEPT.md records the design rationale, interpretation and limitations.

The portal uses static Astro output with TypeScript and SVG. Starlight remains installed for compatibility with the original project. The old guide URLs return to the homepage. The old portal's navigation fragments are retired.

## Deployment

GitHub Pages hosts the site at /super-sde/. The workflow derives SITE_URL and BASE_PATH from the repository for standard github.io hosting. Pull requests and main pushes validate. Future publication is manual through workflow_dispatch on main with publish enabled. Pages must use GitHub Actions as its publishing source. Custom domains need an explicit configuration change.

To roll back, revert the change on main, validate and publish that revision manually.

## Discussion and licensing

[Open a concept discussion](https://github.com/Advance-Technology-of-Business-AI-Lab/super-sde/issues/new?title=SuperEngineer%20concept%20discussion) with an argument, counterexample or alternative axis. Read CONTRIBUTING.md for source changes.

Code uses Apache-2.0. Original editorial material uses CC BY 4.0. External sources retain their own terms. See LICENSE and CONTENT-LICENSE.md. SuperEngineer and SuperOne are working names and name clearance has not been assessed.
