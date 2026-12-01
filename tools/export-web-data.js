// Exports the single-page site's text, data, illustrations and HTML sections for the multi-page site in web/.
// Usage: node tools/export-web-data.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const out = path.join(root, "web", "src", "data");
fs.mkdirSync(out, {recursive: true});

const ctx = {window: {}, console};
vm.createContext(ctx);
for (const f of ["src/03-en.js", "src/04-zh.js", "src/05-vi.js", "src/06-data.js", "src/06b-flow-i18n.js", "src/06c-schools.js", "src/07b-art.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, {filename: f});
}
const w = ctx.window;
const write = (name, data) => fs.writeFileSync(path.join(out, name), JSON.stringify(data, null, 1));
write("strings.json", w.PF_T);
write("resources.json", w.PF_RES);
write("quiz.json", w.PF_QUIZ);
write("schools.json", w.PF_SCHOOLS);
write("art.json", w.PF_ART);
write("old-steps.json", w.PF_STEPS);

// HTML sections, cut out of the page source by their opening tag and matching close
const top = fs.readFileSync(path.join(root, "src/02a-top.html"), "utf8");
const bottom = fs.readFileSync(path.join(root, "src/02b-bottom.html"), "utf8");
function cut(src, startMarker, tag) {
  const a = src.indexOf(startMarker);
  if (a < 0) throw new Error("marker not found: " + startMarker);
  const re = new RegExp("<(/?)" + tag + "\\b[^>]*>", "g");
  re.lastIndex = a;
  let depth = 0, m;
  while ((m = re.exec(src))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return src.slice(a, m.index + m[0].length);
  }
  throw new Error("unclosed " + tag + " at " + startMarker);
}
const spots = [];
let from = 0;
for (let i = 0; i < 3; i++) {
  const a = top.indexOf('<div class="spot">', from);
  spots.push(cut(top, top.slice(a, a + 40), "div"));
  from = a + 10;
}
const blocks = {
  gapHead: cut(top, '<div class="gap-head">', "div"),
  gapItems: cut(top, '<div class="gap-cols">', "div"),
  answer: cut(top, '<div class="answer reveal">', "div"),
  mv: cut(top, '<div class="mv reveal">', "div"),
  resHow: cut(bottom, "<ol class=\"res-how\"", "ol"),
  resHowTitle: cut(bottom, "<p class=\"res-how-title\"", "p"),
  partner: cut(bottom, '<section class="band" id="partner"', "section"),
  team: cut(bottom, '<section class="band tint" id="team"', "section"),
  involved: cut(bottom, '<section class="band" id="involved"', "section"),
  survey: cut(bottom, '<section class="band band-cream" id="survey"', "section"),
  match: cut(bottom, '<section class="band band-mint" id="match"', "section"),
  resHead: cut(bottom, "<div class=\"res-head\">", "div"),
  seal: cut(top, '<div class="seal"', "div"),
  heroFacts: cut(top, '<ul class="hero-facts">', "ul"),
  footDisc: cut(bottom, '<p class="foot-disc">', "p")
};
write("blocks.json", blocks);
console.log("exported", Object.keys(w.PF_T.en).length, "strings x3,", w.PF_SCHOOLS.length, "schools,", Object.keys(blocks).length, "blocks");
