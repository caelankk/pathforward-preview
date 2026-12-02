// The globe behind the home-page island and the tilted ring of language tiles around it, like Saturn's rings.
// Numbers are percentages of the square 3D stage (x from the left, y from the top): globe radius, and the ring's
// half-width (rx) and half-height (ry) as seen on screen. The 3D scene builds the globe and ring from them (island.js)
// and the hero draws a soft glow behind them (Hero.astro).
// ry is a little more than the globe radius plus half a tile, so the back of the ring runs above the globe and no tile
// ever goes out of sight; the front of the ring passes in front of the globe and stays above the books.
export const HALO = { x: 52, y: 24, globe: 11, rx: 35, ry: 17 };
