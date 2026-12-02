// 3D study island on the home page (moved from the single-page site). Tapping a letter tile opens the site in that language.
import * as THREE from "three";
import { HALO } from "../data/halo";
// ---------- 3D study island (three.js) ----------
(function(){
const stage = document.getElementById("stage3d");
if (!stage) return;
const canvas = stage.querySelector("canvas");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = matchMedia("(max-width: 680px)").matches;
// phones and WeChat's built-in browser get the lighter version: no live shadows, fewer pixels
const lite = small || /MicroMessenger/i.test(navigator.userAgent);

let renderer;
try { renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:"high-performance"}); }
catch (e) { return; }
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = !lite;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
const TARGET = new THREE.Vector3(0, 1.3, 0);
const CAM_DIR = new THREE.Vector3(0.62, 0.47, 0.63).normalize();

// --- palette: the site's colours (#CFECF3 blue, #DAF9DE mint, #F6FFDC cream as the main three, #F9B2D7 pink as the accent),
// each taken a little deeper so it keeps its hue under the lights instead of washing out to white
const PAL = {
  "--lav":"#98D3E4",        // blue
  "--sky":"#98D3E4",        // blue
  "--mint":"#98E3AA",       // mint
  "--mint-book":"#B4EDBE",  // mint (book, a touch lighter than the island rim)
  "--mint-soft":"#C3E6EF",  // blue: the island's top, so it stands apart from the mint rim like the original
  "--butter":"#EEF2B0",     // cream
  "--peach":"#F4A6CE",      // pink accent
  "--rose":"#F49FCC",       // pink accent
  "--primary":"#E58CBC"     // plane trail
};
function mat(token, fallback, opts = {}){
  return new THREE.MeshStandardMaterial(Object.assign({color:PAL[token] || fallback, roughness:0.62, metalness:0}, opts));
}
function fixed(hex, opts = {}){ return new THREE.MeshStandardMaterial(Object.assign({color:hex, roughness:0.6, metalness:0}, opts)); }

// --- soft studio environment for gentle clay-like reflections
const pmrem = new THREE.PMREMGenerator(renderer);
(function(){
  const env = new THREE.Scene();
  const g = new THREE.SphereGeometry(10, 32, 16);
  const cols = [], top = new THREE.Color("#FFFFFF"), bot = new THREE.Color("#DCEFF4");
  for (let i = 0; i < g.attributes.position.count; i++){ const y = g.attributes.position.getY(i) / 10; const c = bot.clone().lerp(top, (y + 1) / 2); cols.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  env.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({vertexColors:true, side:THREE.BackSide})));
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), new THREE.MeshBasicMaterial({color:"#FFFFFF"}));
  panel.position.set(4, 6, 4); panel.lookAt(0, 0, 0); env.add(panel);
  scene.environment = pmrem.fromScene(env, 0.04).texture;
})();

// --- lights
scene.add(new THREE.HemisphereLight("#FFFFFF", "#D3ECF2", 1.15));
const sun = new THREE.DirectionalLight("#FFF6EE", 2.1);
sun.position.set(4, 9, 6); sun.castShadow = true;
sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
Object.assign(sun.shadow.camera, {left:-5, right:5, top:5, bottom:-5, near:1, far:25});
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(sun);
const fill = new THREE.DirectionalLight("#BFE4EE", 0.7); fill.position.set(-6, 3, -2); scene.add(fill);

// --- helpers
function rbox(w, h, d, r = 0.06, seg = 4){
  const b = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
  const sw = w - 2 * b, sh = h - 2 * b, c = Math.min(b, sw / 2, sh / 2) * 0.9;
  const s = new THREE.Shape(), x = -sw / 2, y = -sh / 2;
  s.moveTo(x + c, y); s.lineTo(x + sw - c, y); s.quadraticCurveTo(x + sw, y, x + sw, y + c);
  s.lineTo(x + sw, y + sh - c); s.quadraticCurveTo(x + sw, y + sh, x + sw - c, y + sh);
  s.lineTo(x + c, y + sh); s.quadraticCurveTo(x, y + sh, x, y + sh - c);
  s.lineTo(x, y + c); s.quadraticCurveTo(x, y, x + c, y);
  const g = new THREE.ExtrudeGeometry(s, {depth: Math.max(0.001, d - 2 * b), bevelEnabled:true, bevelSize:b, bevelThickness:b, bevelSegments:seg, curveSegments:6});
  g.center(); g.computeVertexNormals(); return g;
}
function mesh(geo, material, parent, pos, rot){
  const m = new THREE.Mesh(geo, material); m.castShadow = true; m.receiveShadow = true;
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(m); return m;
}
function canvasTex(w, h, draw){
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.userData.redraw = () => { const x = c.getContext("2d"); x.clearRect(0, 0, w, h); draw(x, w, h); t.needsUpdate = true; };
  t.userData.redraw(); return t;
}
const INK = "#27304A";
function drawPage(x, w, h, word, side, pageNo){
  x.fillStyle = "#FFFDF8"; x.fillRect(0, 0, w, h);
  const g = x.createLinearGradient(0, 0, 40, 0); g.addColorStop(0, "rgba(39,48,74,.10)"); g.addColorStop(1, "rgba(39,48,74,0)");
  if (side === 2){ x.fillStyle = g; x.fillRect(0, 0, 40, h); }
  if (side === 1){ x.save(); x.translate(w, 0); x.scale(-1, 1); x.fillStyle = g; x.fillRect(0, 0, 40, h); x.restore(); }
  x.strokeStyle = "rgba(88,160,184,.20)"; x.lineWidth = 3;
  for (let y = 430; y < h - 80; y += 46){ x.beginPath(); x.moveTo(60, y); x.lineTo(w - 60, y); x.stroke(); }
  x.strokeStyle = "rgba(247,182,200,.55)"; x.beginPath(); x.moveTo(96, 40); x.lineTo(96, h - 40); x.stroke();
  if (word){
    x.fillStyle = "rgba(172,236,181,.8)"; x.beginPath(); x.roundRect ? x.roundRect(104, 318, w - 160, 40, 18) : x.rect(104, 318, w - 160, 40); x.fill();
    x.fillStyle = INK; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.font = word[1]; x.fillText(word[0], w / 2 + 22, 336, w - 170);
    x.font = "600 30px 'Be Vietnam Pro', 'PingFang SC', sans-serif"; x.fillStyle = "rgba(39,48,74,.55)"; x.fillText(word[2], w / 2 + 22, 170);
    x.fillStyle = "rgba(39,48,74,.22)"; for (let i = 0; i < 3; i++){ x.fillRect(120, 430 + i * 46 - 14, (w - 220) * (0.9 - i * 0.2), 10); }
    x.fillStyle = "rgba(244,159,204,.9)"; x.beginPath(); const sx = w - 110, sy = h - 150;
    x.moveTo(sx, sy - 22); x.quadraticCurveTo(sx + 3, sy - 3, sx + 22, sy); x.quadraticCurveTo(sx + 3, sy + 3, sx, sy + 22); x.quadraticCurveTo(sx - 3, sy + 3, sx - 22, sy); x.quadraticCurveTo(sx - 3, sy - 3, sx, sy - 22); x.fill();
  }
  if (pageNo){ x.font = "600 26px 'Be Vietnam Pro', sans-serif"; x.fillStyle = "rgba(39,48,74,.45)"; x.textAlign = side === 1 ? "left" : "right"; x.fillText(String(pageNo), side === 1 ? 60 : w - 60, h - 40); }
}
function pageCanvas(){ return canvasTex(512, 720, () => {}); }
function paint(tex, word, side, pageNo, mirror){
  const c = tex.image, x = c.getContext("2d");
  x.save(); x.clearRect(0, 0, c.width, c.height);
  if (mirror){ x.translate(c.width, 0); x.scale(-1, 1); }
  drawPage(x, c.width, c.height, word, side, pageNo); x.restore(); tex.needsUpdate = true;
}
function stripeTex(){
  const t = canvasTex(64, 64, (x, w, h) => { x.fillStyle = "#FFFDF8"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(46,42,71,.10)"; for (let y = 0; y < h; y += 6) x.fillRect(0, y, w, 1.5); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function letterTex(ch, font){
  return canvasTex(256, 256, (x, w, h) => { x.fillStyle = INK; x.textAlign = "center"; x.textBaseline = "middle"; x.font = font; x.fillText(ch, w / 2, h / 2 + 10); });
}

// --- scene graph
const world = new THREE.Group(); scene.add(world);
const island = new THREE.Group(); world.add(island);

// floor shadow under the floating island
const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.ShadowMaterial({opacity:0.13}));
floor.rotation.x = -Math.PI / 2; floor.position.y = -1.0; floor.receiveShadow = true; world.add(floor);

// island base (soft rounded disc)
const prof = [[0,-0.32],[2.35,-0.32],[2.58,-0.24],[2.68,-0.08],[2.66,0.06],[2.55,0.15],[2.4,0.18],[0,0.18]].map(p => new THREE.Vector2(p[0], p[1]));
mesh(new THREE.LatheGeometry(prof, 72), mat("--mint", "#A8E0C9", {roughness:0.75}), island);
mesh(new THREE.CylinderGeometry(2.36, 2.36, 0.02, 72), mat("--mint-soft", "#E2F5EC", {roughness:0.85}), island, [0, 0.19, 0]);

// book stack + apple
const stripes = stripeTex();
function book(w, h, d, colorToken, fallback){
  const g = new THREE.Group(), cover = mat(colorToken, fallback, {roughness:0.55});
  const pagesMat = new THREE.MeshStandardMaterial({color:"#FFFFFF", map:stripes, roughness:0.9});
  mesh(rbox(w, 0.05, d, 0.022), cover, g, [0, h / 2 - 0.025, 0]);
  mesh(rbox(w, 0.05, d, 0.022), cover, g, [0, -h / 2 + 0.025, 0]);
  mesh(rbox(0.09, h, d, 0.04), cover, g, [-w / 2 + 0.04, 0, 0]);
  mesh(new THREE.BoxGeometry(w - 0.1, h - 0.09, d - 0.07), pagesMat, g, [0.02, 0, 0]);
  return g;
}
const stack = new THREE.Group(); stack.position.set(-0.75, 0.2, -0.55); island.add(stack);
const b1 = book(1.85, 0.32, 1.32, "--mint-book", "#BDEFC4"); b1.position.y = 0.16; b1.rotation.y = 0.08; stack.add(b1);
const b2 = book(1.6, 0.28, 1.18, "--peach", "#FFC2AE"); b2.position.y = 0.46; b2.rotation.y = -0.16; stack.add(b2);
const b3 = book(1.7, 0.26, 1.24, "--sky", "#B5D3F7"); b3.position.y = 0.73; b3.rotation.y = 0.12; stack.add(b3);
const apple = new THREE.Group(); apple.position.set(0.1, 1.06, 0.05); stack.add(apple);
mesh(new THREE.SphereGeometry(0.22, 32, 24).scale(1, 0.9, 1), mat("--rose", "#F7B6C8", {roughness:0.35}), apple);
mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.14, 8), fixed("#8A6B5E"), apple, [0, 0.22, 0], [0, 0, 0.2]);
mesh(new THREE.SphereGeometry(0.08, 16, 8).scale(1, 0.25, 0.5), mat("--mint", "#A8E0C9"), apple, [0.08, 0.25, 0], [0, 0, -0.5]);

// graduation cap (floats above the stack)
const cap = new THREE.Group(); cap.position.set(-0.75, 2.0, -0.55); island.add(cap);
const capMat = fixed("#5A96AF", {roughness:0.5});
mesh(rbox(1.1, 0.06, 1.1, 0.025), capMat, cap, [0, 0.16, 0], [0, Math.PI / 4, 0]);
mesh(new THREE.CylinderGeometry(0.37, 0.41, 0.3, 32), capMat, cap, [0, 0, 0]);
mesh(new THREE.SphereGeometry(0.055, 16, 8), mat("--butter", "#FFE08A", {roughness:0.4}), cap, [0, 0.2, 0]);
mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.74, 6), mat("--butter", "#FFE08A"), cap, [0.37, 0.2, 0], [0, 0, Math.PI / 2]);
mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.28, 12), mat("--butter", "#FFE08A"), cap, [0.74, 0.04, 0]);

// open book: hard cover, curved page blocks, page text that follows the curve, ribbon, and a turning page
const open = new THREE.Group(); open.position.set(1.0, 0.2, 0.75); open.rotation.y = 0.92; open.scale.setScalar(0.78); island.add(open);
const PW = 0.96, PD = 1.3;                                   // half-spread width, page depth
const topY = u => 0.035 + 0.13 * Math.sin(Math.min(u / 0.32, 1) * Math.PI / 2) - 0.02 * (u / PW);
const coverMat = mat("--lav", "#C9C0F7", {roughness:0.5});
mesh(rbox(PW + 0.08, 0.05, PD + 0.12, 0.022), coverMat, open, [-(PW + 0.08) / 2 + 0.01, 0.025, 0], [0, 0, -0.035]);
mesh(rbox(PW + 0.08, 0.05, PD + 0.12, 0.022), coverMat, open, [(PW + 0.08) / 2 - 0.01, 0.025, 0], [0, 0, 0.035]);
mesh(new THREE.CylinderGeometry(0.06, 0.06, PD + 0.12, 20, 1, false, -Math.PI / 2, Math.PI), coverMat, open, [0, 0.03, 0], [Math.PI / 2, 0, 0]);
function pageBlock(side){
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(PW, 0);
  for (let i = 20; i >= 0; i--){ const u = PW * i / 20; s.lineTo(u, topY(u)); }
  const g = new THREE.ExtrudeGeometry(s, {depth:PD, bevelEnabled:true, bevelSize:0.01, bevelThickness:0.01, bevelSegments:2, curveSegments:4});
  g.translate(0, 0, -PD / 2);
  if (side < 0){ g.scale(-1, 1, 1); const idx = g.index ? g.index.array : null; if (!idx){ const p = g.attributes.position; for (let i = 0; i < p.count; i += 3){ for (const a of [p, g.attributes.normal, g.attributes.uv]){ if (!a) continue; const n = a.itemSize; for (let k = 0; k < n; k++){ const t = a.array[(i + 1) * n + k]; a.array[(i + 1) * n + k] = a.array[(i + 2) * n + k]; a.array[(i + 2) * n + k] = t; } } } } }
  g.computeVertexNormals(); return g;
}
const paperMat = fixed("#FFFDF8", {roughness:0.92});
const edgeTex = stripes.clone(); edgeTex.repeat.set(3, 10); edgeTex.needsUpdate = true;
const edgeMat = new THREE.MeshStandardMaterial({color:"#F4EFE6", map:edgeTex, roughness:0.95});
const blockMats = [edgeMat, paperMat];   // ExtrudeGeometry groups: 0 = end caps (page edges), 1 = sides
const rightBlock = mesh(pageBlock(1), blockMats, open, [0.012, 0.052, 0]);
const leftBlock = mesh(pageBlock(-1), blockMats, open, [-0.012, 0.052, 0]);
function pageSurface(side){
  const w = PW - 0.06, g = new THREE.PlaneGeometry(w, PD - 0.08, 28, 1); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++){ let x = p.getX(i) + w / 2 + 0.03; if (side < 0) x = x - PW; p.setX(i, x); p.setY(i, topY(Math.abs(x)) + 0.0125); }
  g.computeVertexNormals(); return g;
}
const WORDS = [["Hello", "600 128px Mali, 'Comic Sans MS', cursive", "English"], ["你好", "400 150px 'ZCOOL KuaiLe', 'PingFang SC', sans-serif", "中文"], ["Xin chào", "600 100px Mali, 'Comic Sans MS', cursive", "Tiếng Việt"],
  ["안녕하세요", "700 74px 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif", "한국어"], ["こんにちは", "700 74px 'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Noto Sans JP', 'Yu Gothic', sans-serif", "日本語"]];
let wordIdx = 0;
// Six page textures: two on the open spread, four prepared ahead for the next turn.
// They are painted and uploaded to the GPU one per frame while idle, so starting or ending a turn only swaps which texture a page shows.
const pool = Array.from({length:6}, pageCanvas);
let leftTex = pool[0], rightTex = pool[1], prep = null;
let spread = 0;   // left page = previous word (page 2n+1), right page = current word (page 2n+2)
const jobs = [];
function upload(t){ try { renderer.initTexture(t); } catch (e) {} }
function paintSpread(){ paint(leftTex, WORDS[(wordIdx + WORDS.length - 1) % WORDS.length], 1, 2 * spread + 1); paint(rightTex, WORDS[wordIdx], 2, 2 * spread + 2); upload(leftTex); upload(rightTex); }
function prepareNext(){
  prep = null; jobs.length = 0;
  const spare = pool.filter(t => t !== leftTex && t !== rightTex);
  const cur = WORDS[wordIdx], next = WORDS[(wordIdx + 1) % WORDS.length], n = spread;
  const p = {front:spare[0], back:spare[1], right:spare[2], left:spare[3]};
  jobs.push(() => { paint(p.front, cur, 2, 2 * n + 2, false); upload(p.front); });   // turning page, front = current right page
  jobs.push(() => { paint(p.back, cur, 1, 2 * n + 3, true); upload(p.back); });      // turning page, back (pre-mirrored)
  jobs.push(() => { paint(p.right, next, 2, 2 * n + 4, false); upload(p.right); });  // revealed underneath on the right
  jobs.push(() => { paint(p.left, cur, 1, 2 * n + 3, false); upload(p.left); });     // replaces the left page when the turn lands
  jobs.push(() => { prep = p; });
}
paintSpread(); prepareNext();
const leftPage = mesh(pageSurface(-1), new THREE.MeshStandardMaterial({map:leftTex, roughness:0.9}), open, [0, 0.052, 0]);
const rightPage = mesh(pageSurface(1), new THREE.MeshStandardMaterial({map:rightTex, roughness:0.9}), open, [0, 0.052, 0]);
leftPage.castShadow = rightPage.castShadow = false;
// ribbon bookmark hanging from the gutter over the front edge
const ribbonCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0.0, 0.08, -0.1), new THREE.Vector3(0.03, 0.07, PD / 2 - 0.08), new THREE.Vector3(0.06, 0.02, PD / 2 + 0.07), new THREE.Vector3(0.08, -0.12, PD / 2 + 0.11)]);
mesh(new THREE.TubeGeometry(ribbonCurve, 24, 0.016, 6, false).scale(1.6, 1, 1), mat("--rose", "#F7B6C8", {roughness:0.45}), open);
// turning page
const flipPivot = new THREE.Group(); flipPivot.position.set(0, 0.052 + 0.0175 + topY(0), 0); open.add(flipPivot);
const FW = PW - 0.06;
const flipGeo = new THREE.PlaneGeometry(FW, PD - 0.08, 28, 1); flipGeo.translate(FW / 2 + 0.03, 0, 0); flipGeo.rotateX(-Math.PI / 2);
(function(){ const p = flipGeo.attributes.position; for (let i = 0; i < p.count; i++){ const x = p.getX(i); p.setY(i, topY(x) - topY(0) + 0.002); } })();
const flipBase = flipGeo.attributes.position.array.slice();
const flipPage = mesh(flipGeo, new THREE.MeshStandardMaterial({map:pool[2], roughness:0.9, side:THREE.FrontSide}), flipPivot);
const flipBack = mesh(flipGeo, new THREE.MeshStandardMaterial({map:pool[3], roughness:0.9, side:THREE.BackSide}), flipPivot);
flipPage.visible = flipBack.visible = false;
// The turning page casts and receives no shadows: otherwise its shadow pops onto the pages when it appears and vanishes when it lands,
// which reads as the text "jumping" at the start and end of every turn.
flipPage.castShadow = flipBack.castShadow = flipPage.receiveShadow = flipBack.receiveShadow = false;
let flipT = -1;
function startFlip(){
  if (flipT >= 0 || !prep) return;
  flipPage.material.map = prep.front; flipBack.material.map = prep.back; rightPage.material.map = prep.right;
  flipT = 0; flipPage.visible = flipBack.visible = true;
}

// pencil lying in front
const pencil = new THREE.Group(); pencil.position.set(-0.55, 0.29, 1.5); pencil.rotation.set(0, 0.38, 0); island.add(pencil);
mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.3, 6), mat("--butter", "#FFE08A", {roughness:0.45}), pencil, [0, 0, 0], [0, 0, Math.PI / 2]);
mesh(new THREE.ConeGeometry(0.085, 0.24, 6), fixed("#F4D6B4", {roughness:0.8}), pencil, [0.77, 0, 0], [0, 0, -Math.PI / 2]);
mesh(new THREE.ConeGeometry(0.03, 0.08, 12), fixed("#3A4256"), pencil, [0.87, 0, 0], [0, 0, -Math.PI / 2]);
mesh(new THREE.CylinderGeometry(0.089, 0.089, 0.12, 16), fixed("#D6E3E8", {metalness:0.5, roughness:0.3}), pencil, [-0.71, 0, 0], [0, 0, Math.PI / 2]);
mesh(new THREE.CylinderGeometry(0.084, 0.084, 0.14, 16), mat("--rose", "#F7B6C8"), pencil, [-0.84, 0, 0], [0, 0, Math.PI / 2]);

// sticky notes
mesh(rbox(0.5, 0.025, 0.5, 0.01), mat("--butter", "#FFE08A", {roughness:0.85}), island, [1.85, 0.215, -0.35], [0, 0.5, 0]);
mesh(rbox(0.45, 0.025, 0.45, 0.01), mat("--peach", "#FFC2AE", {roughness:0.85}), island, [1.95, 0.24, -0.2], [0, -0.2, 0]);

// potted plant
const plant = new THREE.Group(); plant.position.set(1.35, 0.2, -1.35); island.add(plant);
const potProf = [[0,0],[0.26,0],[0.33,0.4],[0.38,0.44],[0.38,0.5],[0.32,0.5],[0.3,0.46],[0,0.46]].map(p => new THREE.Vector2(p[0], p[1]));
mesh(new THREE.LatheGeometry(potProf, 40), mat("--peach", "#FFC2AE", {roughness:0.5}), plant);
const leafMat = fixed("#72CA81", {roughness:0.5}), leafMat2 = mat("--mint", "#A8E0C9", {roughness:0.5});
const leaves = new THREE.Group(); leaves.position.y = 0.46; plant.add(leaves);
for (let i = 0; i < 6; i++){
  const a = i / 6 * Math.PI * 2, l = new THREE.Group(); l.rotation.set(0, a, 0.35 + (i % 2) * 0.2); leaves.add(l);
  mesh(new THREE.SphereGeometry(0.16, 20, 12).scale(0.55, 1.6, 0.25), i % 2 ? leafMat : leafMat2, l, [0, 0.24, 0]);
}

// language tiles: click to switch the site language. The five sit evenly spaced on a tilted ring around a globe behind
// the island, like Saturn's rings (src/data/halo.ts): no first or last. The ring turns slowly; its front half passes in
// front of the globe, its back half runs behind and above it, so no tile is ever out of sight. It stops while the mouse
// is over the scene, so a tile is easy to click, and it starts with the page's own language at the front.
const tiles = [];
const STEP = Math.PI * 2 / 5;
let spin = Math.PI / 2, spinSpeed = 0;
const ring = {c:new THREE.Vector3(), r:1, u:new THREE.Vector3(), w:new THREE.Vector3()};
const canHover = matchMedia("(hover: hover)").matches;
// phones get bigger tiles, for easy tapping
const TILE_SCALE = small ? 1.3 : 1.08;
const halo = new THREE.Group(); scene.add(halo);

// the globe: soft land and latitude/longitude lines on a sphere that turns slowly on a tilted axis. It is a backdrop
// (drawn without depth writes), so it never covers a tile; the cap and books still stand in front of it.
const globeTex = canvasTex(1024, 512, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#EEF9FC"); g.addColorStop(1, "#D8EEF5");
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  // land: clusters of round blobs, also drawn one width to each side so shapes wrap around the seam
  const LAND = [[150, 170, [[0,0,70],[60,-20,55],[-50,30,50],[30,60,45],[100,30,40]]], [470, 150, [[0,0,80],[80,10,65],[150,-10,55],[40,70,50],[-50,-20,45]]],
    [560, 330, [[0,0,55],[30,60,45],[-20,90,35]]], [820, 210, [[0,0,60],[60,40,50],[-40,50,40]]], [300, 380, [[0,0,45],[50,20,35]]]];
  x.fillStyle = "#CDEFD6";
  for (const off of [-w, 0, w]) for (const [cx, cy, blobs] of LAND) for (const [dx, dy, r] of blobs){ x.beginPath(); x.arc(cx + dx + off, cy + dy, r, 0, Math.PI * 2); x.fill(); }
  x.strokeStyle = "#BFDDE7"; x.lineWidth = 3;
  for (let i = 0; i <= 12; i++){ const px = i * w / 12; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, h); x.stroke(); }
  for (let j = 1; j < 6; j++){ const py = j * h / 6; x.beginPath(); x.moveTo(0, py); x.lineTo(w, py); x.stroke(); }
});
const globePivot = new THREE.Group(); globePivot.rotation.z = 0.38; halo.add(globePivot);
const globe = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshStandardMaterial({map:globeTex, emissive:"#FFFFFF", emissiveMap:globeTex, emissiveIntensity:0.32, roughness:0.85, transparent:true, opacity:0.97, depthWrite:false}));
globe.renderOrder = -1; globePivot.add(globe);
// the dashed ring, in two halves: the back half is drawn before the globe (so the globe covers it), the front half after
const ringMat = () => new THREE.LineDashedMaterial({color:"#86C6DA", dashSize:0.1, gapSize:0.085, transparent:true, opacity:0.9});
const backArc = new THREE.Line(new THREE.BufferGeometry(), ringMat()); backArc.renderOrder = -2; halo.add(backArc);
const frontArc = new THREE.Line(new THREE.BufferGeometry(), ringMat()); frontArc.renderOrder = 1; halo.add(frontArc);
function ringPoint(a, out){ return out.copy(ring.c).addScaledVector(ring.u, Math.cos(a) * ring.r).addScaledVector(ring.w, Math.sin(a) * ring.r); }
function buildArcs(){
  const arc = (line, a0, a1) => {
    const pts = []; for (let i = 0; i <= 72; i++) pts.push(ringPoint(a0 + (a1 - a0) * i / 72, new THREE.Vector3()));
    line.geometry.dispose(); line.geometry = new THREE.BufferGeometry().setFromPoints(pts); line.computeLineDistances();
  };
  arc(frontArc, 0, Math.PI); arc(backArc, Math.PI, Math.PI * 2);   // sin(a) > 0 is the half towards the camera
}
const TILE_DEF = [
  {lang:"en", ch:"A", font:"800 150px 'Baloo 2', sans-serif", token:"--lav", fb:"#A6DAE7"},
  {lang:"zh", ch:"文", font:"500 128px 'ZCOOL KuaiLe', 'PingFang SC', sans-serif", token:"--mint", fb:"#A8E0C9"},
  {lang:"vi", ch:"Ơ", font:"800 150px 'Baloo 2', sans-serif", token:"--butter", fb:"#FFE08A"},
  {lang:"ko", ch:"한", font:"800 132px 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif", token:"--coral", fb:"#FFC9B0"},
  {lang:"ja", ch:"あ", font:"800 140px 'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Noto Sans JP', 'Yu Gothic', sans-serif", token:"--rose", fb:"#F49FCC"}
];
const tileTextures = [];
TILE_DEF.forEach((d, i) => {
  const g = new THREE.Group(); halo.add(g);
  const body = mesh(rbox(0.66, 0.66, 0.2, 0.1, 5), mat(d.token, d.fb, {roughness:0.42}), g); body.castShadow = false;
  const tex = letterTex(d.ch, d.font); tileTextures.push(tex);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.56), new THREE.MeshBasicMaterial({map:tex, transparent:true, toneMapped:false}));
  face.position.z = 0.101; g.add(face);
  body.userData.tile = g; face.userData.tile = g;
  g.userData = {lang:d.lang, base:new THREE.Vector3(), slot:i, phase:i * 1.3, hover:0, active:0};
  tiles.push(g);
});

// paper plane + dashed trail
const planeGeo = new THREE.BufferGeometry();
planeGeo.setAttribute("position", new THREE.Float32BufferAttribute([0.32,0,0, -0.22,0.02,0.2, -0.14,0,0,  0.32,0,0, -0.14,0,0, -0.22,0.02,-0.2,  0.32,0,0, -0.14,0,0, -0.18,-0.09,0], 3));
planeGeo.computeVertexNormals();
const plane = new THREE.Mesh(planeGeo, mat("--rose", "#F49FCC", {side:THREE.DoubleSide, flatShading:true, roughness:0.5}));
plane.castShadow = true; world.add(plane);
plane.add(new THREE.LineSegments(new THREE.EdgesGeometry(planeGeo), new THREE.LineBasicMaterial({color:INK, transparent:true, opacity:0.5})));
const TRAIL = 46, trailPos = new Float32Array(TRAIL * 3);
const trailGeo = new THREE.BufferGeometry(); trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPos, 3));
const trailMat = new THREE.LineDashedMaterial({color:PAL["--primary"], dashSize:0.07, gapSize:0.09, transparent:true, opacity:0.7});
const trail = new THREE.Line(trailGeo, trailMat); world.add(trail);
function planeAt(t){ const a = t * 0.42; return new THREE.Vector3(Math.cos(a) * 3.2, 2.35 + Math.sin(a * 2) * 0.35, Math.sin(a) * 2.7); }
for (let i = 0; i < TRAIL; i++){ const p = planeAt(-i * 0.05); trailPos.set([p.x, p.y, p.z], i * 3); }

// sparkles
const sparkles = [];
const sparkGeo = new THREE.OctahedronGeometry(0.07, 0);
[[-0.9,0.95,2.2,"--lav"],[1.9,3.0,-1.0,"--rose"],[-2.6,0.9,-1.2,"--mint"],[2.9,0.7,0.6,"--rose"],[0.2,3.6,0.9,"--lav"],[-0.4,1.9,1.9,"--mint"]].forEach((s, i) => {
  const m = new THREE.Mesh(sparkGeo, mat(s[3], "#FFE08A", {emissive:"#FFFFFF", emissiveIntensity:0.15}));
  m.position.set(s[0], s[1], s[2]); m.userData.phase = i * 1.3; island.add(m); sparkles.push(m);
});

if (document.fonts && document.fonts.load) Promise.all(["600 92px Mali", "400 108px 'ZCOOL KuaiLe'", "800 150px 'Baloo 2'", "600 30px 'Be Vietnam Pro'"].map(f => document.fonts.load(f, 'Hello Xin chào 你好 文 A Ơ English 中文 Tiếng Việt 한 あ').catch(() => null))).then(() => { if (flipT < 0){ paintSpread(); prepareNext(); } tileTextures.forEach(t => t.userData.redraw()); requestRender(); });

// --- sizing / framing
let W = 1, H = 1;
function resize(){
  W = stage.clientWidth || 1; H = stage.clientHeight || 1;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.25 : 1.5));
  renderer.setSize(W, H, false);
  camera.aspect = W / H;
  const R = 3.05, vf = camera.fov * Math.PI / 180;
  const hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  const dist = R / Math.sin(Math.min(vf, hf) / 2);
  camera.position.copy(TARGET).addScaledVector(CAM_DIR, dist);
  camera.lookAt(TARGET); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  // globe and ring from HALO (percent of the stage), centred a little behind the island so the cap and books stand in front
  const depth = TARGET.clone().addScaledVector(CAM_DIR, -1.6).project(camera).z;
  const at = (x, y) => new THREE.Vector3(x / 50 - 1, 1 - y / 50, depth).unproject(camera);
  // phones: the bigger tiles need a little more room above the ring, so it sits 3% lower
  const cy = HALO.y + (small ? 3 : 0);
  ring.c.copy(at(HALO.x, cy));
  const unit = at(HALO.x + 10, cy).distanceTo(ring.c) / 10;   // world units per percent of the stage at that depth
  ring.r = HALO.rx * unit;
  // tilt the ring towards the camera just enough that its on-screen height is HALO.ry
  const tilt = Math.asin(Math.min(0.95, HALO.ry / HALO.rx));
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1), toCam = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 2);
  ring.u.copy(right); ring.w.copy(toCam).multiplyScalar(Math.cos(tilt)).addScaledVector(up, -Math.sin(tilt));
  globePivot.position.copy(ring.c); globePivot.scale.setScalar(HALO.globe * unit);
  buildArcs();
  requestRender();
}

// --- interaction
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let px = 0, py = 0, tx = 0, ty = 0, yawUser = 0, dragging = false, downX = 0, downY = 0, lastX = 0, moved = 0, pointerIn = false, hoverTile = null;
function pick(e){
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(tiles.concat([open]), true);
  for (const h of hits){ let o = h.object; while (o && !o.userData.lang && o !== open) o = o.parent; if (o) return o; }
  return null;
}
canvas.addEventListener("pointerdown", e => { if (e.button !== 0) return; dragging = true; downX = lastX = e.clientX; downY = e.clientY; moved = 0; });
// a touch that turns into a page scroll must end the drag, or the loop keeps running at full speed
const endDrag = () => { if (dragging){ dragging = false; requestRender(); } };
canvas.addEventListener("pointercancel", endDrag);
window.addEventListener("blur", endDrag);
canvas.addEventListener("pointermove", e => {
  const r = canvas.getBoundingClientRect();
  tx = ((e.clientX - r.left) / r.width) * 2 - 1; ty = ((e.clientY - r.top) / r.height) * 2 - 1; pointerIn = true;
  if (dragging){ const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); yawUser += dx * 0.008; }
  if (e.pointerType === "mouse"){ const hit = pick(e); hoverTile = hit && hit.userData.lang ? hit : null; stage.classList.toggle("hovering", !!hit); }
  requestRender();
});
canvas.addEventListener("pointerleave", () => { pointerIn = false; tx = ty = 0; hoverTile = null; stage.classList.remove("hovering"); requestRender(); });
window.addEventListener("pointerup", e => {
  if (!dragging) return; dragging = false;
  if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 8) return;
  const hit = pick(e); if (!hit) return;
  if (hit === open) startFlip();
  else { const u = stage.getAttribute("data-href-" + hit.userData.lang); if (u) location.href = u; }
  requestRender();
});
function markActive(){ const l = (document.documentElement.lang || "en").slice(0, 2); tiles.forEach(t => { t.userData.activeTarget = t.userData.lang === l ? 1 : 0; }); requestRender(); }
// the front of the ring, in the island's own frame: the camera's direction, undoing the island's resting turn of -0.18
spin = Math.PI / 2 - Math.max(0, TILE_DEF.findIndex(d => d.lang === (document.documentElement.lang || "en").slice(0, 2))) * STEP;
window.addEventListener("pf:lang", markActive);


// --- loop
let visible = true, running = false, clock = 0, last = performance.now(), nextFlip = 2.5;
// the pause button next to the scene freezes it the same way reduced motion does
const still = () => document.documentElement.classList.contains("still");
window.addEventListener("pf:motion", () => { last = performance.now(); requestRender(); });
function requestRender(){ if (!running){ running = true; requestAnimationFrame(frame); } }
// while the page is scrolling the scene holds still, so scrolling gets the whole frame budget; it resumes 0.2 s after scrolling stops
let scrollHold = 0, holdTimer = 0;
function resumeAfterScroll(){
  const wait = scrollHold - performance.now();
  if (wait > 0){ holdTimer = setTimeout(resumeAfterScroll, wait + 20); return; }
  holdTimer = 0; last = performance.now(); requestRender();
}
window.addEventListener("scroll", () => { scrollHold = performance.now() + 200; if (!holdTimer) holdTimer = setTimeout(resumeAfterScroll, 220); }, {passive:true});
const tmp = new THREE.Vector3();
function frame(now){
  running = false;
  if (!dragging && performance.now() < scrollHold) return;
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
  const animate = !reduce && !still() && visible && !document.hidden;
  if (animate) clock += dt;

  px += (tx - px) * 0.06; py += (ty - py) * 0.06;
  if (!dragging) yawUser *= 0.985;
  world.rotation.y = -0.18 + (reduce ? 0 : Math.sin(clock * 0.26) * 0.28) + px * 0.22 + yawUser;
  world.rotation.x = py * 0.05;
  island.position.y = reduce ? 0 : Math.sin(clock * 0.9) * 0.06;

  cap.position.y = 2.0 + (reduce ? 0 : Math.sin(clock * 1.3) * 0.1);
  cap.rotation.y = clock * 0.35; cap.rotation.z = Math.sin(clock * 1.1) * 0.05;
  leaves.rotation.z = Math.sin(clock * 1.4) * 0.04;

  // the ring eases to a stop while the mouse is over the scene and eases back into its slow turn afterwards
  spinSpeed += ((animate && !hoverTile && !(pointerIn && canHover) ? 0.12 : 0) - spinSpeed) * 0.06;
  spin -= spinSpeed * dt;
  if (animate) globe.rotation.y += dt * 0.08;
  tiles.forEach(t => {
    const u = t.userData;
    u.hover += ((t === hoverTile ? 1 : 0) - u.hover) * 0.15;
    u.active += ((u.activeTarget || 0) - u.active) * 0.12;
    const a = spin + u.slot * STEP;
    ringPoint(a, u.base);
    t.position.copy(u.base); t.position.y += Math.sin(clock * 1.1 + u.phase) * 0.04;
    t.updateMatrixWorld(); t.lookAt(camera.position);
    t.rotateZ(Math.sin(clock * 0.8 + u.phase) * 0.12); t.rotateY(Math.sin(clock * 0.6 + u.phase) * 0.25);
    t.scale.setScalar((1 + u.hover * 0.14 + u.active * 0.1) * TILE_SCALE);
  });
  sparkles.forEach(s => { const k = 0.7 + Math.sin(clock * 2.2 + s.userData.phase) * 0.35; s.scale.setScalar(k); s.rotation.y = clock + s.userData.phase; });

  // paper plane
  // The plane lives inside the rotating `world` group, but lookAt() expects a world-space target,
  // so convert the point just ahead on the path before aiming the nose (+x) at it.
  const p = planeAt(clock), q = planeAt(clock + 0.05);
  world.updateMatrixWorld();
  plane.position.copy(p); plane.lookAt(world.localToWorld(q)); plane.rotateY(-Math.PI / 2); plane.rotateX(-0.35);
  if (animate){ trailPos.copyWithin(3, 0, (TRAIL - 1) * 3); trailPos.set([p.x, p.y, p.z], 0); trailGeo.attributes.position.needsUpdate = true; trail.computeLineDistances(); }

  // page flip (prepared textures are painted one per frame, never during the turn itself)
  if (jobs.length && flipT < 0) jobs.shift()();
  if (animate && clock > nextFlip) startFlip();
  if (flipT >= 0){
    flipT += dt / 1.3; const k = Math.min(1, flipT), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    flipPivot.rotation.z = e * Math.PI;
    // Curl and resting curve are scaled by cos(angle): in the page's own frame "away from the book" flips sign once it passes 90°,
    // so the paper always bows upward and never dips into the page it is landing on.
    const pos = flipGeo.attributes.position, bend = Math.sin(k * Math.PI) * 0.22;
    for (let i = 0; i < pos.count; i++){ const x = flipBase[i * 3]; const u = x / PW; pos.setY(i, (flipBase[i * 3 + 1] + bend * Math.sin(u * Math.PI * 0.9) * u) * Math.cos(flipPivot.rotation.z)); }
    pos.needsUpdate = true; flipGeo.computeVertexNormals();
    if (k >= 1){
      // the turned page now lies exactly on the left page, which gets the same content: no visible jump
      leftPage.material.map = prep.left; leftTex = prep.left; rightTex = prep.right;
      wordIdx = (wordIdx + 1) % WORDS.length; spread = (spread + 1) % 50;
      flipT = -1; flipPage.visible = flipBack.visible = false; flipPivot.rotation.z = 0; nextFlip = clock + 3.2;
      prepareNext();
    }
  }

  renderer.render(scene, camera);
  if (animate || dragging || flipT >= 0 || jobs.length || Math.abs(yawUser) > 1e-3 || Math.abs(tx - px) > 1e-3 || Math.abs(ty - py) > 1e-3 || tiles.some(t => Math.abs((t.userData.activeTarget || 0) - t.userData.active) > 1e-3)) requestRender();
}
new ResizeObserver(resize).observe(stage);
// Use the most recent entry: one callback can carry several changes (scrolling out and back in), and reading the
// first one left the scene thinking it was off-screen, so the animation stopped for good.
new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; if (visible){ last = performance.now(); requestRender(); } }, {rootMargin:"120px"}).observe(stage);
// Watchdog: if the scene should be animating but no frame is queued, start the loop again.
setInterval(() => { if (!reduce && !still() && visible && !document.hidden && !running){ last = performance.now(); requestRender(); } }, 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden){ last = performance.now(); requestRender(); } });
canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); stage.classList.remove("ready"); });
resize(); markActive();
requestAnimationFrame(() => stage.classList.add("ready"));
})();
