(function(){
  var LANGS = ["en","zh","vi"];
  var HTML_LANG = {en:"en", zh:"zh-Hans", vi:"vi"};
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = {lang:"en", stage:null, open:{0:true}, filter:"all", mode:"question", touched:{}};
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  function store(k, v){ try{ localStorage.setItem(k, v); }catch(e){} }
  function load(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function t(key, vars){
    var d = T[state.lang] || T.en;
    var s = d[key] != null ? d[key] : (T.en[key] != null ? T.en[key] : key);
    if (vars) for (var k in vars) s = s.replace("{"+k+"}", vars[k]);
    return s;
  }
  var I = {
    chev:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };

  /* ---------- Language detection ---------- */
  function detect(){
    var h = (location.hash || "").slice(1).toLowerCase();
    if (LANGS.indexOf(h) > -1) return h;
    var s = load("pf-lang"); if (LANGS.indexOf(s) > -1) return s;
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++){
      var x = String(list[i] || "").toLowerCase();
      if (x.indexOf("zh") === 0) return "zh";
      if (x.indexOf("vi") === 0) return "vi";
      if (x.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  /* ---------- Static strings ---------- */
  function applyStatic(){
    $$("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-html]").forEach(function(el){ el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    $$("[data-i18n-attr]").forEach(function(el){
      el.getAttribute("data-i18n-attr").split(";").forEach(function(pair){
        var p = pair.split(":"); if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
  }

  /* ---------- Language switcher thumbs ---------- */
  function placeThumbs(){
    $$(".lang").forEach(function(g){
      var b = $('button[aria-pressed="true"]', g), th = $(".lang-thumb", g);
      if (!b || !th || !b.offsetWidth) return;
      g.style.setProperty("--x", b.offsetLeft + "px");
      g.style.setProperty("--w", b.offsetWidth + "px");
      if (!g.classList.contains("ready")) requestAnimationFrame(function(){ g.classList.add("ready"); });
    });
  }
  function updateLangButtons(){
    $$(".lang button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang)); });
    placeThumbs();
  }

  /* ---------- Roadmap ---------- */
  function renderSteps(){
    var ol = $("#steps"); if (!ol) return;
    var hereAt = -1;
    if (state.stage) for (var j = 0; j < STEPS.length; j++) if (STEPS[j].stages.indexOf(state.stage) > -1){ hereAt = j; break; }
    ol.innerHTML = STEPS.map(function(s, i){
      var L = s[state.lang] || s.en, open = !!state.open[i];
      var here = i === hereAt;
      return '<li class="step' + (open ? " open" : "") + (here ? " here" : "") + '" data-i="' + i + '">' +
        '<div class="node" aria-hidden="true"><span>' + (i + 1) + '</span></div>' +
        '<div class="step-card">' +
          '<button class="step-head" type="button" id="st-' + i + '" aria-expanded="' + open + '" aria-controls="sp-' + i + '">' +
            '<span class="step-meta"><span class="step-when">' + esc(L.when) + '</span>' + (here ? '<span class="here-badge">' + esc(t("rm.here")) + '</span>' : "") + '</span>' +
            '<span class="step-title">' + esc(L.title) + '</span>' + I.chev +
          '</button>' +
          '<div class="step-panel" id="sp-' + i + '" aria-labelledby="st-' + i + '"' + (open ? "" : " inert") + '><div><div class="inner">' +
            '<p>' + esc(L.desc) + '</p>' +
            '<p class="checks-h">' + esc(t("rm.checklist")) + '</p>' +
            '<ul class="checks">' + L.checks.map(function(c){ return "<li>" + I.check + "<span>" + esc(c) + "</span></li>"; }).join("") + '</ul>' +
            '<a class="source" href="' + esc(s.src.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t("rm.source")) + t("sep") + '<span translate="no">' + esc(s.src.name) + '</span>' + I.ext + '</a>' +
            (s.cta ? '<a class="btn btn-primary btn-sm step-cta" href="#' + s.cta + '" data-scroll="' + s.cta + '">' + esc(t("rm.cta." + s.cta)) + I.arrow + '</a>' : '') +
          '</div></div></div>' +
        '</div></li>';
    }).join("");
    updateProgress();
  }
  function toggleStep(i){
    state.open[i] = !state.open[i];
    var li = $('.step[data-i="' + i + '"]'); if (!li) return;
    li.classList.toggle("open", state.open[i]);
    $(".step-head", li).setAttribute("aria-expanded", String(state.open[i]));
    var panel = $(".step-panel", li);
    if (state.open[i]) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
  }
  function setStage(stage){
    state.stage = state.stage === stage ? null : stage;
    store("pf-stage", state.stage ? String(state.stage) : "");
    $$(".chip[data-stage]").forEach(function(c){ c.setAttribute("aria-pressed", String(Number(c.getAttribute("data-stage")) === state.stage)); });
    if (state.stage){
      state.open = {};
      for (var i = 0; i < STEPS.length; i++) if (STEPS[i].stages.indexOf(state.stage) > -1){ state.open[i] = true; break; }
    }
    renderSteps();
    if (!state.touched.grade){ var g = $("#f-grade"); if (g) g.value = gradeFor(state.stage); }
    if (state.stage){
      var first = $(".step.here");
      if (first){
        var r = first.getBoundingClientRect();
        if (r.top < 80 || r.bottom > innerHeight) first.scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "center"});
      }
    }
  }
  function gradeFor(stage){ return stage === 2 ? "11" : stage === 3 ? "12" : ""; }
  var ticking = false;
  function updateProgress(){
    ticking = false;
    var tl = $("#steps"); if (!tl) return;
    var r = tl.getBoundingClientRect(), mark = innerHeight * 0.6;
    var p = Math.min(1, Math.max(0, (mark - r.top) / Math.max(1, r.height)));
    var steps = $$(".step", tl), lit = steps.map(function(li){ var n = $(".node", li).getBoundingClientRect(); return n.top + n.height / 2 < mark; });
    var wrap = tl.parentElement || tl;
    wrap.style.setProperty("--progress", p.toFixed(3));
    steps.forEach(function(li, k){ li.classList.toggle("lit", lit[k]); });
  }
  // only measure while the roadmap is on (or near) the screen; elsewhere scrolling does no work here
  var tlNear = true;
  function onScroll(){ if (tlNear && !ticking){ ticking = true; requestAnimationFrame(updateProgress); } }
  if ("IntersectionObserver" in window){
    var tlEl = $("#steps");
    if (tlEl) new IntersectionObserver(function(es){ tlNear = es[es.length - 1].isIntersecting; if (tlNear) onScroll(); }, {rootMargin: "200px 0px"}).observe(tlEl);
  }
  // looping illustrations pause while they are off screen
  var animIO = "IntersectionObserver" in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ e.target.classList.toggle("anim-off", !e.isIntersecting); });
  }, {rootMargin: "100px 0px"}) : null;
  function watchAnims(root){ if (animIO) $$(".ill, .seal, .stage-fallback", root || document).forEach(function(el){ animIO.observe(el); }); }
  window.PF_watchAnims = watchAnims;

  /* ---------- Resources ---------- */
  var COVER = {
    guide:'<svg class="ill" viewBox="0 0 64 64" aria-hidden="true"><rect class="f-white s-ink" x="10" y="10" width="34" height="44" rx="4"/><path class="f-lav s-ink" d="M10 14a4 4 0 0 1 4-4h4v44h-4a4 4 0 0 1-4-4z"/><path class="s-thin" d="M24 22h14M24 30h14M24 38h9"/><g transform="rotate(32 48 34)"><rect class="f-butter s-ink" x="44" y="14" width="8" height="28" rx="2"/><path class="f-peach s-ink" d="M44 42l4 8 4-8z"/><rect class="f-rose s-ink" x="44" y="10" width="8" height="5" rx="2"/></g></svg>',
    official:'<svg class="ill" viewBox="0 0 64 64" aria-hidden="true"><path class="s-ink nf" d="M32 10V2"/><path class="f-rose s-ink" d="M32 2l9 3-9 3z"/><path class="f-white s-ink" d="M7 24L32 11l25 13z"/><rect class="f-white s-ink" x="9" y="24" width="46" height="5"/><rect class="f-sky s-ink" x="13" y="29" width="6" height="18"/><rect class="f-sky s-ink" x="23.5" y="29" width="6" height="18"/><rect class="f-sky s-ink" x="34.5" y="29" width="6" height="18"/><rect class="f-sky s-ink" x="45" y="29" width="6" height="18"/><rect class="f-white s-ink" x="6" y="47" width="52" height="7" rx="2"/></svg>',
    partner:'<svg class="ill" viewBox="0 0 64 64" aria-hidden="true"><path class="f-peach s-ink" d="M8 10h28a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H20l-8 7v-7H8a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6z"/><text class="t" x="9" y="27" font-size="11">ABC</text><path class="f-mint s-ink" d="M30 28h24a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-2v7l-8-7H30a6 6 0 0 1-6-6V34a6 6 0 0 1 6-6z"/><text class="t" x="36" y="45" font-size="12">文</text></svg>',
    opportunity:'<svg class="ill" viewBox="0 0 64 64" aria-hidden="true"><path class="s-ink nf" d="M20 15h-6a7 7 0 0 0 7 11M44 15h6a7 7 0 0 1-7 11"/><path class="f-butter s-ink" d="M20 9h24v15a12 12 0 0 1-24 0z"/><path class="shine" d="M24 13h4v10a6 6 0 0 1-4-4z"/><rect class="f-lav s-ink" x="28" y="36" width="8" height="8"/><rect class="f-peach s-ink" x="19" y="44" width="26" height="9" rx="3"/><path class="f-white s-ink" stroke-width="1" d="M32 14l1.6 3.4 3.6.4-2.7 2.4.8 3.6L32 22l-3.3 1.8.8-3.6-2.7-2.4 3.6-.4z"/></svg>'
  };
  function renderResources(){
    var grid = $("#res-grid"); if (!grid) return;
    var list = RES.filter(function(r){ return state.filter === "all" || r.tags.indexOf(state.filter) > -1; })
      .map(function(r, i){ return [r, i]; })
      .sort(function(a, b){ return (a[0].url ? 0 : 1) - (b[0].url ? 0 : 1) || a[1] - b[1]; })
      .map(function(x){ return x[0]; });
    var ART = window.PF_ART || {};
    grid.innerHTML = list.map(function(r, i){
      var L = r[state.lang] || r.en, feat = state.filter === "all" && !!r.url;
      var tags = r.tags.filter(function(x){ return x !== "english"; }).map(function(x){ return '<span>' + esc(t("f." + x)) + '</span>'; }).join("");
      var act = r.url
        ? '<a class="res-act" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t("res.visit")) + I.ext + '</a>'
        : '<button type="button" class="res-act soon" data-soon>' + I.clock + esc(t("res.soon")) + '</button>';
      return '<article class="res reveal' + (feat ? ' feat' : '') + '" data-type="' + r.type + '" data-tone="' + (r.tone || "lav") + '">' +
        '<div class="res-cover">' + (ART[r.art] || "") + '<span class="badge"><i></i>' + esc(t("type." + r.type)) + '</span></div>' +
        '<span class="res-thumb">' + (COVER[r.type] || "") + '</span>' +
        '<div class="res-body"><div class="res-tags"><span class="res-type-m">' + esc(t("type." + r.type)) + '</span>' + tags + '</div>' +
        '<h3>' + esc(L.t) + '</h3><p>' + esc(L.d) + '</p>' +
        '<div class="res-foot"><span class="langs"><span class="sr">' + esc(t("res.langs")) + t("sep") + '</span><b lang="en">EN</b><b lang="zh-Hans">中文</b><b lang="vi">VI</b></span>' + act + '</div></div>' +
      '</article>';
    }).join("");
    $("#res-count").textContent = t("res.count", {n: list.length});
    if (window.PF_watchAnims) window.PF_watchAnims(grid);
  }

  /* ---------- Form ---------- */
  function fillSelect(sel, opts, fallback){
    var cur = sel.value;
    sel.innerHTML = opts.map(function(o){ return '<option value="' + o[0] + '"' + (o[2] ? ' lang="' + o[2] + '"' : "") + '>' + esc(o[1]) + '</option>'; }).join("");
    sel.value = cur !== "" && opts.some(function(o){ return o[0] === cur; }) ? cur : fallback;
  }
  function renderForm(){
    var g = $("#f-grade"), c = $("#f-country"), r = $("#f-reply");
    fillSelect(g, [["", t("f.choose")],["9", t("f.g9")],["10", t("f.g10")],["11", t("f.g11")],["12", t("f.g12")],["other", t("f.gOther")]], "");
    fillSelect(c, [["", t("f.choose")],["cn", t("f.cCN")],["vn", t("f.cVN")],["other", t("f.cOther")]], "");
    fillSelect(r, [["en","English","en"],["zh","中文","zh-Hans"],["vi","Tiếng Việt","vi"]], state.lang);
    if (!state.touched.country) c.value = state.lang === "zh" ? "cn" : state.lang === "vi" ? "vn" : "";
    if (!state.touched.reply) r.value = state.lang;
    var q = state.mode === "question";
    $("#f-msg-label").textContent = t(q ? "f.msgQ" : "f.msgV");
    $("#f-msg").setAttribute("placeholder", t(q ? "f.phQ" : "f.phV"));
    $("#f-submit-label").textContent = t(q ? "f.sendQ" : "f.sendV");
    $$(".err").forEach(function(e){ if (!e.hidden && e.dataset.key) e.textContent = t(e.dataset.key); });
  }
  function setErr(input, errEl, key){
    if (key){ input.setAttribute("aria-invalid", "true"); errEl.dataset.key = key; errEl.textContent = t(key); errEl.hidden = false; }
    else { input.removeAttribute("aria-invalid"); errEl.hidden = true; errEl.textContent = ""; delete errEl.dataset.key; }
  }
  function validate(){
    var msg = $("#f-msg"), contact = $("#f-contact"), consent = $("#f-consent"), first = null;
    var m = msg.value.trim() ? null : (state.mode === "question" ? "f.errMsg" : "f.errMsgV");
    setErr(msg, $("#f-msg-err"), m); if (m) first = first || msg;
    var c = contact.value.trim() ? null : "f.errContact";
    setErr(contact, $("#f-contact-err"), c); if (c) first = first || contact;
    var k = consent.checked ? null : "f.errConsent";
    setErr(consent, $("#f-consent-err"), k); if (k) first = first || consent;
    return first;
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg){
    var el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ el.classList.remove("show"); }, 2600);
  }

  /* ---------- Rotating seal: pick a font size so the text fills the circle without stretching the glyphs ---------- */
  function fitSeal(){
    var tp = $(".seal textPath"); if (!tp || !tp.getComputedTextLength) return;
    var text = tp.parentNode, target = 262;
    tp.removeAttribute("textLength"); text.style.fontSize = "10px";
    var len = 0; try { len = tp.getComputedTextLength(); } catch(e){}
    if (len > 0) text.style.fontSize = Math.max(7, Math.min(13.5, 10 * target / len)).toFixed(2) + "px";
    tp.setAttribute("textLength", "266"); tp.setAttribute("lengthAdjust", "spacing");
  }

  /* ---------- Set language ---------- */
  function setLang(lang, opts){
    opts = opts || {};
    if (LANGS.indexOf(lang) < 0) lang = "en";
    state.lang = lang;
    document.documentElement.lang = HTML_LANG[lang];
    applyStatic(); renderSteps(); renderResources(); renderForm(); updateLangButtons(); fitSeal();
    document.title = t("meta.title");
    document.documentElement.classList.remove("i18n-wait");
    if (opts.persist){
      store("pf-lang", lang);
      try { history.replaceState(null, "", "#" + lang); } catch(e){}
    }
    if (opts.announce) $("#live").textContent = t("a11y.lang");
    window.dispatchEvent(new CustomEvent("pf:lang", {detail: lang}));
  }
  function switchTo(lang){
    if (lang === state.lang) return;
    if (reduce){ setLang(lang, {persist:true, announce:true}); return; }
    document.body.classList.add("switching");
    setTimeout(function(){
      setLang(lang, {persist:true, announce:true});
      requestAnimationFrame(function(){ document.body.classList.remove("switching"); });
    }, 150);
  }

  /* ---------- Menu ---------- */
  var menuBtn = $(".menu-btn"), menu = $("#menu");
  function setMenu(open){
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function(e){
    var el = e.target.closest ? e.target : e.target.parentElement;
    var langBtn = el.closest(".lang button");
    if (langBtn){ switchTo(langBtn.getAttribute("data-lang")); return; }
    var sc = el.closest("[data-scroll]");
    if (sc && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button)) return;
    if (sc){
      e.preventDefault();
      var id = sc.getAttribute("data-scroll"), target = document.getElementById(id);
      setMenu(false);
      if (target){
        target.scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "start"});
        if (id !== "top"){ target.setAttribute("tabindex", "-1"); target.focus({preventScroll:true}); }
      }
      return;
    }
    if (el.closest(".menu-btn")){ setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); return; }
    var head = el.closest(".step-head");
    if (head){ toggleStep(Number(head.closest(".step").getAttribute("data-i"))); return; }
    var chip = el.closest(".chip[data-stage]");
    if (chip){ setStage(Number(chip.getAttribute("data-stage"))); return; }
    var f = el.closest(".chip[data-filter]");
    if (f){
      state.filter = f.getAttribute("data-filter");
      $$(".chip[data-filter]").forEach(function(c){ c.setAttribute("aria-pressed", String(c === f)); });
      renderResources(); return;
    }
    if (el.closest("[data-soon]")){ toast(t("res.toast")); return; }
    var mb = el.closest(".mode button");
    if (mb){
      state.mode = mb.getAttribute("data-mode");
      $("#ask").setAttribute("data-mode", state.mode);
      $$(".mode button").forEach(function(b){ b.setAttribute("aria-pressed", String(b === mb)); });
      setErr($("#f-msg"), $("#f-msg-err"), null);
      renderForm(); return;
    }
    if (el.closest("#f-again")){
      $("#ask").reset(); state.touched = {}; renderForm();
      $("#f-grade").value = gradeFor(state.stage);
      $("#f-success").hidden = true; $("#form-body").hidden = false; $("#f-msg").focus();
    }
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true"){ setMenu(false); menuBtn.focus(); } });
  $("#f-country").addEventListener("change", function(){ state.touched.country = true; });
  $("#f-reply").addEventListener("change", function(){ state.touched.reply = true; });
  $("#f-grade").addEventListener("change", function(){ state.touched.grade = true; });
  ["#f-msg","#f-contact","#f-consent"].forEach(function(s){
    $(s).addEventListener("input", function(){ var err = $(s + "-err"); if (!err.hidden) validate(); });
    $(s).addEventListener("change", function(){ var err = $(s + "-err"); if (!err.hidden) validate(); });
  });
  $("#ask").addEventListener("submit", function(e){
    e.preventDefault();
    var bad = validate();
    if (bad){ bad.focus(); return; }
    $("#form-body").hidden = true; $("#f-success").hidden = false; $("#f-ok-title").focus();
  });
  /* Pause control for everything that loops (WCAG 2.2.2), remembered per visitor */
  var still = load("pf-still") === "1", motionBtn = $(".motion-btn");
  function setStill(v){
    still = v; state.still = v;
    document.documentElement.classList.toggle("still", v);
    if (motionBtn) motionBtn.setAttribute("aria-pressed", String(v));
    $$("svg").forEach(function(g){ try { if (g.pauseAnimations && v !== g.animationsPaused()){ if (v) g.pauseAnimations(); else g.unpauseAnimations(); } } catch(e){} });
    window.dispatchEvent(new CustomEvent("pf:motion", {detail: v}));
  }
  if (motionBtn) motionBtn.addEventListener("click", function(){ setStill(!still); store("pf-still", still ? "1" : "0"); });
  window.addEventListener("scroll", onScroll, {passive:true});
  watchAnims();
  window.addEventListener("resize", function(){ placeThumbs(); onScroll(); if (innerWidth > 1240) setMenu(false); });
  window.addEventListener("hashchange", function(){
    var h = location.hash.slice(1).toLowerCase();
    if (LANGS.indexOf(h) > -1 && h !== state.lang) setLang(h, {persist:true});
  });

  /* ---------- Hero illustration: pointer parallax, reduced motion ---------- */
  (function(){
    var scene = $("#scene"), svg = scene && $("svg.scene", scene);
    if (!svg) return;
    if (reduce){
      try { svg.pauseAnimations(); svg.setCurrentTime(4.5); } catch(e){}
      return;
    }
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var layers = $$(".layer", svg), tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function tick(){
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      layers.forEach(function(l){ var d = Number(l.getAttribute("data-depth")) || 0; l.style.transform = "translate(" + (cx * d).toFixed(2) + "px," + (cy * d).toFixed(2) + "px)"; });
      raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(tick) : 0;
    }
    var hero = scene.closest(".hero") || scene;
    hero.addEventListener("pointermove", function(e){
      var r = scene.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener("pointerleave", function(){ tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
  })();

  var headIll = $("#res-head-ill");
  if (headIll && window.PF_ART) headIll.innerHTML = window.PF_ART.head;

  /* ---------- Init ---------- */
  var savedStage = Number(load("pf-stage"));
  if (savedStage >= 1 && savedStage <= 3){
    state.stage = savedStage; state.open = {};
    for (var i = 0; i < STEPS.length; i++) if (STEPS[i].stages.indexOf(savedStage) > -1){ state.open[i] = true; break; }
    $$(".chip[data-stage]").forEach(function(c){ c.setAttribute("aria-pressed", String(Number(c.getAttribute("data-stage")) === savedStage)); });
  }
  setLang(detect());
  if (state.stage) $("#f-grade").value = gradeFor(state.stage);
  if (still) setStill(true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ placeThumbs(); fitSeal(); });
  window.PF = {setLang: function(l){ setLang(l, {persist:true}); }, switchTo: switchTo, t: t, state: state};
})();
