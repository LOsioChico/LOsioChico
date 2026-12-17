// Two rounds on each day of the week, in Colombia time.
// Top left of the sprite in the original 400 by 172 scene.
export const spots = [
  { x: 315, y: 131, clue: 'on the leaf just to the left of the lowest orange flower' },
  { x: 16, y: 63, clue: 'on the left edge, above the long leaf that points at the greeting' },
  { x: 378, y: 43, clue: 'among the leaves above the flower by the hummingbird’s beak' },
  { x: 95, y: 146, clue: 'on the low leaves to the left of the waterfall' },
  { x: 57, y: 119, clue: 'between the flower on the left and the waterfall' },
  { x: 368, y: 111, clue: 'on a leaf between the two flowers on the right' },
  { x: 27, y: 9, clue: 'on the leaf above the H in Hola' },
]

export function dayInColombia(date) {
  // Colombia uses UTC−5 all year.
  return new Date(date.getTime() - 5 * 3600000).getUTCDay()
}

export function nightSpot(day) {
  return (day + 3) % spots.length
}
