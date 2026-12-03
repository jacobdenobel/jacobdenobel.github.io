# Jacob de Nobel - personal website

A static Astro website for research, publications, scientific software, and CVs.
Designed for GitHub Pages at **https://jacobdenobel.github.io/**.

## Develop

Use Node.js 22.18 or newer (Node 24 is also supported) and npm.

```sh
npm ci
npm run dev
```

Production build and structural checks:

```sh
npm run build
npm run check
npm run preview
```

## Publish on GitHub

The repository is https://github.com/jacobdenobel/jacobdenobel.github.io. Push changes to its `main` branch. In **Settings > Pages > Build and deployment > Source**, select **GitHub Actions** once. The included workflow builds, checks, and deploys the site on pushes to main; pull requests are checked without being deployed.

If the first deployment ran before Pages was enabled, enable Pages and rerun the workflow from the Actions tab.

## Theme comparison

The current revision includes three themes with shared content:

- **Academic:** a sidebar, white background, serif body text, and burgundy links.
- **Technical:** a dark background, horizontal navigation, and monospace headings.
- **Personal:** a larger portrait, softer colours, and a more informal page layout.

Choose the deployed theme in `src/data/site-config.ts`. The theme selector is only in the review preview; it is not shown to website visitors.

Generate a self-contained comparison after building:

```sh
node scripts/export-themes.mjs website-theme-comparison.html
```

The buttons at the top switch all eight content pages between the three styles. The selected style is preserved during navigation and in the URL fragment.

## Content files

- `src/pages/index.astro`: short introduction, research overview, and selected publications.
- `src/pages/research/`: research overview and three topic pages.
- `src/pages/about.astro`: background, education, career history, service, awards, and CV links.
- `src/data/profile.ts`: contact links and software descriptions.
- `src/data/publications.bib`: the bibliography; the website and downloadable BibTeX file are generated from this source during the build.
- `src/data/publication-notes.json`: optional metadata keyed by the lowercase BibTeX citation key. Supported fields: `topics`, `selected`, `award`, and `code`.
- `public/cv/`: the short and academic CV PDFs supplied for this project. The public short copy uses the academic email address and omits the private phone number. Replace these PDFs after updating a CV.
- `src/styles/global.css`: colours, typography, and responsive layouts.

Publication type is read from the BibTeX `keywords` field (`journal`, `conference`, `preprint`, `tutorial`, or `data`). Adding a BibTeX entry updates the year groups, search, filters, and citation export automatically. Curated code links and awards are optional. The homepage selects Integer Natural Evolution Strategies, NeuroVoc, and Modular CMA-ES by citation key.

There are no runtime API calls to Google Scholar or GitHub, no analytics, and no contact-form service. Search and filters run locally in the visitor's browser. Audio is loaded only when requested.

## Asset provenance

- Portrait: hiking photo supplied by Jacob de Nobel. The original photograph is preserved; CSS frames a square crop around his face without stretching it.
- NeuroVoc pipeline and audio: https://github.com/jacobdenobel/NeuroVoc, main branch (source tree `b5004bfb209037bca1956244bc0ddfecfa22dd48`). Audio files are `data/Choice.wav` and `data/Choice_phast_specres_reconstructed_healthy.wav`. The repository's MIT license is retained at `public/audio/NEUROVOC-LICENSE.txt`.
- Modular CMA-ES figure: `docs/assets/performance/matrix_adaptations.png` from https://github.com/IOHprofiler/ModularCMAES. It is an unchanged software benchmark figure; setup and reproduction instructions are in `docs/performance.md`. The project MIT license is retained at `public/images/MODCMA-LICENSE.txt`.
- The social preview and favicon are simple text graphics created for the website.

## Custom domain

If adding a domain later, configure it in GitHub Pages and update `site` in `astro.config.mjs`, the URLs in `src/pages/sitemap.xml.ts`, and `public/robots.txt`.

## Checks

The build uses the official WebAssembly editions of Rollup and esbuild for portability to Windows environments that restrict unsigned native binaries. This affects the build tools only; the generated website is ordinary static HTML, CSS, and JavaScript.

The structural check validates generated HTML, internal links and anchors, assets, all publication entries, citation blocks, audio headers, CV PDF headers, and the absence of the removed interactive optimizer. The interaction check executes the built client scripts in a DOM environment and exercises publication search, filters, empty results, reset, and citation copying. Full browser verification should additionally check mobile layouts, native audio controls, and rendering.

A portable, self-contained preview can be exported after a build:

```sh
node scripts/export-preview.mjs website-preview.html
```

Open the resulting HTML file in a browser. It contains all eight content pages, scripts, audio, and CV downloads in the configured theme; its hash navigation is for the preview only. The deployed website uses ordinary page URLs. Use `export-themes.mjs` for the three-theme comparison.
