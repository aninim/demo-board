(function () {
  "use strict";
  var D = window.DEMO, NOW = Date.now(), DAY = 864e5;
  var P = {}; D.projects.forEach(function (p) { P[p.id] = p; });
  var state = { proj: "", who: "", act: "", coll: { done: true } };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(ms) { return new Date(ms).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); }
  function due(c) { return c.dueIn == null ? null : NOW + c.dueIn * DAY; }
  function cstate(c) { var d = due(c); if (c.col === "done" || d == null) return ""; return d < NOW ? "over" : d - NOW < DAY ? "soon" : ""; }

  /* ---------- diagrams: authored as rows of labelled boxes, drawn as inline SVG ---------- */
  function diagram(d) {
    var W = 480, H = 58, GAP = 26, VG = 30, rows = d.rows, y = 8, out = "";
    var title = d.label + ": " + rows.map(function (r) { return r.join(" → ").replace(/\|/g, " "); }).join(", then ");
    rows.forEach(function (r, ri) {
      var n = r.length, bw = (W - GAP * (n - 1) - 16) / n;
      r.forEach(function (lab, i) {
        var x = 8 + i * (bw + GAP), parts = lab.split("|");
        out += '<rect class="dg-box" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + H + '" rx="9"/>';
        out += '<text class="dg-t" x="' + (x + bw / 2) + '" y="' + (y + (parts[1] ? 24 : 34)) + '" text-anchor="middle">' + esc(parts[0]) + "</text>";
        if (parts[1]) out += '<text class="dg-s" x="' + (x + bw / 2) + '" y="' + (y + 42) + '" text-anchor="middle">' + esc(parts[1]) + "</text>";
        if (i < n - 1) {
          var ax = x + bw + 4, bx = x + bw + GAP - 4, ay = y + H / 2;
          out += '<path class="dg-ar" d="M' + ax + " " + ay + "H" + (bx - 5) + '"/><path class="dg-ah" d="M' + bx + " " + ay + "l-7 -4v8z" + '"/>';
        }
      });
      if (ri < rows.length - 1) {
        var cx = W / 2, y1 = y + H + 3, y2 = y + H + VG - 3;
        out += '<path class="dg-ar" d="M' + cx + " " + y1 + "V" + (y2 - 6) + '"/><path class="dg-ah" d="M' + cx + " " + y2 + 'l-4 -7h8z"/>';
      }
      y += H + VG;
    });
    var h = y - VG + 8;
    return '<figure class="diagram"><figcaption>' + esc(d.label) + '</figcaption><svg viewBox="0 0 ' + W + " " + h + '" role="img" aria-label="' + esc(title) + '"><title>' + esc(title) + "</title>" + out + "</svg></figure>";
  }

  /* ---------- details dialog ---------- */
  var dlg = $("#detail"), lastFocus = null;
  function open(html, title) {
    lastFocus = document.activeElement;
    $("#detail-title").textContent = title;
    $("#detail-body").innerHTML = html;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  function projectHtml(p) {
    var cards = D.cards.filter(function (c) { return c.p === p.id; });
    return '<p class="kind">' + esc(p.kind) + ' · <span class="st ' + (p.status === "Working" || p.status === "Live" || p.status === "In use" ? "" : "warn") + '">' + esc(p.status) + "</span></p>" +
      '<p style="margin-top:8px">' + esc(p.blurb) + "</p>" +
      '<div class="chips">' + p.tags.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
      diagram(p.diagram) +
      (cards.length ? "<h3>Sample cards for this project</h3><div class=\"rel\">" + cards.map(function (c) { return '<button type="button" data-card="' + c.id + '">' + esc(c.title) + ' <span class="chip">' + esc(label(c.col)) + "</span></button>"; }).join("") + "</div>" : "") +
      '<p class="ro">Read-only demo. Cards are made-up samples.</p>';
  }
  function label(col) { return D.columns.filter(function (c) { return c[0] === col; })[0][1]; }
  function openProject(id) { var p = P[id]; open(projectHtml(p), p.name); }
  function openCard(id) {
    var c = D.cards.filter(function (x) { return x.id === id; })[0], p = P[c.p];
    var h = '<div class="chips" style="margin-top:0">' + chips(c, true) + "</div>";
    if (c.context) h += '<p class="ctx" style="margin-top:10px">' + esc(c.context) + "</p>";
    if (c.thread) h += "<h3>Thread</h3>" + c.thread.map(function (m) { return "<p><b>" + esc(m[0]) + ":</b> " + esc(m[1]) + "</p>"; }).join("");
    h += "<h3>Project: " + esc(p.name) + "</h3>" + projectHtml(p);
    open(h, c.title);
  }
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.closest(".dlg-close")) { dlg.close(); return; }
    var b = e.target.closest("[data-card]");
    if (b) openCard(b.getAttribute("data-card"));
  });
  dlg.addEventListener("close", function () { if (lastFocus && lastFocus.focus) lastFocus.focus(); });

  /* ---------- board ---------- */
  function chips(c, full) {
    var d = due(c), o = [];
    if (c.who) o.push('<span class="chip who" title="Waiting on">⏳ ' + esc(c.who) + "</span>");
    if (c.estimate) o.push('<span class="chip e">⏱ ' + esc(c.estimate) + "</span>");
    if (c.machine) o.push('<span class="chip m">💻 ' + esc(c.machine) + "</span>");
    if ((c.col === "on_it" || c.col === "waiting" || full) && c.owner) o.push('<span class="chip o">🤖 ' + esc(c.owner) + "</span>");
    if (d != null && c.col !== "done") o.push('<span class="chip ' + (d < NOW ? "bad" : "due") + '">📅 ' + fmt(d) + (d < NOW ? " · overdue" : "") + "</span>");
    if (c.col === "done") { o.push('<span class="chip">✓ ' + fmt(NOW - c.doneAgo * DAY) + "</span>"); if (c.proof) o.push('<span class="chip pf">✔ proof: ' + esc(c.proof) + "</span>"); }
    o.push('<span class="chip proj">' + esc(P[c.p].name) + "</span>");
    return o.join("");
  }
  function cardHtml(c) {
    var s = cstate(c);
    return '<button type="button" class="card ' + s + '" data-card="' + c.id + '" aria-label="Open details: ' + esc(c.title) + '">' +
      '<span class="t">' + esc(c.title) + '</span><span class="chips">' + chips(c) + "</span>" +
      (c.context ? '<span class="ctx">' + esc(c.context) + "</span>" : "") + "</button>";
  }
  function visible(c) { return (!state.proj || c.p === state.proj) && (!state.who || (c.who || "") === state.who); }
  function renderBoard() {
    var root = $("#panel-board"), open_ = D.cards.filter(function (c) { return c.col !== "done"; });
    var whos = Array.from(new Set(D.cards.filter(function (c) { return c.who; }).map(function (c) { return c.who; }))).sort();
    var projs = D.projects.filter(function (p) { return D.cards.some(function (c) { return c.p === p.id; }); });
    var shown = D.cards.filter(visible);
    var h = '<div class="bd-head"><h1>Board</h1><span class="bd-st">' + D.cards.length + " sample cards · " + open_.filter(function (c) { return c.col === "needs_you"; }).length + " need you · " + open_.filter(function (c) { return c.col === "on_it"; }).length + " in progress</span></div>";
    h += '<div class="bar" role="group" aria-label="Filter by project"><span class="bar-label">Project</span>' +
      '<button type="button" class="pill" data-proj="" aria-pressed="' + (!state.proj) + '">All <b>' + D.cards.length + "</b></button>" +
      projs.map(function (p) { return '<button type="button" class="pill" data-proj="' + p.id + '" aria-pressed="' + (state.proj === p.id) + '">' + esc(p.name.replace(/ \(.*\)/, "")) + " <b>" + D.cards.filter(function (c) { return c.p === p.id; }).length + "</b></button>"; }).join("") + "</div>";
    h += '<div class="bar" role="group" aria-label="Filter by who a card is waiting on"><span class="bar-label">Waiting on</span>' +
      '<button type="button" class="pill warn" data-who="" aria-pressed="' + (!state.who) + '">Anyone</button>' +
      whos.map(function (w) { return '<button type="button" class="pill warn" data-who="' + esc(w) + '" aria-pressed="' + (state.who === w) + '">' + esc(w) + "</button>"; }).join("") + "</div>";
    var overdue = shown.filter(function (c) { return cstate(c) === "over" || cstate(c) === "soon"; });
    h += '<div class="board">' + D.columns.map(function (col) {
      var id = col[0], cs = shown.filter(function (c) { return c.col === id; });
      if (id === "needs_you") cs.sort(function (a, b) { return (a.dueIn == null ? 99 : a.dueIn) - (b.dueIn == null ? 99 : b.dueIn); });
      if (id === "done") cs.sort(function (a, b) { return a.doneAgo - b.doneAgo; });
      var coll = !!state.coll[id], body = "";
      if (id === "daily" && overdue.length) body += '<div class="today"><b>Today / overdue</b>' + overdue.map(function (c) { return "<div>" + (cstate(c) === "over" ? "🔴" : "🟡") + " " + esc(c.title) + "</div>"; }).join("") + "</div>";
      if (id === "waiting") {
        var last = null;
        cs.sort(function (a, b) { return a.who.localeCompare(b.who); }).forEach(function (c) { if (c.who !== last) { body += '<div class="grp">' + esc(c.who) + "</div>"; last = c.who; } body += cardHtml(c); });
      } else body += cs.map(cardHtml).join("");
      return '<section class="col ' + (id === "daily" || id === "done" ? "wide " : "") + (coll ? "coll" : "") + '" aria-label="' + esc(col[1]) + '"><h2><button type="button" data-tog="' + id + '" aria-expanded="' + !coll + '"><span>' + esc(col[1]) + "</span><span>" + cs.length + "</span></button></h2><div class=\"cards\">" + (body || '<p class="empty">Nothing here with these filters.</p>') + "</div></section>";
    }).join("") + "</div>";
    h += '<p class="ro">Read-only: no adding, moving or replying in this demo. Click a card to open its details.</p>';
    root.innerHTML = h;
  }
  $("#panel-board").addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-card]"))) return openCard(t.getAttribute("data-card"));
    if ((t = e.target.closest("[data-tog]"))) { var id = t.getAttribute("data-tog"); state.coll[id] = !state.coll[id]; return keep(renderBoard, t); }
    if ((t = e.target.closest("[data-proj]"))) { state.proj = t.getAttribute("data-proj"); return keep(renderBoard, t); }
    if ((t = e.target.closest("[data-who]"))) { state.who = t.getAttribute("data-who"); return keep(renderBoard, t); }
  });
  function keep(fn, el) {
    var sel = ["data-tog", "data-proj", "data-who"].map(function (a) { return el.hasAttribute(a) ? "[" + a + '="' + el.getAttribute(a) + '"]' : null; }).filter(Boolean)[0];
    var y = window.scrollY; fn(); var n = sel && $(sel); if (n) n.focus({ preventScroll: true }); window.scrollTo(0, y);
  }

  /* ---------- projects ---------- */
  function renderProjects() {
    $("#panel-projects").innerHTML = '<div class="bd-head"><h1>Projects</h1><span class="bd-st">' + D.projects.length + " projects · click one for details</span></div>" +
      '<div class="grid">' + D.projects.map(function (p) {
        return '<button type="button" class="pcard" data-proj-open="' + p.id + '"><span class="kind">' + esc(p.kind) + "</span><h3>" + esc(p.name) + '</h3><span class="st ' + (["Working", "Live", "In use"].indexOf(p.status) < 0 ? "warn" : "") + '">' + esc(p.status) + "</span><p>" + esc(p.blurb.split(". ")[0]) + ".</p></button>";
      }).join("") + "</div>";
  }
  $("#panel-projects").addEventListener("click", function (e) { var t = e.target.closest("[data-proj-open]"); if (t) openProject(t.getAttribute("data-proj-open")); });

  /* ---------- tools log ---------- */
  var toolF = "";
  function renderTools() {
    var cnt = {}; D.tools.forEach(function (t) { cnt[t[2]] = (cnt[t[2]] || 0) + 1; });
    var rows = D.tools.filter(function (t) { return !toolF || t[2] === toolF; });
    $("#panel-tools").innerHTML = '<div class="bd-head"><h1>Tools log</h1><span class="bd-st">every tool built, with status and last check</span></div>' +
      '<div class="bar" role="group" aria-label="Filter by status"><span class="bar-label">Status</span>' +
      [["", "All", D.tools.length], ["working", "Working", cnt.working || 0], ["partial", "Partial", cnt.partial || 0], ["disabled", "Disabled", cnt.disabled || 0]].map(function (s) { return '<button type="button" class="pill" data-tf="' + s[0] + '" aria-pressed="' + (toolF === s[0]) + '">' + s[1] + " <b>" + s[2] + "</b></button>"; }).join("") + "</div>" +
      '<div class="sec"><div class="tscroll"><table><thead><tr><th scope="col">Tool</th><th scope="col">Project</th><th scope="col">Status</th><th scope="col">Runs</th><th scope="col">Last verified</th></tr></thead><tbody>' +
      rows.map(function (t) { return '<tr><th scope="row"><button type="button" class="pill" data-proj-open="' + t[1] + '" style="font-size:14px;color:var(--text)">' + esc(t[0]) + "</button></th><td>" + esc(P[t[1]].name) + '</td><td class="s-' + t[2] + '">' + t[2] + "</td><td>" + esc(t[3]) + "</td><td>" + (t[4] === 1 ? "yesterday" : t[4] + " days ago") + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
  }
  $("#panel-tools").addEventListener("click", function (e) {
    var t = e.target.closest("[data-tf]");
    if (t) { toolF = t.getAttribute("data-tf"); renderTools(); var n = $('[data-tf="' + toolF + '"]'); if (n) n.focus(); return; }
    t = e.target.closest("[data-proj-open]"); if (t) openProject(t.getAttribute("data-proj-open"));
  });

  /* ---------- pipeline ---------- */
  function renderPipeline() {
    var pl = P.pipeline;
    $("#panel-pipeline").innerHTML = '<div class="bd-head"><h1>Build pipeline</h1><span class="bd-st">same four steps for every change</span></div>' +
      '<div class="sec"><h2>From pull request to live</h2><p>' + esc(pl.blurb) + "</p>" + diagram(pl.diagram) +
      '<ol class="steps"><li><b>Pull request</b>The builder works on a branch and opens a draft pull request. It never pushes to the main branch.</li>' +
      "<li><b>Cross-family QC review</b>A reviewer from a different model family reads the diff and runs the checks. A builder cannot review its own work.</li>" +
      "<li><b>Deploy guard</b>A script refuses to deploy a change that has no review on record, or that touches files outside the stated scope.</li>" +
      "<li><b>Live verify</b>After deploy, the page is opened for real and a screenshot and a check result go on the card as proof.</li></ol></div>" +
      '<div class="sec"><h2>Rules checked before anything is sent or committed</h2><p>Two gates run the same rules as code.</p>' + diagram(P.rules.diagram) + "</div>";
  }

  /* ---------- routines ---------- */
  var rF = "", rO = "";
  function renderRoutines() {
    var R = D.routines, owners = Array.from(new Set(R.map(function (r) { return r[1]; }))).sort();
    var runs = ["Grok routine", "GitHub Action", "Script"], cnt = {}; R.forEach(function (r) { cnt[r[4]] = (cnt[r[4]] || 0) + 1; });
    var rows = R.filter(function (r) { return (!rF || r[4] === rF) && (!rO || r[1] === rO); });
    $("#panel-routines").innerHTML = '<div class="bd-head"><h1>Routines</h1><span class="bd-st">' + R.length + " routines · " + R.filter(function (r) { return r[5] === "live"; }).length + " live · moving to code</span></div>" +
      '<div class="bar" role="group" aria-label="Filter by runs-on"><span class="bar-label">Runs on</span><button type="button" class="pill" data-rf="" aria-pressed="' + (rF === "") + '">All <b>' + R.length + "</b></button>" +
      runs.map(function (s) { return '<button type="button" class="pill" data-rf="' + s + '" aria-pressed="' + (rF === s) + '">' + s + " <b>" + (cnt[s] || 0) + "</b></button>"; }).join("") + "</div>" +
      '<div class="bar" role="group" aria-label="Filter by owner"><span class="bar-label">Owner</span><button type="button" class="pill" data-ro="" aria-pressed="' + (rO === "") + '">All</button>' +
      owners.map(function (o) { return '<button type="button" class="pill" data-ro="' + esc(o) + '" aria-pressed="' + (rO === o) + '">' + esc(o) + "</button>"; }).join("") + "</div>" +
      '<div class="sec"><p>Many Grok routines are paused on purpose: each is being converted to a GitHub Action or a zero-token script. Times are local, sample-level detail only.</p><div class="tscroll"><table><thead><tr><th scope="col">Routine</th><th scope="col">Owner</th><th scope="col">Trigger</th><th scope="col">Purpose</th><th scope="col">Runs on</th><th scope="col">Status</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td><td>" + esc(r[3]) + "</td><td>" + esc(r[4]) + '</td><td class="rs-' + r[5] + '">' + r[5] + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
  }
  $("#panel-routines").addEventListener("click", function (e) {
    var t = e.target.closest("[data-rf],[data-ro]"); if (!t) return;
    var a = t.hasAttribute("data-rf") ? "data-rf" : "data-ro", v = t.getAttribute(a);
    if (a === "data-rf") rF = v; else rO = v;
    renderRoutines(); var n = $("[" + a + '="' + v.replace(/"/g, "&quot;") + '"]'); if (n) n.focus();
  });

  /* ---------- activity ---------- */
  function renderActivity() {
    var A = D.activity, types = A.types, mx = 1;
    A.weeks.forEach(function (w) { var s = w.slice(1).reduce(function (a, b) { return a + b; }, 0); if (s > mx) mx = s; });
    var bars = A.weeks.map(function (w) {
      var s = w.slice(1).reduce(function (a, b) { return a + b; }, 0), d = new Date(w[0] + "T00:00:00Z");
      var tip = "Week of " + d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }) + ": " + s + " merged";
      return '<li class="wk" title="' + esc(tip) + '"><span class="wk-bar" style="height:' + Math.max(2, Math.round(s / mx * 100)) + '%"></span><span class="sr">' + esc(tip) + "</span></li>";
    }).join("");
    var mon = {}; A.weeks.forEach(function (w) { var k = w[0].slice(0, 7); mon[k] = (mon[k] || 0) + w.slice(1).reduce(function (a, b) { return a + b; }, 0); });
    var tt = types.map(function (t, i) { return [t, A.weeks.reduce(function (a, w) { return a + w[i + 1]; }, 0)]; });
    var tf = state.act || "";
    var ms = A.milestones.filter(function (m) { return !tf || m[1] === tf; }).slice().reverse();
    var mtypes = Array.from(new Set(A.milestones.map(function (m) { return m[1]; })));
    $("#panel-activity").innerHTML = '<div class="bd-head"><h1>Activity</h1><span class="bd-st">builds, pull requests and audits since September</span></div>' +
      '<div class="kpis">' + A.kpi.map(function (k) { return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>"; }).join("") + "</div>" +
      '<div class="sec"><h2>Merged pull requests per week</h2><p>' + A.weeks.length + " weeks. Busiest weeks are the studio-site launch push and the repo consolidation audit.</p><ol class=\"wks\" aria-label=\"Merged pull requests per week\">" + bars + "</ol>" +
      '<div class="tscroll"><table><thead><tr><th scope="col">Month</th><th scope="col">Merged</th></tr></thead><tbody>' + Object.keys(mon).sort().filter(function (k) { return mon[k] > 0; }).map(function (k) { return '<tr><th scope="row">' + new Date(k + "-01T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) + "</th><td>" + mon[k] + "</td></tr>"; }).join("") + "</tbody></table></div></div>" +
      '<div class="sec"><h2>By project type</h2><div class="chips">' + tt.map(function (t) { return '<span class="chip">' + esc(t[0]) + " · " + t[1] + "</span>"; }).join("") + "</div></div>" +
      '<div class="sec"><h2>Timeline</h2><div class="bar" role="group" aria-label="Filter by project type"><span class="bar-label">Type</span><button type="button" class="pill" data-af="" aria-pressed="' + (tf === "") + '">All</button>' +
      mtypes.map(function (t) { return '<button type="button" class="pill" data-af="' + esc(t) + '" aria-pressed="' + (tf === t) + '">' + esc(t) + "</button>"; }).join("") + "</div>" +
      '<div class="tscroll"><table><thead><tr><th scope="col">Date</th><th scope="col">Type</th><th scope="col">Kind</th><th scope="col">What</th></tr></thead><tbody>' +
      ms.map(function (m) { return "<tr><td>" + new Date(m[0] + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }) + "</td><td>" + esc(m[1]) + '</td><td class="k-' + m[2].toLowerCase() + '">' + m[2] + "</td><td>" + esc(m[3]) + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
  }
  $("#panel-activity").addEventListener("click", function (e) {
    var t = e.target.closest("[data-af]"); if (!t) return;
    state.act = t.getAttribute("data-af"); renderActivity(); var n = $("[data-af=\"" + state.act.replace(/"/g, "&quot;") + "\"]"); if (n) n.focus();
  });

  /* ---------- team ---------- */
  function renderTeam() {
    $("#panel-team").innerHTML = '<div class="bd-head"><h1>Bot team</h1><span class="bd-st">roles and model routing</span></div>' +
      '<div class="two"><div class="sec"><h2>Roles</h2><p>' + esc(P.bots.blurb) + "</p>" + diagram(P.bots.diagram) + "</div>" +
      '<div class="sec"><h2>CLI-first</h2><p>' + esc(P.cli.blurb) + "</p>" + diagram(P.cli.diagram) + "</div></div>" +
      '<div class="sec"><h2>The team: ' + D.bots.length + ' bots</h2><p>Roles only. Each bot has one lane and hands work on through Zaphod or directly to the next bot.</p><div class="tscroll"><table><thead><tr><th scope="col">Bot</th><th scope="col">Role</th><th scope="col">Hands work to</th></tr></thead><tbody>' +
      D.bots.map(function (b) { return '<tr><th scope="row">' + esc(b[0]) + "</th><td>" + esc(b[1]) + "</td><td>" + esc(b[2]) + "</td></tr>"; }).join("") + "</tbody></table></div></div>" +
      '<div class="sec"><h2>Model routing by job</h2><div class="tscroll"><table><thead><tr><th scope="col">Job</th><th scope="col">Goes to</th><th scope="col">Note</th></tr></thead><tbody>' +
      D.routing.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
  }

  /* ---------- tabs ---------- */
  var tabs = $$(".tab");
  function select(name, focus) {
    tabs.forEach(function (t) { var on = t.getAttribute("data-tab") === name; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    $$(".panel").forEach(function (p) { p.hidden = p.id !== "panel-" + name; });
    if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t.getAttribute("data-tab")); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length].getAttribute("data-tab"), true); }
    });
  });

  renderBoard(); renderProjects(); renderTools(); renderPipeline(); renderRoutines(); renderActivity(); renderTeam();
  var h = location.hash.slice(1);
  if (tabs.some(function (t) { return t.getAttribute("data-tab") === h; })) select(h);
})();
