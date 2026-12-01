// The language path over the home-page island: five tiles (English, 中文, Tiếng Việt, 한국어, 日本語, the same order
// as the language menu) sit evenly along a curved road that rises from the left and arches over the graduation cap.
// Points are percentages of the square 3D stage (x from the left, y from the top). The 3D scene places each tile on
// its point (island.js) and the hero draws the road through the same points (Hero.astro), so the two always line up.
// The curve stays clear of the "¥0 / $0" seal in the top-left corner and the pause button in the bottom-right.
export const LANG_PATH: [number, number][] = [[12, 52], [26, 30], [48, 14], [71, 16], [87, 36]];

// The road runs a little past the first and last tile, then fades out.
const ENDS: [[number, number], [number, number]] = [[3, 68], [96, 54]];

// Smooth curve through the points (Catmull-Rom turned into cubic Béziers), in a 0–1000 viewBox.
export function langRoad(): string {
  const p = [ENDS[0], ...LANG_PATH, ENDS[1]].map(([x, y]) => [x * 10, y * 10]);
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c;
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${c[0]} ${c[1]}`;
  }
  return d;
}
