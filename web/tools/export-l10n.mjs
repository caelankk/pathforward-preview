// Collects every piece of interface text (not the guides) into one flat English file for translators:
// i18n-src/en.json. Translations go into src/i18n/locales/<lang>.json with the same keys.
// Usage (from web/): node tools/export-l10n.mjs          → i18n-src/en.json
//                   node tools/export-l10n.mjs zh|vi    → i18n-src/<lang>.json, the same keys filled from the zh/vi sources (for review)
import fs from "node:fs";

const S = JSON.parse(fs.readFileSync("src/data/strings.json", "utf8"));
const extraSrc = fs.readFileSync("src/i18n/extra.ts", "utf8");
const EXTRA = Function('"use strict";' + extraSrc.replace(/^export const EXTRA[^=]*=/m, "return ").replace(/;\s*$/, ""))();
const QUIZ = JSON.parse(fs.readFileSync("src/data/quiz.json", "utf8"));
const RES = JSON.parse(fs.readFileSync("src/data/resources.json", "utf8"));
// stages.ts and catalog.ts are plain data with type annotations; Node strips the types
const { STAGES } = await import("../src/data/stages.ts");
const { CATEGORIES, TOOLS } = await import("../src/data/catalog.ts");

const L = process.argv[2] || "en";
const out = {};
for (const [k, v] of Object.entries(S.en)) out[k] = L === "en" ? v : (S[L]?.[k] ?? null);
for (const [k, v] of Object.entries(EXTRA.en)) out[k] = L === "en" ? v : (EXTRA[L]?.[k] ?? S[L]?.[k] ?? null);
for (const s of STAGES) {
  out[`stage.${s.id}.when`] = s[L].when;
  out[`stage.${s.id}.title`] = s[L].title;
  out[`stage.${s.id}.desc`] = s[L].desc;
  s[L].checks.forEach((c, i) => { out[`stage.${s.id}.check${i}`] = c; });
}
for (const c of CATEGORIES) {
  out[`cat.${c.id}`] = c.label[L];
  for (const g of c.guides) out[`guide.${g.slug}`] = g.title[L];
}
for (const t of TOOLS) { out[`tool.${t.slug}.title`] = t.title[L]; out[`tool.${t.slug}.desc`] = t.desc[L]; }
QUIZ.forEach((q, i) => { out[`qz.${i}.q`] = q[L].q; q[L].o.forEach((o, k) => { out[`qz.${i}.o${k}`] = o; }); });
for (const r of RES) { out[`rs.${r.art}.t`] = r[L].t; out[`rs.${r.art}.d`] = r[L].d; }

fs.mkdirSync("i18n-src", { recursive: true });
fs.writeFileSync(`i18n-src/${L}.json`, JSON.stringify(out, null, 1));
console.log("keys:", Object.keys(out).length);
