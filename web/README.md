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
| Colleges in College match and the college type quiz | `src/data/school-list.json` (which colleges, Chinese name, need-based aid flag), built into `src/data/schools.json` (see below) |
| College match, college type quiz, English compare, timeline | `src/components/CollegeMatch.astro`, `FindCollege.astro`, `EnglishCompare.astro`, `Timeline.astro`; scoring and the results table in `src/scripts/match-core.ts` |
| Resource library cards | `src/data/resources.json` (en/zh/vi; ko/ja as `rs.<art>.t/d` in the locale files) |
| Founder photos (About page) | `public/team/cici-liu.jpg`, `lam-do.jpg`, `nicki-gong.jpg` (see below) |
| Site text, en/zh/vi | `src/data/strings.json` (from the old single-page site) and `src/i18n/extra.ts` (new) |
| Site text, ko/ja | `src/i18n/locales/ko.json`, `src/i18n/locales/ja.json` (flat keys, same as `i18n-src/en.json`) |
| Text for the newer tools, all five languages in one file | `src/i18n/more/*.ts` (`match`, `fit`, `english-compare`, `timeline`, `resources`, `ask`) |
| Header (nav, language menu, search tips, page fades), footer, guide heading | `src/components/overrides/` |
| Home, roadmap, tools, about, ask pages | `src/components/` |
| Home 3D island and the language-tile road | `src/scripts/island.js`, `src/data/lang-path.ts` |
| Colours, fonts, guide typography, page fades | `src/styles/pf.css` (from the old site), `src/styles/theme.css` |

## Founder photos

Put each photo in `public/team/` with these names: `cici-liu`, `lam-do`, `nicki-gong`, as `.jpg`, `.png` or `.webp`. Use a portrait crop (4:5, at least 600 × 750 pixels). The About page picks a photo up on the next build; until then it shows the initials and "Photo coming soon".

## College data

`src/data/schools.json` is generated; do not edit it by hand. Edit `src/data/school-list.json` (one college per line: name, Chinese name, College Scorecard id, `aid` 1 if it gives need-based aid to international students), then run:

- `node tools/update-schools.mjs`: rebuild from the saved data in `tools/scorecard-snapshot.json`
- `SCORECARD_KEY=<your api.data.gov key> node tools/update-schools.mjs --fetch`: download fresh numbers from the U.S. Department of Education first (do this about once a year; a free key comes from https://api.data.gov/signup/)

Optional fields in a `school-list.json` line correct the official data: `set` (city / suburb / town), `kind` (uni / lac / art / cc), `city`, `url`, `hbcu: 1`, `free: 1` (charges no tuition). `aid: 1` means the college says it meets the full demonstrated need of admitted international students; check each college's financial aid page before changing it.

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
