/* BillQuick theme extras (2026-12-17), used by the Live View and My Workday while the BillQuick theme is on:
   - the BillQuick ribbon across the top, with clickable tabs that show each tab's real ribbon (pictures from BillQuick 2021);
   - Help > Contents opens a "BillQuick Help" window like the desktop app's (Contents, Index and Search over the
     BillQuick 2021 help pages in help/). Built by build_bq.py; the page itself never depends on this file. */
(function () {
  "use strict";
  var me = document.currentScript, BASE = me ? me.src.replace(/[^\/]*(\?.*)?$/, "") : "billquick/";
  var V = (me && /\?v=([^&]+)/.exec(me.src) || [])[1] || "1";
  var HELP = BASE + "help/", HOME_TOPIC = "Welcome.htm";
  var Z = 3000; window.bqRaise = function () { return ++Z; };   // the last window clicked comes to the front
  var root = document.documentElement, bar = null, win = null, loaded = {};

  function load(src, cb) {
    if (loaded[src] === true) return cb();
    if (loaded[src]) { loaded[src].push(cb); return; }
    loaded[src] = [cb];
    var s = document.createElement("script"); s.src = BASE + src + "?v=" + V;
    s.onload = function () { var q = loaded[src]; loaded[src] = true; q.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var CSS = [
    "#bqRibbon{position:absolute;top:0;left:0;right:0;height:149px;z-index:5;background:linear-gradient(to bottom,#F6F6F6 0 30px,#CECECE 30px 31px,#FAFAFA 31px 148px,#CECECE 148px);overflow:hidden;font:13px 'Segoe UI',Tahoma,Arial,sans-serif}",
    "#bqRibbon .bq-pic{position:absolute;top:0;left:0;display:block}",
    "#bqRibbon .bq-tab{position:absolute;top:0;height:30px;border:0;background:transparent;cursor:pointer;padding:0}",
    "#bqRibbon .bq-tab:hover{background:rgba(255,255,255,.55);outline:1px solid #D4D4D4}",
    "#bqRibbon .bq-tab.on:hover{background:transparent;outline:0}",
    "#bqRibbon .bq-btn{position:absolute;border:1px solid transparent;background:transparent;cursor:pointer;padding:0}",
    "#bqRibbon .bq-btn:hover{background:rgba(204,228,247,.45);border-color:#99C9EF}",
    "#bqRibbon .bq-btn:active{background:rgba(204,228,247,.75)}",
    ".bqh-win{position:fixed;z-index:3000;width:888px;height:643px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);background:#F0F0F0;border:1px solid #8A8A8A;box-shadow:0 10px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;font:12px 'Segoe UI',Tahoma,Arial,sans-serif;color:#000;resize:both;overflow:hidden;min-width:420px;min-height:300px}",
    ".bqh-win.max{left:0!important;top:0!important;width:100vw!important;height:100vh!important;max-width:none;max-height:none;resize:none}",
    ".bqh-title{display:flex;align-items:center;height:31px;background:#EFF4F9;user-select:none;cursor:default;flex:none}",
    ".bqh-title img{margin:0 7px 0 8px}",
    ".bqh-title span{flex:1;font-size:12px}",
    ".bqh-title button{width:46px;height:31px;border:0;background:transparent;font:16px 'Segoe UI Symbol','Segoe UI',sans-serif;color:#000;cursor:default}",
    ".bqh-title button:hover{background:#E5E5E5}",
    ".bqh-title button.x:hover{background:#E81123;color:#fff}",
    ".bqh-tools{display:flex;align-items:flex-end;height:47px;padding:0 4px;background:#F0F0F0;flex:none;border-bottom:1px solid #D8D8D8}",
    ".bqh-tools button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:62px;height:44px;margin-right:8px;border:1px solid transparent;background:transparent;font:12px 'Segoe UI',Tahoma,Arial,sans-serif;color:#000;padding:0 4px 2px;cursor:default}",
    ".bqh-tools button:hover:not([disabled]){background:#E5F1FB;border-color:#0078D7}",
    ".bqh-tools button[disabled]{color:#A0A0A0}",
    ".bqh-tools button.on img{filter:brightness(.35)}",
    ".bqh-body{flex:1;display:flex;min-height:0;padding:6px 4px 4px}",
    ".bqh-nav{width:244px;flex:none;display:flex;flex-direction:column;margin-right:6px}",
    ".bqh-nav.hidden{display:none}",
    ".bqh-tabs{display:flex;padding-left:4px;height:22px;align-items:flex-end}",
    ".bqh-tabs button{border:1px solid #D9D9D9;border-bottom:0;background:#F0F0F0;font:12px 'Segoe UI',Tahoma,Arial,sans-serif;padding:2px 6px;margin-right:-1px;cursor:default;color:#000}",
    ".bqh-tabs button.on{background:#fff;padding-bottom:4px;position:relative;top:1px}",
    ".bqh-panel{flex:1;border:1px solid #D9D9D9;background:#fff;min-height:0;display:flex;flex-direction:column;padding:6px}",
    ".bqh-tree{flex:1;overflow:auto;border:1px solid #828790;padding:2px 0;white-space:nowrap;font:12px 'Segoe UI',Tahoma,Arial,sans-serif}",
    ".bqh-tree ul{list-style:none;margin:0;padding:0 0 0 18px}",
    ".bqh-tree>ul{padding-left:2px}",
    ".bqh-tree li{margin:0;padding:0}",
    ".bqh-row{display:flex;align-items:center;height:16px;cursor:default}",
    ".bqh-pm{width:9px;height:9px;border:1px solid #919191;font:9px/7px monospace;text-align:center;color:#333;margin:0 4px 0 2px;flex:none;background:#fff}",
    ".bqh-pm.none{border-color:transparent;background:transparent}",
    ".bqh-row img{width:16px;height:16px;object-fit:contain;margin-right:3px;flex:none}",
    ".bqh-row span{padding:0 2px}",
    ".bqh-row.sel span{background:#0078D7;color:#fff}",
    ".bqh-row:hover span{text-decoration:underline;color:#0066CC}",
    ".bqh-row.sel:hover span{color:#fff}",
    ".bqh-label{margin:2px 0 4px}",
    ".bqh-panel input{font:12px 'Segoe UI',Tahoma,Arial,sans-serif;border:1px solid #7A7A7A;padding:2px 3px;margin-bottom:6px}",
    ".bqh-list{flex:1;overflow:auto;border:1px solid #828790;font:12px 'Segoe UI',Tahoma,Arial,sans-serif}",
    ".bqh-list div{padding:0 3px;cursor:default;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".bqh-list div.sub{padding-left:16px}",
    ".bqh-list div.sel{background:#0078D7;color:#fff}",
    ".bqh-list .hd{display:flex;background:#F0F0F0;border-bottom:1px solid #D9D9D9;position:sticky;top:0}",
    ".bqh-list .hd b,.bqh-list .r span{font-weight:400;flex:1;overflow:hidden;text-overflow:ellipsis}",
    ".bqh-list .r{display:flex}",
    ".bqh-act{display:flex;justify-content:flex-end;gap:6px;margin-top:6px}",
    ".bqh-act button{font:12px 'Segoe UI',Tahoma,Arial,sans-serif;min-width:74px;padding:2px 8px;border:1px solid #ADADAD;background:#E1E1E1;cursor:default}",
    ".bqh-act button:hover{background:#E5F1FB;border-color:#0078D7}",
    ".bqh-doc{flex:1;border:1px solid #828790;background:#fff;min-width:0}",
    ".bqh-doc iframe{width:100%;height:100%;border:0;display:block}",
    ".bqh-menu{position:absolute;z-index:99999;background:#F2F2F2;border:1px solid #CCC;box-shadow:2px 2px 6px rgba(0,0,0,.25);padding:2px 0;font:12px 'Segoe UI',Tahoma,Arial,sans-serif}",
    ".bqh-menu div{padding:4px 28px 4px 24px;cursor:default}",
    ".bqh-menu div:hover{background:#91C9F7}",
    ".bqh-menu hr{border:0;border-top:1px solid #D7D7D7;margin:2px 4px}",
    ".bq-wiz{width:300px;padding:0;cursor:default;user-select:none}",
    ".bq-wiz div{padding:0}",
    ".bq-wiz div:hover{background:transparent}",
    ".bq-wiz .hd{padding:5px 10px;background:#E6E6E6;border-bottom:1px solid #CCC;font-weight:600}",
    ".bq-wiz .sc{max-height:320px;overflow-y:auto}",
    ".bq-wiz .it{display:flex;justify-content:space-between;gap:10px;padding:4px 10px;pointer-events:none}",
    ".bq-wiz .it:hover{background:transparent}",
    ".bq-wiz .it b{font-weight:400}",
    ".bq-wiz .it span{color:#6B6B6B;text-align:right}"
  ].join("\n");

  // ---------------- ribbon ----------------
  var tabKey = "home";
  try { tabKey = sessionStorage.getItem("bq.ribbonTab") || "home"; } catch (e) {}
  function drawRibbon() {
    var R = window.BQ_RIBBON; if (!R || !bar) return;
    var t = R.filter(function (r) { return r.key === tabKey; })[0] || R[0];
    var h = '<img class="bq-pic" alt="" src="' + BASE + "ribbon/" + t.key + ".png?v=" + V + '" width="' + t.w + '" height="' + t.h + '">';
    t.tabs.forEach(function (x, i) {
      var r = R[i];
      h += '<button type="button" class="bq-tab' + (r.key === t.key ? " on" : "") + '" data-bq-tab="' + r.key + '" title="' + esc(r.label) + '" style="left:' + x[0] + "px;width:" + (x[1] - x[0]) + 'px"></button>';
    });
    (ACTS[t.key] || []).forEach(function (a) {
      h += '<button type="button" class="bq-btn" data-bq-act="' + a[0] + '" title="' + esc(a[1]) + '" style="left:' + a[2] + "px;top:" + a[3] + "px;width:" + a[4] + "px;height:" + a[5] + 'px"></button>';
    });
    bar.innerHTML = h;
  }
  // Working ribbon buttons: [action, label, left, top, width, height] in each ribbon picture's own pixels.
  var ACTS = {
    help: [["contents", "Contents", 213, 35, 62, 88], ["wizards", "Wizards", 384, 35, 74, 90]],
    timeexp: [["stc", "Simple Time Card", 220, 35, 56, 90]],
    timeentry: [["new", "New", 258, 35, 38, 70], ["refresh", "Refresh", 296, 35, 46, 70], ["filters", "Filters", 343, 36, 70, 22], ["delete", "Delete", 343, 66, 72, 22],
      ["sendto", "Send To", 343, 96, 94, 22], ["submit", "Submit", 440, 35, 50, 70], ["approve", "Approve", 490, 35, 56, 70], ["select", "Select", 547, 36, 82, 22],
      ["view", "View", 547, 66, 76, 22], ["timeoff", "Time Off", 547, 96, 80, 22], ["tools", "Tools", 640, 35, 44, 84], ["close", "Close", 686, 35, 42, 70],
      ["print", "Print", 727, 36, 62, 22], ["helpstc", "Help", 727, 66, 62, 22], ["auto", "Auto", 727, 93, 62, 30]]
  };
  function setTab(k) { tabKey = k; try { sessionStorage.setItem("bq.ribbonTab", k); } catch (e) {} drawRibbon(); }
  function showRibbon() {
    if (bar) return;
    if (!document.getElementById("bqCss")) { var st = el("style"); st.id = "bqCss"; st.textContent = CSS; document.head.appendChild(st); }
    bar = el("div"); bar.id = "bqRibbon"; bar.setAttribute("aria-label", "BillQuick ribbon");
    document.body.insertBefore(bar, document.body.firstChild);
    bar.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-bq-tab]");
      if (b) { setTab(b.getAttribute("data-bq-tab")); return; }
      var a = ev.target.closest("[data-bq-act]"); if (!a) return;
      var k = a.getAttribute("data-bq-act");
      if (k === "contents") openHelp();
      else if (k === "stc") openStc();
      else if (k === "wizards") wizards(a);
      else if (k === "helpstc") openHelp("Simple_Time_Card_Overview.htm");
      else if (window.BQ_STC) window.BQ_STC.act(k, a);
      else openStc(function () { if (k !== "new" && k !== "close") window.BQ_STC.act(k, a); });
    });
    load("toc.js", drawRibbon);
  }
  // Help > Wizards: a list of famous wizards to scroll through (nothing in it is clickable).
  var WIZARDS = [["Gandalf", "The Lord of the Rings"], ["Saruman", "The Lord of the Rings"], ["Radagast the Brown", "The Hobbit"], ["Merlin", "King Arthur legends"],
    ["Morgan le Fay", "King Arthur legends"], ["Nimue, the Lady of the Lake", "King Arthur legends"], ["Harry Potter", "Harry Potter"], ["Hermione Granger", "Harry Potter"],
    ["Albus Dumbledore", "Harry Potter"], ["Severus Snape", "Harry Potter"], ["Minerva McGonagall", "Harry Potter"], ["Ron Weasley", "Harry Potter"],
    ["Lord Voldemort", "Harry Potter"], ["Newt Scamander", "Fantastic Beasts"], ["Rincewind", "Discworld"], ["Granny Weatherwax", "Discworld"],
    ["Ged (Sparrowhawk)", "A Wizard of Earthsea"], ["Elminster", "Forgotten Realms"], ["Raistlin Majere", "Dragonlance"], ["Allanon", "The Sword of Shannara"],
    ["Belgarath", "The Belgariad"], ["Polgara", "The Belgariad"], ["Pug", "The Riftwar Saga"], ["Quentin Coldwater", "The Magicians"],
    ["Jonathan Strange", "Jonathan Strange & Mr Norrell"], ["Mr Norrell", "Jonathan Strange & Mr Norrell"], ["Howl", "Howl's Moving Castle"], ["Chrestomanci", "The Chronicles of Chrestomanci"],
    ["Harry Dresden", "The Dresden Files"], ["Doctor Strange", "Marvel comics"], ["Wanda Maximoff", "Marvel comics"], ["Zatanna", "DC comics"],
    ["Shazam (the wizard)", "DC comics"], ["Prospero", "The Tempest"], ["The Wizard of Oz", "The Wonderful Wizard of Oz"], ["Glinda the Good", "The Wonderful Wizard of Oz"],
    ["Mickey Mouse, the Sorcerer's Apprentice", "Fantasia"], ["Yen Sid", "Fantasia"], ["Madam Mim", "The Sword in the Stone"], ["Jafar", "Aladdin"],
    ["Tim the Enchanter", "Monty Python and the Holy Grail"], ["Rasputin", "Anastasia"], ["Gargamel", "The Smurfs"], ["Papa Smurf", "The Smurfs"],
    ["Skeletor", "Masters of the Universe"], ["Väinämöinen", "the Kalevala"], ["Baba Yaga", "Slavic folklore"],
    ["Koschei the Deathless", "Slavic folklore"], ["Circe", "The Odyssey"], ["Medea", "Greek myth"], ["Hermes Trismegistus", "Hermetic tradition"],
    ["Odin", "Norse myth"], ["Gwydion", "the Mabinogion"], ["Taliesin", "Welsh legend"], ["Doctor Faustus", "German legend"],
    ["Maugris", "Charlemagne legends"], ["Atlantes", "Orlando Furioso"], ["Zeddicus Zu'l Zorander", "The Sword of Truth"], ["Kvothe", "The Kingkiller Chronicle"],
    ["Moiraine Damodred", "The Wheel of Time"], ["Rand al'Thor", "The Wheel of Time"], ["Thulsa Doom", "Conan the Barbarian"], ["The Witch-king of Angmar", "The Lord of the Rings"],
    ["Mordenkainen", "Dungeons & Dragons"], ["Nicolas Flamel", "history and legend"], ["John Dee", "history and legend"],
    ["Shang Tsung", "Mortal Kombat"], ["Vivi Ornitier", "Final Fantasy IX"], ["Willow Ufgood", "Willow"],
    ["Fizban the Fabulous", "Dragonlance"], ["Magnus Bane", "The Mortal Instruments"], ["Sabrina Spellman", "Sabrina the Teenage Witch"], ["Uncle Arthur", "Bewitched"]];
  function wizards(btn) {
    var old = document.querySelector(".bq-wiz"); if (old) { old.remove(); return; }
    var list = WIZARDS.slice()
      .sort(function (a, b) { return a[0].localeCompare(b[0]); });
    var m = el("div", "bqh-menu bq-wiz", '<div class="hd">Famous Wizards</div><div class="sc">' + list.map(function (w) {
      return '<div class="it"><b>' + esc(w[0]) + "</b><span>" + esc(w[1]) + "</span></div>"; }).join("") + "</div>");
    document.body.appendChild(m);
    var r = btn.getBoundingClientRect(); m.style.left = r.left + scrollX + "px"; m.style.top = r.bottom + scrollY + 1 + "px";
    setTimeout(function () { document.addEventListener("mousedown", function off(ev) { if (!m.contains(ev.target) && !ev.target.closest('[data-bq-act="wizards"]')) { m.remove(); document.removeEventListener("mousedown", off); } }); }, 0);
  }
  function hideRibbon() { var wz = document.querySelector(".bq-wiz"); if (wz) wz.remove(); if (bar) { bar.remove(); bar = null; } if (win) win.close(); if (window.BQ_STC) window.BQ_STC.close(); }
  function openStc(then) {
    load("stc.js", function () {
      window.BQ_STC_open({ base: BASE, el: el, esc: esc, css: function (t) { var st = el("style"); st.textContent = t; document.head.appendChild(st); },
        setTab: setTab, help: openHelp, viewer: viewerName });
      if (then) then();
    });
  }
  function viewerName() {   // the person signed in to the board (both boards set this up)
    try { if (typeof window.bqViewerName === "function") { var n = window.bqViewerName(); if (n) return n; } } catch (e) {}
    var w = document.getElementById("whoName"); return w && w.textContent.trim() || "";
  }

  // ---------------- Help window ----------------
  function openHelp(topic) {
    if (win) { win.show(); if (topic) win.go(topic); return; }
    load("toc.js", function () { win = makeHelp(); if (topic) win.go(topic); });
  }
  function makeHelp() {
    var w = el("div", "bqh-win"); w.setAttribute("role", "dialog"); w.setAttribute("aria-label", "BillQuick Help");
    w.innerHTML =
      '<div class="bqh-title"><img src="' + BASE + 'icons/title.png" width="20" height="20" alt=""><span>BillQuick Help</span>' +
      '<button type="button" data-w="min" title="Minimize">&#x2013;</button><button type="button" data-w="max" title="Maximize">&#x2610;</button><button type="button" class="x" data-w="close" title="Close">&#x2715;</button></div>' +
      '<div class="bqh-tools">' + [["hide", "Hide"], ["back", "Back"], ["forward", "Forward"], ["home", "Home"], ["print", "Print"], ["options", "Options"], ["pdf", "Printable PDF"]].map(function (b) {
        return '<button type="button" data-t="' + b[0] + '"><img src="' + BASE + "icons/" + b[0] + '.png" alt="" height="24"><span>' + b[1] + "</span></button>";
      }).join("") + "</div>" +
      '<div class="bqh-body"><div class="bqh-nav"><div class="bqh-tabs"><button type="button" class="on" data-p="contents">Contents</button><button type="button" data-p="index">Index</button><button type="button" data-p="search">Search</button></div>' +
      '<div class="bqh-panel"></div></div><div class="bqh-doc"><iframe title="BillQuick Help topic"></iframe></div></div>';
    document.body.appendChild(w); w.style.zIndex = window.bqRaise();
    w.addEventListener("mousedown", function () { w.style.zIndex = window.bqRaise(); });
    var W = Math.min(888, innerWidth - 16), H = Math.min(643, innerHeight - 16);
    w.style.left = Math.max(8, (innerWidth - W) / 2) + "px"; w.style.top = Math.max(8, (innerHeight - H) / 2) + "px";
    var frame = w.querySelector("iframe"), panel = w.querySelector(".bqh-panel"), nav = w.querySelector(".bqh-nav");
    var hist = [], pos = -1, navigating = false, pane = "contents", selUrl = null;

    function tool(k) { return w.querySelector('[data-t="' + k + '"]'); }
    function syncTools() {
      tool("back").disabled = pos <= 0; tool("forward").disabled = pos >= hist.length - 1;
      tool("back").classList.toggle("on", pos > 0); tool("forward").classList.toggle("on", pos < hist.length - 1);
    }
    function go(url, fromHist) {
      if (/^(https?:|mailto:)/i.test(url)) { window.open(url, "_blank", "noopener"); return; }
      if (!fromHist) { hist = hist.slice(0, pos + 1); hist.push(url); pos = hist.length - 1; }
      navigating = true; frame.src = HELP + url; syncTools(); select(url);
    }
    frame.addEventListener("load", function () {
      var u = null;
      try { u = decodeURIComponent(frame.contentWindow.location.pathname.split("/").pop()); } catch (e) {}   // same origin only
      if (!navigating && u && u !== hist[pos]) { hist = hist.slice(0, pos + 1); hist.push(u); pos = hist.length - 1; syncTools(); }
      if (u) select(u);
      navigating = false;
    });

    // Contents tree
    var tree = null;
    function node(n, open) {
      var kids = n.c && n.c.length;
      var li = el("li");
      li.innerHTML = '<div class="bqh-row" data-u="' + esc(n.u || "") + '"><span class="bqh-pm' + (kids ? "" : " none") + '">' + (kids ? (open ? "&minus;" : "+") : "") + '</span><img src="' + BASE + "icons/" + (kids ? "book" : "page") + '.png" alt=""><span>' + esc(n.n) + "</span></div>";
      li._n = n;
      if (kids && open) li.appendChild(list(n.c));
      return li;
    }
    function list(nodes) { var ul = el("ul"); nodes.forEach(function (n) { ul.appendChild(node(n, false)); }); return ul; }
    function toggle(li, force) {
      var n = li._n; if (!n.c) return;
      var ul = li.querySelector(":scope > ul"), pm = li.querySelector(":scope > .bqh-row .bqh-pm");
      var open = force != null ? force : !ul;
      if (open && !ul) li.appendChild(list(n.c)); else if (!open && ul) ul.remove();
      pm.innerHTML = open ? "&minus;" : "+";
    }
    function select(url) {
      selUrl = url;
      if (!tree) return;
      tree.querySelectorAll(".bqh-row.sel").forEach(function (r) { r.classList.remove("sel"); });
      var path = findPath(window.BQ_HELP_TOC, url);   // open the books down to this topic, like the desktop Help's auto-sync
      if (!path) return;
      var ul = tree.querySelector(":scope > ul"), li = null;
      path.forEach(function (i, d) { li = ul.children[i]; if (d < path.length - 1) { toggle(li, true); ul = li.querySelector(":scope > ul"); } });
      var row = li.querySelector(":scope > .bqh-row"); row.classList.add("sel");
      row.scrollIntoView({ block: "nearest" });
    }
    function findPath(nodes, url, acc) {
      acc = acc || [];
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].u === url) return acc.concat(i);
        if (nodes[i].c) { var p = findPath(nodes[i].c, url, acc.concat(i)); if (p) return p; }
      }
      return null;
    }
    function showContents() {
      panel.innerHTML = ""; tree = el("div", "bqh-tree"); tree.appendChild(list(window.BQ_HELP_TOC)); panel.appendChild(tree);
      tree.addEventListener("click", function (ev) {
        var row = ev.target.closest(".bqh-row"); if (!row) return;
        var li = row.parentNode;
        if (ev.target.closest(".bqh-pm")) { toggle(li); return; }
        if (li._n.c) toggle(li);
        if (row.getAttribute("data-u")) go(row.getAttribute("data-u"));
        else { tree.querySelectorAll(".bqh-row.sel").forEach(function (r) { r.classList.remove("sel"); }); row.classList.add("sel"); }
      });
      if (selUrl) select(selUrl);
    }
    // Index
    function showIndex() {
      tree = null;
      panel.innerHTML = '<div class="bqh-label">Type in the keyword to find:</div><input type="text"><div class="bqh-list"></div><div class="bqh-act"><button type="button">Display</button></div>';
      var box = panel.querySelector("input"), lst = panel.querySelector(".bqh-list"), pick = -1;
      load("index.js", function () {
        var I = window.BQ_HELP_INDEX;
        lst.innerHTML = I.map(function (e, i) { return '<div data-i="' + i + '"' + (e.d ? ' class="sub"' : "") + ">" + esc(e.k) + "</div>"; }).join("");
        function mark(i) { lst.querySelectorAll(".sel").forEach(function (d) { d.classList.remove("sel"); }); pick = i; var d = lst.children[i]; if (d) { d.classList.add("sel"); d.scrollIntoView({ block: "nearest" }); } }
        function display() { var e = I[pick]; if (e && e.t && e.t.length) go(e.t[0][1]); }
        box.addEventListener("input", function () {
          var q = box.value.trim().toLowerCase(); if (!q) return;
          for (var i = 0; i < I.length; i++) if (!I[i].d && I[i].k.toLowerCase().indexOf(q) === 0) { mark(i); return; }
        });
        box.addEventListener("keydown", function (ev) { if (ev.key === "Enter") display(); });
        lst.addEventListener("click", function (ev) { var d = ev.target.closest("[data-i]"); if (d) mark(+d.getAttribute("data-i")); });
        lst.addEventListener("dblclick", function (ev) { var d = ev.target.closest("[data-i]"); if (d) { mark(+d.getAttribute("data-i")); display(); } });
        panel.querySelector(".bqh-act button").addEventListener("click", display);
        box.focus();
      });
    }
    // Search (all words must appear, like the desktop Help)
    function showSearch() {
      tree = null;
      panel.innerHTML = '<div class="bqh-label">Type in the word(s) to search for:</div><input type="text"><div class="bqh-act" style="margin:0 0 6px"><button type="button" data-s="list">List Topics</button><button type="button" data-s="show">Display</button></div>' +
        '<div class="bqh-label">Select topic to display:</div><div class="bqh-list"><div class="hd"><b>Title</b><b>Location</b></div></div>';
      var box = panel.querySelector("input"), lst = panel.querySelector(".bqh-list"), hits = [], pick = -1;
      function run() {
        load("search.js", function () {
          var words = box.value.toLowerCase().match(/[a-z0-9][a-z0-9'\-]*/g) || [], set = null;
          words.forEach(function (wd) {
            wd = wd.replace(/^['-]+|['-]+$/g, "");
            var ids = (window.BQ_HELP_WORDS[wd] || "").split(",").filter(Boolean).map(function (x) { return parseInt(x, 16); });
            set = set === null ? ids : set.filter(function (i) { return ids.indexOf(i) >= 0; });
          });
          hits = (set || []).map(function (i) { return window.BQ_HELP_DOCS[i]; });
          var inTitle = function (d) { var t = d[1].toLowerCase(); return words.filter(function (wd) { return t.indexOf(wd) >= 0; }).length; };
          hits.sort(function (a, b) { return inTitle(b) - inTitle(a) || a[1].localeCompare(b[1]); });   // topics named for the words first
          lst.innerHTML = '<div class="hd"><b>Title</b><b>Location</b></div>' + (hits.length ? hits.map(function (d, i) { return '<div class="r" data-i="' + i + '"><span>' + esc(d[1]) + "</span><span>" + esc(d[2]) + "</span></div>"; }).join("") : "") ;
          pick = hits.length ? 0 : -1; if (pick === 0) lst.children[1].classList.add("sel");
          panel.querySelectorAll(".bqh-label")[1].textContent = hits.length ? "Select topic to display:  (Found: " + hits.length + ")" : "No topics found.";
        });
      }
      function display() { if (hits[pick]) go(hits[pick][0]); }
      box.addEventListener("keydown", function (ev) { if (ev.key === "Enter") run(); });
      panel.querySelector('[data-s="list"]').addEventListener("click", run);
      panel.querySelector('[data-s="show"]').addEventListener("click", display);
      lst.addEventListener("click", function (ev) { var d = ev.target.closest("[data-i]"); if (!d) return; lst.querySelectorAll(".sel").forEach(function (x) { x.classList.remove("sel"); }); d.classList.add("sel"); pick = +d.getAttribute("data-i"); });
      lst.addEventListener("dblclick", function (ev) { if (ev.target.closest("[data-i]")) display(); });
      box.focus();
    }
    function showPane(p) {
      pane = p; w.querySelectorAll(".bqh-tabs button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-p") === p); });
      (p === "index" ? showIndex : p === "search" ? showSearch : showContents)();
    }
    w.querySelector(".bqh-tabs").addEventListener("click", function (ev) { var b = ev.target.closest("[data-p]"); if (b) showPane(b.getAttribute("data-p")); });

    function printTopic() {
      try { frame.contentWindow.focus(); frame.contentWindow.print(); }
      catch (e) { var x = window.open(frame.src, "_blank"); if (x) x.addEventListener("load", function () { x.print(); }); }
    }
    function hideNav() {
      var hidden = nav.classList.toggle("hidden");
      tool("hide").querySelector("span").textContent = hidden ? "Show" : "Hide";
    }
    function options(btn) {
      var old = document.querySelector(".bqh-menu"); if (old) { old.remove(); return; }
      var m = el("div", "bqh-menu", ["<div data-o='tabs'>" + (nav.classList.contains("hidden") ? "Show Tabs" : "Hide Tabs") + "</div>", "<div data-o='back'>Back</div>", "<div data-o='forward'>Forward</div>",
        "<div data-o='home'>Home</div>", "<div data-o='refresh'>Refresh</div>", "<hr>", "<div data-o='print'>Print...</div>"].join(""));
      document.body.appendChild(m);
      var r = btn.getBoundingClientRect(); m.style.left = r.left + scrollX + "px"; m.style.top = r.bottom + scrollY + "px";
      m.addEventListener("click", function (ev) {
        var o = (ev.target.closest("[data-o]") || {}).getAttribute; if (!o) return;
        var k = ev.target.closest("[data-o]").getAttribute("data-o"); m.remove();
        if (k === "tabs") hideNav(); else if (k === "back") tool("back").click(); else if (k === "forward") tool("forward").click();
        else if (k === "home") go(HOME_TOPIC); else if (k === "refresh") frame.src = frame.src; else if (k === "print") printTopic();
      });
      setTimeout(function () { document.addEventListener("mousedown", function off(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener("mousedown", off); } }); }, 0);
    }
    w.querySelector(".bqh-tools").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-t]"); if (!b || b.disabled) return;
      var k = b.getAttribute("data-t");
      if (k === "hide") hideNav();
      else if (k === "back" && pos > 0) { pos--; go(hist[pos], true); }
      else if (k === "forward" && pos < hist.length - 1) { pos++; go(hist[pos], true); }
      else if (k === "home") go(HOME_TOPIC);
      else if (k === "print" || k === "pdf") printTopic();   // Printable PDF: the browser's print dialog can save the topic as a PDF
      else if (k === "options") options(b);
    });

    // window buttons and dragging by the title bar
    w.querySelector(".bqh-title").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-w]"); if (!b) return;
      var k = b.getAttribute("data-w");
      if (k === "close") api.close(); else if (k === "min") w.style.display = "none"; else w.classList.toggle("max");
    });
    w.querySelector(".bqh-title").addEventListener("dblclick", function (ev) { if (!ev.target.closest("button")) w.classList.toggle("max"); });
    w.querySelector(".bqh-title").addEventListener("mousedown", function (ev) {
      if (ev.target.closest("button") || w.classList.contains("max")) return;
      var sx = ev.clientX - w.offsetLeft, sy = ev.clientY - w.offsetTop; frame.style.pointerEvents = "none";
      function mv(e) { w.style.left = Math.min(innerWidth - 80, Math.max(-w.offsetWidth + 80, e.clientX - sx)) + "px"; w.style.top = Math.min(innerHeight - 31, Math.max(0, e.clientY - sy)) + "px"; }
      function up() { frame.style.pointerEvents = ""; document.removeEventListener("mousemove", mv); document.removeEventListener("mouseup", up); }
      document.addEventListener("mousemove", mv); document.addEventListener("mouseup", up); ev.preventDefault();
    });

    var api = { show: function () { w.style.display = ""; w.style.zIndex = window.bqRaise(); }, go: function (u) { go(u); }, close: function () { w.remove(); var m = document.querySelector(".bqh-menu"); if (m) m.remove(); win = null; } };
    showPane("contents"); go(HOME_TOPIC);
    return api;
  }

  function check() { if (root.getAttribute("data-theme") === "billquick") showRibbon(); else hideRibbon(); }
  new MutationObserver(check).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  if (document.body) check(); else document.addEventListener("DOMContentLoaded", check);
})();
