# crossword-puzzle

[![Hub](https://img.shields.io/badge/listed%20on-Hub-5b6cff)](https://tdouillard.github.io/hub/)
[![tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Ftdouillard%2Fcrossword-puzzle%2Fbadges%2Ftests.json)](https://github.com/tdouillard/crossword-puzzle/actions/workflows/ci.yml)
[![coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Ftdouillard%2Fcrossword-puzzle%2Fbadges%2Fcoverage.json)](https://github.com/tdouillard/crossword-puzzle/actions/workflows/ci.yml)
[![CI](https://github.com/tdouillard/crossword-puzzle/actions/workflows/ci.yml/badge.svg)](https://github.com/tdouillard/crossword-puzzle/actions/workflows/ci.yml)

<!-- hub: kind=game icon=crossword en="A French arrow-word puzzle (mots fléchés) to play in the browser" fr="Des mots fléchés à remplir dans le navigateur" de="Ein französisches Pfeilworträtsel (Mots fléchés) im Browser" -->

A small client-side crossword / mots fléchés web app in plain JavaScript, built with Vite. The puzzle is loaded from a JSON file and played directly in the browser.

**Live:** https://tdouillard.github.io/crossword-puzzle/

## Screenshots

| Home | Playing |
|---|---|
| ![Home](screenshots/home.png) | ![Playing](screenshots/play.png) |

## Features

- Interactive grid: one letter per white cell, with auto-advance to the next cell
- Clue cells with a hint popup (closes on outside click or Escape)
- Answer check button and progress bar
- Puzzle data loaded from `public/crossword.json`
- The version at the bottom of the page opens a "What's new" panel with the changes of each version (`CHANGELOG.md`)
- Unit tests with Vitest and coverage reporting

## Getting started

### Prerequisites

- Node 22+ (Vite 7 needs Node 20.19+)

### Setup

```sh
git clone https://github.com/tdouillard/crossword-puzzle.git
cd crossword-puzzle
npm install
```

### Run

```sh
npm run dev       # http://localhost:5173/crossword-puzzle/
npm run build     # production build in dist/
npm run preview   # serve the production build
```

### Test

```sh
npm test          # Vitest in watch mode
npm run test:run  # run the tests once (CI mode)
npm run coverage  # tests + coverage (text, HTML and lcov in coverage/)
npm run test:ci   # CI mode: tests + coverage, also writes junit.xml
npm run lint      # ESLint
```

After `npm run coverage`, open `coverage/index.html` for the full HTML report. `coverage/` and `junit.xml` are generated and ignored by Git.

## Project structure

```
CHANGELOG.md          versions and what changed for users, newest first
CHANGELOG.fr.md       French translation of CHANGELOG.md (checked by CI)
index.html            main page (header, check button, progress bar, grid container)
script.js             app bootstrap: loads the puzzle JSON and creates the renderer
style.css             app styles
favicon.svg           crossword-style favicon, referenced from index.html
public/crossword.json puzzle data (copied to dist/ by Vite)
src/grid-tools/       crossword logic: CrosswordEngine, CrosswordGridRenderer, CrosswordClueManager, with *.test.js next to them
src/changelog-line.js the version line and its "What's new" panel (with its test next to it)
vendor/hub-kit/       copy of the Hub kit's changelog panel (kit-v0.5.0), not edited by hand
scripts/              small Node script to load puzzle data into the engine
vite.config.js        Vite config (base /crossword-puzzle/ for GitHub Pages, port 5173)
vitest.config.js      test and coverage config (jsdom, v8 coverage)
.github/workflows/    CI (tests + Hub test badges) and GitHub Pages deploy
```

## Deployment

Pushes to `dev` build `dist/` and deploy it with GitHub Pages (Actions), at https://tdouillard.github.io/crossword-puzzle/. The workflow is `.github/workflows/deploy-gh-pages.yml`; it can also be run by hand from the Actions tab (*workflow_dispatch*).

## Roadmap

- [ ] Show hints in the corresponding cells: clicking a clue highlights its cells and shows the hint inline or as an overlay, on mobile and desktop, accessibly (aria).
- [ ] Fix grid verification: the *Vérifier les réponses* button should mark letters and words correctly and report an accurate score.
- [ ] Fix the progress bar: it should show the percentage of correctly filled cells and update as the user types.
- [ ] Cache answers and history: keep user answers (localStorage or IndexedDB) and add undo/redo.

## Contributing

1. Branch from `dev` (the default branch): `feat/<topic>` or `fix/<topic>`, and open the PR against `dev`.
2. `npm run test:run` passes and coverage does not drop.
3. Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
4. Open a PR with a short description, and a screenshot for UI changes.

Details in [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents: see [AGENTS.md](AGENTS.md).

## License

No license file yet: the project is provided as-is.
