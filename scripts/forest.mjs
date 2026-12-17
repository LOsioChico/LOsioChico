// The cloud forest on my GitHub profile. Run with Node, from anywhere.
// All coordinates are on the same 400 × 172 pixel canvas. No fonts or downloads.
import { writeFileSync } from 'node:fs'
import { spots } from './spots.mjs'

const W = 400,
  H = 172
const { floor, round, sin, cos, sqrt, PI, abs, max, min } = Math
let seed, canvas, parts, night
function random() {
  seed = (1664525 * seed + 1013904223) >>> 0
  return seed / 4294967296
}
const pick = (n) => floor(random() * n)
const tone = (a, b) => (night ? b : a)
function dot(x, y, c) {
  x = round(x)
  y = round(y)
  if (x >= 0 && x < W && y >= 0 && y < H) canvas[x + y * W] = c
}
function rect(x, y, w, h, c) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dot(x + i, y + j, c)
}
function oval(x, y, a, b, c) {
  for (let j = -floor(b); j <= b; j++) {
    const r = floor(a * sqrt(1 - (j * j) / (b * b)))
    rect(x - r, y + j, 2 * r + 1, 1, c)
  }
}
function stroke(x, y, u, v, c, w = 1) {
  const n = max(abs(u - x), abs(v - y), 1)
  for (let i = 0; i <= n; i++) rect(x + ((u - x) * i) / n, y + ((v - y) * i) / n, w, w, c)
}
function chain(c, ...p) {
  for (let k = 2; k < p.length; k += 2) stroke(...p.slice(k - 2, k + 2), c)
}
function poly(c, ...p) {
  const yy = p.filter((_, i) => i % 2)
  for (let y = floor(min(...yy)); y <= max(...yy); y++) {
    const cuts = []
    for (let k = 0; k < p.length; k += 2) {
      const j = (k + 2) % p.length
      if (p[k + 1] > y != p[j + 1] > y)
        cuts.push(p[k] + ((p[j] - p[k]) * (y - p[k + 1])) / (p[j + 1] - p[k + 1]))
    }
    cuts.sort((a, b) => a - b)
    for (let i = 0; i < cuts.length; i += 2) rect(round(cuts[i]), y, round(cuts[i + 1]) - round(cuts[i]), 1, c)
  }
}
// Combine identical horizontal runs into rectangles and group them by ink.
function paint(name, draw, attrs = '') {
  canvas = Array(W * H).fill(null)
  draw()
  const colors = new Map()
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; ) {
      const c = canvas[x + y * W]
      if (!c) {
        x++
        continue
      }
      let w = 1,
        h = 1
      while (x + w < W && canvas[x + w + y * W] === c) w++
      while (y + h < H && canvas.slice(x + (y + h) * W, x + w + (y + h) * W).every((k) => k === c)) {
        canvas.fill(null, x + (y + h) * W, x + w + (y + h) * W)
        h++
      }
      if (!colors.has(c)) colors.set(c, [])
      colors.get(c).push('M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z')
      x += w
    }
  const body = [...colors].map(([c, runs]) => '<path fill="#' + c + '" d="' + runs.join('') + '"/>').join('\n')
  parts.push('<g id="' + name + '" ' + attrs + '>\n' + body + '\n</g>')
}
function group(cls, fn) {
  parts.push('<g class="' + cls + '">')
  fn()
  parts.push('</g>')
}
function cloud(x, y, w, h, c, shine) {
  const n = round(w / 4)
  for (let j = 0; j < n; j++) {
    const a = random(),
      b = sin(PI * a)
    const r = round(2 + b * h * (0.36 + random() * 0.65))
    const u = x + round(w * a)
    oval(u, y - r * 0.42, r * 1.55, r, shine)
    oval(u + 1, y - r * 0.32 + 1, r * 1.55, r, c)
  }
  rect(x - 6, y + 1, w + 14, 2, c)
  rect(x - 11, y + 5, round(w * 0.7), 1, c)
}
function sky() {
  const bands = tone(
    'f79788 fda588 ffb488 ffc38c ffcd90 ffdc9d ffe5aa ffecbd fff1c4',
    '111538 15193f 1c204d 222857 293361 354071 4e5287 796094 ac7caa',
  ).split(' ')
  for (let i = 0; i < bands.length; i++) rect(0, i * 11, W, 11, bands[i])
  rect(0, 99, W, H - 99, bands.at(-1))
  for (let i = 0; i < 50; i++) {
    const k = pick(8)
    rect(pick(W), k * 11 + 9, 4 + pick(23), 2, bands[k + 1])
  }
  if (!night) {
    oval(224, 71, 38, 38, 'ffda8a')
    oval(224, 71, 32, 32, 'ffe99c')
    oval(224, 71, 28, 28, 'fff6cc')
    oval(224, 71, 26, 26, 'fffbe2')
  } else {
    oval(224, 61, 31, 31, '414979')
    oval(224, 61, 27, 27, '626898')
    oval(224, 61, 24, 24, 'cee3df')
    oval(223, 60, 23, 23, 'fff2c5')
    oval(213, 57, 5, 4, 'f9e0b4')
    oval(219, 50, 3, 3, 'f9e0b4')
    oval(231, 73, 5, 3, 'f9e0b4')
    oval(218, 76, 2, 1, 'f9e0b4')
  }
}
function ridge(points, colors, scale, wood) {
  const [face, shade, light, air] = colors.split(' ')
  const profile = []
  let k = 0
  for (let x = 0; x < W; x++) {
    if (x > points[k + 2]) k += 2
    const d = (x - points[k]) / (points[k + 2] - points[k])
    const h =
      points[k + 1] * (1 - d) +
      points[k + 3] * d +
      scale * (1.3 * sin(x * 0.13) + 0.7 * sin(x * 0.34) + 0.35 * sin(x * 0.84) + random() * 0.8)
    profile.push(round(h))
  }
  for (let x = 0; x < W; x++) {
    const y = profile[x],
      slope = profile[min(W - 1, x + 5)] - y
    rect(x, y, 1, 145, face)
    if (slope > 0) rect(x, y, 1, min(22, 1 + round(slope * 1.2)), light)
    if (slope < 0) rect(x, y + 1, 1, 3 + round(-slope * 1.1), shade)
    if (wood) {
      const r = 1 + pick(wood)
      oval(x, y - 1, r, r + pick(wood), slope > 1 ? light : face)
      if (pick(4) === 1) oval(x, y + 3, r, r, shade)
    }
  }
  for (let i = 0; i < 40; i++) {
    const x = pick(W),
      y = profile[x] + 9 + pick(13)
    rect(x, y, 3 + pick(26), 1 + pick(2), air)
  }
}
function palms(x, y, h, c, b) {
  const knot = x + round(h * 0.12)
  for (let k = 0; k <= h; k++) rect(x + round((k / h) ** 2 * (knot - x)), y - k, h > 32 ? 2 : 1, 1, c)
  for (let i = 0; i < 11; i++) {
    const angle = PI * ((i / 10) * 1.35 - 0.18),
      dx = cos(angle),
      dy = sin(angle)
    const len = h * (0.19 + 0.12 * random())
    for (let j = 0; j < len; j++) {
      const u = knot + dx * j,
        v = y - h - dy * j * 0.7 + ((j * j) / len) * 0.62
      dot(u, v, c)
      if (j > 1 && j < len * 0.87) stroke(u, v, u - dx * 1.6, v + random() * h * 0.07 + 1, c)
      if (i > 5 && j < len * 0.58) dot(u, v - 1, b)
    }
  }
}
function landscape() {
  ridge(
    [0, 57, 39, 89, 90, 89, 109, 94, 129, 83, 157, 96, 183, 85, 199, 98, 272, 76, 316, 90, 363, 46, 400, 57],
    tone('e99685 d8857f f6ad8a f6af8c', '695d90 615588 917799 877392'),
    0.9,
    0,
  )
  ridge(
    [0, 74, 34, 93, 93, 109, 137, 98, 184, 113, 246, 87, 270, 99, 341, 69, 370, 66, 400, 55],
    tone('b37580 9c687d cf8582 de9a90', '484b7c 404374 71638b 816892'),
    1.4,
    1,
  )
  const mist = tone('ffc297', '9580a2')
  for (let i = 0; i < 16; i++) {
    const x = pick(W),
      y = 112 + pick(6)
    oval(x, y, 12 + pick(48), 2 + pick(4), mist)
  }
  rect(0, 116, W, 56, mist)
  ridge(
    [
      0, 54, 40, 96, 72, 99, 114, 116, 153, 114, 181, 123, 199, 124, 212, 120, 270, 112, 322, 86, 369, 88, 400,
      53,
    ],
    tone('576083 535477 8f718a b37d89', '243361 1f2d58 494c80 594977'),
    1.2,
    2,
  )
  // The river catches the last strip of sky.
  const water = tone('ffce99', 'a0b1cf'),
    lit = tone('fff0b4', 'ebefda')
  rect(104, 125, 182, 47, water)
  for (let i = 0; i < 45; i++)
    rect(112 + pick(160), 126 + pick(24), 1 + pick(17), 1, i % 3 ? lit : tone('db9e96', '627c9f'))
  ridge(
    [
      0, 73, 30, 98, 65, 102, 90, 115, 131, 119, 161, 130, 187, 136, 227, 144, 259, 131, 293, 114, 335, 88, 400,
      68,
    ],
    tone('20475d 233a55 376879 4a757b', '152649 132142 235372 254460'),
    1.3,
    2,
  )
  palms(56, 115, 26, tone('314462', '222d54'), tone('6d667d', '5e6093'))
  palms(69, 117, 20, tone('314462', '222d54'), tone('6d667d', '5e6093'))
  const rock = tone('1a354d', '111d3d')
  poly(
    rock,
    0,
    85,
    30,
    108,
    67,
    115,
    82,
    122,
    112,
    123,
    122,
    128,
    155,
    132,
    175,
    139,
    191,
    149,
    230,
    151,
    277,
    139,
    400,
    90,
    400,
    172,
    0,
    172,
  )
  // Two ribbons of water behind the front canopy.
  for (const [x, y, w] of [
    [126, 126, 8],
    [138, 129, 3],
  ]) {
    rect(x - 2, y, w + 4, 1, tone('fee1ae', 'abf2ef'))
    for (let i = 0; i < w; i++)
      rect(
        x + i,
        y + 1,
        1,
        29 + pick(6),
        [tone('92c9c6', '397899'), tone('62a5b5', '336886'), tone('ffedce', '9ae3ec')][pick(3)],
      )
  }
  for (let i = 0; i < 15; i++)
    oval(118 + pick(36), 157 + pick(4), 4 + pick(6), 2 + pick(4), tone('72a7ae', '306482'))
  palms(103, 132, 34, tone('19384c', '101a39'), tone('2b5362', '29415f'))
  palms(92, 131, 26, tone('19384c', '101a39'), tone('2b5362', '29415f'))
  palms(317, 113, 28, tone('19384c', '101a39'), tone('2b5362', '29415f'))
}
// Midrib, split blade, veins, flecks of sunlight.
function leaf(x, y, u, v, r, bend, palette) {
  const [black, shadow, mid, hi, edge] = palette
  const n = round(Math.hypot(u - x, v - y)),
    nx = (v - y) / n,
    ny = (x - u) / n
  for (let j = 0; j < n + 1; j++) {
    const a = j / n,
      s = sin(a * PI)
    const w = r * s ** 0.74 * (1.15 - a * 0.42),
      cx = x + (u - x) * a,
      cy = y + (v - y) * a - bend * s
    const gap = (j % 13 === 1 || j % 17 === 0) && j > n * 0.26 && j < n * 0.8
    const m = gap ? w * 0.52 : w
    stroke(cx - nx * m, cy - ny * m, cx, cy, shadow, 2)
    stroke(cx, cy, cx + nx * w, cy + ny * w, mid, 2)
    if (j % 6 === 0)
      stroke(cx, cy, cx + nx * w * 0.79 + ((u - x) / n) * 3, cy + ny * w * 0.79 + ((v - y) / n) * 3, hi)
    dot(cx + nx * w, cy + ny * w, hi)
    if (j > n * 0.47) dot(cx + nx * w, cy + ny * w, edge)
    dot(cx - nx * m, cy - ny * m, black)
  }
  for (let j = 0; j < n; j++) {
    const a = j / n
    dot(x + (u - x) * a, y + (v - y) * a - bend * sin(PI * a), a < 0.83 ? hi : edge)
  }
}
const greens = () =>
  night
    ? [
        '080f24 0e1b35 143553 216373 5aafac',
        '080e21 0e213c 17465c 197570 8fd2b2',
        '0a0f25 111b33 202b50 3e4473 7278a5',
      ]
    : [
        '0b1c35 12334a 185259 287571 83b578',
        '0b2136 134152 176462 309378 a2c868',
        '12192f 18273e 263e57 485976 8490a0',
      ]
function canopy() {
  const layers = greens().map((c) => c.split(' '))
  for (let i = 0; i < 128; i++) {
    const x = pick(420),
      y = round(153 - abs(x - 187) * 0.14 + sin(x * 0.06) * 5) + pick(10)
    oval(x, y, 5 + pick(9), 4 + pick(5), layers[0][2])
    oval(x - 2, y + 3, 6 + pick(8), 7 + pick(9), layers[0][1])
    rect(x, y + 9, 15, 44, layers[0][0])
    for (let k = 0; k < 5; k++) rect(x + pick(17) - 9, y - pick(6), 1 + pick(3), 1, layers[0][2 + pick(2)])
  }
  for (let i = 0; i < 26; i++) {
    const x = pick(W),
      y = 177 - abs(x - 195) * 0.08
    leaf(x, y, x + pick(60) - 30, y - 9 - pick(23), 4 + pick(5), 4, layers[pick(3)])
  }
  const plants = [
    [-6, 105, 26, 53, 8, 14, 0],
    [-5, 87, 51, 87, 7, 12, 0],
    [-3, 112, 29, 76, 5, 7, 1],
    [-5, 123, 59, 114, 8, 13, 1],
    [16, 159, 52, 98, 10, 3, 0],
    [60, 172, 94, 121, 9, 8, 1],
    [42, 173, 91, 140, 8, 11, 0],
    [16, 171, 75, 133, 10, 14, 1],
    [-5, 158, 41, 95, 10, 6, 0],
    [-9, 141, 55, 154, 12, 16, 0],
    [-5, 160, 29, 115, 10, 6, 1],
    [-5, 185, 52, 163, 10, 15, 2],
    [71, 185, 116, 149, 7, 9, 0],
    [411, 70, 360, 40, 10, 7, 0],
    [407, 115, 352, 63, 9, 10, 1],
    [415, 89, 383, 28, 10, -6, 0],
    [392, 156, 316, 100, 10, 7, 1],
    [397, 108, 348, 111, 9, 5, 0],
    [417, 142, 378, 64, 12, -3, 1],
    [398, 152, 353, 95, 10, 4, 0],
    [412, 139, 348, 131, 10, 12, 1],
    [375, 171, 321, 116, 9, 10, 0],
    [391, 170, 347, 107, 9, 12, 1],
    [365, 166, 290, 137, 9, 11, 0],
    [412, 174, 355, 124, 11, 12, 0],
    [340, 184, 303, 141, 10, 5, 1],
    [404, 163, 343, 159, 11, 14, 2],
    [307, 183, 261, 142, 8, 7, 2],
    [290, 179, 244, 161, 7, 12, 1],
  ]
  for (const [x, y, u, v, r, s, i] of plants) leaf(x, y, u, v, r, s, layers[i])
  for (const [x, y, h] of [
    [4, -8, 46],
    [13, -13, 43],
    [27, -6, 20],
    [374, -8, 30],
    [360, -6, 18],
    [391, -10, 60],
    [346, -11, 20],
  ]) {
    for (let i = 0; i < h; i++) {
      const k = x + round(2 * sin(i * 0.16)),
        s = i % 8 < 4 ? -1 : 1
      dot(k, y + i, layers[0][2])
      if (i % 4 === 1) {
        oval(k + s * 3, y + i + 2, 3, 2, layers[0][3 - (i % 3)])
        stroke(k + s * 2, y + i + 2, k + s * 4, y + i + 5, layers[1][2])
      }
    }
  }
  for (const [x, y, u, v, r, s, i] of [
    [-7, -5, 37, 8, 7, 6, 0],
    [25, -11, -3, 48, 10, 4, 1],
    [54, -16, 15, 18, 7, -4, 0],
    [400, -7, 337, 11, 7, 5, 1],
    [409, -5, 372, 42, 10, -5, 0],
    [432, 20, 374, 22, 6, 10, 1],
    [366, -18, 320, 17, 6, 2, 0],
  ]) {
    leaf(x, y, u, v, r, s, layers[i])
  }
}
function flowers() {
  const dark = '812049',
    red = tone('e53748', 'd13064'),
    hot = tone('ff6349', 'ff5773'),
    sun = tone('ffb747', 'fe9354')
  // Heliconia bracts and narrow tubular flowers.
  function plume(x, y, side, size) {
    const line = (a, b, c, d, color, w = 1) =>
      stroke(x + side * a * size, y + b * size, x + side * c * size, y + d * size, color, w)
    const shape = (color, ...p) => poly(color, ...p.map((n, i) => (i % 2 ? y + n * size : x + side * n * size)))
    line(0, 0, 8, 21, '79a250', 2)
    line(8, 21, 9, 44, '35744e', 2)
    for (let i = 0; i < 5; i++) {
      const a = i * 1.55,
        b = i * 4.5,
        d = i % 2 ? -1 : 1,
        w = 10 + i * 2
      shape(dark, a, b + 4, a + d * w, b - 6, a + d * w * 0.7, b + 3, a, b + 8)
      shape(red, a, b + 3, a + d * w, b - 7, a + d * w * 0.7, b + 1, a, b + 6)
      shape(hot, a, b + 3, a + d * w, b - 7, a + d * w * 0.8, b - 2, a, b + 4)
      line(a + d * w, b - 7, a + d * w * 0.83, b - 4, sun, 2)
    }
    line(1, 2, -5, -9, red, 3)
    line(-5, -10, -6, -12, sun, 2)
    line(-3, -5, -13, -7, hot, 2)
    line(-13, -7, -16, -8, sun, 2)
  }
  plume(358, 76, 1, 1.14)
  plume(32, 115, -1, 0.68)
  plume(350, 147, 1, 0.74)
  for (let j = 0; j < 42; j++) {
    const x = pick(399),
      y = 155 + pick(16) - round(abs(x - 190) * 0.06)
    if (abs(x - 67) < 18) continue
    oval(x, y, 2, 1, dark)
    rect(x - 1, y - 1, 2, 2, red)
    dot(x, y - 1, sun)
  }
}
function ladybug(spot) {
  const bug = [
    '.......xx.x',
    '.rrrrr..xx.',
    'rrxrrrx.xx.',
    'rrxrrrxxxw.',
    'rrrxrxxxxx.',
    'xrrxrrxxx..',
    '.xxxxxxx...',
    '.x.x..x....',
  ]
  bug.forEach((s, y) =>
    [...s].forEach((v, x) => {
      if (v !== '.') dot(x + spot.x, y + spot.y, { r: 'ff4a3c', x: '140e26', w: 'ffefaf' }[v])
    }),
  )
  rect(spot.x + 2, spot.y + 1, 1, 1, 'ffbb77')
}
const alphabet = {
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  o: ['00000', '00000', '01110', '10001', '10001', '10001', '01110'],
  l: ['11', '01', '01', '01', '01', '01', '01'],
  a: ['00000', '00000', '01110', '00001', '01111', '10001', '01111'],
  ',': ['00', '00', '00', '00', '00', '01', '01', '10'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  "'": ['1', '1', '1', '0', '0', '0', '0'],
  m: ['0000000', '0000000', '1110110', '1001001', '1001001', '1001001', '1001001'],
  ' ': ['00'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  u: ['00000', '00000', '10001', '10001', '10001', '10001', '01111'],
  i: ['1', '0', '1', '1', '1', '1', '1'],
  s: ['00000', '00000', '01111', '10000', '01110', '00001', '11110'],
}
function title() {
  function block(word, x, y, size, weight, color) {
    for (const ch of word) {
      const g = alphabet[ch]
      g.forEach((line, j) =>
        [...line].forEach((v, i) => {
          if (v === '1') rect(x + i * size, y + j * size, size + weight, size, color)
        }),
      )
      x += (g[0].length + 1) * size
    }
  }
  const fg = tone('172342', 'fff0bf'),
    shade = tone('ef9675', '0e1738')
  for (const [word, x, y, size] of [
    ['Hola,', 44, 19, 3],
    ["I'm Luis", 43, 48, 4],
  ]) {
    block(word, x + 1, y + 2, size, 1, shade)
    block(word, x, y, size, 1, fg)
  }
}
function hummingbird() {
  const ink = '0c2038',
    deep = '123954',
    sea = '00737b',
    jade = '02ac8c',
    lime = '7fe66a',
    light = 'cbffe0'
  // The two streamers of a booted racket-tail.
  paint('rackets', () => {
    chain(ink, 272, 91, 253, 111, 234, 121, 210, 123)
    chain(ink, 272, 92, 253, 112, 234, 122, 210, 124)
    chain(ink, 271, 92, 255, 118, 242, 129, 233, 133)
    oval(208, 123, 7, 3, ink)
    oval(231, 134, 6, 3, ink)
    oval(209, 122, 5, 1, sea)
    oval(230, 133, 4, 1, sea)
    poly(ink, 278, 78, 256, 93, 237, 105, 258, 102, 249, 112, 271, 101, 283, 90)
    poly('325682', 269, 87, 241, 104, 260, 98, 250, 101, 267, 97)
    poly(jade, 267, 88, 253, 97, 260, 95, 275, 93)
  })
  paint(
    'far-wing',
    () => {
      poly(ink, 277, 81, 264, 54, 266, 34, 272, 18, 282, 7, 281, 27, 285, 45, 284, 74)
      poly('1b4660', 278, 74, 265, 48, 271, 22, 281, 9, 276, 29)
      poly('286779', 279, 67, 269, 41, 274, 26, 279, 18, 275, 34)
      poly('3f9490', 279, 61, 273, 38, 275, 30, 280, 44)
      chain('a3f4af', 265, 39, 268, 30, 272, 19, 281, 8)
    },
    'class="far"',
  )
  paint('breast', () => {
    // Head and body silhouette.
    poly(
      ink,
      258,
      99,
      263,
      82,
      272,
      73,
      285,
      62,
      290,
      53,
      299,
      49,
      306,
      50,
      312,
      55,
      315,
      63,
      311,
      70,
      306,
      75,
      302,
      85,
      295,
      92,
      284,
      97,
      274,
      99,
    )
    poly(sea, 260, 97, 270, 76, 284, 67, 292, 55, 299, 51, 309, 54, 312, 61, 305, 64, 286, 90, 276, 97)
    poly(jade, 265, 91, 276, 74, 288, 62, 293, 54, 302, 51, 310, 55, 298, 58, 287, 73, 281, 90)
    poly(lime, 286, 66, 291, 55, 299, 51, 305, 52, 296, 55, 290, 65)
    poly(ink, 286, 72, 294, 59, 305, 55, 311, 58, 314, 62, 308, 66, 302, 66, 299, 64, 294, 69)
    poly('11baa8', 291, 59, 295, 56, 303, 54, 309, 55, 301, 56)
    oval(304, 60, 4, 4, '229596')
    oval(304, 60, 3, 3, '081425')
    rect(304, 58, 2, 2, 'fffbdc')
    rect(298, 63, 3, 2, light)
    // Curved bill and the reflected light on its top edge.
    poly(ink, 308, 62, 314, 60, 326, 62, 341, 67, 326, 65, 313, 65)
    chain(ink, 310, 64, 325, 65, 341, 67)
    chain('6d5574', 313, 62, 326, 63, 333, 65)
    // The iridescent gorget.
    poly('294493', 282, 75, 293, 67, 302, 65, 311, 65, 307, 74, 303, 79, 298, 86, 291, 88)
    poly('6a3abb', 291, 72, 303, 66, 310, 66, 305, 75, 299, 80, 296, 78, 293, 81)
    poly('e43eb2', 295, 72, 303, 66, 311, 66, 305, 70, 297, 76)
    chain('ff9bd6', 299, 70, 302, 69, 306, 68, 309, 66)
    rect(303, 72, 3, 1, 'ffa3d8')
    rect(298, 77, 2, 1, 'ac95ff')
    poly('104b63', 264, 97, 272, 77, 286, 71, 293, 86, 297, 87, 289, 94, 282, 97)
    poly('168f8a', 265, 95, 280, 79, 289, 84, 291, 91, 280, 95)
    poly('93ecd0', 281, 96, 295, 87, 301, 81, 299, 87, 293, 92)
    for (let i = 0; i < 21; i++) {
      const x = 270 + pick(20),
        y = 89 + pick(6) - round((x - 270) * 0.27)
      rect(x, y, 2, 1, i % 2 ? jade : lime)
    }
    oval(282, 97, 5, 3, 'b2dad8')
    oval(280, 96, 4, 2, 'edfff3')
    chain(ink, 285, 97, 281, 101, 276, 102)
    chain(ink, 284, 98, 285, 100, 283, 102)
  })
  paint(
    'near-wing',
    () => {
      const base = [286, 77]
      // Primaries fan out from the wrist. Each has a shaft and a light edge.
      const feathers = [
        [221, 8],
        [217, 15],
        [217, 23],
        [220, 31],
        [222, 40],
        [228, 49],
        [234, 57],
        [240, 64],
        [245, 71],
        [251, 76],
        [258, 80],
      ]
      for (let i = 0; i < feathers.length; i++) {
        const [x, y] = feathers[i],
          shade = [
            '235179',
            '22557b',
            '255780',
            '256687',
            '236d85',
            '22667b',
            '24557a',
            '235179',
            '244063',
            '183655',
            '183858',
          ][i]
        poly(ink, ...base, 260 + i, 34 + i * 4, x + 10, y + 2, x, y, x + 5, y + 10, x + 19, y + 19, 268, 82)
        poly(shade, 280, 76, 253 + i, 29 + i * 5, x + 2, y + 2, x + 9, y + 11, x + 24, y + 20, 268, 78)
        stroke(x + 3, y + 3, 262 + i, 51 + i * 3, i < 5 ? '52b5c2' : '288694')
      }
      poly(
        ink,
        218,
        8,
        242,
        13,
        259,
        21,
        271,
        32,
        281,
        49,
        287,
        70,
        285,
        78,
        272,
        82,
        252,
        77,
        262,
        60,
        251,
        37,
        237,
        20,
      )
      poly('156072', 225, 11, 243, 16, 258, 23, 269, 33, 279, 50, 286, 73, 274, 75, 256, 50, 253, 30)
      poly(sea, 260, 27, 272, 39, 279, 51, 284, 65, 282, 78, 268, 70, 254, 51, 264, 56, 250, 35)
      poly(jade, 264, 32, 274, 45, 278, 54, 284, 62, 286, 72, 281, 75, 277, 67, 269, 62, 255, 43, 269, 54)
      poly(lime, 270, 39, 276, 46, 283, 60, 287, 68, 285, 73, 280, 63, 273, 56, 279, 59)
      chain(light, 222, 9, 242, 14, 256, 21, 267, 30, 276, 43, 282, 56, 286, 68)
      for (let i = 0; i < 8; i++) {
        const x = 252 + round(sin(i * 0.3) * 9) + i,
          y = 35 + 5 * i
        stroke(x - 9, y - 5, x + 1, y + 4, '124461', 2)
        stroke(x - 7, y - 5, x + 2, y + 3, '319990')
        stroke(x + 1, y - 1, x + 4, y + 2, '66d69a')
      }
      poly(deep, 251, 73, 269, 74, 278, 77, 285, 73, 282, 82, 273, 85, 263, 82)
      poly(jade, 270, 76, 279, 76, 285, 71, 282, 79, 275, 82)
    },
    'class="near"',
  )
}
function glitter(x, y, c) {
  rect(x, y - 2, 1, 5, c)
  rect(x - 2, y, 5, 1, c)
}
function drawScene(dark, spot, index) {
  night = dark
  seed = 827
  parts = [
    '<svg xmlns="http://www.w3.org/2000/svg" id="still" width="1200" height="516" viewBox="0 0 400 172" role="img" aria-labelledby="label" shape-rendering="crispEdges">',
    '<title id="label">Hola, I’m Luis. A hummingbird in the Colombian cloud forest at ' +
      (night ? 'night' : 'sunrise') +
      '.</title>',
  ]
  parts.push('<style>' + motion + '</style>')
  paint('sky', sky)
  if (night) {
    paint('stars', () => {
      for (let i = 0; i < 106; i++) {
        const x = pick(W),
          y = pick(76)
        if ((x - 224) ** 2 + (y - 61) ** 2 > 1000) dot(x, y, ['d9dee9', 'e996be', '6e75a6'][pick(3)])
      }
    })
  }
  seed = 716
  paint(
    'clouds',
    () => {
      for (const [x, y, w, h] of [
        [-26, 53, 54, 9],
        [85, 7, 51, 4],
        [189, 32, 42, 5],
        [283, 37, 83, 10],
        [289, 49, 49, 5],
        [28, 87, 85, 4],
        [173, 78, 45, 5],
        [311, 78, 96, 7],
      ]) {
        cloud(x, y, w, h, tone('ffcc9e', '484c80'), tone('ffeab8', '64578b'))
      }
    },
    'class="drift"',
  )
  paint('valley', landscape)
  for (let i = 0; i < 3; i++)
    paint(
      'water' + i,
      () => {
        for (let j = 0; j < 6; j++)
          rect(j % 3 === 1 ? 139 : 126 + pick(8), 129 + pick(17), 1, 1 + pick(4), 'e1fff2')
      },
      'class="water w' + i + '"',
    )
  paint('trees', canopy)
  paint('heliconias', flowers)
  paint('beetle', () => ladybug(spot))
  for (let i = 0; i < 3; i++)
    paint(
      'lights' + i,
      () => {
        for (let j = 0; j < 14; j++) {
          const x = pick(W),
            y = 106 + pick(62)
          if (abs(x - 60) > 14 && abs(x - 130) > 12) dot(x, y, night ? 'fff78c' : 'ffe999')
        }
        for (const [x, y] of [
          [
            [170, 33],
            [327, 41],
            [82, 145],
          ],
          [
            [203, 47],
            [364, 95],
            [179, 137],
          ],
          [
            [151, 13],
            [308, 18],
            [262, 115],
          ],
        ][i])
          glitter(x, y, night ? 'faffe1' : 'fff8cd')
      },
      'class="light l' + i + '"',
    )
  paint('greeting', title)
  group('hover', hummingbird)
  parts.push('</svg>')
  writeFileSync(
    new URL('../assets/forest/' + (dark ? 'moonrise-' : 'sunrise-') + index + '.svg', import.meta.url),
    parts.join('\n') + '\n',
  )
}
// Foreshortening and sweep around the shoulder. The leading edge stays
// attached to the same point as the two wings counter-rotate.
const motion = `
svg:target g {animation:none!important}
@media (prefers-reduced-motion:no-preference) {
  .near, .far {transform-origin:282px 74px}
  .near {animation:beat .42s cubic-bezier(.45,0,.55,1) infinite alternate}
  .far {animation:backstroke .42s cubic-bezier(.45,0,.55,1) infinite alternate}
  .hover {transform-origin:292px 64px;animation:sip 7s ease-in-out infinite}
  #rackets {transform-origin:276px 91px;animation:steer 3.5s ease-in-out infinite alternate}
  .light {animation:shine 3.8s ease-in-out infinite alternate}
  .l1 {animation-delay:-2.6s}.l2 {animation-delay:-4.6s}
  .drift {animation:breeze 28s linear infinite alternate}
  .water {animation:drops 1.5s linear infinite}
  .w1 {animation-delay:-.5s}.w2 {animation-delay:-1s}
}
@keyframes beat {
  0% {transform:rotate(1deg)}
  54% {transform:rotate(-9deg) skewX(11deg) scale(.92,.77)}
  100% {transform:rotate(-25deg) skewX(17deg) scale(.85,.5)}
}
@keyframes backstroke {from{transform:rotate(1deg)}to{transform:rotate(-28deg) scale(.82,.65)}}
@keyframes steer {from{transform:rotate(-4deg)}to{transform:rotate(3deg)}}
@keyframes sip {
  0%,100% {transform:translate(-2px,0)}
  24% {transform:translate(-9px,4px) rotate(-3deg)}
  41% {transform:translate(-5px,1px)}
  58%,68% {transform:translate(3px,1px) rotate(2deg)}
  81% {transform:translate(-4px,4px) rotate(-2deg)}
}
@keyframes breeze {from{transform:translateX(-7px)}to{transform:translateX(10px)}}
@keyframes drops {0%{opacity:0}24%,62%{opacity:.78}100%{opacity:0;transform:translateY(8px)}}
@keyframes shine {from{opacity:.24}to{opacity:1;transform:translateY(-2px)}}
`

spots.forEach((spot, i) => {
  drawScene(false, spot, i)
  drawScene(true, spot, i)
})
