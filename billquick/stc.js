/* BillQuick theme: Simple Time Card (2026-12-17). Opened from Time - Expense > Simple Time Card; while it is open the
   ribbon shows the Time Entry tab and its buttons work on the card. The employee is always the person signed in to the
   board, and time goes to the BQE Support project. Entries are kept in this browser only (localStorage), per person.
   Layout and behavior follow the BillQuick 2021 help: View By, Employee, Period Including, a weekly grid
   (Project ID, Project Name, Activity ID, Description, Sun..Sat, Total), a memo for the selected entry, Save. */
(function () {
  "use strict";
  var KEY = "bq.stc.v1", PROJECT = { id: "BQE Support", name: "BQE Support" };
  var ACTIVITIES = [["PHONE", "Phone support"], ["EMAIL", "Email and web form tickets"], ["CHAT", "Chat support"], ["ESCAL", "Escalation follow-up"],
    ["TRAIN", "Training"], ["MEET", "Meetings"], ["ADMIN", "Administration"], ["PTO", "Paid time off"]];
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var cssDone = false, ui = null;

  var CSS = [
    ".stc-win{width:980px;height:560px}",
    ".stc-body{flex:1;display:flex;flex-direction:column;min-height:0;padding:8px 10px 6px;background:#F0F0F0}",
    ".stc-head{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;margin-bottom:8px}",
    ".stc-head label{display:flex;align-items:center;gap:6px}",
    ".stc-head select,.stc-head input{font:12px 'Segoe UI',Tahoma,Arial,sans-serif;border:1px solid #ABADB3;background:#fff;padding:2px 3px;height:22px;box-sizing:border-box}",
    ".stc-head select[disabled]{background:#F4F4F4;color:#000}",
    ".stc-req{color:#C00000}",
    ".stc-state{margin-left:auto;padding:1px 8px;border:1px solid #C8C8C8;background:#fff}",
    ".stc-state.sub{background:#FFF4CE;border-color:#E3C36B}",
    ".stc-grid{flex:1;overflow:auto;border:1px solid #828790;background:#fff;min-height:0}",
    ".stc-grid table{border-collapse:collapse;width:100%;table-layout:fixed;font:12px 'Segoe UI',Tahoma,Arial,sans-serif}",
    ".stc-grid th{position:sticky;top:0;background:linear-gradient(#FFFFFF,#ECECEC);border:1px solid #D5D5D5;font-weight:400;padding:3px 3px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:1}",
    ".stc-win .stc-grid th,.stc-win .stc-grid td{text-transform:none!important;letter-spacing:normal!important;font-size:12px!important;color:#000;line-height:normal}",
    ".stc-win .stc-grid th{color:#000!important}",
    ".stc-grid th.n,.stc-grid td.n{text-align:right}",
    ".stc-grid td{border:1px solid #E3E3E3;padding:0;height:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".stc-grid td.ro{padding:0 4px;color:#333}",
    ".stc-grid td.sel{width:14px;background:#F3F3F3;border-color:#D5D5D5;text-align:center;color:#555;font-size:9px}",
    ".stc-grid tr.on td{background:#CCE8FF}",
    ".stc-grid tr.on td.sel{background:#9DCFF5}",
    ".stc-grid tr.picked td.sel{background:#0078D7;color:#fff}",
    ".stc-grid input,.stc-grid select{width:100%;height:21px;box-sizing:border-box;border:0;background:transparent;font:12px 'Segoe UI',Tahoma,Arial,sans-serif;padding:0 4px;outline:0}",
    ".stc-grid input:focus,.stc-grid select:focus{background:#FFFDE7;outline:1px solid #0078D7}",
    ".stc-grid input.n{text-align:right}",
    ".stc-grid input[disabled],.stc-grid select[disabled]{color:#555;-webkit-text-fill-color:#555;opacity:1}",
    ".stc-grid td.memo{position:relative}",
    ".stc-grid td.memo.has::after{content:'';position:absolute;right:0;top:0;border-style:solid;border-width:0 7px 7px 0;border-color:transparent #2B5EA8 transparent transparent}",
    ".stc-grid tfoot td{background:#F3F3F3;border-color:#D5D5D5;padding:0 4px;font-weight:600}",
    ".stc-grid td.wk{background:#FAFAFA}",
    ".stc-empty{padding:10px;color:#555}",
    ".stc-memo{display:flex;gap:8px;margin-top:6px;align-items:stretch}",
    ".stc-memo textarea{flex:1;height:44px;font:12px 'Segoe UI',Tahoma,Arial,sans-serif;border:1px solid #ABADB3;resize:none;padding:3px}",
    ".stc-memo .lbl{width:44px;padding-top:2px}",
    ".stc-foot{display:flex;align-items:center;gap:6px;margin-top:6px}",
    ".stc-foot .msg{flex:1;color:#333}",
    ".stc-foot button,.bq-box button{font:12px 'Segoe UI',Tahoma,Arial,sans-serif;min-width:74px;padding:3px 10px;border:1px solid #ADADAD;background:#E1E1E1;cursor:default;color:#000}",
    ".stc-foot button:hover,.bq-box button:hover{background:#E5F1FB;border-color:#0078D7}",
    ".stc-status{height:22px;display:flex;align-items:center;gap:16px;padding:0 10px;background:#F0F0F0;border-top:1px solid #D8D8D8;flex:none;color:#333}",
    ".bq-shade{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.08);display:flex;align-items:center;justify-content:center}",
    ".bq-box{background:#fff;border:1px solid #8A8A8A;box-shadow:0 10px 40px rgba(0,0,0,.35);min-width:340px;max-width:460px;font:12px 'Segoe UI',Tahoma,Arial,sans-serif;color:#000}",
    ".bq-box .bqh-title{background:#fff}",
    ".bq-box .txt{display:flex;gap:12px;padding:16px 18px 18px;align-items:flex-start;line-height:1.45}",
    ".bq-box .txt i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:17px;font-family:Georgia,serif}",
    ".bq-box .act{display:flex;justify-content:flex-end;gap:8px;padding:10px 12px;background:#F0F0F0}"
  ].join("\n");

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function store(all) { try { localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch (e) { return false; } }
  function ymd(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function mdy(d) { return (d.getMonth() + 1) + "/" + d.getDate() + "/" + d.getFullYear(); }
  function weekStart(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - x.getDay()); return x; }   // weeks run Sunday to Saturday
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function hrs(v) { var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? Math.round(n * 100) / 100 : 0; }
  function fmt(n) { return n ? n.toFixed(2) : ""; }

  window.BQ_STC_open = function (h) {
    if (!cssDone) { h.css(CSS); cssDone = true; }
    if (ui) { ui.show(); return; }
    ui = make(h);
  };

  // A BillQuick-style message box. buttons: [[label, value], ...]; resolves with the value picked.
  function box(h, text, kind, buttons, cb) {
    var sh = h.el("div", "bq-shade"), color = kind === "warn" ? "#E8A317" : kind === "q" ? "#2B5EA8" : "#2B5EA8";
    sh.innerHTML = '<div class="bq-box" role="alertdialog"><div class="bqh-title"><img src="' + h.base + 'icons/title.png" width="20" height="20" alt=""><span>BillQuick</span><button type="button" class="x" data-v="">&#x2715;</button></div>' +
      '<div class="txt"><i style="background:' + color + '">' + (kind === "warn" ? "!" : kind === "q" ? "?" : "i") + "</i><div>" + text + '</div></div><div class="act">' +
      buttons.map(function (b) { return '<button type="button" data-v="' + b[1] + '">' + b[0] + "</button>"; }).join("") + "</div></div>";
    document.body.appendChild(sh);
    sh.querySelector(".act button").focus();
    sh.addEventListener("click", function (ev) { var b = ev.target.closest("[data-v]"); if (!b) return; sh.remove(); if (cb) cb(b.getAttribute("data-v")); });
    sh.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { sh.remove(); if (cb) cb(""); } });
  }

  function make(h) {
    var esc = h.esc, who = h.viewer() || "Me";
    var all = load(), mine = all[who] || (all[who] = { weeks: {}, hideWeekends: true });
    var week = weekStart(new Date()), cur = 0, picked = {}, dirty = false;

    var w = h.el("div", "bqh-win stc-win"); w.setAttribute("role", "dialog"); w.setAttribute("aria-label", "Simple Time Card");
    w.innerHTML =
      '<div class="bqh-title"><img src="' + h.base + 'icons/title.png" width="20" height="20" alt=""><span>Simple Time Card</span>' +
      '<button type="button" data-w="min" title="Minimize">&#x2013;</button><button type="button" data-w="max" title="Maximize">&#x2610;</button><button type="button" class="x" data-w="close" title="Close">&#x2715;</button></div>' +
      '<div class="stc-body"><div class="stc-head">' +
      '<label>View By <select disabled><option>Employee</option><option>Vendor</option></select></label>' +
      '<label>Employee <span class="stc-req">*</span> <select disabled><option>' + esc(who) + "</option></select></label>" +
      '<label>Period Including <input type="date" data-k="period"></label>' +
      '<span class="stc-range"></span><span class="stc-state"></span></div>' +
      '<div class="stc-grid"></div>' +
      '<div class="stc-memo"><span class="lbl">Memo</span><textarea placeholder="Memo for the selected entry"></textarea></div>' +
      '<div class="stc-foot"><span class="msg"></span><button type="button" data-f="save">Save</button><button type="button" data-f="close">Close</button></div></div>' +
      '<div class="stc-status"><span class="s1"></span><span class="s2"></span><span class="s3"></span></div>';
    document.body.appendChild(w); w.style.zIndex = window.bqRaise();
    w.addEventListener("mousedown", function () { w.style.zIndex = window.bqRaise(); });
    var W = Math.min(980, innerWidth - 16), H = Math.min(560, innerHeight - 16);
    w.style.left = Math.max(8, (innerWidth - W) / 2 + 30) + "px"; w.style.top = Math.max(8, (innerHeight - H) / 2 + 20) + "px";
    var grid = w.querySelector(".stc-grid"), memo = w.querySelector(".stc-memo textarea"), msgEl = w.querySelector(".stc-foot .msg"), period = w.querySelector('[data-k="period"]');
    h.setTab("timeentry");

    function wk() { var k = ymd(week); return mine.weeks[k] || (mine.weeks[k] = { rows: [], submitted: false }); }
    function msg(t) { msgEl.textContent = t || ""; }
    function save(quiet) {
      var k = ymd(week), d = mine.weeks[k];
      if (d) d.rows = d.rows.filter(function (r) { return r.act || r.memo || r.h.some(Boolean); });
      if (d && !d.rows.length && !d.submitted) delete mine.weeks[k];
      all = load(); all[who] = mine;
      var ok = store(all); dirty = false;
      if (!quiet) msg(ok ? "Saved." : "Could not save: this browser is blocking storage.");
      status();
      return ok;
    }
    function status() {
      var d = mine.weeks[ymd(week)], tot = 0, n = 0;
      if (d) d.rows.forEach(function (r) { r.h.forEach(function (x) { tot += x; }); if (r.h.some(Boolean)) n++; });
      w.querySelector(".s1").textContent = "Entries: " + n;
      w.querySelector(".s2").textContent = "Week total: " + tot.toFixed(2) + " hrs";
      w.querySelector(".s3").textContent = dirty ? "Unsaved changes" : "Saved in this browser";
    }
    function shownDays() { return mine.hideWeekends ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6]; }

    function draw() {
      var d = wk(), lock = d.submitted, days = shownDays();
      period.value = ymd(week);
      w.querySelector(".stc-range").textContent = mdy(week) + " - " + mdy(addDays(week, 6));
      var st = w.querySelector(".stc-state"); st.textContent = lock ? "Submitted" : "Draft"; st.classList.toggle("sub", lock);
      if (!d.rows.length && !lock) d.rows.push(blank());
      if (cur >= d.rows.length) cur = d.rows.length - 1;
      var hd = '<colgroup><col style="width:16px"><col style="width:94px"><col style="width:94px"><col style="width:78px"><col>' + days.map(function () { return '<col style="width:68px">'; }).join("") + '<col style="width:62px"><col style="width:44px"></colgroup>' +
        '<thead><tr><th></th><th>Project ID</th><th>Project Name</th><th>Activity ID</th><th>Description</th>' +
        days.map(function (i) { var x = addDays(week, i); return '<th class="n">' + DAYS[i] + " " + (x.getMonth() + 1) + "/" + x.getDate() + "</th>"; }).join("") +
        '<th class="n">Total</th><th>Memo</th></tr></thead><tbody>';
      var body = d.rows.map(function (r, ri) {
        var tot = r.h.reduce(function (a, b) { return a + b; }, 0);
        return '<tr data-r="' + ri + '" class="' + (ri === cur ? "on" : "") + (picked[ri] ? " picked" : "") + '"><td class="sel">' + (ri === cur ? "&#9654;" : "") + "</td>" +
          '<td><select data-c="proj"' + (lock ? " disabled" : "") + '><option>' + esc(PROJECT.id) + "</option></select></td>" +
          '<td class="ro">' + esc(PROJECT.name) + "</td>" +
          '<td><select data-c="act"' + (lock ? " disabled" : "") + '><option value=""></option>' + ACTIVITIES.map(function (a) { return '<option value="' + a[0] + '"' + (a[0] === r.act ? " selected" : "") + ">" + a[0] + "</option>"; }).join("") + "</select></td>" +
          '<td><input data-c="desc" value="' + esc(r.desc || "") + '"' + (lock ? " disabled" : "") + "></td>" +
          days.map(function (i) { return '<td class="' + (i === 0 || i === 6 ? "wk" : "") + '"><input class="n" inputmode="decimal" data-c="h" data-d="' + i + '" value="' + fmt(r.h[i]) + '"' + (lock ? " disabled" : "") + "></td>"; }).join("") +
          '<td class="ro n" data-tot>' + fmt(tot) + '</td><td class="ro memo' + (r.memo ? " has" : "") + '" title="' + esc(r.memo || "") + '">' + (r.memo ? "Yes" : "") + "</td></tr>";
      }).join("");
      var foot = '</tbody><tfoot><tr><td></td><td colspan="4">Total</td>' + days.map(function (i) {
        return '<td class="n">' + fmt(d.rows.reduce(function (a, r) { return a + r.h[i]; }, 0)) + "</td>"; }).join("") +
        '<td class="n">' + fmt(d.rows.reduce(function (a, r) { return a + r.h.reduce(function (x, y) { return x + y; }, 0); }, 0)) + "</td><td></td></tr></tfoot>";
      grid.innerHTML = d.rows.length ? "<table>" + hd + body + foot + "</table>" : "<table>" + hd + "</tbody></table>" + '<div class="stc-empty">No time entries for this week.</div>';
      var r = d.rows[cur]; memo.value = r ? r.memo || "" : ""; memo.disabled = lock || !r;
      status();
    }
    function blank() { return { act: "", desc: "", h: [0, 0, 0, 0, 0, 0, 0], memo: "" }; }

    grid.addEventListener("focusin", function (ev) {
      var tr = ev.target.closest("tr[data-r]"); if (!tr) return;
      var ri = +tr.getAttribute("data-r"); if (ri === cur) return;
      cur = ri; grid.querySelectorAll("tr[data-r]").forEach(function (x) { var on = +x.getAttribute("data-r") === cur; x.classList.toggle("on", on); x.querySelector(".sel").innerHTML = on ? "&#9654;" : ""; });
      var r = wk().rows[cur]; memo.value = r.memo || ""; memo.disabled = wk().submitted;
    });
    grid.addEventListener("click", function (ev) {
      var s = ev.target.closest("td.sel"); if (!s) return;
      var ri = +s.parentNode.getAttribute("data-r"); if (ev.ctrlKey || ev.metaKey) picked[ri] = !picked[ri]; else { picked = {}; picked[ri] = true; }
      cur = ri; draw();
    });
    grid.addEventListener("change", function (ev) {
      var t = ev.target, tr = t.closest("tr[data-r]"); if (!tr) return;
      var r = wk().rows[+tr.getAttribute("data-r")], c = t.getAttribute("data-c");
      if (c === "act") { r.act = t.value; var a = ACTIVITIES.filter(function (x) { return x[0] === t.value; })[0]; r.desc = a ? a[1] : ""; }
      else if (c === "desc") r.desc = t.value;
      else if (c === "h") {
        var v = hrs(t.value);
        if (v < 0 || v > 24) { box(h, "Hours must be between 0 and 24.", "warn", [["OK", "ok"]]); v = r.h[+t.getAttribute("data-d")]; }
        r.h[+t.getAttribute("data-d")] = v;
        if (v && !r.act) { r.act = "PHONE"; r.desc = ACTIVITIES[0][1]; }
      }
      dirty = true; save(true); draw();
      msg("");
    });
    grid.addEventListener("keydown", function (ev) {   // Enter moves to the next field, like Tab, as in BillQuick
      if (ev.key !== "Enter" || !ev.target.matches("input,select")) return;
      ev.preventDefault();
      var f = [].slice.call(grid.querySelectorAll("input:not([disabled]),select:not([disabled])")), i = f.indexOf(ev.target);
      ev.target.blur(); var nx = grid.querySelectorAll("input:not([disabled]),select:not([disabled])")[i + 1];
      if (nx) nx.focus(); else { act("new"); }
    });
    memo.addEventListener("input", function () { var r = wk().rows[cur]; if (!r) return; r.memo = memo.value; dirty = true; status(); });
    memo.addEventListener("change", function () { save(true); draw(); });
    period.addEventListener("change", function () {
      if (!period.value) return;
      var p = period.value.split("-"); save(true); week = weekStart(new Date(+p[0], +p[1] - 1, +p[2])); cur = 0; picked = {}; draw(); msg("");
    });
    w.querySelector(".stc-foot").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-f]"); if (!b) return;
      if (b.getAttribute("data-f") === "save") save(); else act("close");
    });

    // window buttons and dragging
    w.querySelector(".bqh-title").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-w]"); if (!b) return;
      var k = b.getAttribute("data-w");
      if (k === "close") act("close"); else if (k === "min") w.style.display = "none"; else w.classList.toggle("max");
    });
    w.querySelector(".bqh-title").addEventListener("dblclick", function (ev) { if (!ev.target.closest("button")) w.classList.toggle("max"); });
    w.querySelector(".bqh-title").addEventListener("mousedown", function (ev) {
      if (ev.target.closest("button") || w.classList.contains("max")) return;
      var sx = ev.clientX - w.offsetLeft, sy = ev.clientY - w.offsetTop;
      function mv(e) { w.style.left = Math.min(innerWidth - 80, Math.max(-w.offsetWidth + 80, e.clientX - sx)) + "px"; w.style.top = Math.min(innerHeight - 31, Math.max(0, e.clientY - sy)) + "px"; }
      function up() { document.removeEventListener("mousemove", mv); document.removeEventListener("mouseup", up); }
      document.addEventListener("mousemove", mv); document.addEventListener("mouseup", up); ev.preventDefault();
    });

    function menu(btn, items, cb) {
      var old = document.querySelector(".bqh-menu"); if (old) old.remove();
      var m = h.el("div", "bqh-menu", items.map(function (it) { return it === "-" ? "<hr>" : "<div data-o='" + it[0] + "'>" + it[1] + "</div>"; }).join(""));
      document.body.appendChild(m);
      var r = btn.getBoundingClientRect(); m.style.left = r.left + scrollX + "px"; m.style.top = r.bottom + scrollY + "px";
      m.addEventListener("click", function (ev) { var o = ev.target.closest("[data-o]"); if (!o) return; m.remove(); cb(o.getAttribute("data-o")); });
      setTimeout(function () { document.addEventListener("mousedown", function off(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener("mousedown", off); } }); }, 0);
    }
    function csv() {
      var days = [0, 1, 2, 3, 4, 5, 6], d = wk();
      var lines = [["Employee", "Project ID", "Project Name", "Activity ID", "Description"].concat(days.map(function (i) { return DAYS[i] + " " + mdy(addDays(week, i)); }), ["Total", "Memo"])];
      d.rows.forEach(function (r) { lines.push([who, PROJECT.id, PROJECT.name, r.act, r.desc].concat(r.h.map(fmt), [fmt(r.h.reduce(function (a, b) { return a + b; }, 0)), r.memo])); });
      var text = lines.map(function (l) { return l.map(function (c) { c = String(c == null ? "" : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(","); }).join("\r\n");
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" })); a.download = "Simple Time Card " + ymd(week) + ".csv"; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
    function printCard() {
      var d = wk(), x = window.open("", "_blank"); if (!x) return;
      var rows = d.rows.filter(function (r) { return r.h.some(Boolean); });
      x.document.write("<!doctype html><title>Simple Time Card</title><style>body{font:12px 'Segoe UI',Arial,sans-serif;margin:24px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:3px 5px}th{background:#eee}td.n,th.n{text-align:right}</style>" +
        "<h2>Simple Time Card</h2><p>Employee: " + esc(who) + "<br>Period: " + mdy(week) + " - " + mdy(addDays(week, 6)) + "<br>Status: " + (d.submitted ? "Submitted" : "Draft") + "</p><table><tr><th>Project</th><th>Activity</th><th>Description</th>" +
        DAYS.map(function (n) { return '<th class="n">' + n + "</th>"; }).join("") + '<th class="n">Total</th><th>Memo</th></tr>' +
        rows.map(function (r) { return "<tr><td>" + esc(PROJECT.id) + "</td><td>" + esc(r.act) + "</td><td>" + esc(r.desc) + "</td>" + r.h.map(function (v) { return '<td class="n">' + fmt(v) + "</td>"; }).join("") + '<td class="n">' + fmt(r.h.reduce(function (a, b) { return a + b; }, 0)) + "</td><td>" + esc(r.memo || "") + "</td></tr>"; }).join("") +
        "</table>");
      x.document.close(); x.focus(); x.print();
    }

    function act(k, btn) {
      var d = wk();
      if (k === "new") {
        if (d.submitted) { box(h, "This week has been submitted. Submitted entries can't be changed.", "warn", [["OK", "ok"]]); return; }
        d.rows.push(blank()); cur = d.rows.length - 1; draw();
        var f = grid.querySelector('tr[data-r="' + cur + '"] select[data-c="act"]'); if (f) f.focus();
      } else if (k === "refresh") { all = load(); mine = all[who] || mine; draw(); msg("Refreshed."); }
      else if (k === "delete") {
        if (d.submitted) { box(h, "This week has been submitted. Submitted entries can't be deleted.", "warn", [["OK", "ok"]]); return; }
        var ids = Object.keys(picked).filter(function (i) { return picked[i]; }).map(Number); if (!ids.length) ids = [cur];
        box(h, "Are you sure you want to delete the selected " + (ids.length > 1 ? ids.length + " time entries" : "time entry") + "?", "q", [["Yes", "yes"], ["No", "no"]], function (v) {
          if (v !== "yes") return;
          d.rows = d.rows.filter(function (r, i) { return ids.indexOf(i) < 0; }); picked = {}; cur = 0; save(true); draw(); msg("Deleted.");
        });
      } else if (k === "submit") {
        if (d.submitted) { box(h, "This week is already submitted.", "i", [["OK", "ok"]]); return; }
        var tot = d.rows.reduce(function (a, r) { return a + r.h.reduce(function (x, y) { return x + y; }, 0); }, 0);
        if (!tot) { box(h, "There are no time entries to submit for this week.", "warn", [["OK", "ok"]]); return; }
        box(h, "Submit " + tot.toFixed(2) + " hours for " + mdy(week) + " - " + mdy(addDays(week, 6)) + "? Submitted entries can't be changed.", "q", [["Yes", "yes"], ["No", "no"]], function (v) {
          if (v !== "yes") return; d.submitted = true; save(true); draw(); msg("Submitted.");
        });
      } else if (k === "approve") box(h, "You do not have permission to approve your own time entries.", "warn", [["OK", "ok"]]);
      else if (k === "select") menu(btn || w, [["all", "Select All"], ["none", "Un-Select All"], ["rev", "Reverse Select"]], function (o) {
        d.rows.forEach(function (r, i) { picked[i] = o === "all" ? true : o === "none" ? false : !picked[i]; }); draw();
      });
      else if (k === "sendto") menu(btn || w, [["xl", "Send to Excel (CSV)"]], csv);
      else if (k === "tools") menu(btn || w, [["wk", (mine.hideWeekends ? "Show" : "Hide") + " Weekends"]], function () { mine.hideWeekends = !mine.hideWeekends; save(true); draw(); });
      else if (k === "view") menu(btn || w, [["prev", "Previous Week"], ["this", "This Week"], ["next", "Next Week"]], function (o) {
        save(true); week = o === "this" ? weekStart(new Date()) : addDays(week, o === "prev" ? -7 : 7); cur = 0; picked = {}; draw();
      });
      else if (k === "timeoff") box(h, "Time off requests aren't part of this board. Use the PTO calendar as usual.", "i", [["OK", "ok"]]);
      else if (k === "filters") box(h, "This card shows one week for one employee, so there is nothing to filter.", "i", [["OK", "ok"]]);
      else if (k === "auto") { draw(); msg("Auto refresh is on."); }
      else if (k === "print") printCard();
      else if (k === "close") {
        if (dirty) save(true);
        api.close(); h.setTab("timeexp");
      }
    }

    var api = {
      act: act,
      show: function () { w.style.display = ""; w.style.zIndex = window.bqRaise(); h.setTab("timeentry"); },
      close: function () { if (dirty) save(true); w.remove(); var m = document.querySelector(".bqh-menu"); if (m) m.remove(); ui = null; window.BQ_STC = null; }
    };
    window.BQ_STC = api;
    draw();
    return api;
  }
})();
