import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { changelogSections, parseChangelog } from '../vendor/hub-kit/changelog.js'
import { defineChangelogLine, loadChangelog } from './changelog-line.js'
import changelogText from '../CHANGELOG.md?raw'
import changelogFrText from '../CHANGELOG.fr.md?raw'
import indexHtml from '../index.html?raw'
import pkg from '../package.json'

// The numbers and the texts come from package.json and the changelog files, never written here.
const topEntry = parseChangelog(changelogText).find((entry) => entry.numbers)
const topEntryFr = parseChangelog(changelogFrText).find((entry) => entry.numbers)
const itemsOf = (entry) => changelogSections(entry).flatMap((section) => section.items)

describe('version line and "What\'s new" panel', () => {
  beforeEach(() => {
    defineChangelogLine()
    document.body.innerHTML = '<hub-changelog class="app-version" id="appVersion" app-id="crossword-puzzle" langs="fr"></hub-changelog>'
    const line = document.getElementById('appVersion')
    line.setAttribute('version', pkg.version)
    line.load = loadChangelog
  })

  afterEach(() => {
    document.body.innerHTML = ''
    document.documentElement.lang = ''
    localStorage.clear()
  })

  it('shows the version of package.json in the line', () => {
    const text = document.querySelector('#appVersion .hub-changelog-text').textContent
    expect(text).toContain(`Version ${pkg.version}`)
  })

  it('opens the panel with the top entry of the real CHANGELOG.md', async () => {
    expect(topEntry.version).toBe(pkg.version)

    document.querySelector('#appVersion .hub-changelog-line').click()

    const panel = document.querySelector('.hub-changelog-panel')
    expect(panel).toBeTruthy()
    expect(panel.getAttribute('role')).toBe('dialog')

    await vi.waitFor(() => {
      expect(document.querySelector('.hub-changelog-heading')).toBeTruthy()
    })
    const first = document.querySelector('.hub-changelog-heading')
    expect(first.textContent).toContain(`Version ${topEntry.version}`)
  })

  it('shows the translated top entry, in a list marked lang="fr", when the page is in French', async () => {
    document.documentElement.lang = 'fr'
    expect(topEntryFr.version).toBe(topEntry.version)

    document.querySelector('#appVersion .hub-changelog-line').click()

    await vi.waitFor(() => {
      expect(document.querySelector('.hub-changelog-items')?.getAttribute('lang')).toBe('fr')
    })
    const article = document.querySelector('.hub-changelog-version')
    expect(article.querySelector('.hub-changelog-heading').textContent).toContain(`Version ${topEntryFr.version}`)
    const lists = [...article.querySelectorAll('.hub-changelog-items')]
    expect(lists.every((list) => list.getAttribute('lang') === 'fr')).toBe(true)
    const shown = lists.flatMap((list) => [...list.querySelectorAll('li')].map((item) => item.textContent))
    expect(shown).toEqual(itemsOf(topEntryFr))
    expect(shown).not.toEqual(itemsOf(topEntry))
  })

  it('shows the English entries, in a list marked lang="en", when the page is in English', async () => {
    document.documentElement.lang = 'en'

    document.querySelector('#appVersion .hub-changelog-line').click()

    await vi.waitFor(() => {
      expect(document.querySelector('.hub-changelog-items')).toBeTruthy()
    })
    const lists = [...document.querySelector('.hub-changelog-version').querySelectorAll('.hub-changelog-items')]
    expect(lists.every((list) => list.getAttribute('lang') === 'en')).toBe(true)
    const shown = lists.flatMap((list) => [...list.querySelectorAll('li')].map((item) => item.textContent))
    expect(shown).toEqual(itemsOf(topEntry))
  })

  it('closes with Escape and gives the focus back to the line', async () => {
    const line = document.querySelector('#appVersion .hub-changelog-line')
    line.click()
    expect(document.querySelector('.hub-changelog-panel')).toBeTruthy()

    document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))

    expect(document.querySelector('.hub-changelog-panel')).toBeNull()
    expect(document.activeElement).toBe(line)
  })

  it('loads CHANGELOG.md for English and CHANGELOG.fr.md for French, and index.html lists French', async () => {
    expect(await loadChangelog('en')).toBe(changelogText)
    expect(await loadChangelog('fr')).toBe(changelogFrText)
    expect(indexHtml).toMatch(/<hub-changelog[^>]*\slangs="fr"[^>]*>/)
  })
})
