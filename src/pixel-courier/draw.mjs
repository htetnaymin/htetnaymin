// Change colors here; all the shapes refer to these names.
export const palette = {
  background: '#0D1117',
  red: '#F85149',
  white: '#E6EDF3',
  slate: '#8B949E',
};

// Each rectangle is [x, y, width, height] in grid units.
// Later parts are drawn on top of earlier parts.
const parts = [
  { name: 'antenna-stem', color: 'slate', rects: [[30, 10, 2, 7]] },
  { name: 'antenna-tip', color: 'red', rects: [[28, 7, 6, 3]] },
  { name: 'ears', color: 'slate', rects: [[16, 24, 2, 7], [46, 24, 2, 7]] },
  {
    name: 'head', color: 'red',
    rects: [[20, 17, 24, 20], [18, 19, 2, 16], [44, 19, 2, 16]],
  },
  {
    name: 'face', color: 'white',
    rects: [[23, 21, 18, 11], [21, 23, 2, 7], [41, 23, 2, 7]],
  },
  { name: 'eyes', color: 'background', rects: [[26, 25, 3, 4], [35, 25, 3, 4]] },
  { name: 'mouth', color: 'slate', rects: [[30, 30, 4, 1]] },
  { name: 'neck', color: 'slate', rects: [[29, 37, 6, 3]] },
  {
    name: 'body', color: 'red',
    rects: [[24, 40, 16, 12], [20, 41, 4, 6], [40, 41, 4, 6]],
  },
  { name: 'chest-panel', color: 'white', rects: [[28, 43, 8, 3]] },
  { name: 'wrists', color: 'slate', rects: [[20, 47, 4, 3], [40, 47, 4, 3]] },
  { name: 'left-hand', color: 'red', rects: [[20, 50, 4, 3]] },
  { name: 'legs', color: 'slate', rects: [[25, 52, 4, 4], [35, 52, 4, 4]] },
  { name: 'feet', color: 'red', rects: [[23, 56, 7, 2], [34, 56, 7, 2]] },
  { name: 'note-border', color: 'slate', rects: [[42, 39, 13, 14]] },
  { name: 'note-paper', color: 'white', rects: [[44, 41, 9, 10]] },
  { name: 'note-heading', color: 'red', rects: [[46, 43, 5, 1]] },
  { name: 'note-writing', color: 'slate', rects: [[46, 46, 5, 1], [46, 48, 3, 1]] },
  { name: 'holding-hand', color: 'red', rects: [[40, 48, 5, 3]] },
];

// Two small leg/foot changes make the walk; the upper body stays steady.
const walkingPoses = {
  'step-a': {
    legs: [[24, 52, 4, 4], [36, 52, 4, 3]],
    feet: [[22, 56, 7, 2], [35, 55, 7, 2]],
  },
  'step-b': {
    legs: [[26, 52, 4, 3], [34, 52, 4, 4]],
    feet: [[24, 55, 7, 2], [33, 56, 7, 2]],
  },
};

function renderParts(selectedParts, pose, prefix, handExtended = true) {
  return selectedParts.map(({ name, color, rects }) => {
    rects = walkingPoses[pose]?.[name] ?? rects;
    if (name === 'holding-hand' && !handExtended) rects = [[40, 50, 4, 3]];
    const rectangles = rects.map(([x, y, width, height]) =>
      `    <rect x="${x}" y="${y}" width="${width}" height="${height}"/>`
    ).join('\n');
    return `  <g id="${prefix}${name}" fill="${palette[color]}">\n${rectangles}\n  </g>`;
  }).join('\n');
}

export function renderRobot(pose = 'still', prefix = '', { note = true, handExtended = note } = {}) {
  return renderParts(parts.filter(part => note || !part.name.startsWith('note-')), pose, prefix, handExtended);
}

export function renderNote(prefix = '') {
  return renderParts(parts.filter(part => part.name.startsWith('note-')), 'still', prefix);
}

export function renderGrip(prefix = '') {
  return renderParts(parts.filter(part => part.name === 'holding-hand'), 'still', prefix);
}

export const robotArtwork = renderRobot();

// This scene reuses the original robot; dark neutrals give the islands depth.
const colors = {
  ...palette, rock: '#30363D', shadow: '#161B22',
  yellow: '#F2CC60', orange: '#F0883E', gold: '#D29922',
};
const width = 240;
const height = 108;

function rect(x, y, w, h, color) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${colors[color]}"/>`;
}

function path(d, color) {
  return `<path d="${d}" fill="${colors[color]}"/>`;
}

function group(id, shapes) {
  return `<g id="${id}">\n${shapes.join('\n')}\n</g>`;
}

const stars = group('sky', [
  ...[[23, 19], [54, 12], [73, 28], [91, 15], [152, 15], [181, 22], [218, 13]]
    .map(([x, y]) => rect(x, y, 1, 1, 'slate')),
  rect(119, 9, 1, 5, 'red'), rect(117, 11, 5, 1, 'red'),
  rect(207, 27, 1, 5, 'rock'), rect(205, 29, 5, 1, 'rock'),
  rect(36, 34, 1, 1, 'red'), rect(160, 36, 1, 1, 'red'),
  rect(17, 46, 12, 2, 'shadow'), rect(20, 44, 5, 2, 'shadow'),
  rect(228, 42, 8, 2, 'shadow'), rect(230, 40, 4, 2, 'shadow'),
]);

function island(id, x) {
  return group(id, [
    path(`M${x} 83 h58 v6 h-5 v5 h-9 v4 h-29 v-4 h-9 v-5 h-6 Z`, 'rock'),
    path(`M${x + 5} 89 h48 v5 h-9 v4 h-29 v-4 h-10 Z`, 'shadow'),
    rect(x, 80, 58, 3, 'slate'),
    rect(x + 5, 78, 5, 2, 'slate'), rect(x + 47, 78, 5, 2, 'slate'),
    rect(x + 3, 83, 10, 1, 'red'), rect(x + 44, 83, 9, 1, 'red'),
    rect(x + 14, 88, 3, 2, 'slate'), rect(x + 39, 87, 4, 1, 'slate'),
    rect(x + 27, 93, 2, 2, 'rock'),
  ]);
}

const bridge = group('bridge', [
  rect(78, 82, 88, 2, 'rock'),
  ...Array.from({ length: 9 }, (_, i) => rect(78 + i * 10, 80, 8, 2, 'slate')),
  rect(82, 84, 2, 3, 'shadow'), rect(159, 84, 2, 3, 'shadow'),
]);

const computer = group('computer', [
  // A stepped casing, with a small red header and hand-drawn code marks.
  rect(30, 33, 38, 30, 'slate'), rect(28, 35, 2, 26, 'slate'),
  rect(68, 35, 2, 26, 'slate'), rect(32, 36, 34, 23, 'background'),
  rect(32, 36, 34, 3, 'red'),
  rect(34, 37, 1, 1, 'white'), rect(37, 37, 1, 1, 'white'),
  rect(35, 43, 7, 1, 'slate'), rect(35, 46, 4, 1, 'rock'),
  // Pixel < / > symbols, using no font or external asset.
  rect(43, 44, 2, 2, 'white'), rect(41, 46, 2, 2, 'white'),
  rect(43, 48, 2, 2, 'white'),
  rect(50, 43, 2, 2, 'red'), rect(49, 45, 2, 3, 'red'),
  rect(48, 48, 2, 3, 'red'),
  rect(55, 44, 2, 2, 'white'), rect(57, 46, 2, 2, 'white'),
  rect(55, 48, 2, 2, 'white'),
  rect(36, 54, 10, 1, 'rock'), rect(49, 54, 4, 1, 'rock'),
  rect(61, 60, 3, 1, 'red'),
  rect(45, 63, 9, 11, 'slate'), rect(47, 63, 5, 8, 'rock'),
  rect(37, 74, 25, 3, 'slate'), rect(34, 77, 31, 3, 'rock'),
]);

export const computerArtwork = computer;

const guidebook = group('guidebook', [
  // Stepped page edges keep the open-book silhouette on the same pixel grid.
  path('M170 45 H176 V43 H188 V45 H194 V47 H198 V45 H211 V43 H218 V45 H222 V75 H214 V77 H202 V79 H194 V77 H182 V75 H170 Z', 'red'),
  path('M173 47 H179 V46 H187 V48 H193 V51 H195 V75 H188 V73 H180 V72 H173 Z', 'white'),
  path('M198 51 H200 V48 H207 V46 H215 V47 H219 V72 H212 V73 H204 V75 H198 Z', 'white'),
  rect(195, 51, 3, 24, 'rock'),
  rect(178, 52, 9, 1, 'slate'), rect(178, 56, 12, 1, 'slate'),
  rect(178, 60, 10, 1, 'slate'), rect(178, 64, 12, 1, 'slate'),
  rect(178, 68, 7, 1, 'slate'),
  rect(203, 52, 10, 1, 'slate'), rect(203, 56, 12, 1, 'slate'),
  rect(203, 60, 9, 1, 'slate'), rect(203, 64, 12, 1, 'slate'),
  rect(203, 68, 7, 1, 'slate'),
  rect(209, 45, 3, 13, 'red'), rect(209, 58, 1, 1, 'red'),
]);

export const guidebookArtwork = guidebook;

// An upright duck reader: beak, feather tuft, wings and webbed feet.
function renderDuck() {
  const feathers = 'yellow';
  const beak = 'orange';
  const wing = 'gold';
  return group('duck-recipient', [
  rect(180, 39, 12, 2, feathers), rect(178, 41, 16, 12, feathers),
  rect(176, 43, 2, 8, feathers), rect(194, 43, 2, 8, feathers),
  rect(184, 37, 2, 2, feathers), rect(186, 38, 3, 1, feathers),
  rect(180, 45, 2, 3, 'background'),
  rect(169, 48, 9, 3, beak), rect(172, 51, 7, 2, beak),
  rect(170, 50, 7, 1, 'rock'),
  rect(183, 53, 6, 6, feathers),
  rect(179, 59, 14, 13, feathers), rect(177, 61, 2, 8, feathers),
  rect(193, 61, 3, 9, feathers), rect(181, 72, 9, 2, feathers),
  rect(196, 64, 3, 3, feathers), rect(198, 62, 2, 3, feathers),
  rect(174, 64, 5, 4, feathers), rect(168, 65, 6, 3, feathers),
  rect(163, 66, 5, 2, feathers), rect(179, 64, 2, 5, wing),
  rect(190, 62, 2, 7, wing), rect(193, 66, 7, 3, feathers),
  rect(181, 74, 2, 4, beak), rect(189, 74, 2, 4, beak),
  rect(177, 78, 8, 2, beak), rect(176, 79, 9, 1, beak),
  rect(187, 78, 8, 2, beak), rect(186, 79, 9, 1, beak),
]);
}

export function renderScene(courierArtwork = robotArtwork, style = '') {
  const title = 'Pixel courier: sharing an explanation with a debugging duck';
  const description = 'A red robot offers a note to an upright yellow debugging duck reaching to receive it with a wing. An open guidebook stands beside the duck, and a bridge connects them to a computer on the left island.';
  const book = `<g transform="translate(113 20) scale(0.5 0.75)">${guidebook}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="432" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges" role="img" aria-labelledby="scene-title scene-description">
  <title id="scene-title">${title}</title>
  <desc id="scene-description">${description}</desc>
  ${style}${rect(0, 0, width, height, 'background')}
  ${stars}
  ${bridge}
  ${island('computer-island', 20)}
  ${island('guidebook-island', 166)}
  ${computer}
  ${book}
  ${renderDuck()}
  <g id="courier" transform="translate(109 22)">
${courierArtwork}
  </g>
</svg>
`;
}
