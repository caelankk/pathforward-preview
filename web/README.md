# PathForward website (multi-page)

Built with Astro and Starlight. Languages: English (`/en/`), 中文 (`/zh/`), Tiếng Việt (`/vi/`), 한국어 (`/ko/`), 日本語 (`/ja/`).
Live at https://caelankk.github.io/pathforward-preview/ (GitHub Pages serves the `main` branch of caelankk/pathforward-preview).

## Commands (run in this folder)

- `npm install`: install packages (once)
- `node tools/gen-pages.mjs`: rewrite the small per-language page files (run after changing a page title in any language)
- `npm run build`: build the site into `dist/`
- `npm run preview`: open the built site at http://127.0.0.1:4321/pathforward-preview/

## Publishing

1. `npm run build`
2. Copy `dist/` over a checkout of the `main` branch, keeping its `.git`, `README.md` and `.nojekyll`:
   `rsync -a --delete --exclude .git --exclude README.md --exclude .nojekyll dist/ ../site/`
3. Commit and push `main`. `.nojekyll` must stay: without it GitHub Pages hides the `_astro/` folder and the site loses its styles and scripts.

## Where things are

| What | File |
| --- | --- |
| Guides (English) | `src/content/docs/en/guides/us/*.md` |
| Guide translations | `src/content/docs/{zh,vi,ko,ja}/guides/us/` (same file names; until a file exists there, the English version shows with a notice) |
| Roadmap stages | `src/data/stages.ts` (en/zh/vi); Korean and Japanese in the locale files below |
| Roadmap illustrations and journey map | `src/data/stage-art.ts`, `src/components/RoadmapMap.astro` |
| Guide categories, tools | `src/data/catalog.ts` |
| Colleges in the college match | `src/data/schools.json` |
| Site text, en/zh/vi | `src/data/strings.json` (from the old single-page site) and `src/i18n/extra.ts` (new) |
| Site text, ko/ja | `src/i18n/locales/ko.json`, `src/i18n/locales/ja.json` (flat keys, same as `i18n-src/en.json`) |
| Header (nav, language menu, search tips, page fades), footer, guide heading | `src/components/overrides/` |
| Home, roadmap, tools, about, ask pages | `src/components/` |
| Home 3D island and the language-tile road | `src/scripts/island.js`, `src/data/lang-path.ts` |
| Colours, fonts, guide typography, page fades | `src/styles/pf.css` (from the old site), `src/styles/theme.css` |

## Translations

- `i18n-src/GLOSSARY.md`: rules and fixed terms/titles for all five languages. Translators follow it.
- `node tools/export-l10n.mjs` writes every interface string to `i18n-src/en.json`; `node tools/export-l10n.mjs zh` (or `vi`) writes the current Chinese/Vietnamese text with the same keys, for review.
- `node tools/apply-ui-fixes.mjs zh i18n-src/review/zh.ui-fixes.json` puts reviewed en/zh/vi interface fixes (`{ "key": "new text" }`) back into the source files.
- `node tools/check-l10n.mjs guides <lang>` checks a translated guide set against English (headings, tables, links, front matter); `node tools/check-l10n.mjs ui ko` (or `ja`) checks keys, placeholders and HTML.

## Guide front matter

```yaml
title: …
description: …
stage: 3            # roadmap stage this guide belongs to (1–8)
checked: "2026-11"  # month the team last checked it against official sources
keyPoints: [ … ]    # 3 short points shown at the top
sources:            # official sources
  - name: …
    url: …
outline: true       # shows "still being written"
```

## The old single-page site

`../src/`, `../tools/` and `../build.sh` are the original one-page site. `../tools/export-web-data.js` copied its text, data and illustrations into `src/data/` here; the multi-page site no longer needs them to build.
