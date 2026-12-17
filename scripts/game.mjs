// The scheduled action only needs to change the Markdown. Each round uses
// immutable file names, so a cached illustration and its hint stay in sync.
import { spots, dayInColombia, nightSpot } from './spots.mjs'

export function showRound(readme, date) {
  const day = dayInColombia(date)
  const night = nightSpot(day)
  const start = '<!-- forest:start -->'
  const end = '<!-- forest:end -->'
  const folder = 'https://raw.githubusercontent.com/LOsioChico/LOsioChico/main/assets/forest'
  const content = [
    start,
    '<p><picture>',
    '  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="' +
      folder +
      '/moonrise-' +
      night +
      '.svg#still">',
    '  <source media="(prefers-reduced-motion: reduce)" srcset="' + folder + '/sunrise-' + day + '.svg#still">',
    '  <source media="(prefers-color-scheme: dark)" srcset="' + folder + '/moonrise-' + night + '.svg">',
    '  <source media="(prefers-color-scheme: light)" srcset="' + folder + '/sunrise-' + day + '.svg">',
    '  <img width="100%" src="' +
      folder +
      '/sunrise-' +
      day +
      '.svg" alt="Hola, I’m Luis. A hummingbird visits a flower above a waterfall in the Colombian cloud forest. A tiny ladybug hides in the leaves.">',
    '</picture></p>',
    '',
    '**Can you spot the bug?** It moves daily. Play at [sunrise](' +
      folder +
      '/sunrise-' +
      day +
      '.svg) or [after dark](' +
      folder +
      '/moonrise-' +
      night +
      '.svg).',
    '',
    '<details>',
    '<summary>Reveal today’s hiding spots</summary>',
    '',
    'Look for the red ladybug.',
    '',
    '- **Sunrise** — ' + spots[day].clue + '.',
    '- **Moonrise** — ' + spots[night].clue + '.',
    '',
    '</details>',
    end,
  ].join('\n')
  const region = /<!-- forest:start -->[\s\S]*?<!-- forest:end -->/g
  if (readme.match(region)?.length !== 1) throw new Error('Expected one forest in README.md')
  return readme.replace(region, () => content)
}
