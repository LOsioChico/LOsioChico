---
name: Cloud forest
description: A hummingbird, two skies and one bug hiding in a Colombian cloud forest.
colors:
  ground: "#ffdc9d"
  ink: "#172342"
  accent: "#ff4a3c"
  night: "#111538"
  moonlight: "#fff0bf"
typography:
  display: { fontFamily: "Pixel lettering drawn on a seven-row grid" }
  text: { fontFamily: "GitHub system font", fontSize: "16px", lineHeight: 1.5 }
direction: { id: pinned-poster, seed: 809030320 }
---

# How the forest works

The picture is a grid of 400 × 172 pixels. The greeting stays still while the bird hovers over the valley. There are two versions of each scene. The night sky has a moon and stars, and the ladybug finds a different leaf.

## From points to a picture

[The drawing code](scripts/forest.mjs) puts individual pixels, lines and polygons into layers. It combines runs of the same color into rectangles, then groups those rectangles into one SVG path per color in each layer. A fixed seed keeps the cloud shapes, trees and flower positions consistent between renders.

The letters use seven rows of squares, with an extra row for the comma. The greeting stays on the left, where the warm sky gives the dark letters room. In the night version the letters turn cream. The flower and hummingbird occupy the right half. GitHub sets the margins and the font below the picture.

The wings pivot at the shoulder. As the bird tips toward the flower, the tail turns a little in the other direction. Clouds and water move at separate speeds. Open an SVG with `#still` at the end of the URL to freeze it. Reduced-motion sources use that same view.

## Changing the puzzle

[The hiding spots](scripts/spots.mjs) are coordinates and short clues. The existing daily action calls [the updater](scripts/update-now.mjs), which chooses a pair of files and their answers using the day of the week in Colombia. Only the README changes each day. The status check stays in the Markdown source.

To redraw the scene, use Node.js 22 or later from the project root.

```sh
node scripts/forest.mjs
node --test scripts/forest.test.mjs
```

Keep the ladybug on a leaf and clear of the moving wing. Check it at a phone width in both palettes. A new hiding spot needs a matching clue and a check that both versions still show exactly one bug.
