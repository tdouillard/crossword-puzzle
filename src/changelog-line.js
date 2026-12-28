/*
 * The version line and its "What's new" panel: the <hub-changelog> element of the Hub kit, copied in vendor/hub-kit/
 * (kit-v0.4.1, not edited by hand). The changelog is imported as text, in its own chunk, only when the panel opens.
 */
import { HubChangelog } from '../vendor/hub-kit/elements/changelog.js';

/* The text of CHANGELOG.md, read by the element when the panel opens for the first time. */
export function loadChangelog() {
  return import('../CHANGELOG.md?raw').then((module) => module.default);
}

/* Registers <hub-changelog> once. */
export function defineChangelogLine() {
  if (!customElements.get('hub-changelog')) customElements.define('hub-changelog', HubChangelog);
}
