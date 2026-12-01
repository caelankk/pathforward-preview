/* Starting quiz (first visit) → college match (middle) → survey (end), plus the privacy note.
   Nothing here is sent anywhere: the starting answers stay in this browser so the survey can compare. */
(function(){
  var PF = window.PF; if (!PF) return;
  var t = PF.t, state = PF.state;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  var PRE_KEY = "pf-quiz-pre";
  function loadPre(){ try { return JSON.parse(localStorage.getItem(PRE_KEY) || "null"); } catch(e){ return null; } }
  function savePre(v){ try { localStorage.setItem(PRE_KEY, JSON.stringify(v)); } catch(e){} }
  function clearPre(){ try { localStorage.removeItem(PRE_KEY); } catch(e){} }
  function show(el, on){ el.hidden = !on; }
  var I = {
    tick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    cross:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M17 7 7 17M7 7l10 10"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>'
  };
  function score(ans){ var n = 0; QUIZ.forEach(function(q, i){ if (ans && ans[i] === q.a) n++; }); return n; }
  function scaleHTML(id, lo, hi, value, attr){
    return [1,2,3,4,5].map(function(n){
      var label = n === 1 ? n + " – " + t(lo) : n === 5 ? n + " – " + t(hi) : String(n);
      return '<button type="button" ' + attr + '="' + n + '" aria-pressed="' + (value === n) + '" aria-label="' + esc(label) + '">' + n + '</button>';
    }).join("") + '<div class="scale-ends" aria-hidden="true"><span>' + esc(t(lo)) + '</span><span>' + esc(t(hi)) + '</span></div>';
  }

  /* ---------- Quiz: five knowledge questions, then a 1–5 self-rating ---------- */
  function Quiz(root, prefix, onDone){
    var q = {i:0, ans:[], conf:null}, busy = false, active = false;
    var total = QUIZ.length + 1;
    function render(focus){
      var n = q.i + 1, html = '<div class="q-top"><p class="q-prog">' + esc(t("quiz.progress", {n:n, total:total})) + '</p>' +
        (q.i > 0 ? '<button type="button" class="q-back" data-back>' + I.back + esc(t("quiz.back")) + '</button>' : '') + '</div>' +
        '<div class="q-bar" aria-hidden="true"><i style="--p:' + (q.i / total * 100).toFixed(1) + '%"></i></div>';
      if (q.i < QUIZ.length){
        var Q = QUIZ[q.i], L = Q[state.lang] || Q.en;
        var opts = L.o.map(function(o, k){ return [k, o]; }).concat([[-1, t("quiz.unsure")]]);
        html += '<p class="q-text" id="' + prefix + '-q" tabindex="-1">' + esc(L.q) + '</p>' +
          '<ul class="q-opts" aria-labelledby="' + prefix + '-q">' + opts.map(function(o){
            var unsure = o[0] < 0;
            return '<li><button type="button" class="q-opt' + (unsure ? ' unsure' : '') + '" data-a="' + o[0] + '" aria-pressed="' + (q.ans[q.i] === o[0]) + '">' +
              '<span class="k" aria-hidden="true">' + (unsure ? "?" : String.fromCharCode(65 + o[0])) + '</span><span>' + esc(o[1]) + '</span></button></li>';
          }).join("") + '</ul>';
      } else {
        html += '<p class="q-text" id="' + prefix + '-q" tabindex="-1">' + esc(t("quiz.conf")) + '</p>' +
          '<div class="scale q-scale" role="group" aria-labelledby="' + prefix + '-q">' + scaleHTML(prefix, "quiz.confLo", "quiz.confHi", q.conf, "data-c") + '</div>';
      }
      root.innerHTML = html;
      if (focus){ var h = $(".q-text", root); if (h) h.focus({preventScroll:true}); }
    }
    function next(){ busy = false; q.i++; render(true); }
    root.addEventListener("click", function(e){
      var el = e.target.closest ? e.target : e.target.parentElement;
      if (busy) return;
      var b = el.closest("[data-back]");
      if (b){ if (q.i > 0){ q.i--; render(true); } return; }
      var o = el.closest(".q-opt");
      if (o){
        q.ans[q.i] = Number(o.getAttribute("data-a"));
        $$(".q-opt", root).forEach(function(x){ x.setAttribute("aria-pressed", String(x === o)); });
        busy = true; setTimeout(next, reduce ? 0 : 220); return;
      }
      var c = el.closest("[data-c]");
      if (c){
        q.conf = Number(c.getAttribute("data-c"));
        $$("[data-c]", root).forEach(function(x){ x.setAttribute("aria-pressed", String(x === c)); });
        busy = true;
        setTimeout(function(){ busy = false; active = false; onDone({ans:q.ans.slice(0, QUIZ.length), conf:q.conf}); }, reduce ? 0 : 220);
      }
    });
    window.addEventListener("pf:lang", function(){ if (active) render(false); });
    return {
      start: function(){ q = {i:0, ans:[], conf:null}; busy = false; active = true; render(true); }
    };
  }

  /* ---------- Privacy note ---------- */
  var pv = $("#pv-dlg");
  function openDlg(d){ if (d.showModal){ if (!d.open) d.showModal(); } else d.setAttribute("open", ""); }
  function closeDlg(d){ if (d.close) d.close(); else d.removeAttribute("open"); }
  document.addEventListener("click", function(e){
    var el = e.target.closest ? e.target : e.target.parentElement;
    if (el.closest("[data-privacy]")){ $("#pv-cleared").textContent = ""; openDlg(pv); return; }
    if (el.closest("[data-close]")){ closeDlg(el.closest("dialog")); }
  });
  pv.addEventListener("click", function(e){ if (e.target === pv) closeDlg(pv); });
  $("#pv-clear").addEventListener("click", function(){ clearPre(); $("#pv-cleared").textContent = t("pv.cleared"); refreshSurveyIntro(); });

  /* ---------- Starting quiz (first visit only, always skippable) ---------- */
  var pre = $("#pre-dlg"), preDone = false;
  var preQuiz = Quiz($("#pre-quiz"), "pq", function(res){
    preDone = true;
    savePre({s:"done", a:res.ans, c:res.conf});
    show($("#pre-quiz"), false); show($("#pre-done"), true);
    $("#pre-done-title").focus();
    refreshSurveyIntro();
  });
  function openPre(){
    preDone = false;
    show($("#pre-intro"), true); show($("#pre-quiz"), false); show($("#pre-done"), false);
    openDlg(pre);
  }
  function skipPre(){ if (!preDone && !loadPre()) savePre({s:"skip"}); refreshSurveyIntro(); }
  $("#pre-start").addEventListener("click", function(){ show($("#pre-intro"), false); show($("#pre-quiz"), true); preQuiz.start(); });
  $("#pre-skip").addEventListener("click", function(){ skipPre(); closeDlg(pre); });
  $("#pre-go").addEventListener("click", function(){ closeDlg(pre); });
  pre.addEventListener("cancel", skipPre);

  /* ---------- College match ---------- */
  var KEYS = ["field","region","size","setting","aid"];
  var M = {field:null, region:null, size:null, setting:null, aid:null}, shown = 6;
  var S = SCHOOLS.map(function(r, i){ return {i:i, name:r[0], zh:r[1], place:r[2], region:r[3], size:r[4], setting:r[5], kind:r[6], control:r[7], fields:r[8].split(" "), aid:!!r[9], url:r[10]}; });
  function renderMatch(){
    var list = $("#m-list"), answered = KEYS.some(function(k){ return M[k] !== null; });
    $("#m-reset").hidden = !answered; $("#m-ask").hidden = true;
    if (!answered){
      list.innerHTML = '<p class="m-empty">' + esc(t("m.empty")) + '</p>';
      $("#m-count").textContent = ""; return;
    }
    var real = function(k){ return M[k] && M[k] !== "any"; };
    var crit = ["field","region","size","setting"].filter(real).length + (M.aid === "yes" ? 1 : 0);
    var rows = S.map(function(s){
      var sc = 0, why = [];
      if (real("field") && s.fields.indexOf(M.field) > -1){ sc += 3; var fx = t("m." + M.field); if (state.lang !== "zh") fx = fx.charAt(0).toLowerCase() + fx.slice(1); why.push(["", t("m.knownFor", {x:fx})]); }
      if (real("region") && s.region === M.region){ sc += 4; why.push(["", t("m." + M.region)]); }
      if (real("size") && s.size === M.size){ sc += 2; why.push(["", t("m." + M.size)]); }
      if (real("setting") && s.setting === M.setting){ sc += 2; why.push(["", t("m." + M.setting)]); }
      if (M.aid === "yes" && s.aid) sc += 3;
      if (s.aid && M.aid !== "no") why.push(["aid", t("m.aid")]);
      return {s:s, sc:sc, why:why};
    }).filter(function(r){ return crit === 0 || r.sc > 0; })
      .sort(function(a, b){ return b.sc - a.sc || a.s.i - b.s.i; });
    $("#m-count").textContent = t("m.count", {n:rows.length, total:S.length});
    if (!rows.length){ list.innerHTML = '<p class="m-empty">' + esc(t("m.none")) + '</p>'; return; }
    var zh = state.lang === "zh";
    $("#m-ask").hidden = false;
    list.innerHTML = '<ul class="m-list">' + rows.slice(0, shown).map(function(r){
      var s = r.s;
      var title = zh ? esc(s.zh) + '<span class="alt" lang="en">' + esc(s.name) + '</span>' : '<span lang="en">' + esc(s.name) + '</span>';
      var meta = '<span translate="no">' + esc(s.place) + '</span> · ' + esc(t("m." + s.region)) + ' · ' + esc(t("m." + s.control)) + ' · ' + esc(t("m.k." + s.kind));
      var why = r.why.length ? '<ul class="m-why" aria-label="' + esc(t("m.why")) + '">' + r.why.map(function(w){ return '<li' + (w[0] ? ' class="' + w[0] + '"' : '') + '>' + I.tick + esc(w[1]) + '</li>'; }).join("") + '</ul>' : '';
      var aidCheck = !s.aid && (M.aid === "yes" || M.aid === "unsure") ? '<p class="m-aidcheck">' + esc(t("m.aidCheck")) + '</p>' : '';
      return '<li class="m-card"><h4>' + title + '</h4>' +
        '<a class="m-link" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t("m.visit")) + '<span class="sr"> · ' + esc(zh ? s.zh : s.name) + '</span>' + I.ext + '</a>' +
        '<p class="m-meta">' + meta + '</p>' + why + aidCheck + '</li>';
    }).join("") + '</ul>' + (rows.length > shown ? '<button class="btn btn-ghost btn-sm m-more" type="button" id="m-more">' + esc(t("m.more")) + '</button>' : '');
  }
  $("#m-form").addEventListener("click", function(e){
    var el = e.target.closest ? e.target : e.target.parentElement;
    var chip = el.closest(".m-q .chip");
    if (chip){
      var fs = chip.closest(".m-q"), k = fs.getAttribute("data-q"), v = chip.getAttribute("data-v");
      M[k] = M[k] === v ? null : v;
      $$(".chip", fs).forEach(function(c){ c.setAttribute("aria-pressed", String(c.getAttribute("data-v") === M[k])); });
      shown = 6; renderMatch(); return;
    }
    if (el.closest("#m-reset")){
      KEYS.forEach(function(k){ M[k] = null; });
      $$(".m-q .chip").forEach(function(c){ c.setAttribute("aria-pressed", "false"); });
      shown = 6; renderMatch();
      var first = $(".m-q .chip"); if (first) first.focus();
    }
  });
  $("#m-list").addEventListener("click", function(e){
    var el = e.target.closest ? e.target : e.target.parentElement;
    if (el.closest("#m-more")){
      var before = $$(".m-card").length;
      shown += 6; renderMatch();
      var card = $$(".m-card")[before]; if (card){ var a = $(".m-link", card); if (a) a.focus({preventScroll:true}); }
    }
  });

  /* ---------- Survey ---------- */
  var post = null, useful = null;
  function refreshSurveyIntro(){ var p = loadPre(); $("#sv-skipped").hidden = !!(p && p.s === "done"); }
  var svQuiz = Quiz($("#sv-quiz"), "sq", function(res){
    post = res;
    show($("#sv-quiz"), false); show($("#sv-form"), true);
    renderResults();
    var h = $("#sv-res-h"); if (h) h.focus({preventScroll:true});
    var card = $("#sv-card"), r = card.getBoundingClientRect();
    if (r.top < 0) card.scrollIntoView({behavior: reduce ? "auto" : "smooth", block:"start"});
  });
  function renderResults(){
    if (!post) return;
    var p = loadPre(), has = p && p.s === "done" && p.a, n = QUIZ.length;
    function card(cls, label, ans, conf){
      return '<div class="' + cls + '"><dt>' + esc(label) + '</dt><dd>' + score(ans) + '/' + n +
        '<small>' + esc(t("sv.conf")) + t("sep") + (conf || "–") + '/5</small></dd></div>';
    }
    var html = '<h3 class="sv-res-h" id="sv-res-h" tabindex="-1">' + esc(t("sv.results")) + '</h3>' +
      '<dl class="sv-score">' + (has ? card("", t("sv.before"), p.a, p.c) : '') + card("now", t("sv.now"), post.ans, post.conf) + '</dl>' +
      '<p class="sr">' + esc(t("sv.score", {n:score(post.ans), total:n})) + '</p>' +
      '<ol class="sv-review" aria-label="' + esc(t("sv.answers")) + '">' + QUIZ.map(function(Q, i){
        var L = Q[state.lang] || Q.en, ok = post.ans[i] === Q.a;
        return '<li><span class="mk ' + (ok ? 'y' : 'n') + '">' + (ok ? I.tick : I.cross) + '<span class="sr">' + esc(t(ok ? "sv.right" : "sv.wrong")) + '</span></span>' +
          '<p>' + esc(L.q) + '</p><p class="a">' + esc(t("sv.answer", {a:L.o[Q.a]})) + '</p></li>';
      }).join("") + '</ol>';
    $("#sv-results").innerHTML = html;
  }
  function renderUseful(){ var g = $("#sv-useful"); g.innerHTML = scaleHTML("sv", "sv.usefulLo", "sv.usefulHi", useful, "data-u"); }
  $("#sv-useful").addEventListener("click", function(e){
    var b = (e.target.closest ? e.target : e.target.parentElement).closest("[data-u]"); if (!b) return;
    useful = useful === Number(b.getAttribute("data-u")) ? null : Number(b.getAttribute("data-u"));
    $$("[data-u]").forEach(function(x){ x.setAttribute("aria-pressed", String(Number(x.getAttribute("data-u")) === useful)); });
  });
  $("#sv-start").addEventListener("click", function(){ show($("#sv-intro"), false); show($("#sv-quiz"), true); svQuiz.start(); });
  $("#sv-form").addEventListener("submit", function(e){
    e.preventDefault();
    show($("#sv-form"), false); show($("#sv-ok"), true);
    $("#sv-ok-title").focus({preventScroll:true});
    var card = $("#sv-card"), r = card.getBoundingClientRect();
    if (r.top < 0 || r.top > innerHeight * 0.6) card.scrollIntoView({behavior: reduce ? "auto" : "smooth", block:"start"});
  });

  window.addEventListener("pf:lang", function(){ renderMatch(); renderUseful(); if (!$("#sv-form").hidden) renderResults(); });

  /* ---------- Init ---------- */
  renderMatch(); renderUseful(); refreshSurveyIntro();
  if (!loadPre()) setTimeout(openPre, 700);
  PF.openQuiz = openPre;
})();
