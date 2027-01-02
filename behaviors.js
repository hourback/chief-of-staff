// Copyright (c) 2026-2027 Ali J. Nabavi. All rights reserved. See LICENSE.
// Behaviors: the Tally Ledger app, rebuilt as a part of Chief of Staff (step 3 of issue #13).
// The logic is Tally Ledger's own, moved over unchanged: same saved data (localStorage key
// "tally-ledger-v1", data version 4), same versioning + safety copies, same cloud backup (Supabase).
// Differences: it draws inside the Behaviors tab (#v-beh) with its own Log / Insights / Manage switch;
// element ids start with "b-" and its events stay inside #v-beh so they never clash with the rest of the app;
// a new device starts empty (no example data) and nothing is written until you change something;
// it re-reads storage when shown, so the old Tally Ledger app and this tab can't overwrite each other.
window.Behaviors = (() => {
"use strict";
const KEY = "tally-ledger-v1";
let root = null, hooks = { toast: () => {}, appData: () => ({}), appImport: () => "", appSig: () => "", onCloud: () => {}, appReplace: () => {}, appEmpty: () => true, onSync: () => {} };
const $ = s => root.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- dates (local calendar days as YYYY-MM-DD) ----------
const pad = n => String(n).padStart(2, "0");
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
const todayKey = () => keyOf(new Date());
const daysBetween = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 864e5);
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmtDay = k => { const d = parseKey(k); return `${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`; };

// ---------- storage ----------
let state;
let memoryOnly = false;
// Data versions. v1: yes/no behaviors only. v2: behaviors may have kind "count", entries may carry n (count, default 1).
// v3: behaviors may carry w = [{from: "YYYY-MM-DD", pts}] (points per done/slip, effective from that day; default 1).
// To change the stored shape: bump DATA_V, add a step to MIGRATE. Old data is copied aside before migrating.
// v4: focuses = [{id, start, end (last day, or null while running), behaviors: [ids]}].
// v5: focuses may carry why, goal ({hits, of} | {days}), on ([weekdays]), met (goal reached when ended), endReason;
//     parked = [{id, text, at}] (ideas waiting until the current focus is done).
//     A focus with mode "boost" holds ONE behavior, the focus behavior: every behavior counts as usual and the focus
//     behavior's points are multiplied by xs ([{from, x}], dated like points). Focuses without a mode are from before
//     (only their behaviors count on their days) and keep that rule, so past days never change.
// v6: dayTypes = [{id, name, days: [weekdays 0-6], archived?}] (user-named kinds of days, e.g. "Work day"); dayOv = {"YYYY-MM-DD": typeId}
//     (one date changed by hand); na = {"behaviorId|YYYY-MM-DD": true} ("doesn't apply today"). Behaviors and focuses may carry
//     types: [typeIds] (applies only on those days; missing = every day). Running focuses never share a day.
const DATA_V = 6;
const MIGRATE = { 1: s => s /* v2 only adds optional fields */, 2: s => s /* v3 only adds optional weights */, 3: s => ({ ...s, focuses: [] }), 4: s => ({ ...s, parked: [] }), 5: s => ({ ...s, dayTypes: [], dayOv: {}, na: {} }) };
let tooNew = false; // data written by a newer app version: never overwrite it
function migrate(s) {
  if ((s.v || 1) > DATA_V) { tooNew = true; return s; }
  if ((s.v || 1) < DATA_V) try { localStorage.setItem(KEY + "-before-v" + DATA_V, JSON.stringify(s)); } catch (e) {}
  for (let v = s.v || 1; v < DATA_V; v++) { s = MIGRATE[v](s); s.v = v + 1; }
  return s;
}
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return migrate(JSON.parse(raw)); } catch (e) { memoryOnly = true; }
  return null;
}
function save() {
  if (tooNew) return; // a warning shows at the top of the Behaviors tab
  try { localStorage.setItem(KEY, JSON.stringify(state)); memoryOnly = false; }
  catch (e) { memoryOnly = true; }
  if (typeof changed === "function") changed();
}
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

const fresh = () => ({ v: DATA_V, example: false, behaviors: [], entries: [], focuses: [], parked: [], dayTypes: [], dayOv: {}, na: {} });
const fillB = () => { if (tooNew) return; state.focuses = state.focuses || []; state.parked = state.parked || []; state.dayTypes = state.dayTypes || []; state.dayOv = state.dayOv || {}; state.na = state.na || {}; };
let hadData = false;
state = load(); hadData = !!state; state = state || fresh();
fillB();

// ---------- derived data ----------
let index; // "behaviorId|date" -> entry
function reindex() { index = new Map(); for (const e of state.entries) index.set(e.b + "|" + e.d, e); }
reindex();
const has = (b, d) => index.has(b + "|" + d);
const countOf = (b, d) => { const e = index.get(b + "|" + d); return e ? (e.n || 1) : 0; };
const isCount = b => b.kind === "count";
// ---------- points (raw score) ----------
// A weight change applies from the day it's made; earlier days keep the weight they had.
const ptsOn = (b, d) => { let p = 1; for (const x of b.w || []) if (x.from <= d) p = x.pts; return p; };
function setWeight(b, pts) {
  const t = todayKey(); if (ptsOn(b, t) === pts) return false;
  const w = (b.w || []).filter(x => x.from < t);
  if (!w.length && t > b.created) w.push({ from: b.created, pts: 1 }); // pin the old weight for history
  w.push({ from: t, pts }); b.w = w; return true;
}
const usualType = d => { const w = parseKey(d).getDay(), x = liveTypes().find(y => y.days.includes(w)); return x ? x.id : null; };
function setDayType(d, id) { if (!id || id === usualType(d)) delete state.dayOv[d]; else state.dayOv[d] = id; save(); } // back to usual = no override
// ---------- focus ----------
// A focus is the one behavior you're building right now: the focus behavior. It always counts extra (×3 unless you
// change it); every other behavior counts as usual. There should always be one: the app asks you to pick one when none
// is running. Older focuses (no mode) were sets of behaviors where only they counted; their days keep that rule.
// ---------- day types ----------
// Optional, named by the person (e.g. "Work day" Mon-Fri, "Day off" Sat-Sun). A date's type is its hand-set one, or the first
// type whose usual weekdays include it. With no day types, every behavior simply applies every day.
const liveTypes = () => (state.dayTypes || []).filter(x => !x.archived);
const typeById = id => (state.dayTypes || []).find(x => x.id === id);
const typeOn = d => { const o = (state.dayOv || {})[d]; if (o && typeById(o) && !typeById(o).archived) return o; const w = parseKey(d).getDay(), x = liveTypes().find(y => y.days.includes(w)); return x ? x.id : null; };
const typeNames = ids => ids.map(typeById).filter(Boolean).map(x => x.name).join(" + ");
const isNA = (bId, d) => !!(state.na || {})[bId + "|" + d];
// Does a behavior apply on a day? Not when marked "doesn't apply today", or when it belongs to other day types.
const bApplies = (b, d) => !isNA(b.id, d) && (!b.types || !b.types.length || b.types.includes(typeOn(d)));
const inRange = (f, d) => f.start <= d && (!f.end || d <= f.end);
const fApplies = (f, d) => f.types && f.types.length ? f.types.includes(typeOn(d)) : !f.on || !f.on.length || f.on.includes(parseKey(d).getDay());
// The focus for a day: the one (running then) that applies that day. Focuses never share a day, so there's at most one.
const focusOn = d => (state.focuses || []).find(f => inRange(f, d) && fApplies(f, d));
const overlap = (a, b) => !(a && a.length) || !(b && b.length) || a.some(x => b.includes(x)); // missing types = every day
// Commitment (v5): a focus may carry why (text), goal ({hits, of}: done on `hits` of the last `of` days it applies,
// or {days}: keep it going that many days), and on ([weekdays 0-6] it applies; missing = every day). "Done" for a negative
// behavior means a clean day. Today counts only once it has an entry (so an unfinished day never drags the count down).
const FOCUS_WORD = "focus behavior"; // the one behavior being built right now; one place to rename it
const FOCUS_X = 3; // default extra weight of the focus behavior (a setting on the focus card)
const isBoost = f => !!f && f.mode === "boost";
const xOn = (f, d) => { let x = FOCUS_X; for (const v of f.xs || []) if (v.from <= d) x = v.x; return x; };
const fmtX = x => "×" + (Math.round(x * 10) / 10);
const applies = fApplies;
const hitOn = (b, d) => has(b.id, d) === (b.polarity === "pos");
const goalText = f => !f.goal ? "" : f.goal.days ? `keep it going for ${f.goal.days} days` : `done on ${f.goal.hits} of the last ${f.goal.of} ${f.types && f.types.length ? esc(typeNames(f.types)).toLowerCase() + "s" : `days${f.on && f.on.length && f.on.length < 7 ? " it applies" : ""}`}`;
function progress(f, t) {
  if (!f.goal) return null;
  const bs = f.behaviors.map(byId).filter(Boolean);
  if (f.goal.days) { const n = Math.max(0, daysBetween(f.start, t)) + 1;
    return { met: n >= f.goal.days, rows: [{ name: "Days kept", text: `day ${Math.min(n, f.goal.days)} of ${f.goal.days}`, frac: n / f.goal.days }] }; }
  const rows = bs.map(b => {
    let hits = 0, seen = 0;
    for (let d = t; d >= f.start && seen < f.goal.of; d = addDays(d, -1)) { if (!applies(f, d) || isNA(b.id, d)) continue; if (d === t && !has(b.id, d)) continue; seen++; if (hitOn(b, d)) hits++; }
    return { name: b.name, hits, text: `${hits} of the last ${seen} day${seen === 1 ? "" : "s"}${seen < f.goal.of ? ` (so far; goal ${f.goal.hits} of ${f.goal.of})` : ` · goal ${f.goal.hits}`}`, frac: hits / f.goal.hits };
  });
  return { met: rows.length > 0 && rows.every(r => r.hits >= f.goal.hits), rows };
}
const counts = (bId, d) => { const f = focusOn(d); return !f || isBoost(f) || f.behaviors.includes(bId); }; // only old-style focuses leave behaviors out
const mult = (bId, d) => { const f = focusOn(d); return isBoost(f) && f.behaviors.includes(bId) ? xOn(f, d) : 1; };
// Raw points for a day: positives earn, slips cost; counts multiply; the focus behavior counts extra.
// Archived behaviors still count (history).
const dayPoints = d => state.behaviors.reduce((sum, b) => sum + (counts(b.id, d) ? (b.polarity === "pos" ? 1 : -1) * ptsOn(b, d) * mult(b.id, d) * countOf(b.id, d) : 0), 0);
// A logged day has at least one entry that counts (inside a focus: a focus behavior).
const loggedDay = d => state.entries.some(e => e.d === d && counts(e.b, d));
const fmtPts = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(Math.round(n * 10) / 10);
const active = () => state.behaviors.filter(b => !b.archived);
const byId = id => state.behaviors.find(b => b.id === id);

function toggle(bId, d) {
  const k = bId + "|" + d;
  if (index.has(k)) { const e = index.get(k); state.entries = state.entries.filter(x => x !== e); }
  else state.entries.push({ id: uid(), b: bId, d, t: new Date().toISOString() });
  reindex(); save();
}
function bump(bId, d, delta) { // count behaviors: one entry per day holding n
  const e = index.get(bId + "|" + d), n = (e ? (e.n || 1) : 0) + delta;
  if (n <= 0) { if (e) state.entries = state.entries.filter(x => x !== e); }
  else if (e) { e.n = n; e.t = new Date().toISOString(); }
  else state.entries.push({ id: uid(), b: bId, d, t: new Date().toISOString(), n });
  reindex(); save();
}

function streaks(b, upto) {
  // positive: run of consecutive done days; negative: run of consecutive clean days
  const days = state.entries.filter(e => e.b === b.id).map(e => e.d).sort();
  const start = [b.created, days[0]].filter(Boolean).sort()[0] || upto;
  let best = 0, run = 0;
  for (let d = start; d <= upto; d = addDays(d, 1)) {
    if (!bApplies(b, d) && !has(b.id, d)) continue; // a day it doesn't apply neither builds nor breaks a streak
    const hit = has(b.id, d) === (b.polarity === "pos");
    run = hit ? run + 1 : 0; if (run > best) best = run;
  }
  let cur = 0, d = upto;
  if (b.polarity === "pos" && !has(b.id, d) && bApplies(b, d)) d = addDays(d, -1); // today not logged yet doesn't break it
  while (d >= start) { if (!bApplies(b, d) && !has(b.id, d)) { d = addDays(d, -1); continue; } if (has(b.id, d) !== (b.polarity === "pos")) break; cur++; d = addDays(d, -1); }
  return { cur, best };
}

// ---------- UI state ----------
let day = todayKey();
let sub = "today"; // Log | Insights | Manage
let newPol = "pos";
let newKind = "check";
let range = 30;
let focusB = null;
let pendingConfirm = null;
try { const ui = JSON.parse(sessionStorage.getItem("cos-beh-ui") || "{}"); if (ui.sub) sub = ui.sub; if (ui.range) range = ui.range; } catch (e) {}
const saveUi = () => { try { sessionStorage.setItem("cos-beh-ui", JSON.stringify({ sub, range })); } catch (e) {} };

const toast = msg => hooks.toast(msg); // Chief of Staff's own toast

// ---------- Log view ----------
function renderToday() {
  const t = todayKey();
  $("#b-dayLabel").textContent = day === t ? "Today" : day === addDays(t, -1) ? "Yesterday" : fmtDay(day);
  $("#b-dayPick").value = day; $("#b-dayPick").max = t;
  $("#b-nextDay").disabled = day >= t;
  const f = focusOn(day), old = f && !isBoost(f), all = active(), fid = isBoost(f) ? f.behaviors[0] : null;
  const sorted = old ? all.filter(b => f.behaviors.includes(b.id)) : all.slice().sort((a, b) => (b.id === fid) - (a.id === fid)), outside = old ? all.filter(b => !f.behaviors.includes(b.id)) : [];
  const list = sorted.filter(b => bApplies(b, day) || has(b.id, day)), notToday = sorted.filter(b => !list.includes(b));
  const types = liveTypes(), tNow = typeOn(day), ovSet = !!(state.dayOv || {})[day], running = state.focuses.filter(x => !x.end);
  const pos = list.filter(b => b.polarity === "pos"), neg = list.filter(b => b.polarity === "neg");
  const posDone = pos.filter(b => has(b.id, day)).length, negDone = neg.filter(b => has(b.id, day)).length;
  const strip = b => { let s = ""; for (let i = 13; i >= 0; i--) { const d = addDays(day, -i); s += `<i class="${has(b.id, d) ? "on " : ""}${b.polarity[0]}${i === 0 ? " cur" : ""}" title="${fmtDay(d)}"></i>`; } return s; };
  const rows = (arr, onTxt, offTxt) => arr.length ? arr.map(b => {
    const on = has(b.id, day), st = streaks(b, day);
    const pw = ptsOn(b, day), wTxt = pw === 1 ? "" : `${b.polarity === "pos" ? "+" : "−"}${pw} pts`;
    const meta = [b.id === fid ? `🎯 focus behavior · counts ${fmtX(xOn(f, day))}` : "", wTxt, b.polarity === "pos" ? (st.cur ? `${st.cur}-day streak` : "") : `${st.cur} clean day${st.cur === 1 ? "" : "s"}`].filter(Boolean).join(" · ");
    const na = notToday.includes(b), naBtn = na ? (isNA(b.id, day) ? `<button class="nabtn" data-na="${b.id}">applies after all</button>` : "") : `<button class="nabtn" data-na="${b.id}">not today</button>`;
    return `<div class="row${b.id === fid ? " isfocus" : ""}"><div style="min-width:0"><div class="name">${esc(b.name)}</div>
      <div class="strip" aria-hidden="true">${strip(b)}</div><div class="muted" style="font-size:.78rem;margin-top:4px">${meta}${meta ? " · " : ""}${naBtn}</div></div>
      ${isCount(b) ? `<div class="cnt ${b.polarity[0]}" role="group" aria-label="${esc(b.name)} count"><button data-dec="${b.id}" aria-label="One less"${on ? "" : " disabled"}>−</button><output aria-live="polite">${countOf(b.id, day)}</output><button class="inc" data-inc="${b.id}" aria-label="One more">+</button></div>`
        : `<button class="tog ${b.polarity[0]}${on ? " on" : ""}" data-toggle="${b.id}" aria-pressed="${on}">${on ? "✓ " + onTxt : offTxt}</button>`}</div>`;
  }).join("") : `<div class="empty">Nothing here yet. Add one below.</div>`;
  $("#b-v-today").innerHTML = `
    ${types.length ? `<div class="dayline">📅 <select data-dayov="${day}" aria-label="Kind of day">${tNow ? "" : `<option value="">No day type</option>`}${types.map(x => `<option value="${x.id}"${x.id === tNow ? " selected" : ""}>${esc(x.name)}</option>`).join("")}</select>${ovSet ? ` <span class="muted">changed for this date</span>` : ""}</div>` : ""}
    ${isBoost(f) ? (() => { const fb = byId(fid), pr = !f.end && progress(f, todayKey()); return `<div class="focusbar"><span>🎯 <b>Focus behavior: ${fb ? esc(fb.name) : "?"}</b> counts ${fmtX(xOn(f, day))}; everything else counts as usual.</span>${!f.end ? ` <button class="btn sm" data-sub="data">Manage</button>` : ""}${pr ? `<div class="fmini">${pr.met ? "🎉 Goal reached! " : "🏁 "}${pr.rows.map(r => r.text).join(" · ")}</div>` : ""}</div>`; })()
      : f ? `<div class="focusbar">🎯 <b>Focus</b> since ${fmtDay(f.start)}${f.end ? ` to ${fmtDay(f.end)}` : ""}: only ${list.length} behavior${list.length === 1 ? "" : "s"} count${list.length === 1 ? "s" : ""}.${!f.end ? ` <button class="btn sm" data-sub="data">Manage</button>` : ""}${(() => { const pr = !f.end && progress(f, todayKey()); return pr ? `<div class="fmini">${pr.met ? "🎉 Goal reached! " : "🏁 "}${pr.rows.map(r => `${esc(r.name)}: ${r.text}`).join(" · ")}</div>` : ""; })()}</div>`
      : day === t && all.length ? `<div class="focusbar"><span>🎯 <b>No focus behavior ${running.length && tNow ? `for ${esc(typeById(tNow).name)}s` : "yet"}.</b> Pick the one behavior that matters most right now.</span> <button class="btn sm" data-sub="data">Pick one</button></div>` : ""}
    <div class="daysum"><span class="chip x">⭐ ${fmtPts(dayPoints(day))} pts</span><span class="chip p">+${posDone} of ${pos.length} done</span><span class="chip ${negDone ? "n" : "x"}">${negDone ? "−" + negDone + " slipped" : "no slips"}</span></div>
    ${old && !pos.length ? "" : `<div class="group"><div class="group-head"><h2>Build</h2><span class="label">positive</span></div><div class="rows">${rows(pos, "Done", "Did it")}</div></div>`}
    ${old && !neg.length ? "" : `<div class="group"><div class="group-head"><h2>Avoid</h2><span class="label">negative</span></div><div class="rows">${rows(neg, "Slipped", "Slipped?")}</div></div>`}
    ${notToday.length ? `<details class="group outside"><summary>Not today (${notToday.length}): ${tNow ? `not for ${esc(typeById(tNow).name)}s, or ` : ""}marked "not today". They don't count as missed.</summary><div class="rows">${rows(notToday, "Logged", "Log it")}</div></details>` : ""}
    ${outside.length ? `<details class="group outside"><summary>Outside the focus (${outside.length}): log them for the record, they score nothing</summary><div class="rows">${rows(outside, "Logged", "Log it")}</div></details>` : ""}
    <div class="group"><h3>Add a behavior</h3>
      <form class="add" id="b-addForm"><input type="text" id="b-newName" placeholder="e.g. Meditate 10 min" maxlength="60" required>
        <div class="seg" role="group" aria-label="Type"><button type="button" class="p" data-pol="pos" aria-pressed="${newPol === "pos"}">Positive</button><button type="button" class="n" data-pol="neg" aria-pressed="${newPol === "neg"}">Negative</button></div>
        <div class="seg" role="group" aria-label="Kind"><button type="button" class="a" data-kind="check" aria-pressed="${newKind === "check"}">Yes/No</button><button type="button" class="a" data-kind="count" aria-pressed="${newKind === "count"}">Count</button></div>
        <button class="btn primary" type="submit">Add</button></form></div>`;
}

// ---------- Insights view ----------
function svgEl(w, h, inner, label) { return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`; }

function weekChart(n) {
  const t = todayKey(), mon = addDays(t, -((parseKey(t).getDay() + 6) % 7)), weeks = [];
  for (let i = n - 1; i >= 0; i--) {
    const start = addDays(mon, -7 * i), ds = Array.from({ length: 7 }, (_, j) => addDays(start, j)).filter(d => d <= t);
    const lg = ds.filter(loggedDay), tot = lg.reduce((a, d) => a + dayPoints(d), 0);
    weeks.push({ start, tot, avg: lg.length ? tot / lg.length : null, lg: lg.length });
  }
  const W = 360, H = 170, L = 30, R = 4, T = 10, B = 22;
  const hi = Math.max(1, ...weeks.map(w => w.tot)), lo = Math.min(0, ...weeks.map(w => w.tot));
  const y = v => T + (hi - v) / (hi - lo) * (H - T - B), bw = (W - L - R) / n;
  let g = `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" stroke="var(--line)"/>`;
  g += `<text x="${L - 6}" y="${y(hi) + 4}" text-anchor="end" font-size="10" fill="var(--muted)" font-family="var(--mono)">${Math.round(hi)}</text>`;
  g += `<text x="${L - 6}" y="${y(0) + 4}" text-anchor="end" font-size="10" fill="var(--muted)" font-family="var(--mono)">0</text>`;
  if (lo < 0) g += `<text x="${L - 6}" y="${y(lo) + 4}" text-anchor="end" font-size="10" fill="var(--muted)" font-family="var(--mono)">${Math.round(lo)}</text>`;
  weeks.forEach((w, i) => {
    const x = L + i * bw + bw * .15, bwid = bw * .7, top = Math.min(y(w.tot), y(0)), h = Math.abs(y(w.tot) - y(0));
    const tip = `Week of ${fmtDay(w.start)}: ${fmtPts(w.tot)} pts${w.lg ? `, ${fmtPts(w.avg)} per logged day (${w.lg} logged)` : ", nothing logged"}`;
    g += `<rect x="${x}" y="${top}" width="${bwid}" height="${Math.max(h, w.lg ? 1 : 0)}" rx="3" fill="${w.tot >= 0 ? "var(--pos)" : "var(--neg)"}" opacity="${w.lg ? 1 : .25}"><title>${tip}</title></rect>`;
    if (w.avg !== null) g += `<circle cx="${x + bwid / 2}" cy="${y(w.avg)}" r="3" fill="var(--ink)"><title>${tip}</title></circle>`;
    if (i % 3 === (n - 1) % 3) { const d = parseKey(w.start); g += `<text x="${x + bwid / 2}" y="${H - 6}" text-anchor="middle" font-size="10" fill="var(--muted)" font-family="var(--mono)">${d.getDate()} ${MON[d.getMonth()]}</text>`; }
  });
  return svgEl(W, H, g, "Total raw points per week for the last 12 weeks");
}
function netChart(days) {
  const pos = active().filter(b => b.polarity === "pos"), neg = active().filter(b => b.polarity === "neg");
  const W = 360, H = 170, L = 26, R = 4, T = 10, B = 22;
  const maxP = Math.max(1, pos.length), maxN = Math.max(1, neg.length);
  const mid = T + (H - T - B) * maxP / (maxP + maxN), unit = (H - T - B) / (maxP + maxN);
  const bw = (W - L - R) / days.length;
  let g = `<line x1="${L}" x2="${W - R}" y1="${mid}" y2="${mid}" stroke="var(--line)"/>`;
  for (const [v, y] of [[maxP, mid - maxP * unit], [maxN, mid + maxN * unit]]) g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="2 3"/>`;
  g += `<text x="${L - 6}" y="${mid - maxP * unit + 4}" text-anchor="end" font-size="10" fill="var(--muted)" font-family="var(--mono)">+${maxP}</text>`;
  g += `<text x="${L - 6}" y="${mid + 4}" text-anchor="end" font-size="10" fill="var(--muted)" font-family="var(--mono)">0</text>`;
  g += `<text x="${L - 6}" y="${mid + maxN * unit + 4}" text-anchor="end" font-size="10" fill="var(--muted)" font-family="var(--mono)">−${maxN}</text>`;
  days.forEach((d, i) => {
    const p = pos.filter(b => has(b.id, d)).length, n = neg.filter(b => has(b.id, d)).length, x = L + i * bw + bw * .15, w = Math.max(1, bw * .7);
    if (p) g += `<rect x="${x}" y="${mid - p * unit}" width="${w}" height="${p * unit}" fill="var(--pos)" rx="${Math.min(2, w / 3)}"><title>${fmtDay(d)}: +${p}</title></rect>`;
    if (n) g += `<rect x="${x}" y="${mid}" width="${w}" height="${n * unit}" fill="var(--neg)" rx="${Math.min(2, w / 3)}"><title>${fmtDay(d)}: −${n}</title></rect>`;
  });
  const step = days.length <= 31 ? 7 : days.length <= 92 ? 14 : 60;
  for (let i = days.length - 1; i >= 0; i -= step) { const d = parseKey(days[i]); g += `<text x="${L + i * bw + bw / 2}" y="${H - 6}" text-anchor="middle" font-size="10" fill="var(--muted)" font-family="var(--mono)">${d.getDate()} ${MON[d.getMonth()]}</text>`; }
  return svgEl(W, H, g, "Positive behaviors done above the line and negative slips below, per day");
}

function calendar(b, weeks) {
  const end = todayKey(), endD = parseKey(end);
  const first = addDays(end, -((weeks - 1) * 7 + endD.getDay()));
  const cs = 13, gap = 3, L = 26, T = 16, W = L + weeks * (cs + gap), H = T + 7 * (cs + gap);
  let g = "", lastM = -1;
  for (let w = 0; w < weeks; w++) for (let r = 0; r < 7; r++) {
    const d = addDays(first, w * 7 + r); if (d > end) continue;
    const dt = parseKey(d);
    if (r === 0 && dt.getMonth() !== lastM && dt.getDate() <= 7) { lastM = dt.getMonth(); g += `<text x="${L + w * (cs + gap)}" y="10" font-size="9" fill="var(--muted)" font-family="var(--mono)">${MON[lastM]}</text>`; }
    const on = has(b.id, d), before = d < b.created;
    const fill = on ? (b.polarity === "pos" ? "var(--pos)" : "var(--neg)") : before ? "transparent" : "var(--empty)";
    g += `<rect x="${L + w * (cs + gap)}" y="${T + r * (cs + gap)}" width="${cs}" height="${cs}" rx="2.5" fill="${fill}"${before && !on ? ` stroke="var(--line)"` : ""}><title>${fmtDay(d)}${on ? (isCount(b) ? ": " + countOf(b.id, d) : b.polarity === "pos" ? ": done" : ": slipped") : ""}</title></rect>`;
  }
  ["M", "W", "F"].forEach((t, i) => g += `<text x="0" y="${T + (1 + i * 2) * (cs + gap) + 10}" font-size="9" fill="var(--muted)" font-family="var(--mono)">${t}</text>`);
  return `<svg viewBox="0 0 ${W} ${H}" style="min-width:${Math.min(W, 560)}px" role="img" aria-label="Calendar of ${esc(b.name)}">${g}</svg>`;
}

function weekdayChart(b, days) {
  const tot = Array(7).fill(0), hit = Array(7).fill(0);
  days.forEach(d => { if (d < b.created) return; const w = parseKey(d).getDay(); tot[w]++; if (has(b.id, d)) hit[w]++; });
  const order = [1, 2, 3, 4, 5, 6, 0], W = 360, H = 140, T = 18, B = 22, bw = W / 7;
  let g = "";
  order.forEach((w, i) => {
    const r = tot[w] ? hit[w] / tot[w] : 0, h = (H - T - B) * r, x = i * bw + bw * .2;
    g += `<rect x="${x}" y="${T}" width="${bw * .6}" height="${H - T - B}" rx="4" fill="var(--empty)"/>`;
    g += `<rect x="${x}" y="${H - B - h}" width="${bw * .6}" height="${h}" rx="4" fill="${b.polarity === "pos" ? "var(--pos)" : "var(--neg)"}"><title>${DOW[w]}: ${hit[w]} of ${tot[w]}</title></rect>`;
    g += `<text x="${x + bw * .3}" y="${T - 5}" text-anchor="middle" font-size="11" fill="var(--ink)" font-family="var(--mono)">${Math.round(r * 100)}%</text>`;
    g += `<text x="${x + bw * .3}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--body)">${DOW[w]}</text>`;
  });
  return svgEl(W, H, g, `Share of days by weekday for ${b.name}`);
}

function renderInsights() {
  const t = todayKey(), days = []; for (let i = range - 1; i >= 0; i--) days.push(addDays(t, -i));
  const list = active(), pos = list.filter(b => b.polarity === "pos"), neg = list.filter(b => b.polarity === "neg");
  if (!list.length) { $("#b-v-insights").innerHTML = `<div class="card"><h2>No behaviors yet</h2><p class="note">Add a behavior on the Log tab and your charts will appear here.</p></div>`; return; }
  const eligible = (b, d) => d >= b.created && (bApplies(b, d) || has(b.id, d)); // days it doesn't apply aren't misses
  let pHit = 0, pTot = 0, cleanDays = 0, net = 0;
  days.forEach(d => {
    const P = pos.filter(b => counts(b.id, d)), N = neg.filter(b => counts(b.id, d)); // inside a focus, only focus behaviors count
    P.forEach(b => { if (eligible(b, d)) { pTot++; if (has(b.id, d)) pHit++; } });
    const slips = N.filter(b => has(b.id, d)).length; if (!slips) cleanDays++;
    net += P.filter(b => has(b.id, d)).length - slips;
  });
  const logged = days.filter(loggedDay), ptsSum = logged.reduce((a, d) => a + dayPoints(d), 0); // averages skip days with nothing logged
  if (!focusB || !byId(focusB) || byId(focusB).archived) focusB = list[0].id;
  const fb = byId(focusB);
  const rowsHtml = list.map(b => {
    const elig = days.filter(d => eligible(b, d)), n = elig.filter(d => has(b.id, d)).length;
    const prev = []; for (let i = 2 * range - 1; i >= range; i--) prev.push(addDays(t, -i));
    const pe = prev.filter(d => eligible(b, d)), pn = pe.filter(d => has(b.id, d)).length;
    const rate = elig.length ? n / elig.length : 0, prate = pe.length ? pn / pe.length : null;
    const delta = prate === null ? "" : Math.round((rate - prate) * 100);
    const good = delta === "" ? "" : (b.polarity === "pos" ? delta > 0 : delta < 0) ? "var(--pos)" : delta === 0 ? "var(--muted)" : "var(--neg)";
    const st = streaks(b, t), c = b.polarity === "pos" ? "var(--pos)" : "var(--neg)";
    return `<tr><td style="--c:${c}"><span class="dot"></span>${esc(b.name)}</td>
      <td class="r num" style="--c:${c}">${Math.round(rate * 100)}%<span class="bar"><b style="width:${rate * 100}%"></b></span></td>
      <td class="r num" style="color:${good}">${delta === "" ? "–" : (delta > 0 ? "+" : "") + delta}</td>
      <td class="r num">${st.cur}</td><td class="r num">${st.best}</td></tr>`;
  }).join("");
  $("#b-v-insights").innerHTML = `
    <div class="card-head"><h2>Last ${range} days</h2>
      <div class="seg" role="group" aria-label="Range">${[7, 30, 90, 365].map(r => `<button type="button" class="a" data-range="${r}" aria-pressed="${r === range}">${r === 365 ? "1y" : r + "d"}</button>`).join("")}</div></div>
    <div class="tiles">
      <div class="tile"><span class="label">Positive</span><span class="v p num">${pTot ? Math.round(pHit / pTot * 100) : 0}%</span><span class="s">${pHit} of ${pTot} done</span></div>
      <div class="tile"><span class="label">Clean days</span><span class="v n num">${cleanDays}</span><span class="s">of ${range} with no slips</span></div>
      <div class="tile"><span class="label">Points / day</span><span class="v num">${logged.length ? fmtPts(ptsSum / logged.length) : "–"}</span><span class="s">${fmtPts(ptsSum)} pts over ${logged.length} logged day${logged.length === 1 ? "" : "s"}</span></div>
    </div>
    <div class="card"><div class="card-head"><h3>Points by week</h3><span class="label">last 12 weeks</span></div>
      <div class="chart">${weekChart(12)}</div>
      <p class="note">Total raw points each week (Mon–Sun). The dot is the average per logged day, so blank days never drag it down.</p></div>
    <div class="card"><div class="card-head"><h3>Daily balance</h3><div class="legend"><span style="--c:var(--pos)">done</span><span style="--c:var(--neg)">slipped</span></div></div>
      <div class="chart">${netChart(days)}</div></div>
    <div class="card"><div class="card-head"><h3>Every behavior</h3><span class="label">vs previous ${range}d</span></div>
      <div class="tablewrap"><table><thead><tr><th>Behavior</th><th class="r">Rate</th><th class="r">Δ pts</th><th class="r">Streak</th><th class="r">Best</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>
      <p class="note">Rate is the share of days you did it. For negative behaviors lower is better, and the streak counts clean days.</p></div>
    <div class="card"><div class="card-head"><h3>One behavior up close</h3>
      <select id="b-focusSel" aria-label="Behavior">${list.map(b => `<option value="${b.id}"${b.id === focusB ? " selected" : ""}>${esc(b.name)}</option>`).join("")}</select></div>
      <span class="label">Last 26 weeks</span><div class="chart">${calendar(fb, 26)}</div>
      <span class="label">By weekday, last ${Math.max(range, 28)} days</span><div class="chart">${weekdayChart(fb, range >= 28 ? days : Array.from({ length: 28 }, (_, i) => addDays(t, i - 27)))}</div></div>`;
}

// ---------- Data view ----------
const CSV_HEAD = ["date", "behavior", "polarity", "value", "logged_at", "behavior_id"];
const csvCell = v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
function toCSV() {
  const rows = [...state.entries].sort((a, b) => a.d.localeCompare(b.d) || a.b.localeCompare(b.b)).map(e => {
    const b = byId(e.b) || { name: "?", polarity: "" }; return [e.d, b.name, b.polarity === "pos" ? "positive" : "negative", e.n || 1, e.t, e.b].map(csvCell).join(",");
  });
  return [CSV_HEAD.join(","), ...rows].join("\n");
}
function toJSON() { return JSON.stringify({ app: "tally-ledger", version: DATA_V, exported_at: new Date().toISOString(), behaviors: state.behaviors, entries: state.entries, focuses: state.focuses, parked: state.parked, dayTypes: state.dayTypes, dayOv: state.dayOv, na: state.na }, null, 2); }
function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(x => x.trim()));
}
function importText(text) {
  text = text.trim(); if (!text) throw new Error("There's nothing to import. Paste a CSV or JSON export, or choose a file.");
  let added = 0, newB = 0;
  const findOrMake = (name, pol, id) => {
    let b = (id && byId(id)) || state.behaviors.find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!b) { b = { id: id && !byId(id) ? id : uid(), name, polarity: pol, created: todayKey(), archived: false }; state.behaviors.push(b); newB++; }
    return b;
  };
  const add = (b, d, t, n) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || has(b.id, d)) return; const e = { id: uid(), b: b.id, d, t: t || parseKey(d).toISOString() }; if (n > 1) e.n = Math.round(n); state.entries.push(e); index.set(b.id + "|" + d, true); if (d < b.created) b.created = d; added++; };
  if (text[0] === "{") {
    const j = JSON.parse(text); if ((j.version || 1) > DATA_V) throw new Error("This backup is from a newer version of the app. Reload the app to update, then try again."); if (!Array.isArray(j.behaviors) || !Array.isArray(j.entries)) throw new Error("This JSON isn't a Tally Ledger backup: it needs behaviors and entries lists.");
    const map = {};
    for (const b of j.behaviors) { const m = findOrMake(String(b.name), b.polarity === "neg" ? "neg" : "pos", b.id); if (b.archived) m.archived = true; if (b.kind === "count") m.kind = "count"; if (Array.isArray(b.w) && !m.w) m.w = b.w.filter(x => x && /^\d{4}-\d{2}-\d{2}$/.test(x.from) && x.pts >= 0); map[b.id] = m; }
    for (const e of j.entries) if (map[e.b]) add(map[e.b], e.d, e.t, Number(e.n) || 1);
    for (const f of j.focuses || []) if (f && f.id && /^\d{4}-\d{2}-\d{2}$/.test(f.start) && Array.isArray(f.behaviors) && !state.focuses.some(x => x.id === f.id))
      state.focuses.push({ ...f, end: f.end || null, behaviors: f.behaviors.map(id => map[id] && map[id].id).filter(Boolean) });
    fillB(); for (const t of j.dayTypes || []) if (t && t.id && t.name && Array.isArray(t.days) && !state.dayTypes.some(x => x.id === t.id)) state.dayTypes.push(t);
    for (const [k, v] of Object.entries(j.dayOv || {})) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && !(k in state.dayOv)) state.dayOv[k] = v;
    for (const k of Object.keys(j.na || {})) { const [bid, d] = k.split("|"); if (map[bid]) state.na[map[bid].id + "|" + d] = true; }
    for (const b of j.behaviors) if (Array.isArray(b.types) && map[b.id] && !map[b.id].types) map[b.id].types = b.types;
    for (const p of j.parked || []) if (p && p.id && p.text && !state.parked.some(x => x.id === p.id)) state.parked.push(p);
  } else {
    const rows = parseCSV(text), head = rows.shift().map(h => h.trim().toLowerCase());
    const col = n => head.indexOf(n);
    if (col("date") < 0 || col("behavior") < 0) throw new Error("The CSV needs at least a date and a behavior column. The first row must be the header.");
    for (const r of rows) {
      const val = col("value") >= 0 ? Number(r[col("value")]) : 1; if (!(val > 0)) continue;
      const pol = col("polarity") >= 0 && /^n/i.test(r[col("polarity")] || "") ? "neg" : "pos";
      add(findOrMake(r[col("behavior")].trim(), pol, col("behavior_id") >= 0 ? r[col("behavior_id")] : null), (r[col("date")] || "").trim(), col("logged_at") >= 0 ? r[col("logged_at")] : null, val);
    }
  }
  state.example = false; reindex(); save();
  return `Imported ${added} entr${added === 1 ? "y" : "ies"}${newB ? ` and ${newB} new behavior${newB === 1 ? "" : "s"}` : ""}. Days already logged were skipped.`;
}

// ---------- cloud backup (Supabase) ----------
// The phone stays the main copy. A signed-in device sends a full JSON snapshot to the
// backups table; row-level security lets each person read and write only their own rows.
const CLOUD_URL = "https://kdgxfsgadgygvlhzvfvm.supabase.co";
const CLOUD_KEY = "sb_publishable_IoCocxPWVBUyW8W9gMePiw_1A5XHh8h"; // public by design
const CLOUD_STORE = KEY + "-cloud";
const AUTO_EVERY = 60 * 60 * 1000; // at most one automatic backup an hour, and only after changes
let cloud = { session: null, last: null, lastSig: null };
try { Object.assign(cloud, JSON.parse(localStorage.getItem(CLOUD_STORE) || "{}")); } catch (e) {}
let cloudBusy = false, cloudMsg = "", authMode = "in";
const saveCloud = () => { try { localStorage.setItem(CLOUD_STORE, JSON.stringify(cloud)); } catch (e) {} };
const dataSig = () => state.behaviors.length + ":" + state.entries.length + ":" + JSON.stringify(state).length + ":" + hooks.appSig();
// ONE backup for the whole app: Chief of Staff's own data plus Behaviors, in one object. Behaviors' fields keep
// their old names (behaviors, entries, focuses, version), so the old Tally Ledger app can still restore it.
const wholeApp = () => Object.assign({}, hooks.appData(), { app: "chief-of-staff", version: DATA_V, exported_at: new Date().toISOString(), behaviors: state.behaviors, entries: state.entries, focuses: state.focuses, parked: state.parked, dayTypes: state.dayTypes, dayOv: state.dayOv, na: state.na });

async function api(path, opts = {}) {
  const headers = Object.assign({ apikey: CLOUD_KEY, "Content-Type": "application/json" }, opts.headers || {});
  const res = await fetch(CLOUD_URL + path, Object.assign({}, opts, { headers }));
  const text = await res.text(); let body = null; try { body = text ? JSON.parse(text) : null; } catch (e) {}
  if (!res.ok) { const err = new Error((body && (body.msg || body.error_description || body.message)) || `The cloud said ${res.status}.`); err.status = res.status; throw err; }
  return body;
}
function keepSession(b) { cloud.session = { access: b.access_token, refresh: b.refresh_token, exp: Date.now() + (b.expires_in || 3600) * 1000, email: b.user && b.user.email }; saveCloud(); }
async function token() {
  if (!cloud.session) throw new Error("Sign in first.");
  if (Date.now() > cloud.session.exp - 60000) {
    try { keepSession(await api("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: cloud.session.refresh }) })); }
    catch (e) { if (e.status === 400 || e.status === 401) { cloud.session = null; saveCloud(); throw new Error("Your sign-in expired. Please sign in again."); } throw e; }
  }
  return cloud.session.access;
}
async function signIn(email, password, create) {
  if (create) {
    const b = await api("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email, password }) });
    if (!b || !b.access_token) return "Check your email and tap the confirmation link. Then come back here and sign in.";
    keepSession(b); return "Account created and signed in.";
  }
  keepSession(await api("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) }));
  return "Signed in.";
}
async function backupNow() {
  const t = await token();
  await api("/rest/v1/backups", { method: "POST", headers: { Authorization: "Bearer " + t, Prefer: "return=minimal" },
    body: JSON.stringify({ device: navigator.userAgent.slice(0, 120), app_version: DATA_V, behavior_count: state.behaviors.length, entry_count: state.entries.length, payload: wholeApp() }) });
  cloud.last = new Date().toISOString(); cloud.lastSig = dataSig(); saveCloud();
}
async function restoreLatest() {
  const t = await token();
  const rows = await api("/rest/v1/backups?select=payload,created_at&order=created_at.desc&limit=1", { headers: { Authorization: "Bearer " + t } });
  if (!rows || !rows.length) throw new Error("There's no cloud backup yet.");
  // on a new device the sample data is showing: replace it rather than mixing it in
  if (state.example) { state = fresh(); reindex(); }
  const pl = rows[0].payload, msgs = [];
  if (Array.isArray(pl.behaviors) && Array.isArray(pl.entries)) msgs.push("Behaviors: " + importText(JSON.stringify(pl)));
  if (Array.isArray(pl.nodes)) msgs.push(hooks.appImport(pl)); // older backups (Tally Ledger only) have no Chief of Staff part
  render(); return msgs.join(" ");
}
async function cloudRun(job) {
  if (cloudBusy) return; cloudBusy = true; cloudMsg = ""; hooks.onCloud();
  try { cloudMsg = await job(); } catch (e) { cloudMsg = navigator.onLine === false || e instanceof TypeError ? "No connection right now. Your data is safe on this device; try again on Wi-Fi." : e.message; }
  cloudBusy = false; hooks.onCloud();
}
// ---------- sync between devices (issue #48, step 1) ----------
// The table "sync" holds ONE row per person: the newest whole-app copy, which device wrote it, and when (server time).
// A device pushes a few seconds after a change, and checks for a newer copy when it's opened or comes back into view.
// It only takes the other copy on its own when it has no unsent changes of its own (a safety copy is kept first);
// when both devices changed, it asks which copy to keep. Pushes are conditional on the copy we last saw
// (updated_at=eq.seen), so two devices saving at once can't silently overwrite each other.
const SYNC_DELAY = 5000, SYNC_LOOK = 60 * 1000;
if (!cloud.device) { cloud.device = uid(); saveCloud(); }
let syncTimer = null, syncAsk = null, syncNote = "", lastLook = 0;
function changed() { if (!mounted || !cloud.session || state.example) return; clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow(), SYNC_DELAY); }
const isEmpty = () => !state.behaviors.length && !state.entries.length && hooks.appEmpty();
// a real fingerprint of the content (a length alone would miss an edit that keeps the same length)
const syncSig = () => { const s = JSON.stringify([hooks.appData(), state.behaviors, state.entries, state.focuses]); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return s.length + ":" + h; };
const dirty = () => !isEmpty() && cloud.syncSig !== syncSig();
const auth = t => ({ Authorization: "Bearer " + t });
function takeCopy(row) {
  try { localStorage.setItem(KEY.replace("tally-ledger", "chief-of-staff") + "-before-sync", JSON.stringify(wholeApp())); } catch (e) {}
  const pl = row.payload;
  hooks.appReplace(pl); // throws if the copy is from a newer app version: nothing is changed then
  if (Array.isArray(pl.behaviors)) { state = migrate({ v: pl.version || 1, example: false, behaviors: pl.behaviors, entries: pl.entries || [], focuses: pl.focuses || [], parked: pl.parked || [], dayTypes: pl.dayTypes || [], dayOv: pl.dayOv || {}, na: pl.na || {} }); fillB(); reindex();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  cloud.seen = row.updated_at; cloud.syncSig = syncSig(); saveCloud(); render();
}
async function push(t, force) {
  const body = JSON.stringify({ device: cloud.device, payload: wholeApp() });
  let rows;
  if (!cloud.seen && force !== "update") try { rows = await api("/rest/v1/sync?select=updated_at", { method: "POST", headers: Object.assign(auth(t), { Prefer: "return=representation" }), body }); } catch (e) { if (e.status === 409) return false; throw e; }
  else rows = await api("/rest/v1/sync?select=updated_at&updated_at=eq." + encodeURIComponent(cloud.seen), { method: "PATCH", headers: Object.assign(auth(t), { Prefer: "return=representation" }), body });
  if (!rows || !rows.length) return false; // someone else saved first
  cloud.seen = rows[0].updated_at; cloud.syncSig = syncSig(); cloud.synced = new Date().toISOString(); saveCloud(); return true;
}
async function syncNow(choice, retry) {
  if (!mounted || !cloud.session || state.example || tooNew || navigator.onLine === false) return;
  if (cloudBusy) { changed(); return; }
  cloudBusy = true; lastLook = Date.now();
  try {
    const t = await token();
    const top = (await api("/rest/v1/sync?select=updated_at,device", { headers: auth(t) }) || [])[0] || null;
    if (choice === "theirs" && top) { const full = (await api("/rest/v1/sync?select=updated_at,payload", { headers: auth(t) }))[0]; takeCopy(full); syncAsk = null; syncNote = "Now using your other device's copy. This device's copy was saved aside."; }
    else if (choice === "mine") { cloud.seen = top ? top.updated_at : null; syncAsk = null; if (await push(t)) syncNote = "Kept this device's copy and sent it to your other devices."; }
    else if (top && top.updated_at !== cloud.seen && top.device !== cloud.device) {
      if (!dirty()) { const full = (await api("/rest/v1/sync?select=updated_at,payload", { headers: auth(t) }))[0]; takeCopy(full); syncNote = "Updated with changes from your other device."; hooks.toast("🔄 Updated from your other device"); }
      else syncAsk = { at: top.updated_at };
    } else if (top && top.device === cloud.device) cloud.seen = top.updated_at;
    if (!top) cloud.seen = null;
    if (!syncAsk && dirty() && !(await push(t, top ? "update" : null)) && !retry) { cloudBusy = false; return syncNow(null, true); } // another device saved first: look again
  } catch (e) { syncNote = navigator.onLine === false || e instanceof TypeError ? "" : "Sync: " + e.message; }
  cloudBusy = false; hooks.onSync();
}
function look() { if (!document.hidden && Date.now() - lastLook > 3000) syncNow(); }
function syncCard() {
  if (!syncAsk) return "";
  return `<div class="card syncask" role="alert"><h2>🔄 Which copy should I keep?</h2>
    <p class="note">Your other device saved changes ${ago(syncAsk.at)}, and this device has changes too. Pick the copy to keep on every device. The other copy is kept as a safety copy (and in your hourly cloud backups).</p>
    <div class="btns"><button class="btn primary" id="b-syncMine">Keep this device's copy</button><button class="btn" id="b-syncTheirs">Use the other device's copy</button></div></div>`;
}

function autoBackup() {
  if (!cloud.session || state.example || cloudBusy || navigator.onLine === false) return;
  if (!state.behaviors.length && !state.entries.length) return; // never let an empty device become the latest backup
  if (cloud.lastSig === dataSig()) return;
  if (cloud.last && Date.now() - Date.parse(cloud.last) < AUTO_EVERY) return;
  cloudRun(async () => { await backupNow(); return "Backed up automatically."; });
}
const ago = iso => { const m = Math.round((Date.now() - Date.parse(iso)) / 60000); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`; };
function cloudCard() {
  const s = cloud.session;
  if (!s) return `<div class="card cloud"><h2>Cloud backup</h2>
    <p class="note">Sign in to keep a copy of the whole app online (Behaviors included). Your phone stays the main copy, and the app works offline as always.</p>
    <form id="b-authForm"><input id="b-authEmail" type="email" autocomplete="email" placeholder="Email" aria-label="Email" required>
      <input id="b-authPass" type="password" autocomplete="${authMode === "up" ? "new-password" : "current-password"}" placeholder="Password${authMode === "up" ? " (8+ characters)" : ""}" aria-label="Password" minlength="${authMode === "up" ? 8 : 1}" required>
      <div class="btns"><button class="btn primary" type="submit"${cloudBusy ? " disabled" : ""}>${authMode === "up" ? "Create account" : "Sign in"}</button>
      <button class="btn sm" type="button" id="b-authMode">${authMode === "up" ? "I have an account" : "New here? Create account"}</button></div></form>
    ${cloudMsg ? `<p class="note">${esc(cloudMsg)}</p>` : ""}</div>`;
  const pending = cloud.lastSig !== dataSig();
  return `<div class="card cloud"><h2>Cloud backup</h2>
    <p class="note">Signed in as ${esc(s.email || "you")}. ${cloud.last ? `Last backup ${ago(cloud.last)}${pending ? ", with newer changes on this phone" : ", up to date"}.` : "No backup yet."}</p>
    <div class="btns"><button class="btn primary" id="b-cloudBackup"${cloudBusy ? " disabled" : ""}>${cloudBusy ? "Working…" : "Back up now"}</button>
      <button class="btn" id="b-cloudRestore"${cloudBusy ? " disabled" : ""}>Restore latest</button></div>
    <p class="note">🔄 <b>Sync is on.</b> ${cloud.synced ? `Last synced ${ago(cloud.synced)}.` : "Not synced yet."} Changes go to your other signed-in devices a few seconds after you make them. ${esc(syncNote)}</p>
    <p class="note">It also backs up by itself when you open the app online after making changes, at most once an hour. Restore merges the latest backup into this phone; nothing here is overwritten.</p>
    ${cloudMsg ? `<p class="note">${esc(cloudMsg)}</p>` : ""}
    <div><button class="btn sm" id="b-cloudOut">Sign out</button></div></div>`;
}

const focusHelp = `<details class="fhelp"><summary class="muted" style="cursor:pointer;font-size:.88rem">Behavior, focus behavior, keystone: what's the difference?</summary>
  <p class="note"><b>Behavior:</b> anything you do (or avoid) again and again and track here. Every one you log counts toward your points.</p>
  <p class="note"><b>Focus behavior:</b> the <b>one</b> behavior you're building right now. It counts extra, sits at the top of the start page, and can have a goal. There's always one; when it's part of you, pick the next.</p>
  <p class="note"><b>Keystone (🔑):</b> a behavior with an outsized effect on the rest of your life. A lasting label you give it yourself, whether or not you're working on it now. A keystone makes a good focus behavior.</p>
  <p class="note">Example: focus behavior <i>Shower first</i> (1 point ×3) + <i>Read</i> (+1) + one <i>Caffeine</i> slip (−1) = <b>+3</b> for the day.</p></details>`;
const dowName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const fDays = f => f.types && f.types.length ? esc(typeNames(f.types)) + "s" : f.on && f.on.length && f.on.length < 7 ? f.on.map(i => dowName[i]).join(", ") : "every day";
function focusCard() {
  const t = todayKey(), running = state.focuses.filter(x => !x.end).sort((a, b) => a.start.localeCompare(b.start)), past = state.focuses.filter(x => x.end && x.end < t).sort((a, b) => b.start.localeCompare(a.start));
  const names = ids => ids.map(id => byId(id)).filter(Boolean).map(b => esc(b.name)).join(", ");
  const hist = past.length ? `<details><summary class="muted" style="cursor:pointer;font-size:.88rem">Past focuses (${past.length})</summary>${past.map(x => `<p class="note">${fmtDay(x.start)} to ${fmtDay(x.end)}: ${names(x.behaviors)}${x.met ? " · 🎉 goal reached" : x.endReason ? ` · ended early: ${esc(x.endReason)}` : ""}</p>`).join("")}</details>` : "";
  const parked = `<div class="parked"><h3>💡 Ideas waiting their turn</h3>
      <p class="note">${running.length ? "A new strategy or habit popped up? Park it here instead of switching. It waits until this focus is done." : "Ideas you parked during a focus. Pick your next focus from here."}</p>
      ${(state.parked || []).map(p => `<div class="row"><span style="min-width:0;overflow-wrap:anywhere">${esc(p.text)} <span class="muted" style="font-size:.78rem">${fmtDay(p.at.slice(0, 10))}</span></span><button class="btn sm" data-unpark="${p.id}" aria-label="Remove">✕</button></div>`).join("")}
      <form class="add" id="b-parkForm"><input type="text" id="b-parkText" maxlength="160" placeholder="e.g. Try cold showers" aria-label="Idea to park"><button class="btn sm" type="submit">Park it</button></form></div>`;
  const block = f => {
    const pr = progress(f, t), goal = goalText(f), xNow = xOn(f, t), open = pendingConfirm === "endfocus:" + f.id;
    const endUi = open
      ? (pr && !pr.met && f.goal ? `<div class="endwhy"><p class="note"><b>The goal isn't reached yet.</b> Switching before a habit settles is the pattern we're breaking. If a new idea is pulling you, park it below instead.</p>
          <label class="label" for="b-endWhy">Why end now? (needed to end early)</label><input id="b-endWhy" maxlength="160" autocomplete="off">
          <div class="btns"><button class="btn sm" data-cancel>Keep going 💪</button><button class="btn sm danger" data-endfocusyes="${f.id}" disabled>End focus early</button></div></div>`
        : `<div class="btns"><button class="btn sm danger" data-endfocusyes="${f.id}">End focus${!isBoost(f) && f.start < t ? " (all behaviors count from today)" : ""}</button><button class="btn sm" data-cancel>Keep going</button></div>`)
      : `<div class="btns"><button class="btn sm" data-endfocus="${f.id}">End focus</button></div>`;
    return `<div class="fblock">${isBoost(f) ? `<p class="fname"><b>${names(f.behaviors)}</b> <span class="muted">· ${fDays(f)} · since ${fmtDay(f.start)}</span></p>
      <p class="note">It counts <b>${fmtX(xNow)}</b> its points on its days; every other behavior counts as usual.</p>
      <div class="fx"><label class="label" for="b-fX-${f.id}">Counts</label> ×<input type="number" id="b-fX-${f.id}" class="fxin" value="${xNow}" min="1" max="10" step="0.5" inputmode="decimal"><button class="btn sm" data-fxsave="${f.id}">Save</button></div>`
      : `<p class="note">Since ${fmtDay(f.start)}, only these count toward points, averages and charts: <b>${names(f.behaviors)}</b>.</p>
      <p class="note">This focus uses the old rule (only its behaviors count). End it to pick one focus behavior: then everything counts again, and the focus behavior counts extra. Days so far keep their scores.</p>`}
      ${f.why ? `<p class="fwhy">“${esc(f.why)}”</p>` : ""}
      ${goal ? `<p class="note">🏁 Goal: ${goal}</p>` : ""}
      ${pr ? `<div class="fprog">${pr.met ? `<p><b>🎉 Goal reached!</b> It's becoming part of you. End the focus to pick your next ${FOCUS_WORD}, or keep going.</p>` : ""}${pr.rows.map(r => `<div class="fbar"><span>${isBoost(f) ? "Goal" : esc(r.name)}</span><span class="muted">${r.text}</span><i style="--p:${Math.min(100, Math.round(100 * r.frac))}%"></i></div>`).join("")}</div>` : ""}
      ${endUi}</div>`;
  };
  const types = liveTypes(), covered = running.flatMap(f => f.types && f.types.length ? f.types : types.map(x => x.id).concat("*"));
  const free = types.filter(x => !covered.includes(x.id)), canAdd = !running.length || (types.length && !covered.includes("*") && free.length > 0);
  const list = active(), dow = ["S", "M", "T", "W", "T", "F", "S"];
  const lastX = (state.focuses.filter(isBoost).slice(-1).map(x => xOn(x, t))[0]) || FOCUS_X;
  const picker = !canAdd ? "" : `<div class="fpickbox"><h3>${running.length ? `Add a focus behavior for ${esc(free.map(x => x.name).join(" / "))}s` : "Pick your focus behavior"}</h3>
      <p class="note">${running.length ? "One focus behavior per kind of day: each day still has just one." : `${list.length ? "<b>You don't have a focus behavior right now.</b> " : ""}Pick the <b>one</b> behavior that matters most right now and stick with it until it's part of you. It counts extra toward your points; every other behavior still counts as usual.`}</p>
      ${list.length ? `<div class="fpick">${list.slice().sort((a, b) => !!b.keystone - !!a.keystone).map(b => `<label><input type="radio" name="b-fpick" data-fpick="${b.id}"><span>${b.keystone ? "🔑 " : ""}${esc(b.name)}</span></label>`).join("")}</div>
      <p class="note">🔑 = your keystones (mark them in the list below): behaviors with an outsized effect on the rest of your life. A keystone makes a good focus behavior.</p>
      <div class="fx"><label class="label" for="b-fXnew">It counts</label> ×<input type="number" id="b-fXnew" value="${lastX}" min="1" max="10" step="0.5" inputmode="decimal"> <span class="muted">its points</span></div>
      <label class="label" for="b-fWhy" style="display:block;margin-top:10px">Why this, why now? (optional)</label><input id="b-fWhy" maxlength="160" autocomplete="off" placeholder="e.g. Everything goes better when I start early" style="width:100%">
      <span class="label" style="display:block;margin-top:10px">Stick with it until…</span>
      <div class="fgoal">
        <label><input type="radio" name="b-fGoal" value="hits" checked> I've done it <input type="number" id="b-fHits" value="10" min="1" max="60" inputmode="numeric"> of the last <input type="number" id="b-fOf" value="14" min="1" max="90" inputmode="numeric"> days</label>
        <label><input type="radio" name="b-fGoal" value="days"> I've kept it going for <input type="number" id="b-fDays" value="30" min="1" max="365" inputmode="numeric"> days</label>
        <label><input type="radio" name="b-fGoal" value="none"> I decide to end it (no goal)</label></div>
      <span class="label" style="display:block;margin-top:10px">Days it applies</span>
      ${types.length ? `<div class="seg fdow" role="group" aria-label="Kinds of day it applies">${types.map(x => `<label><input type="checkbox" data-ftype="${x.id}" ${free.some(y => y.id === x.id) ? (running.length || free.length === 1 ? "checked" : "") : "disabled"}><span>${esc(x.name)}</span></label>`).join("")}</div>
        <p class="note">${running.length ? "Days that already have a focus behavior are greyed out." : "Tick none for every day."} A missed day doesn't reset anything, and days it doesn't apply aren't counted.</p>`
      : `<div class="seg fdow" role="group" aria-label="Days it applies">${dow.map((d, i) => `<label><input type="checkbox" data-fdow="${i}" checked><span>${d}</span></label>`).join("")}</div>
      <p class="note">A missed day doesn't reset anything: "10 of the last 14" leaves room for real life. Days it doesn't apply aren't counted. Different kinds of days? Set up day types below.</p>`}
      <label class="label" for="b-fStart" style="display:block;margin-top:10px">First day</label><input type="date" id="b-fStart" value="${t}" max="${t}" aria-label="First day of the focus">
      <p class="note">Already started? Pick the real first day, then fill in past days on the Log (‹ arrows).</p>
      <div class="btns"><button class="btn primary" id="b-startFocus">Start my focus behavior</button></div>` : `<p class="note">Add behaviors first.</p>`}</div>`;
  return `<div class="card"><h2>🎯 Focus behavior${running.length > 1 ? "s" : ""}</h2>
      ${running.map(block).join("")}
      ${picker}
      ${parked}
      ${running.length ? `<p class="note">Focus days keep their scores after the focus ends. To change one, end it and pick a new one.</p>` : ""}${hist}${focusHelp}</div>`;
}
function dayTypesCard() {
  const types = liveTypes();
  return `<div class="card"><h2>📅 Day types <span class="muted" style="font-size:.8rem;font-weight:400">optional</span></h2>
    <p class="note">Different kinds of days, named by you (e.g. <i>Work day</i> and <i>Day off</i>). Give each its usual weekdays. Behaviors and focus behaviors can then belong to a kind of day, and on other days they don't count as missed. Change one date with a tap on the Log or the start page. When your routine changes, rename, add or retire them; past days keep their history.</p>
    ${types.map(x => `<div class="dtrow"><input value="${esc(x.name)}" data-dtname="${x.id}" maxlength="30" aria-label="Day type name">
      <div class="seg fdow" role="group" aria-label="Usual weekdays">${["S", "M", "T", "W", "T", "F", "S"].map((d, i) => `<label><input type="checkbox" data-dtday="${x.id}|${i}" ${x.days.includes(i) ? "checked" : ""}><span>${d}</span></label>`).join("")}</div>
      <button class="btn sm" data-dtdel="${x.id}">Retire</button></div>`).join("")}
    <form class="add" id="b-dtForm"><input type="text" id="b-dtName" maxlength="30" placeholder="e.g. Work day" aria-label="New day type"><button class="btn sm" type="submit">Add day type</button></form></div>`;
}

function renderData() {
  const all = state.behaviors;
  const first = state.entries.reduce((m, e) => e.d < m ? e.d : m, "9999");
  const types = liveTypes();
  $("#b-v-data").innerHTML = focusCard() + dayTypesCard() + `
    <div class="card manage"><h2>Behaviors</h2>
      <div class="rows">${all.map(b => `<div class="row"><div style="min-width:0">
          <input value="${esc(b.name)}" data-rename="${b.id}" aria-label="Name">
          <div class="muted" style="font-size:.78rem;margin-top:4px">${b.keystone ? "🔑 Keystone · " : ""}${b.polarity === "pos" ? "Positive" : "Negative"} · ${isCount(b) ? "Count" : "Yes/No"} · ${state.entries.filter(e => e.b === b.id).length} entries${b.archived ? " · archived" : ""}</div>
          ${types.length ? `<div class="cchips btypes"><span class="muted" style="font-size:.78rem;align-self:center">Applies on</span>${types.map(x => `<button type="button" data-btype="${b.id}|${x.id}" aria-pressed="${!!(b.types && b.types.includes(x.id))}">${esc(x.name)}s</button>`).join("")}<span class="muted" style="font-size:.78rem;align-self:center">${b.types && b.types.length ? "" : "(every day)"}</span></div>` : ""}
          <label class="wt">Points <input type="number" inputmode="numeric" min="0" max="100" step="1" value="${ptsOn(b, todayKey())}" data-weight="${b.id}" aria-label="Points for ${esc(b.name)}"> pts${isCount(b) ? " each" : ""}</label></div>
          <div class="btns">${pendingConfirm === "del:" + b.id
            ? `<button class="btn sm danger" data-del-yes="${b.id}">Delete with entries</button><button class="btn sm" data-cancel>Keep</button>`
            : `<button class="btn sm" data-keyflip="${b.id}" title="${b.keystone ? "Not a keystone" : "Mark as a keystone"}" aria-pressed="${!!b.keystone}" aria-label="Keystone">🔑</button><button class="btn sm" data-flip="${b.id}" title="Switch positive/negative">${b.polarity === "pos" ? "+" : "−"}</button><button class="btn sm" data-kindflip="${b.id}" title="Switch Yes/No or Count">${isCount(b) ? "#" : "✓"}</button><button class="btn sm" data-arch="${b.id}">${b.archived ? "Restore" : "Archive"}</button><button class="btn sm danger" data-del="${b.id}" aria-label="Delete">✕</button>`}</div></div>`).join("") || `<div class="empty">No behaviors yet.</div>`}</div>
      <h3 style="margin-top:12px">Add a behavior</h3>
      <form class="add" id="b-addForm2"><input type="text" id="b-newName2" placeholder="e.g. Meditate 10 min" maxlength="60" required aria-label="New behavior">
        <div class="seg" role="group" aria-label="Type"><button type="button" class="p" data-pol="pos" aria-pressed="${newPol === "pos"}">Positive</button><button type="button" class="n" data-pol="neg" aria-pressed="${newPol === "neg"}">Negative</button></div>
        <div class="seg" role="group" aria-label="Kind"><button type="button" class="a" data-kind="check" aria-pressed="${newKind === "check"}">Yes/No</button><button type="button" class="a" data-kind="count" aria-pressed="${newKind === "count"}">Count</button></div>
        <button class="btn primary" type="submit">Add</button></form>
      <p class="note">Archiving hides a behavior from the Log and charts but keeps its history. Points = what a behavior earns when done (or costs per slip). New points count from today on; past days keep their old points.</p></div>
    <p class="note">Backup, export, import and erase are in <b>⚙ Data</b> (top right), for the whole app at once.</p>`;
}


// ---------- render + events ----------
function render() {
  if (!root) return;
  root.querySelectorAll("[data-sub]").forEach(b => { if (b.closest(".bsub")) b.setAttribute("aria-pressed", b.dataset.sub === sub); });
  ["today", "insights", "data"].forEach(v => $("#b-v-" + v).hidden = v !== sub);
  $("#b-datebar").hidden = sub !== "today";
  $("#b-warn").hidden = !(tooNew || memoryOnly);
  $("#b-warn").textContent = tooNew ? "Not saving: your behaviors data is from a newer version of the app. Reload to update." : "Not saving: this browser is blocking storage.";
  $("#b-exampleBanner").hidden = !state.example;
  if (sub === "today") renderToday(); else if (sub === "insights") renderInsights(); else renderData();
}
// Re-read storage: the old Tally Ledger app (same web address, same data) may have written in the meantime.
function reload() {
  if (memoryOnly) return;
  const s = load(); if (s) { state = s; hadData = true; fillB(); reindex(); }
}

function wire() {
root.addEventListener("click", async ev => {
  const el = ev.target.closest("button"); if (!el) return;
  const ds = el.dataset;
  if (ds.sub) { sub = ds.sub; pendingConfirm = null; saveUi(); render(); scrollTo(0, 0); return; }
  if (ds.toggle) { toggle(ds.toggle, day); render(); return; }
  if (ds.inc) { bump(ds.inc, day, 1); render(); return; }
  if (ds.dec) { bump(ds.dec, day, -1); render(); return; }
  if (ds.kind) { newKind = ds.kind; root.querySelectorAll("[data-kind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.kind === newKind)); return; }
  if (ds.kindflip) { const b = byId(ds.kindflip); if (isCount(b)) delete b.kind; else b.kind = "count"; save(); render(); toast(isCount(b) ? "Now a Count behavior" : "Now a Yes/No behavior (counts are kept)"); return; }
  if (ds.pol) { newPol = ds.pol; root.querySelectorAll("[data-pol]").forEach(b => b.setAttribute("aria-pressed", b.dataset.pol === newPol)); return; }
  if (ds.range) { range = +ds.range; saveUi(); render(); return; }
  if (ds.flip) { const b = byId(ds.flip); b.polarity = b.polarity === "pos" ? "neg" : "pos"; save(); render(); return; }
  if (ds.na) { const k = ds.na + "|" + day; if (state.na[k]) delete state.na[k]; else state.na[k] = true; save(); render(); return; }
  if (ds.btype) { const [bid, tid] = ds.btype.split("|"), b = byId(bid); b.types = b.types || []; b.types = b.types.includes(tid) ? b.types.filter(x => x !== tid) : b.types.concat(tid); if (!b.types.length) delete b.types; save(); render(); return; }
  if (ds.dtdel) { const x = typeById(ds.dtdel); if (x) { x.archived = true; for (const f of state.focuses) if (!f.end && f.types && f.types.includes(x.id)) toast("A running focus uses it: it keeps its history"); save(); render(); toast(`${x.name} retired. Past days keep it.`); } return; }
  if (ds.endfocus) { pendingConfirm = "endfocus:" + ds.endfocus; render(); return; }
  if (ds.endfocusyes) { const t = todayKey(), f = state.focuses.find(x => x.id === ds.endfocusyes);
    if (f) { const pr = progress(f, t); if (pr && pr.met) f.met = true; else if (f.goal) { const w = $("#b-endWhy"); if (!w || !w.value.trim()) return; f.endReason = w.value.trim(); } if (f.start >= t) state.focuses = state.focuses.filter(x => x !== f); else f.end = addDays(t, -1); }
    pendingConfirm = null; save(); render(); toast("Focus ended. Pick your next focus behavior when you're ready."); return; }
  if (ds.fxsave) { const t = todayKey(), f = state.focuses.find(x => x.id === ds.fxsave), v = +$("#b-fX-" + ds.fxsave).value; if (!isBoost(f) || f.end) return;
    if (!(v >= 1 && v <= 10)) { toast("Pick a number from 1 to 10"); return; }
    if (xOn(f, t) !== v) { f.xs = (f.xs || []).filter(x => x.from < t); if (!f.xs.length && f.start < t) f.xs.push({ from: f.start, x: FOCUS_X }); f.xs.push({ from: t, x: v }); save(); }
    render(); toast(`Focus behavior counts ${fmtX(v)} from today`); return; }
  if (ds.keyflip) { const b = byId(ds.keyflip); if (b.keystone) delete b.keystone; else b.keystone = true; save(); render(); toast(b.keystone ? "🔑 Marked as a keystone" : "No longer a keystone"); return; }
  if (ds.arch) { const b = byId(ds.arch); b.archived = !b.archived; save(); render(); return; }
  if (ds.del) { pendingConfirm = "del:" + ds.del; render(); return; }
  if (ds.delYes) { state.behaviors = state.behaviors.filter(b => b.id !== ds.delYes); state.entries = state.entries.filter(e => e.b !== ds.delYes); pendingConfirm = null; reindex(); save(); render(); toast("Deleted"); return; }
  if ("cancel" in ds) { pendingConfirm = null; render(); return; }
  if (ds.unpark) { state.parked = state.parked.filter(p => p.id !== ds.unpark); save(); render(); return; }
  switch (el.id) {
    case "b-prevDay": day = addDays(day, -1); render(); break;
    case "b-nextDay": if (day < todayKey()) { day = addDays(day, 1); render(); } break;
    case "b-startFocus": { const ids = [...root.querySelectorAll("[data-fpick]:checked")].map(x => x.dataset.fpick).slice(0, 1);
      if (!ids.length) { toast("Pick one behavior"); break; }
      const g = (root.querySelector('[name="b-fGoal"]:checked') || {}).value, num = (id, lo, hi, dflt) => { const v = Math.round(+$(id).value); return v >= lo && v <= hi ? v : dflt; };
      const ftypes = [...root.querySelectorAll("[data-ftype]:checked")].map(x => x.dataset.ftype), running = state.focuses.filter(x => !x.end);
      if (running.length && !ftypes.length) { toast("Pick the kind of day it's for"); break; }
      if (running.some(r => overlap(r.types, ftypes))) { toast("Those days already have a focus behavior. End it first, or pick other days."); break; }
      const st = $("#b-fStart").value, t0 = todayKey(), start = /^\d{4}-\d{2}-\d{2}$/.test(st) && st <= t0 && !state.focuses.some(x => x.end && x.end >= st && overlap(x.types, ftypes)) ? st : t0;
      const xv = +$("#b-fXnew").value, nf = { id: uid(), start, end: null, mode: "boost", behaviors: ids, xs: [{ from: start, x: xv >= 1 && xv <= 10 ? xv : FOCUS_X }] }, why = $("#b-fWhy").value.trim(); if (why) nf.why = why;
      if (g === "hits") { const of = num("#b-fOf", 1, 90, 14); nf.goal = { hits: Math.min(of, num("#b-fHits", 1, 60, 10)), of }; } else if (g === "days") nf.goal = { days: num("#b-fDays", 1, 365, 30) };
      if (ftypes.length) nf.types = ftypes; else if (root.querySelector("[data-fdow]")) { const on = [...root.querySelectorAll("[data-fdow]:checked")].map(x => +x.dataset.fdow); if (!on.length) { toast("Pick at least one day it applies"); break; } if (on.length < 7) nf.on = on; }
      state.focuses.push(nf); save(); render(); toast(`🎯 Focus behavior: ${byId(ids[0]).name}`); break; }
    case "b-clearExample": state = fresh(); reindex(); save(); render(); toast("Cleared. Add your first behavior below."); break;
  }
});
root.addEventListener("input", ev => { if (ev.target.id === "b-endWhy") { const b = root.querySelector("[data-endfocusyes]"); if (b) b.disabled = !ev.target.value.trim(); } });
root.addEventListener("submit", ev => {
  if (ev.target.id === "b-parkForm") { ev.preventDefault(); const v = $("#b-parkText").value.trim(); if (!v) return; state.parked.push({ id: uid(), text: v, at: new Date().toISOString() }); save(); render(); toast("💡 Parked. It waits its turn."); return; }
  if (ev.target.id === "b-dtForm") { ev.preventDefault(); const v = $("#b-dtName").value.trim(); if (!v) return; const used = liveTypes().flatMap(x => x.days); state.dayTypes.push({ id: uid(), name: v, days: [0, 1, 2, 3, 4, 5, 6].filter(i => !used.includes(i)) }); save(); render(); toast(`Day type added: ${v}. Tick its usual weekdays.`); return; }
  if (ev.target.id !== "b-addForm" && ev.target.id !== "b-addForm2") return; ev.preventDefault();
  const name = ev.target.querySelector("input[type=text]").value.trim(); if (!name) return;
  if (state.example) { state = fresh(); reindex(); toast("Example data cleared"); }
  const nb = { id: uid(), name, polarity: newPol, created: todayKey(), archived: false }; if (newKind === "count") nb.kind = "count";
  state.behaviors.push(nb); save(); render();
  const f = focusOn(todayKey()); toast(f && !isBoost(f) ? `Added ${name}. Your old focus is running, so it's under "Outside the focus" on the Log until you end that focus.` : `Added ${name}`);
});
root.addEventListener("change", ev => {
  const el = ev.target;
  if (el.id === "b-dayPick" && el.value) { day = el.value > todayKey() ? todayKey() : el.value; render(); }
  else if (el.id === "b-focusSel") { focusB = el.value; render(); }
  else if (el.dataset.dayov) { setDayType(el.dataset.dayov, el.value); render(); }
  else if (el.dataset.dtname) { const x = typeById(el.dataset.dtname), v = el.value.trim(); if (x && v) { x.name = v; save(); render(); } }
  else if (el.dataset.dtday) { const [id, i] = el.dataset.dtday.split("|"), x = typeById(id), n = +i; if (x) { x.days = el.checked ? [...new Set(x.days.concat(n))].sort() : x.days.filter(y => y !== n); if (el.checked) for (const y of liveTypes()) if (y !== x) y.days = y.days.filter(z => z !== n); save(); render(); } }
  else if (el.dataset.weight) { const b = byId(el.dataset.weight), v = Math.round(Number(el.value)); if (!(v >= 0 && v <= 100)) { el.value = ptsOn(b, todayKey()); toast("Points must be 0–100"); return; } if (setWeight(b, v)) { save(); toast(`${b.name}: ${v} pts from today on`); } }
  else if (el.dataset.rename) { const b = byId(el.dataset.rename), v = el.value.trim(); if (v) { b.name = v; save(); toast("Renamed"); } else el.value = b.name; }
});
// roll over to the new day if the app stays open past midnight
let lastToday = todayKey();
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (syncTimer && dirty()) { clearTimeout(syncTimer); syncNow(); } return; } reload(); look(); if (todayKey() !== lastToday) { if (day === lastToday) day = todayKey(); lastToday = todayKey(); } render(); autoBackup(); });
addEventListener("online", () => { autoBackup(); syncNow(); });
addEventListener("focus", look);
setInterval(() => { if (!document.hidden && Date.now() - lastLook > SYNC_LOOK) syncNow(); }, 15000);
// Another window of the same site (e.g. the old Tally Ledger app) saved: pick up its changes.
addEventListener("storage", e => { if (e.key === KEY) { reload(); render(); } });
}


let mounted = false;
return {
  mount(el, h) {
    root = el; hooks = Object.assign(hooks, h || {});
    root.innerHTML = `<div class="seg bsub" role="group" aria-label="Behaviors section"><button type="button" data-sub="today">Log</button><button type="button" data-sub="insights">Insights</button><button type="button" data-sub="data">Manage</button></div>
  <p class="bwarn" id="b-warn" hidden></p>
  <div id="b-exampleBanner" class="banner" hidden><p><strong>These are example habits with made-up history.</strong> Clear them when you're ready to start your own.</p><button class="btn sm" id="b-clearExample">Start fresh</button></div>
  <div class="datebar" id="b-datebar"><button id="b-prevDay" aria-label="Previous day">‹</button><div class="d"><strong id="b-dayLabel">Today</strong><input type="date" id="b-dayPick" aria-label="Pick a date"></div><button id="b-nextDay" aria-label="Next day">›</button></div>
  <div class="bview" id="b-v-today"></div><div class="bview" id="b-v-insights" hidden></div><div class="bview" id="b-v-data" hidden></div>`;
    wire(); mounted = true;
    if (hadData && !tooNew) save(); // stores a migrated copy (the untouched old one was copied aside first)
    render(); autoBackup(); syncNow();
  },
  show() { if (!mounted) return; reload(); render(); autoBackup(); },
  // ---- used by the app's ⚙ Data view: one backup for everything ----
  data() { return { version: DATA_V, behaviors: state.behaviors, entries: state.entries, focuses: state.focuses, parked: state.parked, dayTypes: state.dayTypes, dayOv: state.dayOv, na: state.na }; },
  // ---- focus behavior card on the start page: the running focus, one tap to mark today done ----
  // null = nothing to show (no behaviors yet); { empty: true } = no focus behavior: ask the person to pick one.
  focusNow() {
    if (!mounted) return null; reload();
    const t = todayKey(), f = state.focuses.find(x => !x.end && inRange(x, t) && fApplies(x, t)), tNow = typeOn(t);
    const dayType = liveTypes().length ? { id: tNow, name: tNow ? typeById(tNow).name : "", changed: !!state.dayOv[t], types: liveTypes().map(x => ({ id: x.id, name: x.name })) } : null;
    if (!f) return active().length ? { empty: true, label: FOCUS_WORD, dayType, forType: state.focuses.some(x => !x.end) && tNow ? typeById(tNow).name : "" } : null;
    const pr = progress(f, t);
    return { label: FOCUS_WORD, dayType, old: !isBoost(f), x: isBoost(f) ? xOn(f, t) : null, why: f.why || "", goal: goalText(f), met: !!(pr && pr.met),
      items: f.behaviors.map(byId).filter(Boolean).map(b => ({ id: b.id, name: b.name, pos: b.polarity === "pos", done: has(b.id, t), count: isCount(b) })),
      rows: pr ? pr.rows.map(r => ({ name: r.name, text: r.text, frac: r.frac })) : [] };
  },
  setDayType(d, id) { setDayType(d, id); render(); },
  manage() { sub = "data"; pendingConfirm = null; saveUi(); }, // the start page's Manage button opens Behaviors › Manage
  focusTick(id) { const b = byId(id); if (!b) return; if (isCount(b)) bump(id, todayKey(), 1); else toggle(id, todayKey()); render(); },
  summary() { return `${state.behaviors.length} behaviors · ${state.entries.length} behavior entries${state.focuses.length ? ` · ${state.focuses.length} focuses` : ""}`; },
  csv: () => toCSV(),
  importText(text) { const m = importText(text); render(); return m; }, // throws a readable Error when the text isn't usable
  wipe() { state = fresh(); pendingConfirm = null; reindex(); save(); render(); },
  cloudCard: () => cloudCard(),
  cloudClick(id) {
    switch (id) {
      case "b-authMode": authMode = authMode === "up" ? "in" : "up"; cloudMsg = ""; hooks.onCloud(); return true;
      case "b-cloudBackup": cloudRun(async () => { await backupNow(); return "Backed up. 🎉"; }); return true;
      case "b-cloudRestore": cloudRun(restoreLatest); return true;
      case "b-syncMine": syncNow("mine"); return true;
      case "b-syncTheirs": syncNow("theirs"); return true;
      case "b-cloudOut": cloud = { session: null, last: null, lastSig: null, device: cloud.device }; syncAsk = null; saveCloud(); cloudMsg = "Signed out. Your data is still on this phone."; hooks.onCloud(); return true;
    }
    return false;
  },
  cloudSubmit() { const email = document.getElementById("b-authEmail").value.trim(), pass = document.getElementById("b-authPass").value;
    cloudRun(async () => { const m = await signIn(email, pass, authMode === "up"); if (cloud.session) { authMode = "in"; autoBackup(); setTimeout(() => syncNow(), 0); } return m; }); },
  autoBackup: () => autoBackup(),
  changed: () => changed(),
  syncCard: () => syncCard(),
  // ---- assistant inbox (see INBOX.md): proposed changes waiting for the person's review ----
  signedIn: () => !!cloud.session,
  async inboxPending() {
    if (!cloud.session || navigator.onLine === false) return null;
    const t = await token();
    return api("/rest/v1/inbox?select=id,created_at,source,spec,op&status=eq.pending&order=created_at.asc&limit=50", { headers: { Authorization: "Bearer " + t } });
  },
  async inboxMark(id, status) {
    const t = await token();
    await api("/rest/v1/inbox?id=eq." + encodeURIComponent(id), { method: "PATCH", headers: { Authorization: "Bearer " + t, Prefer: "return=minimal" }, body: JSON.stringify({ status, decided_at: new Date().toISOString() }) });
  }
};
})();
