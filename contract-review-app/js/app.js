/* Contract Review Toolkit: application logic. Runs entirely in the browser; nothing is sent anywhere. */
(function () {
  "use strict";
  var LS_KEY = "crt_reviews_v1", LS_CUR = "crt_current_v1";
  var ST = { "": "Not reviewed", ok: "Accepted (reason)", flag: "Flag: issue", changed: "Changed (redlined)", assoc: "Associate to decide", client: "Client to confirm", na: "N/A" };
  var ISSUE = { flag: 1, changed: 1, assoc: 1, client: 1 };
  var STPRI = { client: 0, assoc: 1, flag: 2, changed: 3 };
  var SEV = { 3: "Critical", 2: "Important", 1: "Standard" };
  var store = { reviews: {}, cur: null }, memOnly = false;
  var ui = { tab: "setup", filter: "all", q: "", libTab: "method", scan: null, scanText: "", open: {} };

  /* ---------- utilities ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function uid() { return "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function nowISO() { return new Date().toISOString(); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleString(); } catch (e) { return iso; } }
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2200); }
  function copyText(text) {
    function fallback() { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Copied to clipboard"); } catch (e) { toast("Copy failed: select and copy manually"); } document.body.removeChild(ta); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(function () { toast("Copied to clipboard"); }, fallback); } else fallback();
  }
  function download(name, mime, content) { var blob = new Blob([content], { type: mime }); var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function safeName(s) { return (s || "contract-review").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").slice(0, 60) || "contract-review"; }

  /* ---------- storage ---------- */
  function blankReview() { return { id: uid(), meta: { matter: "", client: "", counterparty: "", type: "", side: "", law: "", reviewer: "", associate: "", deadline: "", docref: "", precedent: "", overall: "", assumptions: "" }, items: {}, timeline: [], created: nowISO(), updated: nowISO() }; }
  function load() {
    try { var raw = localStorage.getItem(LS_KEY); store.reviews = raw ? JSON.parse(raw) : {}; store.cur = localStorage.getItem(LS_CUR); }
    catch (e) { memOnly = true; store.reviews = {}; }
    if (!store.cur || !store.reviews[store.cur]) { var ids = Object.keys(store.reviews); if (ids.length) store.cur = ids.sort(function (a, b) { return (store.reviews[b].updated || "").localeCompare(store.reviews[a].updated || ""); })[0]; else { var r = blankReview(); store.reviews[r.id] = r; store.cur = r.id; } }
  }
  var saveT;
  function save() { R().updated = nowISO(); clearTimeout(saveT); saveT = setTimeout(persist, 250); }
  function persist() { if (memOnly) return; try { localStorage.setItem(LS_KEY, JSON.stringify(store.reviews)); localStorage.setItem(LS_CUR, store.cur); } catch (e) { memOnly = true; toast("Browser storage unavailable: export your review to keep it"); } }
  function R() { return store.reviews[store.cur]; }
  function T() { return CR.types[R().meta.type] || null; }
  function role() { var t = T(), s = R().meta.side; return t && s && t.sides[s] ? t.sides[s].role : ""; }
  function itemState(id) { var r = R(); if (!r.items[id]) r.items[id] = { st: "", cl: "", n: "" }; return r.items[id]; }
  function allItems(t) { var out = []; (t || T()).mods.forEach(function (mid) { var m = CR.mods[mid]; if (m) m.items.forEach(function (it) { out.push(it); }); }); return out; }
  function stats() {
    var t = T(); if (!t) return null; var items = allItems(t), s = { total: items.length, done: 0, issues: 0, critOpen: 0, okNoReason: 0, issueNoNote: 0 };
    items.forEach(function (it) { var x = R().items[it.id] || {}; var st = x.st || ""; if (st) s.done++; if (ISSUE[st]) { s.issues++; if (!(x.n || "").trim()) s.issueNoNote++; } if (!st && it.s === 3) s.critOpen++; if (st === "ok" && it.s >= 2 && !(x.n || "").trim()) s.okNoReason++; });
    return s;
  }

  /* ---------- header ---------- */
  function renderHeader() {
    var r = R(), t = T(), s = stats();
    $("#hdr-matter").textContent = (r.meta.matter || "Untitled review") + (t ? " · " + t.name : "");
    var pct = s ? Math.round(100 * s.done / Math.max(1, s.total)) : 0;
    $("#hdr-progress").innerHTML = s ? '<div class="bar"><span style="width:' + pct + '%"></span></div><span class="muted">' + s.done + "/" + s.total + " reviewed · " + s.issues + " issues · " + s.critOpen + " critical open</span>" : '<span class="muted">Choose a contract type in Setup to begin</span>';
    $all(".tabs button").forEach(function (b) { b.classList.toggle("active", b.dataset.tab === ui.tab); });
    if (memOnly) $("#hdr-progress").insertAdjacentHTML("beforeend", ' <span class="warn-inline">Storage off: export to save</span>');
  }

  /* ---------- SETUP ---------- */
  function typeOptions(sel) {
    var groups = {}, order = [];
    CR.order.forEach(function (id) { var t = CR.types[id]; if (!groups[t.group]) { groups[t.group] = []; order.push(t.group); } groups[t.group].push(t); });
    return '<option value="">Choose contract type…</option>' + order.map(function (g) { return '<optgroup label="' + esc(g) + '">' + groups[g].map(function (t) { return '<option value="' + t.id + '"' + (t.id === sel ? " selected" : "") + ">" + esc(t.name) + "</option>"; }).join("") + "</optgroup>"; }).join("");
  }
  function field(key, label, ph, multi) {
    var v = esc(R().meta[key] || "");
    return '<label class="fld"><span>' + label + "</span>" + (multi ? '<textarea data-meta="' + key + '" rows="3" placeholder="' + esc(ph || "") + '">' + v + "</textarea>" : '<input data-meta="' + key + '" value="' + v + '" placeholder="' + esc(ph || "") + '">') + "</label>";
  }
  function renderSetup() {
    var r = R(), t = T(), ids = Object.keys(store.reviews).sort(function (a, b) { return (store.reviews[b].updated || "").localeCompare(store.reviews[a].updated || ""); });
    var h = '<section class="card"><h2>Saved reviews</h2><div class="row wrap">' +
      '<select id="rev-select">' + ids.map(function (id) { var x = store.reviews[id]; return '<option value="' + id + '"' + (id === store.cur ? " selected" : "") + ">" + esc((x.meta.matter || "Untitled review") + " · " + (CR.types[x.meta.type] ? CR.types[x.meta.type].name : "no type") + " · " + fmtDate(x.updated)) + "</option>"; }).join("") + "</select>" +
      '<button data-act="new-review">+ New review</button><button data-act="dup-review">Duplicate</button><button data-act="export-json">Export review (.json)</button><label class="btn">Import review<input type="file" id="import-file" accept=".json,application/json" hidden></label><button class="danger" data-act="del-review">Delete</button></div>' +
      '<p class="muted small">Reviews are saved automatically in this browser only (localStorage). Use Export to back up or share a review. Pasted contract text in the Scanner is never saved.</p></section>';
    h += '<section class="card"><h2>1 · Contract type & our side</h2><div class="grid2"><label class="fld"><span>Contract type</span><select id="type-select">' + typeOptions(r.meta.type) + "</select></label>";
    h += '<label class="fld"><span>We act for (our client’s side)</span><select id="side-select">' + (t ? '<option value="">Choose side…</option>' + Object.keys(t.sides).map(function (k) { return '<option value="' + k + '"' + (k === r.meta.side ? " selected" : "") + ">" + esc(t.sides[k].label) + "</option>"; }).join("") : '<option value="">Choose a type first</option>') + "</select></label></div>";
    if (t) h += '<p class="desc">' + esc(t.desc) + '</p><p class="muted small">Modules: ' + t.mods.map(function (m) { return esc(CR.mods[m].title); }).join(" · ") + "</p>";
    h += '<label class="fld narrow"><span>Governing law (highlights the relevant jurisdiction notes)</span><select data-meta="law"><option value="">Not chosen / other</option>' + Object.keys(CR.JUR).map(function (k) { return '<option value="' + k + '"' + (r.meta.law === k ? " selected" : "") + ">" + esc(CR.JUR[k]) + "</option>"; }).join("") + "</select></label></section>";
    h += '<section class="card"><h2>2 · Matter details (feed the cover note)</h2><div class="grid2">' + field("matter", "Matter / document name", "e.g. Project Falcon NDA") + field("docref", "Document version / reference", "e.g. Counterparty draft v2, 3 Dec") + field("client", "Our client (exact entity)", "e.g. ABC Industries Pvt Ltd") + field("counterparty", "Counterparty", "e.g. XYZ Capital LLC") + field("associate", "Associate / reviewer you report to", "Name") + field("reviewer", "Your name", "Name") + field("deadline", "Deadline", "e.g. Thu 5pm") + field("precedent", "Precedent / playbook used", "e.g. 2025 NDA with XYZ (DMS #1234) or “none found”") + "</div>" +
      field("overall", "Overall view (one line)", "e.g. Broadly market, but 4 points need decisions before it goes back", false) + field("assumptions", "Assumptions (stated assumptions are facts the reviewer can correct)", "e.g. We act for the Recipient; Indian law and Mumbai courts preferred", true) + "</section>";
    h += '<section class="card"><h2>3 · How to use this toolkit</h2><ol class="steps"><li><b>Intake</b>: fill in the above, then do the “Before you read” module in the Checklist.</li><li><b>Scanner</b>: paste the contract text to find red-flag words, every time period, possibly missing clauses, unused definitions and broken cross-references.</li><li><b>Checklist</b>: work through each item; set a status, the clause number and your note (Issue → Risk → Recommendation → Ask). Short on time? Use the “Critical only” filter.</li><li><b>Timeline</b>: capture every period and deadline, including clauses with no period (probably perpetual).</li><li><b>Output</b>: generate the cover note, ranked issues list and Timeline Table; copy, download as Word, or print to PDF.</li></ol><p class="disclaimer">' + esc(CR.ref.disclaimer) + "</p></section>";
    return h;
  }

  /* ---------- CHECKLIST ---------- */
  function counterKey(k) { return { buyer: "seller", seller: "buyer", recipient: "discloser", discloser: "recipient" }[k]; }
  function keyLabel(k) {
    var t = T(); if (t) { for (var s in t.sides) if (t.sides[s].role === k) return t.sides[s].label; }
    return { buyer: "Customer / buyer / receiving side", seller: "Supplier / seller / providing side", recipient: "Recipient", discloser: "Discloser", any: "Note" }[k] || k;
  }
  function positionsHTML(p) {
    if (!p) return ""; var ro = role(), keys = Object.keys(p), h = "";
    if (ro && ro !== "both" && p[ro]) {
      h += '<div class="pos mine"><b>Push for (our side, ' + esc(keyLabel(ro)) + "):</b> " + esc(p[ro]) + "</div>";
      var ck = counterKey(ro); if (ck && p[ck]) h += '<div class="pos theirs"><b>Expect the other side to push for:</b> ' + esc(p[ck]) + "</div>";
      keys.forEach(function (k) { if (k !== ro && k !== ck) h += '<div class="pos"><b>' + esc(keyLabel(k)) + ":</b> " + esc(p[k]) + "</div>"; });
    } else keys.forEach(function (k) { h += '<div class="pos"><b>' + esc(keyLabel(k)) + ":</b> " + esc(p[k]) + "</div>"; });
    return '<div class="blk"><h5>Positions</h5>' + h + "</div>";
  }
  function jurHTML(j) {
    if (!j) return ""; var law = R().meta.law, keys = Object.keys(j);
    keys.sort(function (a, b) { return (a === law ? -1 : 0) - (b === law ? -1 : 0); });
    return '<div class="blk"><h5>Jurisdiction notes</h5>' + keys.map(function (k) { return '<div class="jur' + (k === law ? " hl" : "") + '"><span class="jtag">' + esc(k) + "</span> " + esc(j[k]) + "</div>"; }).join("") + "</div>";
  }
  function itemVisible(it, st) {
    var f = ui.filter;
    if (f === "crit" && it.s !== 3) return false;
    if (f === "imp" && it.s < 2) return false;
    if (f === "open" && st.st) return false;
    if (f === "issues" && !ISSUE[st.st]) return false;
    if (f === "ok" && st.st !== "ok") return false;
    if (f === "tl" && !it.tl) return false;
    if (ui.q) { var q = ui.q.toLowerCase(); var hay = (it.t + " " + it.d + " " + (it.r || "") + " " + (it.f || []).join(" ") + " " + JSON.stringify(it.j || {}) + " " + JSON.stringify(it.p || {}) + " " + (st.n || "") + " " + (st.cl || "")).toLowerCase(); if (hay.indexOf(q) < 0) return false; }
    return true;
  }
  function itemHTML(it) {
    var st = itemState(it.id);
    var sel = '<select class="st" data-item="' + it.id + '" data-f="st">' + Object.keys(ST).map(function (k) { return '<option value="' + k + '"' + (st.st === k ? " selected" : "") + ">" + ST[k] + "</option>"; }).join("") + "</select>";
    var body = '<div class="it-body"><p><b>What to check:</b> ' + esc(it.d) + "</p>" + (it.r ? '<p><b>Why it matters:</b> ' + esc(it.r) + "</p>" : "") +
      (it.f && it.f.length ? '<div class="blk"><h5>Red flags</h5><ul class="flags">' + it.f.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" : "") +
      positionsHTML(it.p) + jurHTML(it.j) +
      (it.c ? '<div class="blk"><h5>Model comment</h5><pre class="model">' + esc(it.c) + '</pre><button class="sm" data-act="use-model" data-item="' + it.id + '">Insert into my note</button></div>' : "") +
      '<div class="note-row"><label class="fld"><span>My note (Issue → Risk → Recommendation → Ask, or the reason for accepting)</span><textarea data-item="' + it.id + '" data-f="n" rows="4">' + esc(st.n) + "</textarea></label>" +
      '<div class="row wrap"><button class="sm" data-act="tpl-issue" data-item="' + it.id + '">Insert issue template</button><button class="sm" data-act="tpl-ok" data-item="' + it.id + '">Insert “accepted because” template</button>' + (it.tl ? '<button class="sm" data-act="to-timeline" data-item="' + it.id + '">Add to Timeline</button>' : "") + "</div></div></div>";
    var open = ui.open[it.id];
    return '<div class="item sev' + it.s + '" data-status="' + esc(st.st) + '" id="it-' + it.id.replace(/\./g, "_") + '"><div class="it-hd"><button class="it-toggle" data-act="toggle" data-item="' + it.id + '" aria-expanded="' + (open ? "true" : "false") + '"><span class="chev">' + (open ? "▾" : "▸") + '</span><span class="sev-pill s' + it.s + '">' + SEV[it.s] + "</span>" + (it.tl ? '<span class="tl-pill" title="Feeds the Timeline Table">⏱</span>' : "") + '<span class="it-title">' + esc(it.t) + '</span></button><span class="it-ctrl"><input class="cl" placeholder="Cl." title="Clause number" data-item="' + it.id + '" data-f="cl" value="' + esc(st.cl) + '">' + sel + "</span></div>" + body.replace('<div class="it-body">', '<div class="it-body"' + (open ? "" : " hidden") + ">") + "</div>";
  }
  function modProgress(m) { var n = 0, d = 0, iss = 0; m.items.forEach(function (it) { var x = R().items[it.id] || {}; n++; if (x.st) d++; if (ISSUE[x.st]) iss++; }); return d + "/" + n + " reviewed" + (iss ? " · " + iss + " issues" : ""); }
  function renderChecklist() {
    var t = T(); if (!t) return '<section class="card"><h2>No contract type chosen</h2><p>Go to <a href="#" data-goto="setup">Setup</a> and choose the contract type and our side.</p></section>';
    var h = '<div class="toolbar card"><label>Show <select id="flt">' + [["all", "All items"], ["crit", "Critical only (express review)"], ["imp", "Critical + important"], ["open", "Not yet reviewed"], ["issues", "My issues (flag / changed / decide / confirm)"], ["ok", "Accepted"], ["tl", "Timeline-relevant (⏱)"]].map(function (o) { return '<option value="' + o[0] + '"' + (ui.filter === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + '</select></label><input id="q" type="search" placeholder="Search checklist and notes…" value="' + esc(ui.q) + '"><button data-act="expand">Expand all</button><button data-act="collapse">Collapse all</button>' + (role() ? '<span class="muted small">Positions shown for: <b>' + esc(t.sides[R().meta.side].label) + "</b></span>" : '<span class="warn-inline">Choose our side in Setup to see tailored positions</span>') + "</div>";
    var shown = 0;
    t.mods.forEach(function (mid, mi) {
      var m = CR.mods[mid]; if (!m) return; var items = m.items.filter(function (it) { return itemVisible(it, itemState(it.id)); }); if (!items.length) return; shown += items.length;
      h += '<section class="module card" id="mod-' + mid + '"><div class="mod-hd"><h2>' + (mi + 1) + ". " + esc(m.title) + '</h2><span class="mod-prog" data-mod="' + mid + '">' + modProgress(m) + "</span></div>" + (m.intro ? '<p class="intro">' + esc(m.intro) + "</p>" : "") + items.map(itemHTML).join("") + "</section>";
    });
    if (!shown) h += '<section class="card"><p>No items match this filter.</p></section>';
    return h;
  }

  /* ---------- SCANNER ---------- */
  var NUMW = "(?:\\d+(?:\\.\\d+)?|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|one hundred(?: and)? eighty|hundred)";
  var TIME_RE = new RegExp("\\b" + NUMW + "(?:\\s*\\(\\s*\\d+\\s*\\))?\\s*(?:\\(?\\s*(?:business|working|calendar|banking|clear)\\s*\\)?\\s*)?(?:hour|day|week|month|year)s?\\b", "gi");
  function reEscape(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function ctx(text, i, len, w) { w = w || 110; var a = Math.max(0, i - w), b = Math.min(text.length, i + len + w); return (a > 0 ? "…" : "") + esc(text.slice(a, i)) + "<mark>" + esc(text.slice(i, i + len)) + "</mark>" + esc(text.slice(i + len, b)) + (b < text.length ? "…" : ""); }
  function headingsOf(text) { var hs = [], re = /^[ \t]*((?:\d+\.)*\d+)[.)]?[ \t]+(?=[A-Za-z(“"‘'])/gm, mm; while ((mm = re.exec(text))) hs.push({ n: mm[1], i: mm.index }); return hs; }
  function clauseAt(hs, i) { var c = ""; for (var k = 0; k < hs.length; k++) { if (hs[k].i <= i) c = hs[k].n; else break; } return c; }
  function scan(text) {
    var t = T(), res = { words: (text.match(/\S+/g) || []).length };
    var hs = headingsOf(text); res.headings = hs.length;
    var exp = CR.EXPECT_COMMON.concat(t && t.expect ? t.expect : []); var seen = {};
    res.expect = exp.filter(function (e) { if (seen[e[0]]) return false; seen[e[0]] = 1; return true; }).map(function (e) { return { label: e[0], found: e[1].test(text) }; });
    var times = [], mm; TIME_RE.lastIndex = 0; while ((mm = TIME_RE.exec(text))) times.push({ i: mm.index, m: mm[0], cl: clauseAt(hs, mm.index) }); res.times = times;
    var vag = []; CR.ref.vague.forEach(function (w) { var re = new RegExp("\\b" + reEscape(w) + "\\b", "gi"), x; while ((x = re.exec(text))) vag.push({ i: x.index, m: x[0], cl: clauseAt(hs, x.index) }); }); vag.sort(function (a, b) { return a.i - b.i; }); res.vague = vag;
    var kws = CR.KW_COMMON.concat(t && t.kw ? t.kw : []), kwRes = [], ks = {};
    kws.forEach(function (w) { var lw = w.toLowerCase(); if (ks[lw]) return; ks[lw] = 1; var re = new RegExp("\\b" + reEscape(w), "gi"), x, hits = []; while ((x = re.exec(text))) { hits.push({ i: x.index, m: x[0], cl: clauseAt(hs, x.index) }); if (hits.length > 60) break; } if (hits.length) kwRes.push({ w: w, hits: hits }); });
    kwRes.sort(function (a, b) { return b.hits.length - a.hits.length; }); res.kw = kwRes;
    var defs = {}, d1 = /[“"]([A-Z][A-Za-z0-9&\-\/' ]{1,60}?)[”"]\s*(?:means|shall mean|has the meaning|have the meaning|includes|shall include|refers to)/g, d2 = /\((?:the |each a |each an |each, a |together,? the |collectively,? the |hereinafter |hereinafter referred to as (?:the )?)?[“"]([A-Z][A-Za-z0-9&\-\/' ]{1,60}?)[”"]\)/g;
    [d1, d2].forEach(function (re) { var x; while ((x = re.exec(text))) defs[x[1].trim()] = 1; });
    res.defs = Object.keys(defs).map(function (k) { var c = (text.match(new RegExp("\\b" + reEscape(k) + "\\b", "g")) || []).length; return { term: k, count: c }; }).sort(function (a, b) { return a.count - b.count; });
    var refs = [], hset = {}; hs.forEach(function (h) { hset[h.n] = 1; });
    var rre = /\b(Clause|Section|Article|Paragraph|Para\.?)s?\s+((?:\d+\.)*\d+)/g, x2; while ((x2 = rre.exec(text))) { var n = x2[2]; if (hs.length >= 5 && !hset[n] && !hset[n.split(".")[0]] ) refs.push({ i: x2.index, m: x2[0] }); else if (hs.length >= 5 && !hset[n]) refs.push({ i: x2.index, m: x2[0], soft: 1 }); }
    res.badRefs = refs.filter(function (r) { return !r.soft; }); res.softRefs = refs.filter(function (r) { return r.soft; });
    var schRe = /\b(Schedule|Annex(?:ure)?|Exhibit|Appendix)\s+([A-Z0-9]+)\b/g, sx, sch = {}; while ((sx = schRe.exec(text))) { var key = sx[1] + " " + sx[2]; sch[key] = (sch[key] || 0) + 1; }
    res.sched = Object.keys(sch).map(function (k) { var parts = k.split(" "); var hd = new RegExp("^[ \\t]*" + reEscape(parts[0]) + "[ \\t]+" + reEscape(parts[1]) + "\\b", "mi").test(text); return { k: k, n: sch[k], heading: hd }; });
    var money = {}, mre = /(?:₹|Rs\.?|INR|USD|US\$|\$|£|GBP|€|EUR|SGD|S\$|AED)\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:crores?|lakhs?|lacs?|million|billion|mn|bn|m|k)\b)?|\b\d[\d,]*(?:\.\d+)?\s?(?:crores?|lakhs?|lacs?)\b/gi, mx; while ((mx = mre.exec(text))) { var mk = mx[0].trim(); money[mk] = (money[mk] || 0) + 1; }
    res.money = Object.keys(money).map(function (k) { return { m: k, n: money[k] }; });
    return res;
  }
  function renderScanner() {
    var h = '<section class="card"><h2>Contract text scanner</h2><p class="muted">Paste the contract text (copy from Word or PDF). The scan runs only inside this browser tab. The text is not saved or sent anywhere, and it is cleared when you close or reload the page.</p><textarea id="scan-text" rows="12" placeholder="Paste contract text here…">' + esc(ui.scanText) + '</textarea><div class="row wrap"><button class="primary" data-act="scan">Scan</button><button data-act="scan-clear">Clear</button>' + (T() ? '<span class="muted small">Using checks for: <b>' + esc(T().name) + "</b></span>" : '<span class="warn-inline">Tip: choose the contract type in Setup for type-specific checks</span>') + "</div></section>";
    var s = ui.scan; if (!s) return h;
    var text = ui.scanText;
    h += '<section class="card"><h2>Results</h2><p class="muted">' + s.words + " words · " + s.headings + " numbered headings detected · " + s.times.length + " time periods · " + s.vague.length + " vague or open-ended time words · " + s.kw.length + " red-flag keywords found</p></section>";
    h += '<section class="card"><h3>1 · Clauses expected for this type: found or possibly missing</h3><p class="muted small">This is a keyword test only. “Not found” means check whether the clause exists (it may use different wording) and, if it is absent, whether that is a problem.</p><ul class="expect">' + s.expect.map(function (e) { return '<li class="' + (e.found ? "ok" : "miss") + '">' + (e.found ? "✓ " : "⚠ Not found: ") + esc(e.label) + "</li>"; }).join("") + "</ul></section>";
    h += '<section class="card"><h3>2 · Every time period (feed the Timeline Table)</h3>' + (s.times.length ? '<table class="tbl"><tr><th>Cl. (guess)</th><th>Period</th><th>Context</th><th></th></tr>' + s.times.map(function (x, k) { return "<tr><td>" + esc(x.cl) + "</td><td><b>" + esc(x.m) + "</b></td><td class=\"ctx\">" + ctx(text, x.i, x.m.length) + '</td><td><button class="sm" data-act="scan-tl" data-kind="times" data-k="' + k + '">+ Timeline</button></td></tr>'; }).join("") + "</table>" : "<p>No numeric time periods found. Check whether the contract has any end date at all.</p>") + "</section>";
    h += '<section class="card"><h3>3 · Vague or open-ended time words</h3><p class="muted small">Each is a candidate flag: undefined (“promptly”), absolute (“immediately”) or unlimited (“perpetual”, “survive” without a period).</p>' + (s.vague.length ? '<table class="tbl"><tr><th>Cl. (guess)</th><th>Word</th><th>Context</th><th></th></tr>' + s.vague.map(function (x, k) { return "<tr><td>" + esc(x.cl) + "</td><td><b>" + esc(x.m) + "</b></td><td class=\"ctx\">" + ctx(text, x.i, x.m.length) + '</td><td><button class="sm" data-act="scan-tl" data-kind="vague" data-k="' + k + '">+ Timeline</button></td></tr>'; }).join("") + "</table>" : "<p>None found.</p>") + "</section>";
    h += '<section class="card"><h3>4 · Red-flag keywords</h3>' + (s.kw.length ? s.kw.map(function (k) { return '<details class="kw"><summary><b>' + esc(k.w) + "</b> × " + k.hits.length + "</summary>" + k.hits.slice(0, 25).map(function (x) { return '<div class="ctx">' + (x.cl ? "<span class=\"jtag\">cl. " + esc(x.cl) + "</span> " : "") + ctx(text, x.i, x.m.length, 90) + "</div>"; }).join("") + (k.hits.length > 25 ? '<div class="muted small">…more</div>' : "") + "</details>"; }).join("") : "<p>None found.</p>") + "</section>";
    h += '<section class="card"><h3>5 · Defined terms</h3><p class="muted small">A term that appears only once was defined but never used (orphan definition), or is used with different wording elsewhere. Check each one.</p>' + (s.defs.length ? '<table class="tbl"><tr><th>Defined term</th><th>Occurrences</th><th></th></tr>' + s.defs.map(function (d) { return "<tr><td>" + esc(d.term) + "</td><td>" + d.count + "</td><td>" + (d.count <= 1 ? '<span class="warn-inline">Defined but not used</span>' : d.count === 2 ? '<span class="muted">Used once</span>' : "") + "</td></tr>"; }).join("") + "</table>" : "<p>No definitions detected in the standard formats (“Term” means… / (the “Term”)).</p>") + "</section>";
    h += '<section class="card"><h3>6 · Cross-references and schedules</h3>' + (s.headings < 5 ? '<p class="muted">Too few numbered headings detected to check cross-references reliably (headings may not have pasted as numbered lines).</p>' : (s.badRefs.length || s.softRefs.length ? '<ul>' + s.badRefs.map(function (r) { return '<li class="miss">⚠ ' + esc(r.m) + ' (no matching heading found) <span class="ctx">' + ctx(text, r.i, r.m.length, 60) + "</span></li>"; }).join("") + s.softRefs.map(function (r) { return '<li>Check: ' + esc(r.m) + ' (sub-clause number not detected as a heading) <span class="ctx">' + ctx(text, r.i, r.m.length, 60) + "</span></li>"; }).join("") + "</ul>" : "<p>✓ All clause references match detected headings.</p>")) +
      (s.sched.length ? '<h4>Schedules / annexures referenced</h4><ul>' + s.sched.map(function (x) { return "<li" + (x.heading ? "" : ' class="miss"') + ">" + esc(x.k) + " (" + x.n + " references) " + (x.heading ? "✓ heading found" : "⚠ no heading found: is it attached?") + "</li>"; }).join("") + "</ul>" : "") + "</section>";
    h += '<section class="card"><h3>7 · Amounts</h3>' + (s.money.length ? '<p class="muted small">Check the currency, words versus figures, and consistency with the commercial terms.</p><ul class="cols">' + s.money.map(function (x) { return "<li>" + esc(x.m) + (x.n > 1 ? " × " + x.n : "") + "</li>"; }).join("") + "</ul>" : "<p>No amounts detected.</p>") + "</section>";
    return h;
  }

  /* ---------- TIMELINE ---------- */
  function renderTimeline() {
    var r = R();
    var h = '<section class="card"><h2>Timeline Table</h2><p class="muted">Every number, period, deadline and vague time word goes here, including clauses with NO period (they are usually perpetual). Add rows from the Scanner or the Checklist (⏱ items), or manually.</p><div class="row wrap"><button data-act="tl-add">+ Add row</button><button data-act="tl-from-check">Add rows for flagged ⏱ checklist items</button><button data-act="tl-sort">Sort by clause</button></div>';
    h += '<table class="tbl edit"><tr><th style="width:8%">Clause</th><th style="width:22%">What</th><th style="width:15%">Period in draft</th><th style="width:25%">Issue</th><th style="width:25%">Proposed</th><th></th></tr>' + (r.timeline.length ? r.timeline.map(function (row, i) { return "<tr>" + ["cl", "what", "period", "issue", "prop"].map(function (f) { return '<td><textarea rows="2" data-tl="' + i + '" data-f="' + f + '">' + esc(row[f]) + "</textarea></td>"; }).join("") + '<td><button class="sm danger" data-act="tl-del" data-i="' + i + '">✕</button></td></tr>'; }).join("") : '<tr><td colspan="6" class="muted">No rows yet.</td></tr>') + "</table></section>";
    h += '<section class="card"><h3>Typical entries to look for</h3><ul class="cols"><li>Term of agreement / NDA</li><li>Disclosure period vs confidentiality period</li><li>Survival of each clause</li><li>Non-solicit / non-compete / standstill periods</li><li>Notice periods (termination, non-renewal)</li><li>Cure periods</li><li>Payment terms, late interest</li><li>Price-change notice</li><li>Acceptance / testing periods</li><li>Warranty periods</li><li>Breach / incident notification</li><li>Return / deletion of data and materials</li><li>Transition / exit assistance</li><li>Claims periods and limitation</li><li>Force-majeure notice and termination</li><li>Escalation steps in disputes</li><li>Lock-in, renewal options, escalations (leases)</li><li>Long-stop date, exclusivity (deals)</li></ul></section>';
    return h;
  }
  function addTl(row) { R().timeline.push({ cl: row.cl || "", what: row.what || "", period: row.period || "", issue: row.issue || "", prop: row.prop || "" }); save(); }

  /* ---------- OUTPUT ---------- */
  function issueList() {
    var t = T(); if (!t) return []; var out = [];
    t.mods.forEach(function (mid, mi) { var m = CR.mods[mid]; m.items.forEach(function (it, ii) { var x = R().items[it.id]; if (x && ISSUE[x.st]) out.push({ it: it, x: x, mt: m.title, ord: mi * 1000 + ii }); }); });
    out.sort(function (a, b) { return (b.it.s - a.it.s) || (STPRI[a.x.st] - STPRI[b.x.st]) || (a.ord - b.ord); });
    return out;
  }
  function acceptedList() { var t = T(); if (!t) return []; var out = []; t.mods.forEach(function (mid) { CR.mods[mid].items.forEach(function (it) { var x = R().items[it.id]; if (x && x.st === "ok") out.push({ it: it, x: x }); }); }); return out; }
  function firstLine(s) { return String(s || "").split(/\n/).filter(function (l) { return l.trim(); })[0] || ""; }
  function coverNote() {
    var r = R(), m = r.meta, t = T(), iss = issueList(), side = t && m.side ? t.sides[m.side].label : "[side]";
    var s = stats() || { critOpen: 0 };
    var lines = [];
    lines.push("Hi " + (m.associate || "[Associate]") + ",", "");
    lines.push("Please find attached my review of the " + (m.matter || (t ? t.name : "[document]")) + (m.counterparty ? " with " + m.counterparty : "") + (m.docref ? " (" + m.docref + ")" : "") + ". We act for " + (m.client || "[Client]") + " as " + side + " (please confirm).");
    lines.push("Precedent: " + (m.precedent || "No precedent found on the DMS; I have used market positions. Please let me know if the client has a standard."));
    lines.push("", "Overall: " + (m.overall || "[one-line overall view]"));
    if (iss.length) {
      lines.push("", "Key points needing decisions:");
      iss.slice(0, 3).forEach(function (o, k) { lines.push((k + 1) + ". " + (o.x.cl ? "Cl. " + o.x.cl + ", " : "") + o.it.t + " [" + ST[o.x.st] + "]" + (firstLine(o.x.n) ? ": " + firstLine(o.x.n) : "")); });
      if (iss.length > 3) lines.push("(" + (iss.length - 3) + " further point(s) are in the issues list, ranked by importance.)");
    }
    if (r.timeline.length) lines.push("", "Timeline Table: " + r.timeline.length + " periods and deadlines captured (attached).");
    lines.push("", "Assumptions: " + (m.assumptions || "None beyond the above."));
    if (s.critOpen) lines.push("Not yet covered: " + s.critOpen + " critical checklist items not reviewed. Flagging so you know the limits of this review.");
    var a = iss.filter(function (o) { return o.x.st === "assoc"; }).length, c = iss.filter(function (o) { return o.x.st === "client"; }).length;
    lines.push("", "What I need: " + a + " decision(s) from you; " + c + " point(s) for the client (questions drafted in the issues list)" + (m.deadline ? ". Deadline: " + m.deadline : "") + ".");
    lines.push("", "Thanks,", m.reviewer || "[Your name]");
    return lines.join("\n");
  }
  function issuesText() {
    var iss = issueList(); if (!iss.length) return "No issues recorded yet.";
    return iss.map(function (o, k) { return (k + 1) + ". " + (o.x.cl ? "Cl. " + o.x.cl + ", " : "") + o.it.t + "  [" + SEV[o.it.s] + " | " + ST[o.x.st] + "]\n" + (o.x.n ? o.x.n.trim() : "(no note yet: add Issue → Risk → Recommendation → Ask)"); }).join("\n\n");
  }
  function reportHTML() {
    var r = R(), m = r.meta, t = T(), iss = issueList(), ok = acceptedList();
    var css = "body{font-family:Calibri,Arial,sans-serif;font-size:10.5pt;color:#111}h1{font-size:16pt}h2{font-size:13pt;margin-top:18pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4pt;vertical-align:top;text-align:left}th{background:#e8edf3}pre{white-space:pre-wrap;font-family:inherit}";
    var h = "<html><head><meta charset='utf-8'><title>" + esc(m.matter || "Contract review") + "</title><style>" + css + "</style></head><body>";
    h += "<h1>Contract review: " + esc(m.matter || (t ? t.name : "")) + "</h1><p><b>Document:</b> " + esc(t ? t.name : "") + (m.docref ? " · " + esc(m.docref) : "") + "<br><b>Client:</b> " + esc(m.client) + " · <b>Side:</b> " + esc(t && m.side ? t.sides[m.side].label : "") + "<br><b>Counterparty:</b> " + esc(m.counterparty) + "<br><b>Prepared by:</b> " + esc(m.reviewer) + " · <b>For:</b> " + esc(m.associate) + " · " + esc(new Date().toLocaleDateString()) + "</p>";
    h += "<h2>Cover note</h2><pre>" + esc(coverNote()) + "</pre>";
    h += "<h2>Issues list (ranked)</h2><table><tr><th>#</th><th>Clause</th><th>Topic</th><th>Severity</th><th>Status / owner</th><th>Issue · Risk · Recommendation · Ask</th></tr>" + (iss.length ? iss.map(function (o, k) { return "<tr><td>" + (k + 1) + "</td><td>" + esc(o.x.cl) + "</td><td>" + esc(o.it.t) + "<br><i>" + esc(o.mt) + "</i></td><td>" + SEV[o.it.s] + "</td><td>" + ST[o.x.st] + "</td><td><pre>" + esc(o.x.n) + "</pre></td></tr>"; }).join("") : "<tr><td colspan='6'>None recorded.</td></tr>") + "</table>";
    h += "<h2>Timeline Table</h2><table><tr><th>Clause</th><th>What</th><th>Period in draft</th><th>Issue</th><th>Proposed</th></tr>" + (r.timeline.length ? r.timeline.map(function (x) { return "<tr><td>" + esc(x.cl) + "</td><td>" + esc(x.what) + "</td><td>" + esc(x.period) + "</td><td>" + esc(x.issue) + "</td><td>" + esc(x.prop) + "</td></tr>"; }).join("") : "<tr><td colspan='5'>None recorded.</td></tr>") + "</table>";
    h += "<h2>Accepted points (with reasons)</h2><table><tr><th>Clause</th><th>Topic</th><th>Reason accepted</th></tr>" + (ok.length ? ok.map(function (o) { return "<tr><td>" + esc(o.x.cl) + "</td><td>" + esc(o.it.t) + "</td><td><pre>" + esc(o.x.n || "(reason not stated)") + "</pre></td></tr>"; }).join("") : "<tr><td colspan='3'>None recorded.</td></tr>") + "</table>";
    h += "<p style='font-size:8pt;color:#666'>" + esc(CR.ref.disclaimer) + "</p></body></html>";
    return h;
  }
  function renderOutput() {
    var s = stats(); if (!s) return '<section class="card"><p>Choose a contract type in <a href="#" data-goto="setup">Setup</a> first.</p></section>';
    var warns = [];
    if (s.critOpen) warns.push(s.critOpen + " critical item(s) not yet reviewed. Review them, or say so in the cover note (it does this automatically).");
    if (s.okNoReason) warns.push(s.okNoReason + " important or critical item(s) marked Accepted without a written reason.");
    if (s.issueNoNote) warns.push(s.issueNoNote + " issue(s) have no note. Every issue needs Issue → Risk → Recommendation → Ask.");
    if (!R().timeline.length) warns.push("The Timeline Table is empty. Have you captured every period, including clauses with no end date?");
    if (!R().meta.side) warns.push("Our side is not set in Setup.");
    var h = '<section class="card"><h2>Pre-send checks</h2>' + (warns.length ? '<ul class="warns">' + warns.map(function (w) { return "<li>⚠ " + esc(w) + "</li>"; }).join("") + "</ul>" : '<p class="ok">✓ No gaps detected by the automatic checks. Still re-read your top-risk clauses.</p>') + '<p class="muted small">Redline hygiene: compare against the correct base version; strip internal comments and metadata from anything going to the counterparty; update cross-references and defined terms after your edits.</p></section>';
    h += '<section class="card"><h2>Cover note</h2><textarea id="cover" rows="16">' + esc(coverNote()) + '</textarea><div class="row wrap"><button data-act="copy-cover">Copy cover note</button><button data-act="regen-cover">Regenerate from checklist</button></div></section>';
    var iss = issueList();
    h += '<section class="card"><h2>Issues list (ranked by severity, then decision owner)</h2><table class="tbl"><tr><th>#</th><th>Clause</th><th>Topic</th><th>Severity</th><th>Status</th><th>Note</th></tr>' + (iss.length ? iss.map(function (o, k) { return "<tr><td>" + (k + 1) + "</td><td>" + esc(o.x.cl) + "</td><td>" + esc(o.it.t) + '<div class="muted small">' + esc(o.mt) + "</div></td><td>" + SEV[o.it.s] + "</td><td>" + ST[o.x.st] + '</td><td class="pre">' + esc(o.x.n) + "</td></tr>"; }).join("") : '<tr><td colspan="6" class="muted">No issues recorded yet. Set statuses in the Checklist.</td></tr>') + '</table><div class="row wrap"><button data-act="copy-issues">Copy issues list (text)</button><button data-act="dl-csv">Download issues (.csv)</button></div></section>';
    h += '<section class="card"><h2>Export the full report</h2><p class="muted">Cover note + ranked issues list + Timeline Table + accepted points with reasons.</p><div class="row wrap"><button class="primary" data-act="dl-doc">Download Word (.doc)</button><button data-act="print">Print / save as PDF</button><button data-act="dl-html">Download HTML</button><button data-act="export-json">Export review (.json)</button></div></section>';
    return h;
  }

  /* ---------- COMMENT BUILDER ---------- */
  function renderComment() {
    var c = CR.ref.comment;
    var h = '<section class="card"><h2>Comment builder</h2><p class="muted">Every comment = Issue → Risk to client → Recommendation → Ask (to whom). If there is no ask, it is not a comment yet.</p><div class="grid2">' +
      ['cb-cl|Clause ref|e.g. 9.3', 'cb-topic|Topic|e.g. Non-circumvention'].map(function (s) { var p = s.split("|"); return '<label class="fld"><span>' + p[1] + '</span><input id="' + p[0] + '" placeholder="' + p[2] + '"></label>'; }).join("") +
      '<label class="fld"><span>Type</span><select id="cb-type"><option value="flag">Issue (flag)</option><option value="changed">Changed (redlined)</option><option value="assoc">Associate to decide</option><option value="client">Client to confirm</option><option value="ok">Accepted, with reason</option></select></label><label class="fld"><span>Ask is for</span><select id="cb-who"><option>associate</option><option>client</option><option>associate and client</option></select></label></div>' +
      ['cb-issue|Issue: what the clause does or what is missing', 'cb-risk|Risk: why it matters to OUR client in THIS deal', 'cb-rec|Recommendation: what you propose or redlined', 'cb-ask|Ask: the specific decision or confirmation needed'].map(function (s) { var p = s.split("|"); return '<label class="fld"><span>' + p[1] + '</span><textarea id="' + p[0] + '" rows="2"></textarea></label>'; }).join("") +
      '<h3>Result</h3><pre id="cb-out" class="model"></pre><div class="row"><button data-act="cb-copy">Copy comment</button></div></section>';
    h += '<section class="card"><h3>Formula</h3><pre class="model">' + esc(c.formula) + '</pre><div class="grid2"><div><h4>Avoid (weak)</h4><ul>' + c.weak.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div><div><h4>Use (strong)</h4><ul>" + c.strong.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></div></section>";
    h += '<section class="card"><h3>Weak → strong rewrites</h3>' + c.examples.map(function (e) { return '<div class="ex"><h4>' + esc(e.topic) + '</h4><div class="weak">✗ ' + esc(e.weak) + '</div><div class="strong">✓ ' + esc(e.strong) + "</div></div>"; }).join("") + "</section>";
    return h;
  }
  function buildComment() {
    function v(id) { var el = $("#" + id); return el ? el.value.trim() : ""; }
    var type = v("cb-type"), head = (v("cb-cl") ? "Cl. " + v("cb-cl") : "Cl. [x]") + (v("cb-topic") ? ", " + v("cb-topic") : "");
    if (type === "ok") return head + ". Accepted: " + (v("cb-issue") || "[reason: market / precedent / mutual / low risk]") + (v("cb-risk") ? " " + v("cb-risk") : "") + (v("cb-ask") ? " Ask (" + v("cb-who") + "): " + v("cb-ask") : " Flagging in case the client has a different preference.");
    var lead = { flag: "", changed: "[CHANGED] ", assoc: "[ASSOCIATE TO DECIDE] ", client: "[CLIENT TO CONFIRM] " }[type] || "";
    return lead + head + "\nIssue: " + (v("cb-issue") || "[what the clause does / what is missing]") + "\nRisk: " + (v("cb-risk") || "[why it matters to our client in this deal]") + "\nRecommendation: " + (v("cb-rec") || "[proposal / redline made]") + "\nAsk (" + v("cb-who") + "): " + (v("cb-ask") || "[specific decision or confirmation needed]");
  }

  /* ---------- LIBRARY ---------- */
  function renderLibrary() {
    var tabs = [["method", "Review method"], ["escalate", "Always flag"], ["statuses", "Statuses"], ["market", "Market ranges"], ["glossary", "Glossary"], ["jur", "Jurisdictions"], ["types", "Contract types"], ["sources", "Sources & research log"], ["about", "About"]];
    var h = '<div class="subtabs">' + tabs.map(function (x) { return '<button data-lib="' + x[0] + '"' + (ui.libTab === x[0] ? ' class="active"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div>";
    var L = ui.libTab;
    if (L === "method") h += '<section class="card"><h2>How to review any contract</h2>' + CR.ref.method.map(function (s) { return "<h3>" + esc(s.h) + "</h3><p>" + esc(s.b) + "</p>"; }).join("") + "</section>";
    if (L === "escalate") h += '<section class="card"><h2>Never accept silently: always flag with an ask</h2><ol>' + CR.ref.escalate.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></section>";
    if (L === "statuses") h += '<section class="card"><h2>Give every clause a status</h2><table class="tbl"><tr><th>Status</th><th>Meaning</th></tr>' + CR.ref.statuses.map(function (x) { return "<tr><td><b>" + esc(x[0]) + "</b></td><td>" + esc(x[1]) + "</td></tr>"; }).join("") + "</table></section>";
    if (L === "market") h += '<section class="card"><h2>Indicative market ranges</h2><p class="muted">Starting points when there is no playbook. They are not rules: the client’s instructions and the firm’s precedent override them. Always say when you rely on one.</p><table class="tbl"><tr><th>Topic</th><th>Typical range</th><th>Note</th></tr>' + CR.ref.market.map(function (x) { return "<tr><td>" + esc(x[0]) + "</td><td><b>" + esc(x[1]) + "</b></td><td>" + esc(x[2]) + "</td></tr>"; }).join("") + "</table></section>";
    if (L === "glossary") h += '<section class="card"><h2>Glossary</h2><input id="gl-q" type="search" placeholder="Filter terms…"><dl class="gloss">' + CR.ref.glossary.map(function (x) { return '<div class="g"><dt>' + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl></section>";
    if (L === "jur") h += Object.keys(CR.ref.jur).map(function (k) { var j = CR.ref.jur[k]; return '<section class="card"><h2>' + esc(j.name) + "</h2><ul>" + j.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></section>"; }).join("");
    if (L === "types") { var g = {}; CR.order.forEach(function (id) { var t = CR.types[id]; (g[t.group] = g[t.group] || []).push(t); }); h += Object.keys(g).map(function (gr) { return '<section class="card"><h2>' + esc(gr) + "</h2>" + g[gr].map(function (t) { var n = allItems(t).length; return '<div class="tp"><h3>' + esc(t.name) + ' <span class="muted small">(' + n + ' checks)</span></h3><p>' + esc(t.desc) + '</p><p class="muted small">' + t.mods.map(function (m) { return esc(CR.mods[m].title); }).join(" · ") + '</p><button class="sm" data-act="use-type" data-type="' + t.id + '">Use for current review</button></div>'; }).join("") + "</section>"; }).join(""); }
    if (L === "sources" && CR.ref.sources) {
      var S = CR.ref.sources, nLinks = S.groups.reduce(function (a, g) { return a + g.links.length; }, 0), nChg = S.groups.filter(function (g) { return g.status === "changed"; }).length;
      h += '<section class="card"><h2>Sources &amp; research log</h2><p>' + esc(S.method) + '</p><p class="muted small">Sweep date: ' + esc(S.date) + " · " + S.groups.length + " topics · " + nLinks + " sources · " + nChg + ' topics led to changes in the checklist</p><p class="disclaimer">' + esc(S.caveat) + '</p><input id="src-q" type="search" placeholder="Filter topics or sources…"></section>';
      h += S.groups.map(function (g) { return '<section class="card src"><h3>' + esc(g.topic) + ' <span class="src-pill ' + (g.status === "changed" ? "chg" : "ok") + '">' + (g.status === "changed" ? "Updated in app" : "Confirmed, no change") + "</span></h3><p>" + esc(g.found) + '</p><p class="muted small"><b>Where:</b> ' + esc(g.where) + '</p><ul class="src-links">' + g.links.map(function (l) { return '<li><a href="' + esc(l[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(l[0]) + "</a></li>"; }).join("") + "</ul></section>"; }).join("");
    }
    if (L === "about") { var total = Object.keys(CR.mods).reduce(function (a, k) { return a + CR.mods[k].items.length; }, 0); h += '<section class="card"><h2>About this toolkit</h2><p>' + CR.order.length + " contract types · " + Object.keys(CR.mods).length + " modules · " + total + ' distinct checks. Works offline; no data leaves your computer.' + (CR.ref.sources ? ' Research sweep: ' + esc(CR.ref.sources.date) + ' (' + CR.ref.sources.groups.length + ' topics; see Sources &amp; research log).' : '') + ' Reviews are stored in this browser’s local storage; export them to back up or share.</p><p class="disclaimer">' + esc(CR.ref.disclaimer) + "</p></section>"; }
    return h;
  }

  /* ---------- render ---------- */
  function render() {
    var main = $("#main"), h = "";
    if (ui.tab === "setup") h = renderSetup();
    else if (ui.tab === "checklist") h = renderChecklist();
    else if (ui.tab === "scanner") h = renderScanner();
    else if (ui.tab === "timeline") h = renderTimeline();
    else if (ui.tab === "output") h = renderOutput();
    else if (ui.tab === "comment") h = renderComment();
    else h = renderLibrary();
    main.innerHTML = h; renderHeader();
    if (ui.tab === "comment") $("#cb-out").textContent = buildComment();
  }
  function refreshProgress(itemId) {
    var mod = itemId && CR.mods[itemId.split(".")[0]]; if (mod) { var el = $('.mod-prog[data-mod="' + mod.id + '"]'); if (el) el.textContent = modProgress(mod); }
    renderHeader();
  }

  /* ---------- events ---------- */
  function onInput(e) {
    var el = e.target;
    if (el.dataset.meta) { R().meta[el.dataset.meta] = el.value; save(); renderHeader(); return; }
    if (el.dataset.item && el.dataset.f) { var st = itemState(el.dataset.item); st[el.dataset.f] = el.value; save(); if (el.dataset.f === "st") { var card = el.closest(".item"); if (card) card.dataset.status = el.value; } refreshProgress(el.dataset.item); return; }
    if (el.dataset.tl != null && el.dataset.f) { R().timeline[+el.dataset.tl][el.dataset.f] = el.value; save(); return; }
    if (el.id === "q") { ui.q = el.value; clearTimeout(onInput._t); onInput._t = setTimeout(function () { var pos = el.selectionStart; render(); var q = $("#q"); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (x) {} } }, 250); return; }
    if (el.id === "scan-text") { ui.scanText = el.value; return; }
    if (el.id && el.id.indexOf("cb-") === 0) { $("#cb-out").textContent = buildComment(); return; }
    if (el.id === "gl-q") { var q2 = el.value.toLowerCase(); $all(".gloss .g").forEach(function (g) { g.style.display = g.textContent.toLowerCase().indexOf(q2) >= 0 ? "" : "none"; }); }
    if (el.id === "src-q") { var q3 = el.value.toLowerCase(); $all(".src").forEach(function (c) { c.style.display = c.textContent.toLowerCase().indexOf(q3) >= 0 ? "" : "none"; }); }
  }
  function onChange(e) {
    var el = e.target;
    if (el.id === "type-select") { R().meta.type = el.value; R().meta.side = ""; save(); render(); return; }
    if (el.id === "side-select") { R().meta.side = el.value; save(); render(); return; }
    if (el.id === "rev-select") { store.cur = el.value; persist(); render(); return; }
    if (el.id === "flt") { ui.filter = el.value; render(); return; }
    if (el.id === "import-file") { var f = el.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { var obj = JSON.parse(rd.result); if (!obj || !obj.meta || !obj.items) throw new Error("bad"); obj.id = uid(); obj.updated = nowISO(); obj.timeline = obj.timeline || []; store.reviews[obj.id] = obj; store.cur = obj.id; persist(); render(); toast("Review imported"); } catch (x) { toast("Not a valid review file"); } }; rd.readAsText(f); return; }
    if (el.dataset.meta || (el.dataset.item && el.dataset.f) || el.id === "cb-type" || el.id === "cb-who") onInput(e);
  }
  function tplInsert(id, txt) { var st = itemState(id); st.n = (st.n ? st.n.replace(/\s+$/, "") + "\n" : "") + txt; save(); var ta = $('textarea[data-item="' + id + '"]'); if (ta) { ta.value = st.n; ta.focus(); } }
  function itemById(id) { var m = CR.mods[id.split(".")[0]]; for (var i = 0; i < m.items.length; i++) if (m.items[i].id === id) return m.items[i]; return null; }
  function onClick(e) {
    var el = e.target.closest("[data-act],[data-tab],[data-goto],[data-lib]"); if (!el) return;
    if (el.dataset.tab) { ui.tab = el.dataset.tab; render(); window.scrollTo(0, 0); return; }
    if (el.dataset.goto) { e.preventDefault(); ui.tab = el.dataset.goto; render(); return; }
    if (el.dataset.lib) { ui.libTab = el.dataset.lib; render(); return; }
    var a = el.dataset.act, id = el.dataset.item, r = R();
    switch (a) {
      case "new-review": var nr = blankReview(); store.reviews[nr.id] = nr; store.cur = nr.id; persist(); render(); toast("New review created"); break;
      case "dup-review": var cp = JSON.parse(JSON.stringify(r)); cp.id = uid(); cp.meta.matter = (cp.meta.matter || "Untitled") + " (copy)"; cp.created = cp.updated = nowISO(); store.reviews[cp.id] = cp; store.cur = cp.id; persist(); render(); break;
      case "del-review": if (confirm("Delete this review permanently from this browser?")) { delete store.reviews[store.cur]; store.cur = null; persist(); load(); render(); } break;
      case "export-json": download(safeName(r.meta.matter) + "-review.json", "application/json", JSON.stringify(r, null, 2)); break;
      case "use-type": r.meta.type = el.dataset.type; r.meta.side = ""; save(); ui.tab = "setup"; render(); toast("Type set. Now choose our side"); break;
      case "expand": $all(".item").forEach(function (d) { var b = d.querySelector(".it-body"), tg = d.querySelector(".it-toggle"); b.hidden = false; ui.open[tg.dataset.item] = 1; tg.setAttribute("aria-expanded", "true"); tg.querySelector(".chev").textContent = "▾"; }); break;
      case "collapse": $all(".item").forEach(function (d) { var b = d.querySelector(".it-body"), tg = d.querySelector(".it-toggle"); b.hidden = true; delete ui.open[tg.dataset.item]; tg.setAttribute("aria-expanded", "false"); tg.querySelector(".chev").textContent = "▸"; }); break;
      case "toggle": var card2 = el.closest(".item"), b2 = card2.querySelector(".it-body"); b2.hidden = !b2.hidden; if (b2.hidden) delete ui.open[id]; else ui.open[id] = 1; el.setAttribute("aria-expanded", b2.hidden ? "false" : "true"); el.querySelector(".chev").textContent = b2.hidden ? "▸" : "▾"; break;
      case "tpl-issue": tplInsert(id, "Issue: \nRisk to client: \nRecommendation: \nAsk (associate/client): "); break;
      case "tpl-ok": tplInsert(id, "Accepted because: [market for this deal type / consistent with precedent … / mutual / low risk because …]"); break;
      case "use-model": tplInsert(id, itemById(id).c); break;
      case "to-timeline": var it = itemById(id), st = itemState(id); addTl({ cl: st.cl, what: it.t, issue: firstLine(st.n) }); toast("Added to Timeline"); break;
      case "scan": var ta = $("#scan-text"); ui.scanText = ta.value; if (!ui.scanText.trim()) { toast("Paste the contract text first"); break; } ui.scan = scan(ui.scanText); render(); toast("Scan complete"); break;
      case "scan-clear": ui.scanText = ""; ui.scan = null; render(); break;
      case "scan-tl": var src = ui.scan[el.dataset.kind][+el.dataset.k]; var sen = ui.scanText.slice(Math.max(0, src.i - 90), src.i + src.m.length + 60).replace(/\s+/g, " ").trim(); addTl({ cl: src.cl, what: "…" + sen + "…", period: src.m }); el.textContent = "✓ Added"; el.disabled = true; break;
      case "tl-add": addTl({}); render(); break;
      case "tl-del": r.timeline.splice(+el.dataset.i, 1); save(); render(); break;
      case "tl-sort": r.timeline.sort(function (x, y) { return String(x.cl).localeCompare(String(y.cl), undefined, { numeric: true }); }); save(); render(); break;
      case "tl-from-check": var t = T(), n = 0; if (t) allItems(t).forEach(function (it2) { var x = r.items[it2.id]; if (it2.tl && x && ISSUE[x.st] && !r.timeline.some(function (row) { return row.what === it2.t; })) { addTl({ cl: x.cl, what: it2.t, issue: firstLine(x.n) }); n++; } }); render(); toast(n + " row(s) added"); break;
      case "copy-cover": copyText($("#cover").value); break;
      case "regen-cover": $("#cover").value = coverNote(); break;
      case "copy-issues": copyText(issuesText()); break;
      case "dl-csv": var rows = [["#", "Clause", "Topic", "Module", "Severity", "Status", "Note"]].concat(issueList().map(function (o, k) { return [k + 1, o.x.cl, o.it.t, o.mt, SEV[o.it.s], ST[o.x.st], o.x.n]; })); download(safeName(r.meta.matter) + "-issues.csv", "text/csv", "﻿" + rows.map(function (row) { return row.map(function (c) { return '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n")); break;
      case "dl-doc": download(safeName(r.meta.matter) + "-review.doc", "application/msword", "﻿" + reportHTML()); break;
      case "dl-html": download(safeName(r.meta.matter) + "-review.html", "text/html", reportHTML()); break;
      case "print": var pa = $("#print-area"); pa.innerHTML = reportHTML().replace(/^[\s\S]*<body>|<\/body>[\s\S]*$/g, ""); document.body.classList.add("printing"); window.print(); setTimeout(function () { document.body.classList.remove("printing"); }, 500); break;
      case "cb-copy": copyText($("#cb-out").textContent); break;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    load(); render();
    var main = $("#main"); main.addEventListener("input", onInput); main.addEventListener("change", onChange); document.addEventListener("click", onClick);
    window.addEventListener("afterprint", function () { document.body.classList.remove("printing"); });
    window.addEventListener("beforeunload", persist);
  });
})();
