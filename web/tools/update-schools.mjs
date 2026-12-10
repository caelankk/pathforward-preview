// Builds src/data/schools.json (the colleges in College match and Find your college type) from
//   src/data/school-list.json   our list: which colleges, Chinese names, need-based aid for international students, a few overrides
//   tools/scorecard-snapshot.json   official figures from the U.S. Department of Education College Scorecard
// Usage (from web/):
//   node tools/update-schools.mjs                          rebuild from the saved snapshot
//   SCORECARD_KEY=<key> node tools/update-schools.mjs --fetch   download fresh figures first (free key: https://api.data.gov/signup/)
// To add a college: add a line to school-list.json with its Scorecard "id" (UNITID), then run with --fetch.
import fs from "node:fs";

const LIST = JSON.parse(fs.readFileSync("src/data/school-list.json", "utf8"));
const SNAP_FILE = "tools/scorecard-snapshot.json";
let SNAP = fs.existsSync(SNAP_FILE) ? JSON.parse(fs.readFileSync(SNAP_FILE, "utf8")) : {};

const PCT = ["computer", "engineering", "engineering_technology", "mathematics", "physical_science", "biological", "business_marketing",
  "social_science", "psychology", "legal", "health", "visual_performing", "communication", "architecture", "english", "history",
  "philosophy_religious", "language", "humanities", "multidiscipline", "education", "public_administration_social_service", "resources"];
const FIELDS = ["id", "school.name", "school.city", "school.state", "school.locale", "school.ownership", "school.carnegie_basic", "school.school_url",
  "school.women_only", "latest.student.size", "latest.admissions.admission_rate.overall",
  "latest.admissions.sat_scores.25th_percentile.critical_reading", "latest.admissions.sat_scores.75th_percentile.critical_reading",
  "latest.admissions.sat_scores.25th_percentile.math", "latest.admissions.sat_scores.75th_percentile.math",
  "latest.admissions.act_scores.25th_percentile.cumulative", "latest.admissions.act_scores.75th_percentile.cumulative",
  "latest.cost.tuition.out_of_state", "latest.cost.tuition.in_state", "latest.cost.attendance.academic_year", "latest.admissions.test_requirements",
  "latest.student.demographics.student_faculty_ratio", "latest.student.demographics.race_ethnicity.non_resident_alien",
  "latest.completion.completion_rate_4yr_150nt", ...PCT.map(p => "latest.academics.program_percentage." + p)];

if (process.argv.includes("--fetch")) {
  const key = process.env.SCORECARD_KEY;
  if (!key) { console.error("Set SCORECARD_KEY (free key: https://api.data.gov/signup/)"); process.exit(1); }
  for (const s of LIST) {
    if (!s.id) continue;
    const u = new URL("https://api.data.gov/ed/collegescorecard/v1/schools.json");
    u.searchParams.set("api_key", key); u.searchParams.set("id", String(s.id)); u.searchParams.set("fields", FIELDS.join(","));
    const r = await fetch(u);
    if (!r.ok) { console.error(s.n, r.status); continue; }
    const j = await r.json();
    if (j.results?.[0]) SNAP[String(s.id)] = j.results[0]; else console.error("not found:", s.n, s.id);
  }
  fs.writeFileSync(SNAP_FILE, JSON.stringify(SNAP));
}

// Census regions, with Maryland, Delaware and Washington, D.C. counted with the Northeast as most students think of them
const REGION = {
  ne: "CT ME MA NH RI VT NJ NY PA MD DE DC",
  mw: "IL IN MI OH WI IA KS MN MO NE ND SD",
  s: "FL GA NC SC VA WV AL KY MS TN AR LA OK TX",
  w: "AZ CO ID MT NV NM UT WY AK CA HI OR WA"
};
const regionOf = st => Object.keys(REGION).find(k => REGION[k].split(" ").includes(st)) || "w";
// general climate: warm most of the year / mild / four seasons with cold winters
const WARM = "FL HI TX LA AZ GA AL MS SC".split(" ");
const MILD = "OR NC TN".split(" ");
const SOCAL = ["Los Angeles", "La Jolla", "San Diego", "Irvine", "Santa Barbara", "Pasadena", "Claremont", "Santa Monica"];
function climateOf(st, city) {
  if (WARM.includes(st)) return "warm";
  if (st === "CA") return SOCAL.includes(city) ? "warm" : "mild";
  if (st === "WA") return city === "Seattle" ? "mild" : "seasons";
  if (MILD.includes(st)) return "mild";
  return "seasons";
}
// general cost of living: high in the costliest states' cities and suburbs, low in college towns outside them
const HIGH = "CA NY MA DC WA NJ CT HI MD".split(" ");
const LOW = "MS AL KY KS NE IA IN OH MO AR OK TN SC WV ND SD".split(" ");
function livingOf(st, set) {
  if (HIGH.includes(st)) return set === "town" ? "mid" : "high";
  if (LOW.includes(st) || set === "town") return "low";
  return "mid";
}
// NCES locale codes: 11–12 city, 13 small city (counted as a college town), 21–23 suburb, 31–43 town or rural
const settingOf = loc => (loc === 11 || loc === 12 ? "city" : loc >= 21 && loc <= 23 ? "suburb" : "town");
const sizeOf = n => (n < 3000 ? "small" : n <= 10000 ? "mid" : "large");
// IPEDS: 1 required, 2 recommended, 3 neither required nor recommended, 5 considered but not required
const TESTS = { 1: "req", 2: "rec", 3: "none", 5: "opt" };
const r1 = x => (x == null ? null : Math.round(x));

const out = [];
for (const s of LIST) {
  const d = SNAP[String(s.id)];
  if (!d) { console.error("no figures for", s.n, "- run with --fetch"); continue; }
  const g = k => d[k] ?? null;
  const p = k => g("latest.academics.program_percentage." + k) || 0;
  const st = g("school.state"), city = s.city || g("school.city");
  const set = s.set || settingOf(g("school.locale"));
  const size = g("latest.student.size");
  const carnegie = g("school.carnegie_basic");
  const kind = s.kind || (carnegie === 21 ? "lac" : carnegie === 30 ? "art" : carnegie >= 1 && carnegie <= 14 ? "cc" : "uni");
  const ctl = g("school.ownership") === 1 ? "pub" : "pri";
  const coa = g("latest.cost.attendance.academic_year");
  const tOut = g("latest.cost.tuition.out_of_state"), tIn = g("latest.cost.tuition.in_state");
  // Cost for an international student = out-of-state tuition + living costs. A public college's average uses in-state
  // tuition, so living = average cost − in-state tuition. Colleges where many students live at home (community colleges,
  // city commuter colleges) report very low living costs, so living never counts below LIVING_MIN (more in costly areas).
  // "free": 1 in the list = the college charges no tuition (Berea).
  const LIVING_MIN = HIGH.includes(st) ? 17000 : 15000;
  const tuition = s.free ? 0 : tOut ?? tIn;
  const living = coa == null ? null : Math.max(coa - ((ctl === "pub" ? tIn : tOut) ?? 0), LIVING_MIN);
  const cost = coa == null ? null : (tuition ?? 0) + living;
  const satLo = g("latest.admissions.sat_scores.25th_percentile.critical_reading") + g("latest.admissions.sat_scores.25th_percentile.math");
  const satHi = g("latest.admissions.sat_scores.75th_percentile.critical_reading") + g("latest.admissions.sat_scores.75th_percentile.math");
  const hasSat = g("latest.admissions.sat_scores.25th_percentile.math") != null && g("latest.admissions.sat_scores.25th_percentile.critical_reading") != null;
  const actLo = g("latest.admissions.act_scores.25th_percentile.cumulative"), actHi = g("latest.admissions.act_scores.75th_percentile.cumulative");
  // share of bachelor's degrees by field, grouped like the quiz's field question
  const f = {
    stem: p("computer") + p("engineering") + p("engineering_technology") + p("mathematics") + p("physical_science") + p("biological"),
    bus: p("business_marketing"),
    soc: p("social_science") + p("psychology") + p("legal"),
    // ("humanities" in the Scorecard is CIP 24, mostly general studies, so it is left out)
    hum: p("english") + p("history") + p("philosophy_religious") + p("language"),
    art: p("visual_performing") + p("communication") + p("architecture"),
    health: p("health") + p("biological"),
    edu: p("education") + p("public_administration_social_service")
  };
  let url = s.url || g("school.school_url") || "";
  if (url && !/^https?:\/\//.test(url)) url = "https://" + url;
  url = url.replace(/^http:\/\//, "https://");
  if (url && !/\/$/.test(url) && !/\.[a-z]+$/.test(new URL(url).pathname)) url += "/";
  out.push({
    n: s.n, zh: s.zh, city, st, reg: regionOf(st), set, size, sz: size == null ? null : sizeOf(size), kind, ctl,
    women: g("school.women_only") === 1 ? 1 : 0, hbcu: s.hbcu ? 1 : 0, aid: s.aid ? 1 : 0, ...(s.free ? { free: 1 } : {}),
    rate: g("latest.admissions.admission_rate.overall") == null ? null : Math.round(g("latest.admissions.admission_rate.overall") * 1000) / 1000,
    sat: hasSat ? [satLo, satHi] : null, act: actLo != null && actHi != null ? [actLo, actHi] : null,
    tui: s.free ? 0 : tOut, cost: r1(cost), test: TESTS[g("latest.admissions.test_requirements")] || null,
    ratio: g("latest.student.demographics.student_faculty_ratio"),
    intl: g("latest.student.demographics.race_ethnicity.non_resident_alien") == null ? null : Math.round(g("latest.student.demographics.race_ethnicity.non_resident_alien") * 1000) / 10,
    grad: g("latest.completion.completion_rate_4yr_150nt") == null ? null : Math.round(g("latest.completion.completion_rate_4yr_150nt") * 100),
    f: Object.fromEntries(Object.entries(f).map(([k, v]) => [k, Math.round(v * 100)])),
    clim: climateOf(st, city), live: livingOf(st, set), url
  });
}
fs.writeFileSync("src/data/schools.json", "[\n" + out.map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
console.log("colleges written:", out.length);
