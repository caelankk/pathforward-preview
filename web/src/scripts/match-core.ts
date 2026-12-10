// Shared by College match and Find your college type: scores colleges against a student's preferences,
// gives a rough reach / match / safety estimate, and draws the results table. Runs only in the browser.

export type School = {
  n: string; zh: string; city: string; st: string; reg: string; set: string; size: number | null; sz: string | null;
  kind: string; ctl: string; women: number; hbcu: number; aid: number; rate: number | null;
  sat: [number, number] | null; act: [number, number] | null; tui: number | null; cost: number | null;
  test: string | null; ratio: number | null; intl: number | null; grad: number | null;
  f: Record<string, number>; clim: string; live: string; url: string; free?: number;
};

/** What the student told us. Every key is optional; null or "any" means no preference. */
export type Prefs = {
  gpa?: number | null; sat?: number | null; act?: number | null;
  field?: string | null; reg?: string | null; set?: string | null; sz?: string | null; kind?: string | null; ctl?: string | null;
  clim?: string | null; budget?: string | null; aid?: string | null; test?: string | null; live?: string | null;
  ratio?: string | null; intl?: string | null;
  /** weight multipliers (the quiz raises what the student says matters most) */
  w?: Partial<Record<Crit, number>>;
};

export type Crit = "field" | "reg" | "set" | "sz" | "kind" | "ctl" | "clim" | "budget" | "aid" | "test" | "live" | "ratio" | "intl";
export const CRITS: Crit[] = ["field", "budget", "aid", "reg", "set", "sz", "kind", "ctl", "clim", "test", "live", "ratio", "intl"];
const BASE_W: Record<Crit, number> = { field: 3, budget: 3, aid: 3, reg: 2, set: 2, sz: 2, kind: 2, ctl: 1, clim: 1, test: 1, live: 1, ratio: 1, intl: 1 };
export const BUDGET: Record<string, number> = { b20: 20000, b35: 35000, b50: 50000 };
const FIELD_FULL: Record<string, number> = { stem: 30, bus: 15, soc: 20, hum: 12, art: 12, health: 12, edu: 6 };

export type Hit = { c: Crit | "acad"; s: number };
export type Row = { s: School; pct: number; hits: Hit[]; chance: string | null };

const set = (v: string | null | undefined) => !!v && v !== "any";

/** How well one college meets one preference, 0–1 (null when we cannot tell). */
function fit(c: Crit, s: School, p: Prefs): number | null {
  const v = p[c] as string;
  switch (c) {
    case "field": { const share = s.f[v] ?? 0; return share <= 0 ? 0 : Math.min(1, share / (FIELD_FULL[v] || 15)); }
    case "reg": case "clim": return (s as any)[c] === v ? 1 : 0;
    case "ctl": return s.ctl === v ? 1 : 0;
    case "set": return s.set === v ? 1 : (s.set === "suburb" || v === "suburb") ? 0.4 : 0;
    case "sz": { if (!s.sz) return null; if (s.sz === v) return 1; return (s.sz === "mid" || v === "mid") ? 0.4 : 0; }
    case "kind": return v === "women" ? s.women : v === "hbcu" ? s.hbcu : v === "uni" ? (s.kind === "uni" ? 1 : 0) : s.kind === v ? 1 : 0;
    case "budget": {
      const max = BUDGET[v]; if (!max || s.cost == null) return null;
      if (s.cost <= max) return 1;
      if (p.aid === "need" && s.aid) return 0.6; // aid may close the gap
      return s.cost <= max * 1.25 ? 0.5 : s.cost <= max * 1.6 ? 0.2 : 0;
    }
    case "aid": return v === "need" ? (s.aid ? 1 : 0) : null; // we have no data on merit scholarships
    case "test": return s.test === "opt" || s.test === "none" ? 1 : s.test === "rec" ? 0.5 : s.test === "req" ? 0 : null;
    case "live": return s.live === "low" ? 1 : s.live === "mid" ? 0.5 : 0;
    case "ratio": return s.ratio == null ? null : s.ratio <= 10 ? 1 : s.ratio <= 15 ? 0.5 : 0;
    case "intl": return s.intl == null ? null : s.intl >= 10 ? 1 : s.intl >= 5 ? 0.5 : 0;
  }
}

/** Rough reach / match / safety from GPA and SAT or ACT against the college's middle 50% and admission rate. */
export function chance(s: School, p: Prefs): string | null {
  const gpa = p.gpa ?? null, hasScore = !!(p.sat && s.sat) || !!(p.act && s.act);
  if (s.kind === "cc") return gpa != null || p.sat || p.act ? "open" : null;
  if (gpa == null && !hasScore) return null;
  const rate = s.rate;
  let pos: number | null = null;
  if (p.sat && s.sat) pos = p.sat < s.sat[0] ? -1 : p.sat > s.sat[1] ? 1 : 0;
  else if (p.act && s.act) pos = p.act < s.act[0] ? -1 : p.act > s.act[1] ? 1 : 0;
  if (rate != null && rate < 0.15) return "reach"; // very selective colleges are a reach for everyone
  if (pos === -1) return "reach";
  if (gpa != null && gpa < 3.0 && (rate == null || rate < 0.6)) return "reach";
  if (pos === null) {
    if (rate == null) return null;
    if (gpa! >= 3.8 && rate >= 0.6) return "safety";
    if (rate < 0.3 || (gpa! < 3.5 && rate < 0.5)) return "reach";
    return "match";
  }
  if (pos === 1 && rate != null && rate >= 0.4 && (gpa == null || gpa >= 3.5)) return "safety";
  if (gpa != null && gpa < 3.4 && rate != null && rate < 0.4) return "reach";
  return "match";
}

export function activeCrits(p: Prefs): Crit[] {
  return CRITS.filter(c => set(p[c] as string) && !(c === "aid" && p.aid !== "need"));
}

const ACAD: Record<string, number> = { match: 1, safety: 0.85, open: 0.85 };

export function score(list: School[], p: Prefs): Row[] {
  const crits = activeCrits(p);
  return list.map(s => {
    let got = 0, max = 0; const hits: Hit[] = [];
    for (const c of crits) {
      const f = fit(c, s, p); if (f == null) continue;
      const w = BASE_W[c] * (p.w?.[c] ?? 1);
      got += w * f; max += w; hits.push({ c, s: f });
    }
    // Grades count toward the fit too (the packet asks to rank by GPA and test scores as well as answers).
    const ch = chance(s, p);
    if (ch) {
      const f = ACAD[ch] ?? (s.rate != null && s.rate < 0.15 ? 0.25 : 0.5);
      got += 2 * f; max += 2; hits.push({ c: "acad", s: f });
    }
    return { s, pct: max ? Math.round((got / max) * 100) : 0, hits, chance: ch };
  });
}

export function sortRows(rows: Row[], by: string, idx: Map<School, number>, p: Prefs = {}, lang = "en"): Row[] {
  const n = (x: number | null, dflt: number) => (x == null ? dflt : x);
  const cheap = set(p.budget) ? (a: Row, b: Row) => n(a.s.cost, 1e9) - n(b.s.cost, 1e9) : () => 0;
  const zh = lang === "zh";
  const cmp: Record<string, (a: Row, b: Row) => number> = {
    match: (a, b) => b.pct - a.pct || cheap(a, b) || idx.get(a.s)! - idx.get(b.s)!,
    cost: (a, b) => n(a.s.cost, 1e9) - n(b.s.cost, 1e9),
    rate: (a, b) => n(b.s.rate, -1) - n(a.s.rate, -1),
    name: (a, b) => zh ? a.s.zh.localeCompare(b.s.zh, "zh-Hans-CN-u-co-pinyin") : a.s.n.localeCompare(b.s.n)
  };
  return rows.slice().sort(cmp[by] || cmp.match);
}

/** Preferences as URL search params, so the quiz can open College match with the same answers. */
export function toQuery(p: Prefs): string {
  const q = new URLSearchParams();
  for (const k of ["gpa", "sat", "act", ...CRITS] as const) { const v = (p as any)[k]; if (v != null && v !== "" && v !== "any") q.set(k, String(v)); }
  const w = Object.entries(p.w || {}).filter(([, x]) => x && x !== 1).map(([k, x]) => k + ":" + x).join(",");
  if (w) q.set("w", w);
  return q.toString();
}
export function fromQuery(search: string): Prefs {
  const q = new URLSearchParams(search), p: Prefs = {};
  for (const k of ["gpa", "sat", "act"] as const) { const raw = (q.get(k) || "").trim(), v = Number(raw); if (raw && isFinite(v)) p[k] = v; }
  for (const k of CRITS) { const v = q.get(k); if (v) (p as any)[k] = v; }
  const w: Partial<Record<Crit, number>> = {};
  for (const part of (q.get("w") || "").split(",")) {
    const [k, x] = part.split(":"), v = Number(x);
    if ((CRITS as string[]).includes(k) && isFinite(v) && v > 0 && v <= 5) w[k as Crit] = v;
  }
  if (Object.keys(w).length) p.w = w;
  return p;
}

// ---- drawing ----
export const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
type T = (k: string, v?: Record<string, string | number>) => string;
const ext = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';
const ICON: Record<string, string> = {
  yes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  part: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
  no: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>'
};

export function money(x: number | null, lang: string): string {
  if (x == null) return "—";
  const k = Math.round(x / 1000);
  return "$" + (lang === "en" || lang === "vi" ? k + "k" : k.toLocaleString("en-US") + "k");
}
const pctTxt = (x: number | null) => (x == null ? "—" : Math.round(x * 100) + "%");

function typeLabel(s: School, t: T): string {
  const k = s.kind === "uni" ? (s.sz === "large" ? "cm.k.unil" : "cm.k.uni") : "cm.k." + s.kind;
  const extra = [s.women ? t("cm.k.women") : "", s.hbcu ? t("cm.k.hbcu") : ""].filter(Boolean);
  return [t(k), t("cm." + s.ctl), ...extra].join(" · ");
}

function reasons(r: Row, p: Prefs, t: T): string {
  const s = r.s;
  const li = (state: string, txt: string) => `<li class="r-${state}">${ICON[state]}<span><span class="sr">${esc(t("cm.sr." + state))} </span>${esc(txt)}</span></li>`;
  const out: string[] = [];
  for (const h of r.hits) {
    const state = h.s >= 0.99 ? "yes" : h.s > 0 ? "part" : "no";
    const v = (p as any)[h.c] as string;
    let txt = "";
    switch (h.c) {
      case "acad": txt = t("cm.r.acad." + (r.chance === "reach" && s.rate != null && s.rate < 0.15 ? "top" : r.chance)); break;
      case "field": txt = t("cm.r.field", { x: t("cm.f." + v), n: s.f[v] ?? 0 }); break;
      case "budget": txt = s.cost != null && s.cost <= BUDGET[v] ? t("cm.r.budgetOk") : h.s > 0.5 ? t("cm.r.budgetAid") : t("cm.r.budgetNo"); break;
      case "aid": txt = s.aid ? t("cm.r.aidYes") : t("cm.r.aidNo"); break;
      case "test": txt = t("cm.r.test." + (s.test || "unk")); break;
      case "kind": txt = t("cm.r.kind", { x: t("cm.kind." + v) }); break;
      case "ratio": txt = t("cm.r.ratio", { n: s.ratio ?? "—" }); break;
      case "intl": txt = t("cm.r.intl", { n: s.intl ?? "—" }); break;
      case "live": txt = t("cm.r.live." + s.live); break;
      default: txt = t("cm." + h.c + "." + v); break;
    }
    out.push(li(state, txt));
  }
  return out.length ? `<ul class="cm-why" aria-label="${esc(t("cm.why"))}">${out.join("")}</ul>` : "";
}

function details(r: Row, p: Prefs, t: T, lang: string): string {
  const s = r.s;
  const tops = Object.entries(s.f).filter(([k]) => k !== "health" || !s.f.stem || s.f.health > s.f.stem / 2)
    .sort((a, b) => b[1] - a[1]).filter(([, v]) => v >= 8).slice(0, 3).map(([k, v]) => t("cm.f." + k) + " " + v + "%");
  const dl = (k: string, v: string, wide = false) => `<div${wide ? ' class="cm-wide"' : ""}><dt>${esc(t(k))}</dt><dd>${v}</dd></div>`;
  const items = [
    dl("cm.d.tuition", esc(money(s.tui, lang))),
    dl("cm.d.size", s.size == null ? "—" : esc(s.size.toLocaleString("en-US"))),
    dl("cm.d.ratio", s.ratio == null ? "—" : esc(s.ratio + " : 1")),
    dl("cm.d.intl", s.intl == null ? "—" : esc(s.intl + "%")),
    dl("cm.d.grad", s.grad == null ? "—" : esc(s.grad + "%")),
    dl("cm.d.act", s.act ? esc(s.act[0] + "–" + s.act[1]) : "—"),
    dl("cm.d.test", esc(t("cm.test." + (s.test || "unk")))),
    dl("cm.d.climate", esc(t("cm.clim." + s.clim))),
    dl("cm.d.fields", tops.length ? esc(tops.join(" · ")) : "—", true)
  ];
  const notes: string[] = [];
  if (p.aid === "need" && !s.aid) notes.push(t("cm.n.aidCheck"));
  if (p.aid === "merit") notes.push(t("cm.n.merit"));
  if (s.kind === "cc") notes.push(t("cm.n.cc"));
  if (s.free) notes.push(t("cm.n.free"));
  return `<dl class="cm-dl">${items.join("")}</dl>` + notes.map(x => `<p class="cm-note-s">${esc(x)}</p>`).join("");
}

/** The ranked table: one row per college, with an expandable details panel. */
export function renderTable(rows: Row[], p: Prefs, t: T, lang: string, showMatch: boolean): string {
  const zh = lang === "zh";
  const head = `<thead><tr><th scope="col">${esc(t("cm.th.college"))}</th><th scope="col">${esc(t("cm.th.cost"))}</th><th scope="col">${esc(t("cm.th.rate"))}</th><th scope="col">${esc(t("cm.th.sat"))}</th><th scope="col">${esc(t("cm.th.chance"))}</th>${showMatch ? `<th scope="col">${esc(t("cm.th.match"))}</th>` : ""}</tr></thead>`;
  const body = rows.map((r, i) => {
    const s = r.s, id = "cm-d-" + i;
    // the arrow stays on the same line as the last word of the name
    const chev = '<i class="cm-chev" aria-hidden="true"></i>';
    const tail = (x: string) => { const i = x.lastIndexOf(" "); return esc(x.slice(0, i + 1)) + `<span class="cm-nw">${esc(x.slice(i + 1))}${chev}</span>`; };
    const name = zh ? `${tail(s.zh)}<span class="alt" lang="en">${esc(s.n)}</span>` : `<span lang="en">${tail(s.n)}</span>`;
    const ch = r.chance ? `<span class="cm-ch ch-${r.chance}">${esc(t("cm.ch." + r.chance))}</span>` : `<span class="cm-dim">—</span>`;
    const bar = showMatch ? `<td data-l="${esc(t("cm.th.match"))}"><span class="cm-pct"><span class="cm-bar" aria-hidden="true"><i style="width:${r.pct}%"></i></span><b>${r.pct}%</b></span></td>` : "";
    return `<tbody class="cm-row"><tr>
      <th scope="row" class="cm-name"><button type="button" class="cm-open" aria-expanded="false" aria-controls="${id}"><span class="cm-n">${name}</span><span class="cm-meta"><span translate="no">${esc(s.city)}, ${esc(s.st)}</span> · ${esc(typeLabel(s, t))}</span></button></th>
      <td data-l="${esc(t("cm.th.cost"))}">${esc(money(s.cost, lang))}</td>
      <td data-l="${esc(t("cm.th.rate"))}">${esc(pctTxt(s.rate))}</td>
      <td data-l="${esc(t("cm.th.sat"))}">${s.sat ? esc(s.sat[0] + "–" + s.sat[1]) : `<span class="cm-dim">—</span>`}</td>
      <td data-l="${esc(t("cm.th.chance"))}">${ch}</td>${bar}
    </tr><tr class="cm-more-row" id="${id}" hidden><td colspan="${showMatch ? 6 : 5}"><div class="cm-detail">
      ${reasons(r, p, t)}${details(r, p, t, lang)}
      <a class="m-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(t("cm.visit"))}<span class="sr"> · ${esc(zh ? s.zh : s.n)}</span>${ext}</a>
    </div></td></tr></tbody>`;
  }).join("");
  return `<div class="cm-cq"><div class="cm-tablewrap"><table class="cm-table">${head}${body}</table></div></div>`;
}

/** Opens and closes a row's details (call once on the element that holds the table). */
export function wireTable(root: HTMLElement) {
  // after the list is redrawn (Show more), reopen the rows that were open
  new MutationObserver(() => {
    const open = (root as any)._open as Set<string> | undefined; if (!open?.size) return;
    root.querySelectorAll<HTMLButtonElement>(".cm-open").forEach(b => {
      if (b.getAttribute("aria-expanded") === "true" || !open.has(b.querySelector(".cm-n")?.textContent || "")) return;
      b.setAttribute("aria-expanded", "true"); const panel = document.getElementById(b.getAttribute("aria-controls")!); if (panel) panel.hidden = false;
      b.closest(".cm-row")?.classList.add("open");
    });
  }).observe(root, { childList: true });
  root.addEventListener("click", e => {
    const b = (e.target as HTMLElement).closest(".cm-open") as HTMLButtonElement | null;
    if (!b) return;
    const panel = document.getElementById(b.getAttribute("aria-controls")!);
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(open));
    if (panel) panel.hidden = !open;
    b.closest(".cm-row")?.classList.toggle("open", open);
    const set = ((root as any)._open ??= new Set<string>()) as Set<string>, name = b.querySelector(".cm-n")?.textContent || "";
    if (open) set.add(name); else set.delete(name);
  });
}
