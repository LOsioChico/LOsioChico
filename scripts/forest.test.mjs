import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { showRound } from './game.mjs'
import { spots, dayInColombia, nightSpot } from './spots.mjs'

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const source = read('README.md')
const outside = (text) => text.replace(/<!-- forest:start -->[\s\S]*?<!-- forest:end -->/, '')
test('The new hiding spot starts on a new date in Colombia', () => {
  assert.equal(dayInColombia(new Date('2026-12-17T04:59:59Z')), 3)
  assert.equal(dayInColombia(new Date('2026-12-17T05:00:00Z')), 4)
})
test('A week of distinct answers for both themes', () => {
  const unique = new Set()
  for (let i = 0; i < 7; i++) {
    const today = new Date(Date.UTC(2026, 11, 13 + i, 6, 15))
    const page = showRound(source, today)
    assert.equal(showRound(page, today), page)
    assert.equal(outside(source), outside(page))
    assert.notEqual(i, nightSpot(i))
    for (const [theme, spot] of [
      ['sunrise', i],
      ['moonrise', nightSpot(i)],
    ]) {
      const file = 'assets/forest/' + theme + '-' + spot + '.svg'
      unique.add(file)
      assert.ok(page.includes(file))
      assert.ok(page.includes(spots[spot].clue))
      const svg = read(file)
      assert.equal(svg.match(/id="beetle"/g)?.length, 1)
      assert.ok(svg.includes('prefers-reduced-motion'))
      assert.doesNotMatch(svg, /<script|<foreignObject|href=/)
    }
  }
  assert.equal(unique.size, 14)
})
test('Do not publish a broken or duplicate game', () => {
  assert.throws(() => showRound('no game', new Date()))
  assert.throws(() => showRound(source + source, new Date()))
})
