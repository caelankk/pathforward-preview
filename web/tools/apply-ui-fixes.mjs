// Applies reviewed interface-text fixes for en, zh or vi back into the source files.
// Input: a flat JSON file { "<key from i18n-src/en.json>": "new text", ... }.
// Usage (from web/): node tools/apply-ui-fixes.mjs zh i18n-src/review/zh.ui-fixes.json
// Korean and Japanese don't need this: their text lives in src/i18n/locales/<lang>.json and is edited directly.
import fs from "node:fs";

const [lang, file] = process.argv.slice(2);
if (!["en", "zh", "vi"].includes(lang) || !file) { console.error("usage: node tools/apply-ui-fixes.mjs en|zh|vi <fixes.json>"); process.exit(1); }
const fixes = JSON.parse(fs.readFileSync(file, "utf8"));
const current = JSON.parse(fs.readFileSync(`i18n-src/${lang}.json`, "utf8"));

const S = JSON.parse(fs.readFileSync("src/data/strings.json", "utf8"));
const QUIZ = JSON.parse(fs.readFileSync("src/data/quiz.json", "utf8"));
const RES = JSON.parse(fs.readFileSync("src/data/resources.json", "utf8"));
const text = { extra: fs.readFileSync("src/i18n/extra.ts", "utf8"), stages: fs.readFileSync("src/data/stages.ts", "utf8"), catalog: fs.readFileSync("src/data/catalog.ts", "utf8") };
const extraLang = (() => { const m = text.extra.match(new RegExp(`\\n  ${lang}: \\{([\\s\\S]*?)\\n  \\}`)); return m ? m[1] : ""; })();

const done = [], failed = [];
// replace one string literal in a .ts file; it must appear exactly once
function inTs(name, oldV, newV) {
  const lit = JSON.stringify(oldV);
  const n = text[name].split(lit).length - 1;
  if (n !== 1) return false;
  text[name] = text[name].replace(lit, () => JSON.stringify(newV));
  return true;
}

for (const [k, newV] of Object.entries(fixes)) {
  const oldV = current[k];
  if (oldV === undefined) { failed.push(`${k}: unknown key`); continue; }
  if (oldV === newV) continue;
  let ok = false;
  if (/^qz\.\d+\./.test(k)) {
    const [, i, part] = k.match(/^qz\.(\d+)\.(q|o\d+)$/) || [];
    const q = QUIZ[Number(i)]?.[lang];
    if (q && part === "q" && q.q === oldV) { q.q = newV; ok = true; }
    else if (q && part?.startsWith("o")) { const o = Number(part.slice(1)); if (q.o[o] === oldV) { q.o[o] = newV; ok = true; } }
  } else if (/^rs\./.test(k)) {
    const [, art, part] = k.match(/^rs\.(.+)\.(t|d)$/) || [];
    const r = RES.find(x => x.art === art)?.[lang];
    if (r && r[part] === oldV) { r[part] = newV; ok = true; }
  } else if (/^stage\./.test(k)) ok = inTs("stages", oldV, newV);
  else if (/^(cat|guide|tool)\./.test(k)) ok = inTs("catalog", oldV, newV);
  else if (extraLang.includes(JSON.stringify(k) + ":")) {
    // the same text can appear under two keys, so match "key": "text" inside this language's block
    const pair = `${JSON.stringify(k)}: ${JSON.stringify(oldV)}`;
    const start = text.extra.indexOf(`\n  ${lang}: {`);
    const at = text.extra.indexOf(pair, start);
    if (start >= 0 && at >= 0) { text.extra = text.extra.slice(0, at) + `${JSON.stringify(k)}: ${JSON.stringify(newV)}` + text.extra.slice(at + pair.length); ok = true; }
  }
  else if (S[lang]?.[k] === oldV) { S[lang][k] = newV; ok = true; }
  (ok ? done : failed).push(ok ? k : `${k}: old text not found exactly once`);
}

fs.writeFileSync("src/data/strings.json", JSON.stringify(S, null, 2) + "\n");
fs.writeFileSync("src/data/quiz.json", JSON.stringify(QUIZ, null, 2) + "\n");
fs.writeFileSync("src/data/resources.json", JSON.stringify(RES, null, 2) + "\n");
fs.writeFileSync("src/i18n/extra.ts", text.extra);
fs.writeFileSync("src/data/stages.ts", text.stages);
fs.writeFileSync("src/data/catalog.ts", text.catalog);
console.log(`applied ${done.length}`);
if (failed.length) { console.log("NOT applied:\n  " + failed.join("\n  ")); process.exitCode = 1; }
