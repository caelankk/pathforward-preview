import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { CATEGORIES } from "./src/data/catalog";

const SITE = "https://caelankk.github.io";
const BASE = "/pathforward-preview";

// Guide sidebar: one group per category, labels in all three languages
const sidebar = CATEGORIES.map(c => ({
  label: c.label.en,
  translations: { "zh-CN": c.label.zh, vi: c.label.vi, ko: c.label.ko!, ja: c.label.ja! },
  items: c.guides.map(g => ({
    slug: `guides/us/${g.slug}`,
    label: g.title.en,
    translations: { "zh-CN": g.title.zh, vi: g.title.vi, ko: g.title.ko!, ja: g.title.ja! }
  }))
}));

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "always",
  // fetch a page in the background when a link is hovered (or tapped), so the click lands on an already-loaded page
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    starlight({
      title: "PathForward",
      description: "Free, reliable guidance on studying in the U.S. for students around the world, starting with China and Vietnam. Run by students.",
      defaultLocale: "en",
      locales: {
        en: { label: "English", lang: "en" },
        zh: { label: "中文", lang: "zh-CN" },
        vi: { label: "Tiếng Việt", lang: "vi" },
        ko: { label: "한국어", lang: "ko" },
        ja: { label: "日本語", lang: "ja" }
      },
      favicon: "/favicon.svg",
      sidebar,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      lastUpdated: false,
      pagination: true,
      credits: false,
      head: [
        { tag: "meta", attrs: { property: "og:image", content: `${SITE}${BASE}/og.png` } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        // Page-to-page motion, part 1: runs before the first paint. If the visitor just followed a link inside the
        // site (the header script leaves a note in sessionStorage), mark the page so its body fades in and the
        // current-item pills wait for the sliding ghost. Part 2 is the "page-to-page motion" block in Header.astro.
        { tag: "script", content: `(function(){try{var d=JSON.parse(sessionStorage.getItem("pf-nav")||"null");if(!d||Date.now()-d.t>4000||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var h=document.documentElement;h.classList.add("pf-enter");if(!d.sb)h.classList.add("pf-enter-sb");if(d.sb)h.classList.add("pf-sb-hold");if(d.nav)h.classList.add("pf-nav-hold");setTimeout(function(){h.classList.remove("pf-sb-hold","pf-nav-hold")},1500);}catch(e){}})();` }
      ],
      customCss: [
        "@fontsource/be-vietnam-pro/400.css",
        "@fontsource/be-vietnam-pro/500.css",
        "@fontsource/be-vietnam-pro/600.css",
        "@fontsource/be-vietnam-pro/700.css",
        "@fontsource-variable/fraunces/wght-italic.css",
        "./src/styles/pf.css",
        "./src/styles/theme.css"
      ],
      components: {
        Header: "./src/components/overrides/Header.astro",
        Hero: "./src/components/overrides/Hero.astro",
        PageTitle: "./src/components/overrides/PageTitle.astro",
        Footer: "./src/components/overrides/Footer.astro",
        ThemeProvider: "./src/components/overrides/ThemeProvider.astro",
        ThemeSelect: "./src/components/overrides/Empty.astro",
        MobileMenuToggle: "./src/components/overrides/Empty.astro"
      }
    })
  ]
});
