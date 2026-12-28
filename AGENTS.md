# AGENTS.md

## Commands
- Install: `npm install` (CI uses `npm ci`)
- Run: `npm run dev` (port 5173, served at `http://localhost:5173/crossword-puzzle/`)
- Build: `npm run build` (output in `dist/`), preview with `npm run preview`
- Test: `npm run test:run` (must pass before every commit); `npm test` for watch mode
- Coverage: `npm run coverage` (text, HTML and `coverage/lcov.info`). CI: `npm run test:ci` (also writes `junit.xml`), then the Hub test badges
- Lint / format: `npm run lint`, `npm run lint:fix` (ESLint; no formatter)

## Stack and layout
- Plain JavaScript (ES modules), Vite 7, Vitest 3 with jsdom and v8 coverage. No framework.
- `index.html` + `script.js` (bootstrap) + `style.css` at the root.
- `vendor/hub-kit/`: copies of the Hub kit's changelog panel from `kit-v0.5.0` (`changelog.js`, `elements/changelog.js`,
  `elements/changelog.css`), copied byte for byte. Don't edit them by hand: copy them again from the Hub's tag.
- `src/changelog-line.js` registers `<hub-changelog>` (the version line of `index.html`, which opens the "What's new" panel from
  `CHANGELOG.md`, loaded as text in its own chunk).
- `src/grid-tools/`: `CrosswordEngine` (grid model, verification, progress), `CrosswordGridRenderer` (DOM, input, hint popup), `CrosswordClueManager`; tests sit next to them as `*.test.js`.
- Puzzle data: `public/crossword.json`, fetched at runtime from `import.meta.env.BASE_URL`.
- `vite.config.js` sets `base: '/crossword-puzzle/'` for GitHub Pages; keep it.
- CI: `.github/workflows/ci.yml` (tests + Hub test badges). Deploy: `.github/workflows/deploy-gh-pages.yml` (pushes to `dev` build `dist/` and deploy it with GitHub Pages via Actions).

## Conventions
- Default branch is `dev`: branch from `dev`, open PRs into `dev` (there is no `main`).
- Conventional Commits, one topic per PR.
- Every change users can notice adds a version at the top of `CHANGELOG.md` in the same commit or PR (feature = minor, fix = patch; docs, CI and internal changes need none) and sets it in `package.json` and `package-lock.json`. The UI is translated (French), so each new entry is also translated into `CHANGELOG.fr.md` in the same commit or PR (same versions, dates, sections and item count; the CI check reads them).
- No new dependency without a reason in the PR.
- New logic in `src/grid-tools/` comes with a test next to it.
- UI text is in French.

## Don't
- Don't remove the Hub badge from the README: it lists the repo on the Hub.
- Don't commit secrets.
- Don't commit `dist/` or `coverage/`.
- Don't change the Vite `base` or the Pages deploy workflow without checking the Pages setup (source: GitHub Actions).

## Verification
- Run `npm run test:run` and `npm run lint`.
- After a UI change: run `npm run dev`, check the page in a browser, and refresh `screenshots/` (PNG, 1280x800).
