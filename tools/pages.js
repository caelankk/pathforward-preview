// Wraps the artifact page (index.html) into full documents:
//   preview.html  for local testing
//   gh.html       for GitHub Pages (three.js served from the same site, CDN only as a fallback)
// Everything before the skip link (title, meta, fonts, styles) goes into <head>,
// together with the share-card tags that WeChat, Zalo and other link previews read.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..");
const SITE = "https://caelankk.github.io/pathforward-preview/";
const src = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const cut = src.indexOf('<a class="skip"');
if (cut < 0) throw new Error("skip link not found");
const head = src.slice(0, cut).replace(/<meta name="claude:viewport-fit-sides"[^>]*>\n?/, "");
const body = src.slice(cut);
const title = (head.match(/<title>([^<]*)<\/title>/) || [])[1];
const desc = (head.match(/<meta name="description" content="([^"]*)">/) || [])[1];
if (!title || !desc) throw new Error("title or description missing");
const share = [
  '<meta property="og:type" content="website">',
  '<meta property="og:site_name" content="PathForward">',
  `<meta property="og:title" content="${title}">`,
  `<meta property="og:description" content="${desc}">`,
  `<meta property="og:url" content="${SITE}">`,
  `<meta property="og:image" content="${SITE}og.png">`,
  '<meta property="og:image:width" content="1200">',
  '<meta property="og:image:height" content="630">',
  '<meta property="og:locale" content="en_US">',
  '<meta property="og:locale:alternate" content="zh_CN">',
  '<meta property="og:locale:alternate" content="vi_VN">',
  '<meta name="twitter:card" content="summary_large_image">',
  `<link rel="canonical" href="${SITE}">`
].join("\n");
const page = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
  head + share + '\n<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}</style>\n' +
  '</head>\n<body>\n' + body + '\n</body>\n</html>\n';
fs.writeFileSync(path.join(dir, "preview.html"), page);
const CDN = 'import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";';
if (page.split(CDN).length !== 2) throw new Error("three.js import line not found exactly once");
const gh = page.replace(CDN, 'const THREE = await import("./three.module.min.js").catch(() => import("https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js"));');
fs.writeFileSync(path.join(dir, "gh.html"), gh);
console.log("pages ok", page.length, gh.length);
