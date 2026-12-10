// Writes the small per-language MDX files for the site's own pages (each one just places a component).
// Usage (from web/): node tools/gen-pages.mjs
import fs from "node:fs";
import path from "node:path";

const S = JSON.parse(fs.readFileSync("src/data/strings.json", "utf8"));
const extraSrc = fs.readFileSync("src/i18n/extra.ts", "utf8");
// read the EXTRA object without a TypeScript toolchain
const EXTRA = Function('"use strict";' + extraSrc.replace(/^export const EXTRA[^=]*=/m, "return ").replace(/;\s*$/, ""))();
// Korean and Japanese come from the translated locale files when they exist
const LOC = {};
for (const l of ["ko", "ja"]) { const f = `src/i18n/locales/${l}.json`; LOC[l] = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; }
const t = (lang, k) => (LOC[lang] && LOC[lang][k]) ?? EXTRA[lang]?.[k] ?? S[lang]?.[k] ?? EXTRA.en[k] ?? S.en[k] ?? k;
const toolTitle = (slug, lang) => (LOC[lang] && LOC[lang][`tool.${slug}.title`]) ?? TOOL[slug][lang] ?? TOOL[slug].en;
const TOOL = {
  "college-match": { en: "College match", zh: "选校匹配", vi: "Gợi ý chọn trường" },
  "resources": { en: "Resource library", zh: "资源库", vi: "Thư viện tài nguyên" },
  "check-yourself": { en: "Check what you know", zh: "测测你知道多少", vi: "Kiểm tra hiểu biết" },
  "find-your-college": { en: "Find your college type", zh: "测测你适合哪类大学", vi: "Tìm loại trường phù hợp" },
  "english-compare": { en: "English test comparison", zh: "英语考试对比", vi: "So sánh bài thi tiếng Anh" },
  "timeline": { en: "Application timeline", zh: "申请时间线", vi: "Lịch nộp hồ sơ" }
};
const q = s => JSON.stringify(s);
// tool pages use the tool's own one-line description (catalog.ts for en/zh/vi, the locale files for ko/ja)
const { TOOLS: CAT } = await import("../src/data/catalog.ts");
const toolDesc = (slug, lang) => (LOC[lang] && LOC[lang][`tool.${slug}.desc`]) ?? CAT.find(x => x.slug === slug)?.desc?.[lang] ?? t(lang, "site.desc");

const TOOLS_FALLBACK = TOOL;
const pages = [
  { file: "index", title: l => t(l, "meta.title").split(" · ")[1] || "PathForward", comp: "Home", hero: true },
  { file: "roadmap", title: l => t(l, "n.roadmap"), comp: "Roadmap" },
  { file: "guides/index", title: l => t(l, "n.guides"), comp: "Pages", props: 'page="guides"' },
  { file: "tools/index", title: l => t(l, "tools.title"), comp: "Pages", props: 'page="tools"' },
  { file: "tools/college-match", title: l => toolTitle("college-match", l), comp: "CollegeMatch" },
  { file: "tools/resources", title: l => toolTitle("resources", l), comp: "Resources" },
  { file: "tools/check-yourself", title: l => toolTitle("check-yourself", l), comp: "CheckYourself" },
  { file: "tools/find-your-college", title: l => toolTitle("find-your-college", l), comp: "FindCollege" },
  { file: "tools/english-compare", title: l => toolTitle("english-compare", l), comp: "EnglishCompare" },
  { file: "tools/timeline", title: l => toolTitle("timeline", l), comp: "Timeline" },
  { file: "about", title: l => t(l, "about.title"), comp: "Pages", props: 'page="about"' },
  { file: "ask", title: l => t(l, "ask.title"), comp: "Ask" },
  { file: "privacy", title: l => t(l, "pv.page"), comp: "Pages", props: 'page="privacy"' }
];

for (const lang of ["en", "zh", "vi", "ko", "ja"]) {
  for (const p of pages) {
    const out = path.join("src/content/docs", lang, p.file + ".mdx");
    const depth = out.split(path.sep).length - 2; // from the file's folder back to src/
    const rel = "../".repeat(depth) + "components/" + p.comp + ".astro";
    const fm = [
      "---",
      "title: " + q(p.title(lang)),
      "description: " + q(p.file.startsWith("tools/") && p.file !== "tools/index" ? toolDesc(p.file.slice(6), lang) : t(lang, "site.desc")),
      "template: splash",
      p.hero ? "hero:\n  title: PathForward" : null,
      "prev: false",
      "next: false",
      "---",
      "",
      `import ${p.comp} from ${q(rel)};`,
      "",
      `<${p.comp}${p.props ? " " + p.props : ""} />`,
      ""
    ].filter(x => x !== null).join("\n");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, fm);
  }
}
console.log("pages written:", pages.length * 5);
