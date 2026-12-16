# PDFhero — working rules

- Commit directly to `main` and push. Do not create branches or pull requests.
- Bump `APP_VERSION` in `sw.js` on **every** commit (it is the only version:
  it names the service worker cache, so an unbumped change never reaches
  installed copies). The `dist` workflow fails a push with an unbumped commit.
  Minor for features, patch for fixes and small changes.
- Commit messages start with the version: `PDFhero vX.Y.Z — what changed`.
- The app is `index.html` plus `sw.js`, `manifest.json`, `pdfcpu.wasm`,
  `icons/` and `icc/`. New files the app loads must be added to `CACHED_URLS` in `sw.js`
  and to the bundle in `.github/workflows/dist.yml`.
- Never generate or modify ICC profiles, and never tag, convert or alter
  image colours. The only profile PDFhero adds is the output intent from
  `icc/`, used as published (see `icc/README.md`). Do not claim PDF/X
  compliance: PDFhero prepares files; Acrobat's preflight and the user decide.
- Icons are rendered from `icons/icon.svg` and `icons/icon-maskable.svg`;
  regenerate the PNGs when either changes.
