# Super SDE Initiative · 0.1

**Super Software Development Engineer** · Engineering beyond implementation.\n\nAn English-first, bilingual draft framework for software engineering with AI. No affiliation with the projects referenced. The proposed domains are open to revision.

## Local review

Use Node.js 24 and npm. Run these commands in the extracted directory.

    npm ci
    npm run check
    npm test
    npm run build
    npm run preview

Open the local URL printed by Astro. For live editing use npm run dev. To disable CLI telemetry locally set ASTRO_TELEMETRY_DISABLED=1 in your shell. Regenerate the portable preview with node scripts/offline.mjs after a root build.

## Structure

- src/pages/index.astro loads the TypeScript navigator. The eight views use URL fragments, so direct links such as #zh/atlas/4 survive static hosting. JavaScript is required for the interactive portal.
- src/data.ts contains paired English and Chinese fields in this order: domain, topics, question, method, evidence, project name, official URL and paired reference titles. The project name and URL are shared.
- src/content/docs contains Starlight guides at review/ and zh/review/. The single-file preview embeds a summary and omits the separate Starlight reader.
- src/ledger.ts models one client in memory. No payment, persistent order, account or network request is made by the simulation.
- src/sequence.ts draws the same-key retry. The homepage knot is a parametric illustration.

## Release

No deployment is required for review. Once authorized, configure Pages to use GitHub Actions in repository Settings. The workflow checks pull requests and main pushes. Publication requires a manual workflow_dispatch on main with publish enabled. Check the github-pages environment and restrict deployment to main. The workflow derives the base from the repository name for default github.io hosting. Custom domains require explicit SITE_URL and BASE_PATH changes. After release, check both reader URLs and #zh/atlas/4. To roll back, revert the change on main, revalidate and manually publish again.

[Astro Pages guide](https://docs.astro.build/en/guides/deploy/github/) · [Starlight internationalization](https://starlight.astro.build/guides/i18n/) · [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Code uses Apache-2.0. Original editorial content uses CC BY 4.0. See LICENSE and CONTENT-LICENSE.md. See CONTRIBUTING.md and GOVERNANCE.md before proposing changes.
