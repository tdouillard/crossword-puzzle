# Contributing

Contributions are welcome: open an issue or a PR. Keep changes small and include tests where it makes sense.

## Workflow

1. Branch from `dev` (the default branch): `feat/<topic>`, `fix/<topic>`, `docs/<topic>`.
2. Install with `npm install` and run the app with `npm run dev` (http://localhost:5173/crossword-puzzle/).
3. Before pushing:
   - `npm run test:run` passes;
   - `npm run coverage` does not show a drop in coverage;
   - `npm run lint` reports no errors.
4. Commit with [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`.
5. Open a PR against `dev` with a short description and, for UI changes, a screenshot. Refresh `screenshots/` when the UI changes.

## Code

- Plain JavaScript ES modules; the crossword logic lives in `src/grid-tools/`, tests next to the code as `*.test.js` (Vitest + jsdom).
- A change users can notice adds a version at the top of `CHANGELOG.md` (feature = minor, fix = patch; docs, CI and internal changes need none), set in `package.json` and `package-lock.json`. Each new entry is also translated into `CHANGELOG.fr.md` in the same commit: same versions, dates, sections and number of items. CI checks the changelog and its translation.
- No new dependency without a reason in the PR.
- Don't commit `dist/`, `coverage/` or secrets.
- Keep the Hub badge at the top of the README: it lists the repo on the Hub.
