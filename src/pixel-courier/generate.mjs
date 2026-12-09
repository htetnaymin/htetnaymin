import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderScene, computerArtwork, guidebookArtwork } from './draw.mjs';
import { colors, lettering, rect } from './type.mjs';
import { renderDeliveryScene } from './motion.mjs';

export function renderIdentity(scene) {
// Compose the 240-unit scene using a group transform instead of a nested viewport.
const sceneContent = scene.slice(scene.indexOf('>') + 1, scene.lastIndexOf('</svg>'));
// The college line ends at y=207; keep the scene background below it.
const nestedScene = `<g transform="translate(120 216) scale(3)">${sceneContent}</g>`;
const identity = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" shape-rendering="crispEdges" role="img" aria-labelledby="identity-title identity-description">
<title id="identity-title">Htet Nay Min — Computer science student at Baruch College.</title>
<desc id="identity-description">The name and student detail form one pixel-lettered introduction above the original robot and yellow debugging duck scene.</desc>
${rect(0, 0, 960, 540, colors.dark)}
${rect(40, 16, 112, 6, colors.red)}
${rect(40, 16, 6, 18, colors.red)}
${rect(908, 16, 12, 12, colors.red)}
${lettering('Htet Nay Min', 40, 40, 8, colors.white)}
${rect(40, 108, 112, 5, colors.red)}
${lettering('Computer science student', 40, 128, 5, colors.slate)}
${lettering('at Baruch College.', 40, 172, 5, colors.slate)}
${nestedScene}
</svg>
`;

return identity;
}

const build = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="88" viewBox="0 0 960 88" shape-rendering="crispEdges" role="img" aria-labelledby="build-title build-description">
<title id="build-title">Selected work</title>
<desc id="build-description">A matching red-accented pixel section header connects a computer illustration to a note.</desc>
${rect(0, 0, 960, 88, colors.dark)}
${rect(40, 12, 64, 4, colors.red)}
${lettering('Selected work', 40, 26, 7, colors.white)}
<g transform="translate(440 -4) scale(0.5)">
<g transform="translate(440 -70) scale(3)">${computerArtwork.replace('id="computer"', 'id="build-computer"')}</g>
${rect(676, 92, 104, 4, colors.red)}
${rect(772, 84, 4, 20, colors.red)}
${rect(776, 88, 4, 12, colors.red)}
${rect(780, 92, 4, 4, colors.red)}
${rect(820, 52, 60, 80, colors.slate)}
${rect(828, 60, 44, 64, colors.white)}
${rect(836, 72, 28, 4, colors.red)}
${rect(836, 88, 28, 4, colors.slate)}
${rect(836, 104, 16, 4, colors.slate)}
</g>
</svg>
`;

function note(x, y, width, height) {
  return [
    rect(x, y, width, height, colors.slate),
    rect(x + 6, y + 6, width - 12, height - 12, colors.white),
    rect(x + 12, y + 14, width - 24, 4, colors.red),
    rect(x + 12, y + 26, width - 24, 4, colors.slate),
  ].join('\n');
}

function header(id, title, description, artwork, {
  compactArtwork = false, label = title, textScale = 7, artworkOffset = 220,
} = {}) {
  const height = 88;
  const artworkTransform = compactArtwork
    ? `translate(${artworkOffset} 2) scale(0.75)`
    : 'translate(440 -4) scale(0.5)';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${height}" viewBox="0 0 960 ${height}" shape-rendering="crispEdges" role="img" aria-labelledby="${id}-title ${id}-description">
<title id="${id}-title">${title}</title>
<desc id="${id}-description">${description}</desc>
${rect(0, 0, 960, height, colors.dark)}
${rect(40, 12, 64, 4, colors.red)}
${lettering(label, 40, 26, textScale, colors.white)}
<g transform="${artworkTransform}">${artwork}</g>
</svg>
`;
}

const explain = header('explain', 'Teaching and leadership', 'A pixel guidebook and note mark the teaching and student leadership section.', [
  `<g transform="translate(140 -75) scale(2.6)">${guidebookArtwork.replace('id="guidebook"', 'id="explain-guidebook"')}</g>`,
  rect(746, 90, 52, 4, colors.red),
  rect(790, 82, 4, 20, colors.red), rect(794, 86, 4, 12, colors.red), rect(798, 90, 4, 4, colors.red),
  note(832, 52, 60, 80),
].join('\n'), { label: 'Teach and lead' });

const lead = header('lead', 'Lead', 'Connected notes suggest shared planning and delegated responsibilities.', [
  rect(762, 76, 4, 18, colors.red), rect(650, 92, 222, 4, colors.red),
  rect(648, 92, 4, 18, colors.red), rect(870, 92, 4, 18, colors.red),
  note(736, 20, 56, 56), note(626, 110, 48, 48), note(848, 110, 48, 48),
].join('\n'));

const toolkit = header('toolkit', 'Languages and tools', 'Pixel code brackets mark the languages and web section.', [
  ...[[660,36],[652,44],[644,52],[652,60],[660,68],[792,36],[800,44],[808,52],[800,60],[792,68]]
    .map(([x,y]) => rect(x,y,8,8,colors.white)),
  rect(728,28,8,16,colors.red), rect(720,44,8,24,colors.red), rect(712,68,8,16,colors.red),
].join('\n'), { compactArtwork: true, label: 'Languages and tools', textScale: 6, artworkOffset: 260 });

const connect = header('connect', 'Connect', 'A note and short pixel path mark the contact links.', [
  rect(654, 56, 16, 4, colors.red), rect(682, 56, 16, 4, colors.red),
  rect(710, 56, 16, 4, colors.red), rect(738, 56, 16, 4, colors.red),
  note(790, 20, 56, 72),
].join('\n'), { compactArtwork: true });

const linkedin = `<svg xmlns="http://www.w3.org/2000/svg" width="148" height="40" viewBox="0 0 148 40" role="img" aria-labelledby="linkedin-title">
<title id="linkedin-title">LinkedIn</title>
<rect width="148" height="40" fill="#8B949E"/>
<rect x="1" y="1" width="146" height="38" fill="#0D1117"/>
<rect x="6" y="7" width="26" height="26" rx="2" fill="#0A66C2"/>
<text x="10" y="28" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="21" font-weight="bold">in</text>
${lettering('LinkedIn', 42, 13, 2, colors.white)}
</svg>
`;
const email = `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="40" viewBox="0 0 112 40" role="img" aria-labelledby="email-title">
<title id="email-title">Email Htet Nay Min</title>
<rect width="112" height="40" fill="#8B949E"/>
<rect x="1" y="1" width="110" height="38" fill="#0D1117"/>
<rect x="7" y="11" width="25" height="18" fill="#F85149"/>
<rect x="9" y="13" width="21" height="14" fill="#0D1117"/>
<path d="M8 12 H11 L19.5 19 L28 12 H31 L19.5 22 Z" fill="#F85149"/>
${lettering('Email', 42, 13, 2, colors.white)}
</svg>
`;

export function renderAssets() {
  return {
    'hero.svg': renderIdentity(renderDeliveryScene()),
    'hero-still.svg': renderIdentity(renderScene()),
    'build.svg': build,
    'explain.svg': explain,
    'lead.svg': lead,
    'toolkit.svg': toolkit,
    'connect.svg': connect,
    'linkedin.svg': linkedin,
    'email.svg': email,
  };
}

export async function generateAssets() {
  const directory = new URL('../../assets/', import.meta.url);
  await mkdir(directory, { recursive: true });
  const assets = renderAssets();
  for (const [name, svg] of Object.entries(assets)) {
    await writeFile(new URL(name, directory), svg, 'utf8');
  }
  return Object.keys(assets);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = await generateAssets();
  console.log(`Generated ${files.length} self-contained SVG assets.`);
}
