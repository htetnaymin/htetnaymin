// A small original grid alphabet keeps the identity artwork self-contained.
const alphabet = {
  A: '01110/10001/10001/11111/10001/10001/10001',
  B: '11110/10001/10001/11110/10001/10001/11110',
  C: '01111/10000/10000/10000/10000/10000/01111',
  D: '11110/10001/10001/10001/10001/10001/11110',
  E: '11111/10000/10000/11110/10000/10000/11111',
  F: '11111/10000/10000/11110/10000/10000/10000',
  G: '01111/10000/10000/10111/10001/10001/01110',
  H: '10001/10001/10001/11111/10001/10001/10001',
  I: '11111/00100/00100/00100/00100/00100/11111',
  J: '00111/00010/00010/00010/10010/10010/01100',
  K: '10001/10010/10100/11000/10100/10010/10001',
  L: '10000/10000/10000/10000/10000/10000/11111',
  M: '10001/11011/10101/10101/10001/10001/10001',
  N: '10001/11001/10101/10011/10001/10001/10001',
  O: '01110/10001/10001/10001/10001/10001/01110',
  P: '11110/10001/10001/11110/10000/10000/10000',
  Q: '01110/10001/10001/10001/10101/10010/01101',
  R: '11110/10001/10001/11110/10100/10010/10001',
  S: '01111/10000/10000/01110/00001/00001/11110',
  T: '11111/00100/00100/00100/00100/00100/00100',
  U: '10001/10001/10001/10001/10001/10001/01110',
  V: '10001/10001/10001/10001/10001/01010/00100',
  W: '10001/10001/10001/10101/10101/10101/01010',
  X: '10001/10001/01010/00100/01010/10001/10001',
  Y: '10001/10001/01010/00100/00100/00100/00100',
  Z: '11111/00001/00010/00100/01000/10000/11111',
  '.': '00000/00000/00000/00000/00000/00100/00100',
};
export const colors = { dark: '#0D1117', red: '#F85149', white: '#E6EDF3', slate: '#8B949E', rock: '#30363D' };
export const rect = (x, y, width, height, fill) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;

export function lettering(text, x, y, scale, color) {
  let cursor = x;
  const marks = [];
  for (const character of text.toUpperCase()) {
    if (character === ' ') { cursor += 4 * scale; continue; }
    const glyph = alphabet[character];
    if (!glyph) throw new Error(`Unsupported letter: ${character}`);
    glyph.split('/').forEach((row, rowIndex) => {
      let column = 0;
      while (column < row.length) {
        if (row[column] === '0') { column++; continue; }
        const start = column;
        while (row[column] === '1') column++;
        marks.push(rect(cursor + start * scale, y + rowIndex * scale, (column - start) * scale, scale, color));
      }
    });
    cursor += 6 * scale;
  }
  if (cursor > 920) throw new Error(`Lettering exceeds its layout: ${text}`);
  return `<g aria-hidden="true">${marks.join('\n')}</g>`;
}
