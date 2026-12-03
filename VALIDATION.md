# Validation

Updated 3 December 2026.

The production build and automated checks cover generated pages, internal links and anchors, local assets, all 36 bibliography entries and their citation exports, and the audio and CV files. Publication search, filtering, reset, and citation copying are checked against the compiled client scripts in a DOM environment.

The interactive optimizer has been removed. The optimization page uses an original matrix-adaptation runtime figure from Modular CMA-ES, with its source, experimental context, and project license. The auditory-modelling page retains the original NeuroVoc pipeline and audio examples.

The homepage contains the research overview. About covers education, career history, academic service, collaborations, awards, and CV downloads.

Full browser rendering and native media-control tests remain limited by the local Windows environment, which prevented the available browser processes from starting. The site has responsive layouts and a self-contained preview for review in a regular browser.

GitHub Actions builds and checks the site before deployment. Live deployment status is reported separately after checking the workflow.
