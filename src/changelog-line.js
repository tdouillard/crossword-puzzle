/*
 * The version line and its "What's new" panel: the <hub-changelog> element of the Hub kit, copied in vendor/hub-kit/
 * (kit-v0.5.0, not edited by hand). The changelog is imported as text, each language in its own chunk, only when the panel
 * opens: CHANGELOG.md in English, CHANGELOG.fr.md in French (the page's language).
 */
import { HubChangelog } from '../vendor/hub-kit/elements/changelog.js';

/* The languages that have a CHANGELOG.<lang>.md. The line lists them in its langs attribute (index.html). */
export const CHANGELOG_LANGS = 'fr';

/* The text of each changelog, one explicit import per file, so each one is a chunk of its own. */
const FILES = {
  en: () => import('../CHANGELOG.md?raw'),
  fr: () => import('../CHANGELOG.fr.md?raw'),
};

/* The text of CHANGELOG.md, or of its translation in `lang`, read by the element when the panel opens. */
export function loadChangelog(lang = 'en') {
  return (FILES[lang] ?? FILES.en)().then((module) => module.default);
}

/* Registers <hub-changelog> once. */
export function defineChangelogLine() {
  if (!customElements.get('hub-changelog')) customElements.define('hub-changelog', HubChangelog);
}
