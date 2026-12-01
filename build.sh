#!/bin/sh
# Builds index.html (artifact page) from src/ parts, plus preview.html (standalone page with a document skeleton) for local testing and hosting.
cd "$(dirname "$0")"
{
  cat src/01-head.html src/01b-sections.html src/01c-flow.html src/02a-top.html src/02b-bottom.html
  echo '<script>'; cat src/03-en.js src/04-zh.js src/05-vi.js src/06-data.js src/06b-flow-i18n.js src/06c-schools.js src/07b-art.js src/07-app.js src/07c-flow.js; echo '</script>'
  echo '<script type="module">'
  echo 'import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";'
  cat src/08-scene.js
  echo '</script>'
} > index.html
node tools/prerender.js index.html || exit 1
node tools/pages.js || exit 1
