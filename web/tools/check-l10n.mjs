// Checks translations against English without building the site.
//   node tools/check-l10n.mjs guides <lang>   compares src/content/docs/<lang>/guides/us/*.md with the English guides
//   node tools/check-l10n.mjs ui <lang>       compares src/i18n/locales/<lang>.json with i18n-src/en.json
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const [mode, lang] = process.argv.slice(2);
const problems = [];
const say = (f, m) => problems.push(`${f}: ${m}`);

function split(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return null;
  return { fm: YAML.parse(m[1]), body: m[2] };
}
const count = (s, re) => (s.match(re) || []).length;
const shape = body => ({
  h2: count(body, /^## /gm), h3: count(body, /^### /gm), rows: count(body, /^\|/gm),
  asides: count(body, /^:::\w/gm), links: (body.match(/\]\(([^)]+)\)/g) || []).map(x => x.slice(2, -1)).sort().join(" ")
});

if (mode === "guides") {
  const enDir = "src/content/docs/en/guides/us", dir = `src/content/docs/${lang}/guides/us`;
  for (const f of fs.readdirSync(enDir).filter(x => x.endsWith(".md"))) {
    const p = path.join(dir, f);
    if (!fs.existsSync(p)) { say(f, "missing"); continue; }
    let en, tr;
    try { en = split(fs.readFileSync(path.join(enDir, f), "utf8")); tr = split(fs.readFileSync(p, "utf8")); }
    catch (e) { say(f, "front matter does not parse: " + e.message); continue; }
    if (!tr) { say(f, "no front matter block"); continue; }
    for (const k of ["stage", "checked", "outline"]) if (JSON.stringify(en.fm[k]) !== JSON.stringify(tr.fm[k])) say(f, `front matter "${k}" changed`);
    if (JSON.stringify(en.fm.sources) !== JSON.stringify(tr.fm.sources)) say(f, "sources changed");
    if ((en.fm.keyPoints || []).length !== (tr.fm.keyPoints || []).length) say(f, "keyPoints count differs");
    if (!tr.fm.title || !tr.fm.description) say(f, "title or description missing");
    const a = shape(en.body), b = shape(tr.body);
    for (const k of ["h2", "h3", "rows", "asides"]) if (a[k] !== b[k]) say(f, `${k}: English ${a[k]}, translation ${b[k]}`);
    if (a.links !== b.links) say(f, "links differ from English (URLs must stay the same)");
    if (/[A-Za-z]{4,} [A-Za-z]{4,} [A-Za-z]{4,} [A-Za-z]{4,} [A-Za-z]{4,}/.test(b ? tr.body.replace(/\]\([^)]*\)|`[^`]*`|\*\*[^*]*\*\*/g, "") : "") && lang !== "en" && lang !== "vi")
      say(f, "contains a run of untranslated English words (check)");
  }
} else if (mode === "ui") {
  const en = JSON.parse(fs.readFileSync("i18n-src/en.json", "utf8"));
  const p = `src/i18n/locales/${lang}.json`;
  const tr = JSON.parse(fs.readFileSync(p, "utf8"));
  for (const k of Object.keys(en)) {
    if (!(k in tr)) { say(k, "missing"); continue; }
    const v = String(tr[k]);
    if (!v.trim() && String(en[k]).trim()) say(k, "empty");
    const ph = s => (s.match(/\{[a-z]+\}/g) || []).sort().join(",");
    if (ph(en[k]) !== ph(v)) say(k, `placeholders ${ph(en[k])} vs ${ph(v)}`);
    // <span class='nw'> only keeps a phrase on one line (CJK headings); it is layout, so it's left out of the comparison
    const tags = s => (s.replace(/<span class=['"]nw['"]>((?:(?!<\/?span)[\s\S]|<span[^>]*>[\s\S]*?<\/span>)*?)<\/span>/g, "$1").match(/<\/?[a-z]+/g) || []).sort().join(",");
    if (tags(en[k]) !== tags(v)) say(k, "HTML tags differ");
  }
  for (const k of Object.keys(tr)) if (!(k in en)) say(k, "extra key");
} else {
  console.log("usage: node tools/check-l10n.mjs guides|ui <lang>"); process.exit(2);
}
console.log(problems.length ? problems.join("\n") : `OK: ${mode} ${lang}`);
process.exit(problems.length ? 1 : 0);
