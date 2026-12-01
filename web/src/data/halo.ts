// The globe behind the home-page island and the circle of language tiles around it.
// Numbers are percentages of the square 3D stage (x from the left, y from the top). The hero draws the globe and the
// dashed orbit from them (Hero.astro, behind the 3D canvas) and the 3D scene puts the five tiles on the same circle
// (island.js), so the two always line up. The circle clears the "¥0 / $0" seal (top left) and the pause button (bottom right);
// the bottom of the circle passes behind the book stack, so at most one tile is briefly out of sight.
export const HALO = { x: 52, y: 30, globe: 16, orbit: 22 };
