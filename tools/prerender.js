// Writes the English strings straight into the HTML, so search engines and link previews
// (which often don't run scripts) see real text. The page script still switches languages as before.
// Usage: node tools/prerender.js index.html
const fs = require("fs"), path = require("path"), vm = require("vm");
const file = process.argv[2];
const root = path.join(__dirname, "..");
const ctx = {window: {}};
vm.createContext(ctx);
for (const f of ["src/03-en.js", "src/04-zh.js", "src/05-vi.js", "src/06b-flow-i18n.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, {filename: f});
}
const EN = ctx.window.PF_T.en;
const escText = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = s => escText(s).replace(/"/g, "&quot;");
const get = k => { if (EN[k] == null) throw new Error("missing English string: " + k); return EN[k]; };

let html = fs.readFileSync(file, "utf8");
// only touch markup, never the inline scripts or styles
const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/);
let n = {text: 0, html: 0, attr: 0};
for (let i = 0; i < parts.length; i += 2) {
  let s = parts[i];
  s = s.replace(/(<[a-zA-Z][^<>]*\sdata-i18n="([^"]+)"[^<>]*>)(?=<\/)/g, (m, tag, k) => { n.text++; return tag + escText(get(k)); });
  s = s.replace(/(<[a-zA-Z][^<>]*\sdata-i18n-html="([^"]+)"[^<>]*>)(?=<\/)/g, (m, tag, k) => { n.html++; return tag + get(k); });
  s = s.replace(/<([a-zA-Z][^<>]*)\sdata-i18n-attr="([^"]+)"([^<>]*)>/g, (m, a, spec, b) => {
    let tag = m;
    for (const pair of spec.split(";")) {
      const [attr, key] = pair.split(":").map(x => x && x.trim());
      if (!attr || !key) continue;
      const val = escAttr(get(key)), re = new RegExp("\\s" + attr + '="[^"]*"');
      tag = re.test(tag) ? tag.replace(re, " " + attr + '="' + val + '"') : tag.replace(/>$/, " " + attr + '="' + val + '">');
      n.attr++;
    }
    return tag;
  });
  parts[i] = s;
}
fs.writeFileSync(file, parts.join(""));
console.log("prerendered", JSON.stringify(n));
