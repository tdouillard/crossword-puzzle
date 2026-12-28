import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { parseChangelog } from '../vendor/hub-kit/changelog.js'
import { defineChangelogLine, loadChangelog } from './changelog-line.js'
import changelogText from '../CHANGELOG.md?raw'
import pkg from '../package.json'

const topEntry = parseChangelog(changelogText).find((entry) => entry.numbers)

describe('version line and "What\'s new" panel', () => {
  beforeEach(() => {
    defineChangelogLine()
    document.body.innerHTML = '<hub-changelog class="app-version" id="appVersion" app-id="crossword-puzzle"></hub-changelog>'
    const line = document.getElementById('appVersion')
    line.setAttribute('version', pkg.version)
    line.load = loadChangelog
  })

  afterEach(() => {
    document.body.innerHTML = ''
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

  it('closes with Escape and gives the focus back to the line', async () => {
    const line = document.querySelector('#appVersion .hub-changelog-line')
    line.click()
    expect(document.querySelector('.hub-changelog-panel')).toBeTruthy()

    document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))

    expect(document.querySelector('.hub-changelog-panel')).toBeNull()
    expect(document.activeElement).toBe(line)
  })
})
