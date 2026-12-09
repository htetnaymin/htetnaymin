import { renderGrip, renderNote, renderRobot, robotArtwork, renderScene } from './draw.mjs';

// Coordinates are relative to the handoff pose (courier at 109, 22).
// Note movement has its own track, so it stays with the duck on the return.
const frames = [
  { x: -36, facing: 1, pose: 'still', carrying: true, noteX: -36, delay: 80, phase: 'ready' },
  ...Array.from({ length: 9 }, (_, i) => {
    const x = -32 + i * 4;
    return { x, facing: 1, pose: i === 8 ? 'still' : i % 2 ? 'step-b' : 'step-a',
      carrying: true, noteX: x, delay: i === 8 ? 80 : 18, phase: i === 8 ? 'handoff' : 'approach' };
  }),
  ...[5, 10, 15].map(noteX => ({ x: 0, facing: 1, pose: 'still', carrying: false,
    noteX, delay: 18, phase: 'transfer' })),
  { x: 0, facing: 1, pose: 'still', carrying: false, noteX: 15, delay: 90, phase: 'received' },
  { x: 0, facing: -1, pose: 'still', carrying: false, noteX: 15, delay: 25, phase: 'turn' },
  ...Array.from({ length: 9 }, (_, i) => ({ x: -4 - i * 4, facing: -1,
    pose: i === 8 ? 'still' : i % 2 ? 'step-b' : 'step-a', carrying: false,
    noteX: 15, delay: i === 8 ? 55 : 18, phase: i === 8 ? 'returned' : 'return' })),
  { x: -36, facing: 1, pose: 'still', carrying: false, noteX: 15, delay: 100, phase: 'rest' },
];
const duration = frames.reduce((total, frame) => total + frame.delay, 0);
const variants = [true, false].flatMap(carrying => ['still', 'step-a', 'step-b'].map(pose => ({
  carrying, pose, name: `${carrying ? 'carry' : 'empty'}-${pose}`,
})));

function keyframes(name, value) {
  let elapsed = 0;
  const stops = frames.map(frame => {
    const stop = `${(elapsed / duration * 100).toFixed(6)}% { ${value(frame)} }`;
    elapsed += frame.delay;
    return stop;
  });
  return `@keyframes ${name} {\n${stops.join('\n')}\n100% { ${value(frames[0])} }\n}`;
}

const direction = frame => frame.facing === 1
  ? 'translate(0px, 0px) scaleX(1)'
  : 'translate(64px, 0px) scaleX(-1)';
const animation = name => `${name} ${duration / 100}s steps(1, end) infinite`;
const style = `<style>
.delivery-position, .delivery-direction, .delivery-note { transform-origin: 0 0; }
/* Keep the approved still unless the viewer permits animation. */
@media (prefers-reduced-motion: no-preference) {
  .delivery-still { opacity: 0; }
  .delivery-active { opacity: 1; }
  .delivery-position { animation: ${animation('delivery-travel')}; }
  .delivery-direction { animation: ${animation('delivery-turn')}; }
  .delivery-note { animation: ${animation('delivery-note')}; }
  .delivery-grip { animation: ${animation('delivery-grip')}; }
  ${variants.map(v => `.delivery-${v.name} { animation: ${animation(`delivery-${v.name}`)}; }`).join('\n  ')}
}
${keyframes('delivery-travel', frame => `transform: translate(${frame.x}px, 0px);`)}
${keyframes('delivery-turn', frame => `transform: ${direction(frame)};`)}
${keyframes('delivery-note', frame => `transform: translate(${frame.noteX}px, 0px);`)}
${keyframes('delivery-grip', frame => `opacity: ${frame.carrying ? 1 : 0};`)}
${variants.map(v => keyframes(`delivery-${v.name}`, frame => `opacity: ${frame.carrying === v.carrying && frame.pose === v.pose ? 1 : 0};`)).join('\n')}
</style>
  `;

const movingPoses = variants.map(v => `<g class="delivery-${v.name}" opacity="0">
${renderRobot(v.pose, `delivery-${v.name}-`, { note: false, handExtended: v.carrying })}
</g>`).join('\n');
const courier = `<g class="delivery-still" opacity="1">${robotArtwork}</g>
<g class="delivery-active" opacity="0">
  <g class="delivery-position"><g class="delivery-direction">${movingPoses}</g></g>
  <g class="delivery-note">${renderNote('delivery-note-')}</g>
  <g class="delivery-position"><g class="delivery-direction"><g class="delivery-grip" opacity="0">${renderGrip('delivery-grip-')}</g></g></g>
</g>`;

export { frames as deliveryFrames, duration as deliveryDuration };

export function renderDeliveryScene() {
  return renderScene(courier, style);
}

export function renderDeliveryFrame(frame) {
  const flip = frame.facing === 1 ? '' : 'translate(64 0) scale(-1 1)';
  const position = artwork => `<g transform="translate(${frame.x} 0)"><g transform="${flip}">${artwork}</g></g>`;
  const body = position(renderRobot(frame.pose, '', { note: false, handExtended: frame.carrying }));
  const note = `<g transform="translate(${frame.noteX} 0)">${renderNote('separate-')}</g>`;
  const grip = frame.carrying ? position(renderGrip('front-')) : '';
  return renderScene(body + note + grip);
}
