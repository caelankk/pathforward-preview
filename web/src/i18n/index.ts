import STRINGS from "../data/strings.json";
import { EXTRA } from "./extra";
import { LOCALE_DICTS } from "./locales";

export const LANGS = ["en", "zh", "vi", "ko", "ja"] as const;
export type Lang = (typeof LANGS)[number];
export const HTML_LANG: Record<Lang, string> = { en: "en", zh: "zh-CN", vi: "vi", ko: "ko", ja: "ja" };
export const LANG_NAME: Record<Lang, string> = { en: "English", zh: "中文", vi: "Tiếng Việt", ko: "한국어", ja: "日本語" };

const S = STRINGS as Record<string, Record<string, string>>;
// More interface text, one file per feature: src/i18n/more/<feature>.ts, each `export default { en: {...}, zh: {...}, vi: {...}, ko: {...}, ja: {...} }`
const moreFiles = import.meta.glob("./more/*.ts", { eager: true, import: "default" }) as Record<string, Partial<Record<Lang, Record<string, string>>>>;
const MORE: Partial<Record<Lang, Record<string, string>>> = {};
for (const f of Object.values(moreFiles)) for (const l in f) MORE[l as Lang] = { ...MORE[l as Lang], ...f[l as Lang] };
const cache = new Map<Lang, Record<string, string>>();
/** All strings for one language, falling back to English for anything missing. */
export function dict(lang: Lang): Record<string, string> {
  if (!cache.has(lang)) {
    const own = lang === "ko" || lang === "ja" ? (LOCALE_DICTS[lang] || {}) : { ...S[lang], ...(EXTRA as any)[lang] };
    cache.set(lang, { ...S.en, ...EXTRA.en, ...MORE.en, ...own, ...MORE[lang] });
  }
  return cache.get(lang)!;
}
export function t(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  let s = dict(lang)[key] ?? key;
  if (vars) for (const k in vars) s = s.replace("{" + k + "}", String(vars[k]));
  return s;
}

/** The language of the page being rendered (Starlight's route locale). */
export function langOf(locals: any): Lang {
  const l = locals?.starlightRoute?.locale;
  return (LANGS as readonly string[]).includes(l) ? (l as Lang) : "en";
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
/** Link to a page in a language, e.g. href("zh", "tools/college-match/") */
export function href(lang: Lang, path = ""): string {
  const p = path.replace(/^\//, "");
  return `${BASE}/${lang}/${p}`;
}
export const asset = (p: string) => `${BASE}/${p.replace(/^\//, "")}`;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s: string) => esc(s).replace(/"/g, "&quot;");

// old in-page anchors → pages of the new site
const LINKS: Record<string, string> = {
  roadmap: "roadmap/", involved: "ask/", ask: "ask/", match: "tools/college-match/", resources: "tools/resources/",
  survey: "tools/check-yourself/", about: "about/", team: "about/#team", partner: "about/#partner"
};

/** Fills a section copied from the single-page site with one language's text (like the old prerender) and fixes its links. */
export function fill(html: string, lang: Lang): string {
  const d = dict(lang);
  const get = (k: string) => d[k] ?? k;
  let s = html;
  s = s.replace(/(<[a-zA-Z][^<>]*\sdata-i18n="([^"]+)"[^<>]*>)(?=<\/)/g, (_m, tag, k) => tag + esc(get(k)));
  s = s.replace(/(<[a-zA-Z][^<>]*\sdata-i18n-html="([^"]+)"[^<>]*>)(?=<\/)/g, (_m, tag, k) => tag + get(k));
  s = s.replace(/<([a-zA-Z][^<>]*)\sdata-i18n-attr="([^"]+)"([^<>]*)>/g, (m) => {
    let tag = m;
    const spec = (m.match(/data-i18n-attr="([^"]+)"/) || [])[1] || "";
    for (const pair of spec.split(";")) {
      const [attr, key] = pair.split(":").map(x => x && x.trim());
      if (!attr || !key) continue;
      const val = escAttr(get(key)), re = new RegExp("\\s" + attr + '="[^"]*"');
      tag = re.test(tag) ? tag.replace(re, " " + attr + '="' + val + '"') : tag.replace(/>$/, " " + attr + '="' + val + '">');
    }
    return tag;
  });
  s = s.replace(/href="#([a-z]+)"(\s+data-scroll="[a-z]+")?/g, (m, id) => LINKS[id] ? `href="${href(lang, LINKS[id])}"` : m);
  s = s.replace(/\sdata-scroll="[a-z]+"/g, "");
  return s;
}

/** Strings a page's script needs, embedded as JSON. */
export function pick(lang: Lang, prefixes: string[]): Record<string, string> {
  const d = dict(lang), out: Record<string, string> = {};
  for (const k in d) if (prefixes.some(p => k === p || k.startsWith(p))) out[k] = d[k];
  return out;
}
