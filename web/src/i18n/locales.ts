// Korean and Japanese interface text lives in src/i18n/locales/<lang>.json (flat keys, same as i18n-src/en.json).
// This fills the structured data (stages, tools, quiz, resources) with it, falling back to English for anything missing.
import { STAGES } from "../data/stages";
import { TOOLS } from "../data/catalog";
import QUIZ from "../data/quiz.json";
import RES from "../data/resources.json";

const files = import.meta.glob("./locales/*.json", { eager: true, import: "default" }) as Record<string, Record<string, string>>;
export const LOCALE_DICTS: Record<string, Record<string, string>> = {};
for (const [p, d] of Object.entries(files)) {
  const m = p.match(/([a-z]+)\.json$/);
  if (m) LOCALE_DICTS[m[1]] = d;
}

for (const lang of ["ko", "ja"] as const) {
  const L = LOCALE_DICTS[lang] || {};
  const g = (k: string, fb: string) => (L[k] && L[k].trim() ? L[k] : fb);
  for (const s of STAGES) {
    const e = s.en;
    s[lang] = {
      when: g(`stage.${s.id}.when`, e.when), title: g(`stage.${s.id}.title`, e.title), desc: g(`stage.${s.id}.desc`, e.desc),
      checks: e.checks.map((c, i) => g(`stage.${s.id}.check${i}`, c))
    };
  }
  for (const t of TOOLS) {
    (t.title as any)[lang] = g(`tool.${t.slug}.title`, t.title.en);
    (t.desc as any)[lang] = g(`tool.${t.slug}.desc`, t.desc.en);
  }
  (QUIZ as any[]).forEach((q, i) => { q[lang] = { q: g(`qz.${i}.q`, q.en.q), o: q.en.o.map((o: string, k: number) => g(`qz.${i}.o${k}`, o)) }; });
  (RES as any[]).forEach(r => { r[lang] = { t: g(`rs.${r.art}.t`, r.en.t), d: g(`rs.${r.art}.d`, r.en.d) }; });
}

export { STAGES, TOOLS, QUIZ, RES };
