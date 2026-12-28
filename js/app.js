/* Japan trip engine. Content lives in js/data.js (window.TRIP); this file only draws it. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var main = $("#main");

  /* ---------- data, with every list defaulted ---------- */
  var T = window.TRIP;
  if (!T || !T.days || !T.days.length) {
    main.innerHTML = '<p class="card">The trip details did not load. Check your signal and reload the page.</p>';
    return;
  }
  var arr = function (v) { return Array.isArray(v) ? v : []; };
  var AREAS = T.areas || {};
  var DAYS = T.days;
  var PHOTOS = T.photos || {};
  ["transport", "book", "check", "food", "around", "know", "before", "packing", "phrases", "links", "hero"].forEach(function (k) { T[k] = arr(T[k]); });
  var START = T.start || DAYS[0].iso;
  var END = T.end || DAYS[DAYS.length - 1].iso;

  /* ---------- helpers ---------- */
  function has(v) { return v !== undefined && v !== null && v !== ""; }
  function esc(v) {
    if (!has(v)) return "";
    return String(v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function safeUrl(u) { return /^(https?:\/\/|mailto:|tel:|#)/i.test(u || "") ? String(u) : ""; }
  function isNum(n) { return typeof n === "number" && isFinite(n); }
  function hasGeo(o) { return o && isNum(o.lat) && isNum(o.lng); }
  function uniqueId(list) { return list.filter(function (v, i) { return list.indexOf(v) === i; }); }

  var mem = {}; /* used only when the phone refuses to save */
  var store = {
    get: function (k, d) { try { var v = k in mem ? mem[k] : localStorage.getItem("jp27:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("jp27:" + k, JSON.stringify(v)); delete mem[k]; return true; } catch (e) { mem[k] = JSON.stringify(v); toast("This phone would not save that (private browsing?)"); return false; } }
  };
  var ticks = store.get("ticks", {}) || {};
  function ticked(k) { return !!ticks[k]; }

  /* ---------- icons ---------- */
  var ICONS = {
    home: "M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5",
    days: "M4 6.5h16V20H4zM4 10.5h16M8 3.5v5M16 3.5v5",
    bookings: "M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM14 6v12",
    map: "M9 4 3.5 6v14L9 18l6 2 5.500-2V4L15 6zM9 4v14M15 6v14",
    more: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    around: "M7 4h10a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zM5 11h14M8.5 14.500h.01M15.500 14.500h.01M8 18l-2 3M16 18l2 3",
    weather: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.200 5.200 7 7M17 17l1.800 1.800M18.800 5.200 17 7M7 17l-1.800 1.800",
    food: "M3.500 11h17a8.500 8.500 0 0 1-17 0zM8 20h8M9 7.500c-1-1.500 1-2 0-3.500M14 7.500c-1-1.500 1-2 0-3.500",
    check: "M12 3 4 6v6c0 4.500 3.400 7.500 8 9 4.600-1.500 8-4.500 8-9V6zM8.500 12l2.500 2.500 4.500-5",
    phrases: "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5",
    before: "M6 3h12v18H6zM12 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM9 17h6",
    packing: "M5 8h14v12H5zM9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M9 12v4M15 12v4",
    know: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.500h.01",
    diary: "M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM4 18h15M9 7h6",
    links: "M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1.500 1.500M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500",
    search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20.500 20.500 16 16",
    auto: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M12 7.500h5.500M12 12h9M12 16.500h5.500",
    light: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.200 5.200 7 7M17 17l1.800 1.800M18.800 5.200 17 7M7 17l-1.800 1.800",
    dark: "M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z",
    left: "M15 5l-7 7 7 7",
    right: "M9 5l7 7-7 7",
    close: "M6 6l12 12M18 6 6 18",
    pin: "M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 7a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z",
    ext: "M14 4h6v6M20 4l-9 9M18 14v5H5V6h5",
    show: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",
    bed: "M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6M7 9.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.500 2",
    warn: "M12 4 2.500 20h19zM12 10v4M12 17h.01",
    sunrise: "M3 19h18M7 19a5 5 0 0 1 10 0M12 3v7M9 6l3-3 3 3",
    sunset: "M3 19h18M7 19a5 5 0 0 1 10 0M12 3v7M9 7l3 3 3-3",
    download: "M12 4v11M7.500 10.500 12 15l4.500-4.500M5 20h14",
    copy: "M9 9h11v11H9zM5 15H4V4h11v1",
    train: "M8 4h8a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3zM5 11h14M9 14h.01M15 14h.01M8.500 17 6 21M15.500 17 18 21",
    shinkansen: "M3 16V8h7c5 0 11 4 11 6.500 0 1-1 1.500-2 1.500zM6.500 8v3.500H14M3 20h18",
    bus: "M5 5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12H5zM5 12h14M8 14.500h.01M16 14.500h.01M7 17v3M17 17v3",
    walk: "M13 3.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM11 21l1.500-6-2.500-3 1-4.500 3 3 3 1M11 8 8 9.500 7 13M13 15l2 2.500.500 3.500",
    flight: "M21 4c-1.200-1.200-3-.500-4 .500L14 8 4.500 5.500 3 7l7.500 4.500L7 15H4l-1 1.500 3.500 1L7.500 21 9 20v-3l3.500-3.500L17 21l1.500-1.500L16 10l3-3c1-1 2-2 2-3z",
    ropeway: "M2.500 4.500 21.500 3M12 3.800V9M6 9h12v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM6 14h12M12 9v5",
    boat: "M4 15h16l-2.500 5h-11zM6 15V9h12v6M12 9V4M3 20c1.500 1.300 3 1.300 4.500 0",
    planb: "M12 3a9 9 0 0 0-9 9h18a9 9 0 0 0-9-9zM12 12v6a2.500 2.500 0 0 0 5 0",
    directions: "M12 2.500 21.500 12 12 21.500 2.500 12zM8.500 15v-3.500h6.500M12.500 9l2.500 2.500-2.500 2.500",
    taxi: "M4 17v-5l2-5h12l2 5v5zM4 12h16M7 17v2M17 17v2M9 7V4.500h6V7M7.500 14.500h.01M16.500 14.500h.01"
  };
  function ic(n, cls) {
    return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + (ICONS[n] || ICONS.pin) + '"/></svg>';
  }
  var LOGO = '<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#27407a"/><circle cx="24" cy="19" r="10" fill="#d8432b"/><path d="M4 37 19 18q5-3 10 0l15 19a23 23 0 0 1-40 0z" fill="#e8eefb"/><path d="M4 37l10-12.500 3.500 3 3-3.500 3.500 4 3.500-4 3 3.500 3.500-3L44 37a23 23 0 0 1-40 0z" fill="#3c5796"/></svg>';

  /* ---------- time: everything is Japan time (UTC+9, no summer time) ---------- */
  var JST = 9 * 3600000, DAY = 86400000;
  var WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var pretend = "";
  try { pretend = sessionStorage.getItem("jp27:pretend") || ""; } catch (e) {}
  var pretendSetAt = Date.now();
  function nowMs() { return pretend ? at(pretend, "10:00") + (Date.now() - pretendSetAt) : Date.now(); }
  function at(iso, hm, off) { return Date.parse(iso + "T" + (/^\d\d:\d\d$/.test(hm || "") ? hm : /^\d:\d\d$/.test(hm || "") ? "0" + hm : "00:00") + ":00" + (off || "+09:00")); }
  function jst(ms) {
    var d = new Date((has(ms) ? ms : nowMs()) + JST);
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return { iso: d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()), hm: p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()) };
  }
  function parts(iso) { var d = new Date(iso + "T00:00:00Z"); return { wd: WD[d.getUTCDay()], d: d.getUTCDate(), m: MO[d.getUTCMonth()], y: d.getUTCFullYear() }; }
  function fdate(iso) { if (!has(iso)) return ""; var p = parts(iso); return p.wd + " " + p.d + " " + p.m; }
  function diffDays(a, b) { return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / DAY); }
  function dayIndex(iso) { for (var i = 0; i < DAYS.length; i++) if (DAYS[i].iso === iso) return i; return -1; }
  function phase() { var t = jst().iso; return t < START ? "before" : t > END ? "after" : "during"; }
  function focusDay() { var i = dayIndex(jst().iso); return i >= 0 ? DAYS[i] : (phase() === "after" ? DAYS[DAYS.length - 1] : DAYS[0]); }
  function area(k) { return AREAS[k] || { name: k || "", jp: "", color: "#27407a" }; }
  function color(c) { return /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "#27407a"; }
  function inkOn(c) {
    var h = color(c).slice(1); if (h.length === 3) h = h.replace(/./g, "$&$&");
    var l = [0, 2, 4].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2] > 0.19 ? "#0b1020" : "#ffffff";
  }

  /* NOAA sunrise equation, good to about a minute */
  function sunTimes(iso, lat, lng) {
    if (!isNum(lat) || !isNum(lng)) return null;
    var rad = Math.PI / 180;
    var n = Math.round(Date.parse(iso + "T12:00:00Z") / DAY + 2440587.5 - 2451545.0);
    var J = n + 0.0009 - lng / 360;
    var M = (357.5291 + 0.98560028 * J) % 360;
    var C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
    var L = (M + C + 180 + 102.9372) % 360;
    var transit = 2451545.0 + J + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
    var dec = Math.asin(Math.sin(L * rad) * Math.sin(23.4397 * rad));
    var cosw = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec));
    if (cosw < -1 || cosw > 1) return null;
    var w = Math.acos(cosw) / rad / 360;
    var ms = function (j) { return Math.round(((j - 2440587.5) * DAY) / 60000) * 60000; };
    return { rise: jst(ms(transit - w)).hm, set: jst(ms(transit + w)).hm };
  }
  function daySun(d) { var a = area(d.area); var s = d.stops && arr(d.stops).filter(hasGeo)[0]; var g = hasGeo(a) ? a : s; return g ? sunTimes(d.iso, g.lat, g.lng) : null; }
  function temps(a) { return isNum(a.lo) && isNum(a.hi) ? a.lo + "° to " + a.hi + "°C typical" : ""; }

  /* ---------- photos ---------- */
  function photo(key, cls, eager) {
    var p = key && PHOTOS[key];
    if (!p || !safeUrl(p.src)) return "";
    return '<img class="' + (cls || "") + '" src="' + esc(p.src) + '" alt="' + esc(p.alt || "") + '"' +
      (p.w ? ' width="' + esc(p.w) + '"' : ' width="1200"') + (p.h ? ' height="' + esc(p.h) + '"' : ' height="800"') +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" crossorigin="anonymous">';
  }
  function credit(key, cls) {
    var p = key && PHOTOS[key];
    if (!p) return "";
    var t = "Photo: " + [p.credit || "Wikimedia Commons", p.licence].filter(has).join(", ");
    return safeUrl(p.page) ? '<a class="credit ' + (cls || "") + '" href="' + esc(p.page) + '" target="_blank" rel="noopener"><span>' + esc(t) + "</span></a>" : '<span class="credit ' + (cls || "") + '"><span>' + esc(t) + "</span></span>";
  }
  document.addEventListener("error", function (e) {
    var el = e.target;
    if (el && el.tagName === "IMG") { var f = el.closest("figure.stopph"); if (f) f.remove(); else el.remove(); }
  }, true);

  /* ---------- views registry ---------- */
  var GROUPS = [
    ["Trip", [["home", "Home"], ["days", "Day by day"], ["bookings", "Bookings"], ["map", "Trip map"]]],
    ["Handy", [["around", "Getting around"], ["weather", "Weather and daylight"], ["food", "Food"], ["check", "Trip check"], ["phrases", "Phrases"], ["planb", "Backup plans"]]],
    ["Get ready", [["before", "Before you fly"], ["packing", "Packing"], ["know", "Good to know"]]],
    ["Keep", [["diary", "Trip diary"], ["links", "Useful links"]]]
  ];
  T.planb = arr(T.planb);
  if (!T.planb.length) GROUPS[1][1] = GROUPS[1][1].filter(function (v) { return v[0] !== "planb"; });
  var TITLES = { more: "Everything" };
  GROUPS.forEach(function (g) { g[1].forEach(function (v) { TITLES[v[0]] = v[1]; }); });

  function buildNav() {
    var h = '<a class="brand" href="#home">' + LOGO + "<span><b>Japan trip</b><small>" + esc(parts(START).d + " " + parts(START).m + " to " + parts(END).d + " " + parts(END).m + " " + parts(END).y) + "</small></span></a>";
    GROUPS.forEach(function (g) {
      h += '<p class="navh">' + esc(g[0]) + "</p>";
      g[1].forEach(function (v) { h += '<a class="nv" data-view="' + v[0] + '" href="#' + v[0] + '">' + ic(v[0]) + "<span>" + esc(v[1]) + "</span></a>"; });
    });
    $("#side").innerHTML = h + '<p class="foot">All times are Japan time.</p>';
    $("#tabs").innerHTML = [["home", "Home"], ["days", "Days"], ["bookings", "Bookings"], ["map", "Map"], ["more", "More"]].map(function (v) {
      return '<a data-view="' + v[0] + '" href="#' + v[0] + '">' + ic(v[0]) + "<span>" + v[1] + "</span></a>";
    }).join("");
  }

  function buildTop() {
    var opts = '<option value="">Real date</option><optgroup label="Pretend it\'s"><option value="' + jst(at(START, "12:00") - 26 * DAY).iso + '">Before trip</option>';
    DAYS.forEach(function (d, i) { opts += '<option value="' + d.iso + '">Day ' + (i + 1) + " · " + parts(d.iso).d + " " + parts(d.iso).m + "</option>"; });
    opts += '<option value="' + jst(at(END, "12:00") + 2 * DAY).iso + '">After trip</option></optgroup>';
    $("#top").innerHTML =
      '<a class="toplogo" href="#home" aria-label="Home">' + LOGO + "</a>" +
      '<p class="crumb" id="crumb"></p>' +
      '<p class="clock"><b id="clockT"></b><small id="clockS"></small></p>' +
      '<button class="ibtn" id="searchBtn" type="button" aria-label="Search (Ctrl K)">' + ic("search") + "</button>" +
      '<button class="ibtn" id="themeBtn" type="button"></button>' +
      '<label class="pv"><span class="sr">Pretend it\'s another date (for trying things out)</span><select id="pretendSel">' + opts + "</select></label>";
    var sel = $("#pretendSel");
    sel.value = pretend;
    if (sel.selectedIndex < 0) { pretend = ""; sel.value = ""; }
    sel.addEventListener("change", function () { setPretend(sel.value); });
    $("#searchBtn").addEventListener("click", openSearch);
    $("#themeBtn").addEventListener("click", function () {
      var order = ["auto", "light", "dark"];
      var next = order[(order.indexOf(store.get("theme", "auto")) + 1) % 3];
      store.set("theme", next);
      applyTheme(next);
      toast(next === "auto" ? "Theme follows your phone" : next === "light" ? "Light theme" : "Dark theme");
    });
    applyTheme(store.get("theme", "auto"));
  }
  function setPretend(v) {
    pretend = v; pretendSetAt = Date.now();
    try { if (v) sessionStorage.setItem("jp27:pretend", v); else sessionStorage.removeItem("jp27:pretend"); } catch (e) {}
    $("#pretendSel").value = v;
    heroAt = 0;
    render(true);
  }

  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var theme = "auto";
  function applyTheme(t) {
    theme = t === "light" || t === "dark" ? t : "auto";
    if (theme === "auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = theme;
    var dark = theme === "dark" || (theme === "auto" && mq.matches);
    $('meta[name="theme-color"]').setAttribute("content", dark ? "#0c1125" : "#f7f3ec");
    var b = $("#themeBtn");
    b.innerHTML = ic(theme);
    b.setAttribute("aria-label", "Theme: " + theme + ". Tap to change");
    b.title = "Theme: " + theme;
  }
  if (mq.addEventListener) mq.addEventListener("change", function () { applyTheme(theme); });

  function tickClock() {
    var n = jst();
    $("#clockT").textContent = n.hm + " Japan";
    var p = phase(), i = dayIndex(n.iso), s, where = "";
    if (p === "before") { var left = diffDays(n.iso, START); s = left + (left === 1 ? " day to go" : " days to go"); }
    else if (p === "during" && i >= 0) { s = "Day " + (i + 1) + " of " + DAYS.length; where = " · " + area(DAYS[i].area).name; }
    else s = p === "after" ? "Trip done" : "On the trip";
    $("#clockS").innerHTML = esc(s) + (where ? '<span class="where">' + esc(where) + "</span>" : "");
    var bar = $("#pretendbar");
    bar.hidden = !pretend;
    if (pretend && bar.dataset.for !== pretend) {
      bar.dataset.for = pretend;
      bar.innerHTML = "<span>Pretending it is " + esc(fdate(pretend)) + ', 10am in Japan</span><button type="button" class="btn" data-act="realdate">Back to real date</button>';
    }
  }

  /* ---------- shared pieces ---------- */
  function head(title, sub) { return '<h1 class="ph">' + esc(title) + "</h1>" + (sub ? '<p class="sub">' + esc(sub) + "</p>" : ""); }
  function empty(text) { return '<p class="card quiet">' + esc(text) + "</p>"; }
  function extLink(u, t, cls, icon) { u = safeUrl(u); if (!u) return ""; var ext = u.charAt(0) !== "#"; return '<a class="' + (cls || "btn") + '" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + (icon ? ic(icon) : "") + "<span>" + esc(t || "Open link") + "</span></a>"; }
  function linkRow(list) { var h = arr(list).map(function (l) { return extLink(l.u, l.t, "btn", "ext"); }).join(""); return h ? '<div class="btns">' + h + "</div>" : ""; }
  function tickBox(key, label) {
    return '<label class="tick"><input type="checkbox" data-tick="' + esc(key) + '"' + (ticked(key) ? " checked" : "") + '><span class="box" aria-hidden="true"></span><span class="tl-label">' + esc(label) + "</span></label>";
  }
  /* q wins; then the Japanese name; then the exact point */
  function mapsQuery(s, food) {
    if (has(s.q)) return String(s.q);
    if (has(s.jp)) return String(s.jp);
    if (!food && hasGeo(s)) return s.lat + "," + s.lng;
    return [s.name, food && s.area ? area(s.area).name : "", "Japan"].filter(has).join(" ");
  }
  function mapsUrl(s, food) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery(s, food)); }
  function near(a, b) { return hasGeo(a) && hasGeo(b) && Math.abs(a.lat - b.lat) < 0.0006 && Math.abs(a.lng - b.lng) < 0.0007; }
  function directionsUrl(d, idx) {
    var st = arr(d.stops), to = st[idx], from = null, j;
    for (j = idx - 1; j >= 0; j--) if (hasGeo(st[j])) { from = st[j]; break; }
    if (to.leg && has(to.leg.from) && hasGeo(to)) from = { q: to.leg.from };
    if (!from || !hasGeo(to) || from.noMaps || to.noMaps || near(from, to) || (to.leg && to.leg.mode === "flight")) return "";
    var pt = function (s) { return encodeURIComponent(has(s.q) ? s.q : s.lat + "," + s.lng); };
    return "https://www.google.com/maps/dir/?api=1&origin=" + pt(from) + "&destination=" + pt(to) + "&travelmode=" + (to.leg && to.leg.mode === "walk" ? "walking" : "transit");
  }
  var SLOT = function (s) { return s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : ""; };
  function timeText(s) {
    if (has(s.t)) return (s.fixed ? "" : "~") + s.t;
    return SLOT(s.slot);
  }
  function timeHtml(s) {
    if (has(s.t)) return (s.fixed ? "<b>" + esc(s.t) + "</b>" : '<span class="approx">~' + esc(s.t) + "</span>") + (has(s.end) ? "<small>to " + esc(s.end) + "</small>" : "");
    return '<span class="slot">' + esc(SLOT(s.slot) || "Any time") + "</span>";
  }
  var APPROX = "Times with ~ are suggestions, not in the original plan.";
  function anyApprox(list) { return list.some(function (s) { return has(s.t) && !s.fixed; }); }
  function stopHref(d, s) { return "#days/" + d.iso + (has(s.id) ? "/" + encodeURIComponent(s.id) : ""); }
  /* Where we are in today's list. started = last stop whose clock time has passed; next = the one after it
     (timed or not). sure is false when no clock time tells us anything. */
  function progressOf(d) {
    var st = arr(d.stops), now = nowMs(), started = -1, i;
    for (i = 0; i < st.length; i++) if (has(st[i].t) && at(d.iso, st[i].t) <= now) started = i;
    var next = started + 1;
    /* the departure airport of a flight is behind us once the flight day is under way in Japan */
    while (st[next] && st[next].num === false && st[next + 1] && st[next + 1].leg && st[next + 1].leg.mode === "flight") next++;
    var cur = st[started], over = cur && has(cur.end) && at(d.iso, cur.end) <= now;
    return { started: started, next: next < st.length ? next : -1, doneBelow: over ? started + 1 : Math.max(0, started), sure: started >= 0 || (st[next] && has(st[next].t)), timed: st.some(function (s) { return has(s.t); }) };
  }
  function stopKey(s, idx) { return has(s.id) ? s.id : "s" + idx; }
  function miniList(d, max) {
    var st = arr(d.stops), from = 0;
    if (d.iso === jst().iso) { var pr = progressOf(d); from = pr.next >= 0 ? pr.next : Math.max(0, st.length - max); st = st.slice(from); }
    var h = st.slice(0, max).map(function (s) {
      return '<li><a href="' + esc(stopHref(d, s)) + '"><span class="mt' + (s.fixed ? " fixed" : "") + '">' + esc(timeText(s) || "·") + '</span><span class="mn">' + esc(s.name) + (s.optional ? ' <span class="pill">Optional</span>' : "") + "</span>" + ic("right") + "</a></li>";
    }).join("");
    if (!h) return '<p class="quiet">Nothing planned yet.</p>';
    return '<ul class="mini">' + h + "</ul>" + (st.length > max ? '<p class="small">' + (st.length - max) + (st.length - max === 1 ? " more stop" : " more stops") + " in the day plan.</p>" : "") + (anyApprox(st.slice(0, max)) ? '<p class="small">' + APPROX + "</p>" : "");
  }

  function transportTimes(t) {
    var dep = t.iso && t.dep ? at(t.iso, t.dep, t.depTz) : null;
    var arrv = t.iso && t.arr ? at(t.arrIso || t.iso, t.arr, t.arrTz) : null;
    return { dep: dep, arr: arrv };
  }
  function pass(t, anchor) {
    var tt = transportTimes(t);
    var kind = String(t.kind || "train").toLowerCase();
    var dur = "";
    if (tt.dep && tt.arr && tt.arr > tt.dep && (!t.arrTzNote || (t.depTz || t.arrTz))) {
      var m = Math.round((tt.arr - tt.dep) / 60000);
      dur = (m >= 60 ? Math.floor(m / 60) + "h " : "") + (m % 60) + "m";
    }
    var short = function (v) { return has(v) && String(v).length <= 4; };
    var codes = short(t.from) && short(t.to);
    var st = String(t.status || "");
    var good = /book|confirm|paid|done/i.test(st) && !/not|to book|to be/i.test(st);
    var meta = arr(t.meta).filter(function (m2) { return m2 && has(m2[1]); }).map(function (m2) { return "<div><dt>" + esc(m2[0]) + "</dt><dd>" + esc(m2[1]) + "</dd></div>"; }).join("");
    var side = function (name, jp, time, cls) {
      return '<div class="end ' + cls + '"><span class="place">' + esc(name) + "</span>" + (jp ? '<span class="pjp" lang="ja">' + esc(jp) + "</span>" : "") + (time ? '<b class="ptime">' + esc(time) + "</b>" : '<span class="ptime unset">Time not set</span>') + "</div>";
    };
    var icon = ICONS[kind] ? kind : "train";
    return '<article class="pass ' + (kind === "flight" ? "air" : kind === "bus" ? "road" : "rail") + (codes ? " codes" : "") + (!codes && Math.max(String(t.from || "").length, String(t.to || "").length) > 8 ? " long" : "") + '"' + (anchor === true && has(t.id) ? ' id="book-' + esc(t.id) + '" tabindex="-1"' : "") + ">" +
      '<div class="ptop"><span class="pill">' + ic(icon) + esc(t.label || SLOT(kind)) + "</span>" + (t.iso ? '<span class="pdate">' + esc(fdate(t.iso)) + "</span>" : "") + (st ? '<span class="pill ' + (good ? "ok" : "wk") + '">' + esc(st) + "</span>" : "") + "</div>" +
      '<div class="route">' + side(t.from, t.fromJp, t.dep, "a") +
      '<div class="arc" aria-hidden="true"><span class="ln"></span>' + ic(icon) + (dur ? "<small>" + esc(dur) + "</small>" : "") + "</div>" +
      side(t.to, t.toJp, t.arr ? t.arr + (t.arrIso && t.arrIso !== t.iso ? " (" + fdate(t.arrIso) + ")" : "") : "", "z") + "</div>" +
      (t.arrTzNote ? '<p class="tz">' + esc(t.arrTzNote) + "</p>" : "") +
      (meta || t.note || safeUrl(t.url) ? '<div class="stub">' + (meta ? "<dl>" + meta + "</dl>" : "") + (t.note ? "<p>" + esc(t.note) + "</p>" : "") + (safeUrl(t.url) ? '<div class="btns">' + extLink(t.url, "Open booking page", "btn", "ext") + "</div>" : "") + "</div>" : "") +
      "</article>";
  }
  function sortedTransport() {
    return T.transport.slice().sort(function (a, b) { return String(a.iso || "9") + String(a.dep || "") < String(b.iso || "9") + String(b.dep || "") ? -1 : 1; });
  }

  /* ---------- home ---------- */
  function nextTarget() {
    var now = nowMs(), today = jst().iso;
    if (phase() === "before") {
      var f = sortedTransport().filter(function (t) { return t.iso === START && t.dep; })[0];
      return f ? { ms: at(f.iso, f.dep, f.depTz), iso: f.iso, time: f.dep, name: [f.from, f.to].filter(has).join(" to "), sub: f.label || "Flight day", href: "#bookings", fixed: true }
        : { days: diffDays(today, START), iso: START, name: "Flight day", sub: DAYS[0].title, href: "#days/" + START };
    }
    var ti = dayIndex(today);
    if (ti >= 0) {
      var d = DAYS[ti], pr = progressOf(d), st = arr(d.stops), s = st[pr.next];
      if (s && !has(s.t)) {
        var then = st.slice(pr.next + 1, pr.next + 3).map(function (x) { return x.name; }).join(", ");
        return { untimed: true, iso: d.iso, time: SLOT(s.slot) || "Today", name: s.name, sub: then ? "Then " + then : "", href: stopHref(d, s), idx: pr.next };
      }
    }
    var list = [];
    DAYS.forEach(function (d) {
      if (d.iso < today) return;
      arr(d.stops).forEach(function (s) {
        if (!has(s.t)) return;
        var ms = at(d.iso, s.t);
        if (ms > now) list.push({ ms: ms, iso: d.iso, time: (s.fixed ? "" : "~") + s.t, name: s.name, sub: [s.leg && s.leg.text, s.optional ? "Optional" : ""].filter(has).join(" · "), href: stopHref(d, s), fixed: !!s.fixed });
      });
    });
    list.sort(function (a, b) { return a.ms - b.ms; });
    return list[0] || null;
  }
  function countdownHtml(ms) {
    var left = Math.max(0, ms - nowMs());
    var v = [[Math.floor(left / DAY), "days"], [Math.floor(left / 3600000) % 24, "hours"], [Math.floor(left / 60000) % 60, "mins"], [Math.floor(left / 1000) % 60, "secs"]];
    return v.map(function (x) { return "<span><b>" + (x[0] < 10 ? "0" : "") + x[0] + "</b><small>" + x[1] + "</small></span>"; }).join("");
  }
  var target = null, targetKey = "";
  function keyOf(t) { return t ? [t.iso, t.time, t.name].join("|") : ""; }
  /* Big screens only: a photo strip of the first places, so the countdown card is not half empty. */
  function nextPreview() {
    var seen = [], out = [], before = phase() === "before", today = jst().iso;
    DAYS.forEach(function (d) {
      if (!before && d.iso <= today) return;
      if (out.length < 4 && has(d.photo) && PHOTOS[d.photo] && (!before || seen.indexOf(d.area) < 0)) {
        seen.push(d.area);
        out.push('<a class="npv" href="#days/' + d.iso + '"><img src="' + esc(PHOTOS[d.photo].src) + '" alt="" loading="lazy" decoding="async" crossorigin="anonymous"><span><b>' + esc(fdate(d.iso)) + "</b>" + esc(d.title) + "</span></a>");
      }
    });
    return out.length ? '<div class="npvs">' + out.join("") + "</div>" : "";
  }
  function nextCard(wide) {
    target = phase() === "after" ? null : nextTarget();
    targetKey = keyOf(target);
    var w = wide ? "w12" : "w8";
    if (!target) {
      return '<section class="card next ' + w + '"><p class="wl"><span>' + (phase() === "after" ? "All done" : "Next up") + '</span></p><p class="bigtime words">' + (phase() === "after" ? "Hope it was great" : "Nothing timed left") + '</p><p class="nsub">Write down the best bits while you still remember them.</p><div class="btns"><a class="btn" href="#diary">' + ic("diary") + "<span>Open trip diary</span></a></div></section>";
    }
    var label = phase() === "before" ? "Countdown to flight day" : target.untimed ? "Today" : "Next up";
    var big = has(target.days) ? target.days + (target.days === 1 ? " day" : " days") : target.time;
    var approxNote = target.ms && !target.fixed ? '<p class="small">' + APPROX + "</p>" : "";
    return '<section class="card next ' + w + '"><p class="wl"><span>' + label + "</span><span>" + esc(fdate(target.iso)) + "</span></p>" +
      '<p class="bigtime' + (/^~?\d/.test(big) && !has(target.days) ? "" : " words") + '">' + esc(big) + '</p><h2 class="nname">' + esc(target.name) + "</h2>" + (target.sub ? '<p class="nsub">' + esc(target.sub) + "</p>" : "") +
      (target.ms ? '<div class="count" id="count" role="timer" aria-label="Time left">' + countdownHtml(target.ms) + "</div>" : "") + approxNote +
      nextPreview() +
      '<div class="btns"><a class="btn" href="' + esc(target.href) + '"><span>See the details</span>' + ic("right") + "</a></div></section>";
  }

  /* ---------- heads-up: open checks and bookings, soonest first ---------- */
  var NOW_PILL = '<span class="pill no">Do this now</span>';
  /* "Do this now" stops once the day it was for has passed. */
  function nowPill(day) { return has(day) && day < jst().iso ? "" : "<p>" + NOW_PILL + "</p>"; }
  function headsList() {
    var today = jst().iso, during = phase() === "during";
    var books = T.book.filter(function (b) { return !ticked("book:" + b.id); }).map(function (b) {
      return { kind: "book", title: b.title, by: b.by, day: b.day, href: "#bookings/" + encodeURIComponent(b.id) };
    });
    var bookDays = T.book.map(function (b) { return b.day; }).filter(has);
    var checks = T.check.filter(function (c) {
      return (c.level === "fix" || c.level === "book") && !ticked("check:" + c.id) && !((c.level === "book" || !has(c.by)) && has(c.day) && bookDays.indexOf(c.day) >= 0);
    }).map(function (c) { return { kind: c.level, title: c.title, by: c.by, day: c.day, href: "#check/" + encodeURIComponent(c.id) }; });
    var list = checks.concat(books);
    if (during) list = list.filter(function (x) { var last = [x.by, x.day].filter(has).sort().pop(); return !last || last >= today; });
    var key = function (x) {
      if (!during) return x.by || "";
      var k = !x.by || x.day === today ? today : x.by >= today ? x.by : x.day || today;
      return k + (x.day === today ? "0" : "1");
    };
    return list.sort(function (a, b) {
      var x = key(a), y = key(b);
      if (x === y) { x = a.day || ""; y = b.day || ""; }
      return x < y ? -1 : x > y ? 1 : (a.kind === "fix" ? 0 : 1) - (b.kind === "fix" ? 0 : 1);
    });
  }
  function headsUp() {
    if (phase() === "after") return "";
    var list = headsList(), today = jst().iso, during = phase() === "during";
    var body = list.slice(0, 5).map(function (c) {
      var isToday = during && c.day === today;
      var date = c.by && !(during && c.by < today) ? c.by : during && c.day ? c.day : c.by;
      var badge = isToday ? "<b>Today</b>" : date ? "<span>" + esc(parts(date).m) + "</span><b>" + parts(date).d + "</b>" : "<b>Now</b>";
      var sub = c.kind === "fix" ? "Needs fixing" : "Needs booking";
      var when = !c.by ? NOW_PILL : "<small>" + sub + " by " + esc(fdate(c.by)) + "</small>";
      return '<li><a href="' + esc(c.href) + '"><span class="badge ' + esc(c.kind) + '">' + badge + '</span><span class="atxt"><b>' + esc(c.title) + "</b>" + (!c.by ? "<small>" + sub + "</small> " : "") + when + "</span>" + ic("right") + "</a></li>";
    }).join("");
    return '<section class="card w4"><p class="wl"><span>Heads-up</span><span>' + list.length + " open</span></p>" +
      (body ? '<ul class="alerts">' + body + "</ul>" : '<p class="quiet">Nothing urgent. Nice work.</p>') +
      '<div class="btns"><a class="btn" href="#check">' + ic("check") + '<span>Trip check</span></a><a class="btn" href="#bookings">' + ic("bookings") + "<span>Bookings</span></a></div></section>";
  }
  function routeRuns() {
    var runs = [];
    DAYS.forEach(function (d) {
      var r = runs[runs.length - 1];
      if (r && r.area === d.area) { r.to = d.iso; } else runs.push({ area: d.area, from: d.iso, to: d.iso });
    });
    return runs;
  }
  function routeLine() {
    var today = jst().iso;
    return '<section class="card w12"><p class="wl"><span>The route</span><span>' + DAYS.length + " days</span></p><ol class=\"routeline\">" + routeRuns().map(function (r) {
      var a = area(r.area), now = today >= r.from && today <= r.to;
      var f = parts(r.from), t = parts(r.to);
      var span = r.from === r.to ? f.d + " " + f.m : f.d + (f.m === t.m ? "" : " " + f.m) + " to " + t.d + " " + t.m;
      return '<li style="--c:' + color(a.color) + '"' + (now ? ' class="now"' : "") + '><a href="#days/' + r.from + '"><b>' + esc(a.name) + '</b><span lang="ja">' + esc(a.jp) + "</span><small>" + esc(span) + (now ? " · now" : "") + "</small></a></li>";
    }).join("") + "</ol></section>";
  }
  var heroAt = 0;
  function heroHtml() {
    var keys = uniqueId(T.hero).filter(function (k) { return PHOTOS[k]; });
    var slides = (keys.length ? keys : [null]).map(function (k, i) {
      var p = k && PHOTOS[k];
      return '<figure class="slide"' + (i ? ' aria-hidden="true"' : "") + ">" + photo(k, "", i === 0) + (p ? "<figcaption>" + (p.alt ? '<span class="cap">' + esc(p.alt) + "</span>" : "") + credit(k) + "</figcaption>" : "") + "</figure>";
    }).join("");
    var n = jst(), ph = phase(), i = dayIndex(n.iso), pill;
    if (ph === "before") { var left = diffDays(n.iso, START); pill = left + (left === 1 ? " day to go" : " days to go"); }
    else if (ph === "after") pill = "Hope it was great";
    else pill = i >= 0 ? "Day " + (i + 1) + " · " + DAYS[i].title : "You are in Japan";
    var many = keys.length > 1;
    var title = T.title && String(T.title).length <= 8 ? T.title : "Japan";
    var flakes = "";
    for (var f = 0; f < 18; f++) flakes += '<i style="--x:' + ((f * 37 + 11) % 100) + "%;--d:" + (9 + (f * 7) % 9) + "s;--w:-" + ((f * 13) % 14) + "s;--s:" + (3 + f % 4) + 'px"></i>';
    return '<section class="hero" aria-roledescription="slideshow" aria-label="Trip photos"><div class="slides" id="slides" tabindex="-1">' + slides + "</div>" +
      '<div class="snow" aria-hidden="true">' + flakes + "</div>" +
      '<div class="htit"><h1><span>' + esc(title) + '</span><span class="stamp" lang="ja">' + esc(T.jp && String(T.jp).length <= 4 ? T.jp : "日本") + '</span></h1><p class="status"><a href="' + (ph === "during" && i >= 0 ? "#days/" + n.iso : "#days") + '">' + esc(pill) + "</a></p></div>" +
      (many ? '<button type="button" class="sarrow l" data-act="slide" data-by="-1" aria-label="Previous photo">' + ic("left") + '</button><button type="button" class="sarrow r" data-act="slide" data-by="1" aria-label="Next photo">' + ic("right") + "</button>" +
        '<div class="dots">' + keys.map(function (k, j) { return '<button type="button" data-act="dot" data-i="' + j + '" aria-label="Photo ' + (j + 1) + " of " + keys.length + '"' + (j === 0 ? ' class="on" aria-current="true"' : "") + "><i></i></button>"; }).join("") + "</div>" : "") +
      "</section>";
  }
  function installCard() {
    var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    if (standalone || store.get("noinstall", false)) return "";
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    return '<section class="card w12 install" id="installCard"><div><h2 class="h3">Put this on your home screen</h2><p>' +
      (ios ? "In Safari, tap the Share button, then Add to Home Screen." : "Open your browser menu, then choose Add to Home screen or Install app.") +
      ' It opens like an app and works without signal after the first visit.</p></div><div class="btns">' + (installEvt ? '<button type="button" class="btn pri" data-act="install">Install</button>' : "") + '<button type="button" class="btn" data-act="noinstall">Dismiss</button></div></section>';
  }
  function viewHome() {
    var now = nowMs();
    var nt = phase() === "after" ? null : sortedTransport().filter(function (t) { if (!t.iso) return false; var x = transportTimes(t); return (x.arr || x.dep || at(t.iso, "23:59")) >= now; })[0];
    var d = focusDay(), i = dayIndex(d.iso);
    var isToday = d.iso === jst().iso;
    return heroHtml() +
      '<div class="hgrid">' + nextCard(phase() === "after") + headsUp() + routeLine() +
      (nt ? '<section class="w6 passwrap"><h2 class="h3">Next journey</h2>' + pass(nt) + '<div class="btns"><a class="btn" href="#bookings">' + ic("bookings") + "<span>All bookings</span></a></div></section>" : "") +
      '<section class="card ' + (nt ? "w6" : "w12") + '"><p class="wl"><span>' + (isToday ? "Today" : phase() === "after" ? "Last day" : "First day") + "</span><span>Day " + (i + 1) + " · " + esc(fdate(d.iso)) + '</span></p><h2 class="h3">' + esc(d.title) + "</h2>" + miniList(d, 6) +
      '<div class="btns"><a class="btn pri" href="#days/' + d.iso + '"><span>Open day plan</span>' + ic("right") + "</a></div></section>" +
      installCard() + "</div>";
  }

  /* ---------- days ---------- */
  function legHtml(d, idx) {
    var leg = arr(d.stops)[idx].leg;
    if (!leg || (!leg.text && !leg.url)) return "";
    var mode = ICONS[leg.mode] ? leg.mode : "walk";
    var inner = ic(mode) + "<span>" + esc(leg.text || SLOT(mode)) + "</span>";
    var dir = directionsUrl(d, idx);
    return '<li class="leg"><span class="tm"></span><span class="line" aria-hidden="true"></span><div class="legrow">' +
      (safeUrl(leg.url) ? '<a class="legt" href="' + esc(leg.url) + '" target="_blank" rel="noopener">' + inner + ic("ext") + "</a>" : '<span class="legt">' + inner + "</span>") +
      (dir ? '<a class="legdir" href="' + esc(dir) + '" target="_blank" rel="noopener" aria-label="Directions to ' + esc(arr(d.stops)[idx].name) + '">' + ic("directions") + "<span>Directions</span></a>" : "") + "</div></li>";
  }
  function dayNumbers(d) {
    var n = 0;
    return arr(d.stops).map(function (s) { return hasGeo(s) && s.num !== false ? ++n : 0; });
  }
  function stopHtml(d, s, idx, num) {
    var key = stopKey(s, idx);
    var tags = (s.fixed && has(s.t) ? '<span class="pill no">Fixed time</span>' : "") + (s.optional ? '<span class="pill">Optional</span>' : "") + arr(s.tags).map(function (t) { return '<span class="pill bl">' + esc(t) + "</span>"; }).join("");
    var facts = (has(s.fee) ? "<div><dt>Fee</dt><dd>" + esc(s.fee) + "</dd></div>" : "") + (has(s.hours) ? "<div><dt>Hours</dt><dd>" + esc(s.hours) + "</dd></div>" : "");
    var btns = (s.noMaps ? "" : '<a class="btn" href="' + esc(mapsUrl(s)) + '" target="_blank" rel="noopener">' + ic("pin") + "<span>Google Maps</span></a>" +
      (hasGeo(s) ? '<button type="button" class="btn" data-act="onmap" data-i="' + idx + '">' + ic("map") + "<span>On map</span></button>" : "") +
      (has(s.jp) ? '<button type="button" class="btn" data-act="driver" data-i="' + idx + '">' + ic("show") + "<span>Show the driver</span></button>" : "")) +
      arr(s.links).map(function (l) { return extLink(l.u, l.t, "btn", "ext"); }).join("");
    var ph = photo(s.photo, "");
    return legHtml(d, idx) + '<li class="stop' + (s.fixed ? " fixed" : "") + (s.optional ? " opt" : "") + '" data-i="' + idx + '" id="stop-' + esc(key) + '" tabindex="-1">' +
      '<span class="tm">' + timeHtml(s) + "</span>" +
      '<span class="dot" aria-hidden="true">' + (num || "") + "</span>" +
      '<div class="it"><h3>' + esc(s.name) + "</h3>" +
      (has(s.jp) ? '<p class="jpn" lang="ja">' + esc(s.jp) + "</p>" : "") +
      (tags ? '<p class="tags">' + tags + "</p>" : "") +
      (has(s.warn) ? '<p class="warn">' + ic("warn") + "<span>" + esc(s.warn) + "</span></p>" : "") +
      (has(s.note) ? '<p class="note">' + esc(s.note) + "</p>" : "") +
      (facts ? '<dl class="facts">' + facts + "</dl>" : "") +
      (ph ? '<figure class="stopph">' + ph + "<figcaption>" + credit(s.photo) + "</figcaption></figure>" : "") +
      '<div class="btns">' + btns + "</div></div></li>";
  }
  var curDay = null;
  function viewDays(param) {
    var parts_ = (param || "").split("/");
    var i = dayIndex(parts_[0]);
    var d = i >= 0 ? DAYS[i] : focusDay();
    i = dayIndex(d.iso);
    curDay = d;
    var a = area(d.area), today = jst().iso;
    var stops = arr(d.stops), nums = dayNumbers(d);
    var sun = daySun(d);
    var strip = '<nav class="dpick" id="dpick" aria-label="Pick a day">' + DAYS.map(function (x) {
      var p = parts(x.iso);
      return '<a href="#days/' + x.iso + '" style="--c:' + color(area(x.area).color) + '" class="' + (x.iso === d.iso ? "on" : "") + (x.iso === today ? " today" : "") + '"' + (x.iso === d.iso ? ' aria-current="date"' : "") + ' aria-label="' + esc(fdate(x.iso) + ", " + area(x.area).name) + '"><small>' + p.wd + "</small><b>" + p.d + "</b><small>" + (x.iso === today ? "Today" : p.m) + "</small></a>";
    }).join("") + "</nav>";
    var chips = [a.name, sun ? "Daylight " + sun.rise + " to " + sun.set : "", temps(a)].filter(has).map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("");
    var hero = '<section class="dhero" style="--c:' + color(a.color) + '">' + photo(d.photo, "bg", true) +
      '<div class="tg"><span>' + esc(fdate(d.iso)) + "</span><span>Day " + (i + 1) + " of " + DAYS.length + "</span></div>" +
      '<div class="dtext"><h1>' + esc(d.title) + '</h1><div class="tg">' + chips + "</div>" + (has(d.intro) ? "<p>" + esc(d.intro) + "</p>" : "") + (PHOTOS[d.photo] ? '<div class="cr">' + credit(d.photo) + "</div>" : "") + "</div></section>";
    var fixed = stops.filter(function (s) { return s.fixed && has(s.t); });
    var fixbar = fixed.length ? '<section class="fixbar" aria-label="Fixed times"><h2>' + ic("clock") + (d.iso === today ? "Fixed times today" : "Fixed times this day") + "</h2><ul>" + fixed.map(function (s) {
      return '<li><a href="' + esc(stopHref(d, s)) + '" data-act="jump" data-id="stop-' + esc(has(s.id) ? s.id : "s" + stops.indexOf(s)) + '"><b>' + esc(s.t) + "</b><span>" + esc(s.name) + "</span>" + ic("right") + "</a></li>";
    }).join("") + "</ul></section>" : "";
    var prev = DAYS[i - 1], next = DAYS[i + 1];
    var btns = '<div class="chips">' +
      (d.iso === today ? '<button type="button" class="chip" id="jumpNext" data-act="jump" hidden>' + ic("clock") + "Jump to next</button>" : "") +
      (prev ? '<a class="chip" href="#days/' + prev.iso + '">' + ic("left") + "Previous day</a>" : "") +
      (next ? '<a class="chip" href="#days/' + next.iso + '">Next day' + ic("right") + "</a>" : "") +
      '<button type="button" class="chip" data-act="jump" data-id="dayside">' + ic("map") + "Day map</button>" +
      '<a class="chip" href="#diary/' + d.iso + '">' + ic("diary") + "Diary</a></div>";
    var tl = stops.map(function (s, idx) { return stopHtml(d, s, idx, nums[idx]); }).join("");
    var sleep = d.sleep && (d.sleep.name || d.sleep.note) ? '<section class="card"><p class="wl"><span>Where we sleep</span></p><h2 class="h3 withic">' + ic("bed") + "<span>" + esc(d.sleep.name || "Not set") + "</span></h2>" + (d.sleep.note ? "<p>" + esc(d.sleep.note) + "</p>" : "") + "</section>" : "";
    var notes = arr(d.notes).length ? '<section class="card"><p class="wl"><span>Day notes</span></p>' + arr(d.notes).map(function (n) { return (n.h ? '<h2 class="h4">' + esc(n.h) + "</h2>" : "") + (n.p ? "<p>" + esc(n.p) + "</p>" : ""); }).join("") + "</section>" : "";
    var geo = stops.some(hasGeo);
    return strip + hero + fixbar + btns +
      '<div class="g2"><section class="card tlcard"><h2 class="h3">The day, stop by stop</h2>' + (anyApprox(stops) ? '<p class="small">' + APPROX + "</p>" : "") + (tl ? '<ol class="tl">' + tl + "</ol>" : '<p class="quiet">Nothing planned yet.</p>') + "</section>" +
      '<aside class="sidecol" id="dayside">' + (geo ? '<section class="card mapcard"><p class="wl"><span>Day map</span><span>Numbers match the stops</span></p><div class="map" id="daymap"></div></section>' : "") + sleep + notes + "</aside></div>";
  }

  /* dim what is over, mark the next stop and draw the Now line; runs on render and every minute */
  function paintLive() {
    if (current.view !== "days" || !curDay) return;
    var tl = $(".tl", main); if (!tl) return;
    var old = $(".nowline", tl); if (old) old.remove();
    $$(".nextpill,.donepill", tl).forEach(function (e) { e.remove(); });
    $$("li.stop", tl).forEach(function (li) { li.classList.remove("done", "nowstop"); });
    var jump = $("#jumpNext");
    if (jump) jump.hidden = true;
    if (curDay.iso !== jst().iso) return;
    var pr = progressOf(curDay), stops = $$("li.stop", tl);
    stops.forEach(function (li, i) {
      if (i < pr.doneBelow) { li.classList.add("done"); $(".it", li).insertAdjacentHTML("afterbegin", '<span class="pill donepill">Done</span>'); }
    });
    var next = pr.sure && pr.next >= 0 ? stops[pr.next] : null;
    if (next) {
      next.classList.add("nowstop");
      $(".it", next).insertAdjacentHTML("afterbegin", '<span class="pill no nextpill">Next</span>');
      if (jump) { jump.hidden = false; jump.dataset.id = next.id; }
    }
    if (pr.timed) {
      var line = document.createElement("li");
      line.className = "nowline";
      line.innerHTML = "<span>Now " + jst().hm + "</span>";
      var before = stops[pr.started + 1] || null;
      if (before && before.previousElementSibling && before.previousElementSibling.classList.contains("leg")) before = before.previousElementSibling;
      tl.insertBefore(line, before);
    }
  }

  /* ---------- maps ---------- */
  var maps = [], dayMap = null, dayMarkers = {};
  function killMaps() { maps.forEach(function (m) { m.remove(); }); maps = []; dayMap = null; dayMarkers = {}; }
  function makeMap(el) {
    if (!window.L) { el.innerHTML = '<p class="quiet pad">The map needs a connection the first time. The Google Maps buttons still work.</p>'; return null; }
    var m = L.map(el, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors' }).addTo(m);
    maps.push(m);
    return m;
  }
  function marker(m, s, label, c, popup) {
    var mk = L.marker([s.lat, s.lng], {
      icon: L.divIcon({ className: "mk", html: '<span style="background:' + color(c) + ";color:" + inkOn(c) + '">' + (label || "") + "</span>", iconSize: [44, 44], iconAnchor: [22, 22], popupAnchor: [0, -18] }),
      title: s.name, alt: s.name, keyboard: true, zIndexOffset: s.num === false ? -1000 : 0
    }).addTo(m);
    mk.bindPopup(popup, { maxWidth: 240 });
    return mk;
  }
  function popupHtml(d, s) {
    return '<div class="pop"><b>' + esc(s.name) + "</b><span>" + esc([fdate(d.iso), timeText(s)].filter(has).join(" · ")) + '</span><a href="' + esc(stopHref(d, s)) + '">Open in day plan</a>' + (s.noMaps ? "" : '<a href="' + esc(mapsUrl(s)) + '" target="_blank" rel="noopener">Google Maps</a>') + "</div>";
  }
  function coveredBy(stops, i) {
    if (stops[i].num !== false) return -1;
    for (var j = 0; j < stops.length; j++) if (stops[j].num !== false && near(stops[i], stops[j])) return j;
    return -1;
  }
  function initDayMap() {
    var el = $("#daymap"); if (!el || !curDay) return;
    var d = curDay, m = makeMap(el); if (!m) return;
    var nums = dayNumbers(d), pts = [];
    arr(d.stops).forEach(function (s, i) {
      if (!hasGeo(s) || coveredBy(d.stops, i) >= 0) return;
      dayMarkers[i] = marker(m, s, nums[i], area(d.area).color, popupHtml(d, s));
      if (s.num !== false) pts.push([s.lat, s.lng]);
    });
    arr(d.stops).forEach(function (s, i) { var j = hasGeo(s) ? coveredBy(d.stops, i) : -1; if (j >= 0) dayMarkers[i] = dayMarkers[j]; });
    if (pts.length > 1) L.polyline(pts, { color: "#d8432b", weight: 3, dashArray: "6 8", interactive: false }).addTo(m);
    /* frame the numbered stops, so a departure airport far away (num:false) does not zoom the map out */
    var all = pts.length ? pts : arr(d.stops).filter(hasGeo).map(function (s) { return [s.lat, s.lng]; });
    if (all.length > 1) m.fitBounds(all, { padding: [30, 30], maxZoom: 15 }); else m.setView(all[0], 14);
    dayMap = m;
  }
  var mapArea = "all";
  function viewMap() {
    var keys = uniqueId(DAYS.map(function (d) { return d.area; }));
    if (mapArea !== "all" && keys.indexOf(mapArea) < 0) mapArea = "all";
    return head("Trip map", "Every stop. Tap a marker to open its day.") +
      '<div class="chips" role="group" aria-label="Filter by area">' + ["all"].concat(keys).map(function (k) {
        return '<button type="button" class="chip' + (mapArea === k ? " on" : "") + '" aria-pressed="' + (mapArea === k) + '" data-act="area" data-k="' + esc(k) + '">' + (k === "all" ? "Everywhere" : '<i class="swatch" style="background:' + color(area(k).color) + '"></i>' + esc(area(k).name)) + "</button>";
      }).join("") + '</div><div class="card mapcard big"><div class="map" id="tripmap"></div></div><p class="small">The number on a marker is the trip day.</p>';
  }
  var tripMap = null, tripLayerPts = null;
  function initTripMap() {
    var el = $("#tripmap"); if (!el) return;
    var m = makeMap(el); if (!m) return;
    var pts = [];
    DAYS.forEach(function (d, di) {
      if (mapArea !== "all" && d.area !== mapArea) return;
      arr(d.stops).forEach(function (s, i) {
        if (!hasGeo(s) || coveredBy(d.stops, i) >= 0) return;
        marker(m, s, di + 1, area(d.area).color, popupHtml(d, s));
        if (s.num !== false) pts.push([s.lat, s.lng]);
      });
    });
    if (pts.length > 1) m.fitBounds(pts, { padding: [30, 30], maxZoom: 14 }); else m.setView(pts[0] || [35.5, 137], pts.length ? 13 : 6);
    tripMap = m; tripLayerPts = pts;
  }

  /* ---------- bookings ---------- */
  function viewBookings() {
    var tr = sortedTransport();
    var book = T.book.slice().sort(function (a, b) { return String(a.by || "0000") < String(b.by || "0000") ? -1 : 1; });
    var done = book.filter(function (b) { return ticked("book:" + b.id); }).length;
    var today = jst().iso;
    var list = book.map(function (b) {
      var late = b.by && b.by < today && !(b.day && b.day < today) && !ticked("book:" + b.id);
      return '<li class="card item' + (ticked("book:" + b.id) ? " done" : "") + '" id="book-' + esc(b.id) + '" tabindex="-1"><h3>' + esc(b.title) + "</h3>" +
        (b.by ? '<p><span class="pill ' + (late ? "no" : "wk") + '">' + (late ? "Overdue since " : "Book by ") + esc(fdate(b.by)) + "</span></p>" : nowPill(b.day)) +
        (b.why ? "<p>" + esc(b.why) + "</p>" : "") +
        '<div class="btns">' + extLink(b.url, "Book here", "btn pri", "ext") + (b.day && dayIndex(b.day) >= 0 ? '<a class="btn" href="#days/' + b.day + '">' + ic("days") + "<span>" + esc(fdate(b.day)) + "</span></a>" : "") + "</div>" +
        tickBox("book:" + b.id, "Booked") + "</li>";
    }).join("");
    var priv = store.get("priv", {}) || {};
    var fields = book.map(function (b) { return { id: b.id, t: b.title }; }).concat([{ id: "other", t: "Anything else (insurance, emergency contact)" }]);
    return head("Bookings", "Journeys, what still needs booking, and your own reference numbers.") +
      '<h2 class="sec">Journeys</h2>' + (tr.length ? '<div class="grid passes">' + tr.map(function (t) { return pass(t, true); }).join("") + "</div>" : empty("No journeys added yet.")) +
      '<h2 class="sec">What to book</h2>' + (list ? '<p class="small" id="bookCount">' + done + " of " + book.length + ' done</p><ul class="grid plain">' + list + "</ul>" : empty("Nothing left to book.")) +
      '<h2 class="sec">My private details</h2><section class="card"><p class="lock">' + ic("check") + "<span>Saved on this phone only. They never leave this phone and nobody else can see them on this site.</span></p>" +
      fields.map(function (f) {
        return '<div class="privrow"><label class="field"><span>' + esc(f.t) + '</span><textarea rows="2" data-priv="' + esc(f.id) + '" placeholder="Booking number, seat, door code" autocomplete="off" spellcheck="false">' + esc(priv[f.id] || "") + '</textarea></label><button type="button" class="ibtn copyb" data-act="copypriv" data-id="' + esc(f.id) + '" aria-label="Copy ' + esc(f.t) + '"' + (priv[f.id] ? "" : " hidden") + ">" + ic("copy") + "</button></div>";
      }).join("") + "</section>";
  }

  /* ---------- around, know, food ---------- */
  function infoCards(list, none, prefix) {
    return list.length ? '<div class="grid">' + list.map(function (x, i) {
      return '<section class="card" id="' + prefix + "-" + i + '" tabindex="-1"><h2 class="h3">' + esc(x.h) + "</h2>" + (x.p ? "<p>" + esc(x.p) + "</p>" : "") + linkRow(x.links) + "</section>";
    }).join("") + "</div>" : empty(none);
  }
  function viewAround() { return head("Getting around", "Trains, buses and cards, in plain words.") + infoCards(T.around, "No travel notes added yet.", "around"); }
  function viewKnow() { return head("Good to know", "Small things that make Japan easier.") + infoCards(T.know, "No notes added yet.", "know"); }
  function viewPlanb() { return head("Backup plans", "What to do when the day does not go to plan.") + infoCards(T.planb, "No backup plans added yet.", "planb"); }
  function viewFood() {
    var groups = uniqueId(T.food.map(function (f) { return f.area || ""; }));
    return head("Food", "Places and dishes to try.") + (T.food.length ? groups.map(function (g) {
      return (groups.length > 1 || g ? '<h2 class="sec">' + esc(g ? area(g).name : "Anywhere") + "</h2>" : "") + '<div class="grid">' + T.food.filter(function (f) { return (f.area || "") === g; }).map(function (f) {
        var bits = [["What", f.what], ["Price", f.price], ["Hours", f.hours]].filter(function (x) { return has(x[1]); }).map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("");
        return '<section class="card" id="food-' + T.food.indexOf(f) + '" tabindex="-1"><h3>' + esc(f.name || f.h) + "</h3>" + (f.jp ? '<p class="jpn" lang="ja">' + esc(f.jp) + "</p>" : "") + (has(f.warn) ? '<p class="warn">' + ic("warn") + "<span>" + esc(f.warn) + "</span></p>" : "") + (f.note || f.p ? "<p>" + esc(f.note || f.p) + "</p>" : "") + (bits ? '<dl class="facts">' + bits + "</dl>" : "") +
          '<div class="btns">' + (f.noMaps ? "" : '<a class="btn" href="' + esc(mapsUrl({ name: f.name || f.h || "", jp: f.jp, q: f.q, area: f.area, lat: f.lat, lng: f.lng }, true)) + '" target="_blank" rel="noopener">' + ic("pin") + "<span>Google Maps</span></a>") + extLink(f.url, "Website", "btn", "ext") + arr(f.links).map(function (l) { return extLink(l.u, l.t, "btn", "ext"); }).join("") + (f.day && dayIndex(f.day) >= 0 ? '<a class="btn" href="#days/' + f.day + '">' + ic("days") + "<span>" + esc(fdate(f.day)) + "</span></a>" : "") + "</div></section>";
      }).join("") + "</div>";
    }).join("") : empty("No food picks added yet."));
  }

  /* ---------- weather ---------- */
  function viewWeather() {
    var cards = routeRuns().map(function (r) {
      var a = area(r.area);
      var rows = DAYS.filter(function (d) { return d.iso >= r.from && d.iso <= r.to; }).map(function (d) {
        var s = daySun(d);
        return '<tr><th scope="row"><a href="#days/' + d.iso + '">' + esc(fdate(d.iso)) + "</a></th><td>" + (s ? s.rise : "n/a") + "</td><td>" + (s ? s.set : "n/a") + "</td></tr>";
      }).join("");
      return '<section class="card wx" style="--c:' + color(a.color) + '"><h2 class="h3">' + esc(a.name) + (a.jp ? ' <span class="jpn" lang="ja">' + esc(a.jp) + "</span>" : "") + "</h2>" +
        (isNum(a.lo) && isNum(a.hi) ? '<p class="temp"><b>' + a.lo + "°</b> to <b>" + a.hi + "°C</b></p><p class=\"small\">Typical, not a forecast.</p>" : "") +
        (a.note ? "<p>" + esc(a.note) + "</p>" : "") +
        '<table><thead><tr><th scope="col">Day</th><th scope="col">' + ic("sunrise") + 'Sunrise</th><th scope="col">' + ic("sunset") + "Sunset</th></tr></thead><tbody>" + rows + "</tbody></table></section>";
    }).join("");
    return head("Weather and daylight", "Temperatures are typical for the season, not a forecast. Sun times are worked out for each day, in Japan time.") + '<div class="grid">' + cards + "</div>";
  }

  /* ---------- trip check ---------- */
  function viewCheck() {
    var names = { fix: ["Fix these", "Problems in the plan as written."], book: ["Book these", "Things that can sell out or need booking ahead."], tip: ["Good tips", "Optional improvements."] };
    var open = T.check.filter(function (c) { return !ticked("check:" + c.id); }).length;
    var body = ["fix", "book", "tip"].map(function (lv) {
      var list = T.check.filter(function (c) { return (names[c.level] ? c.level : "tip") === lv; }).sort(function (a, b) { return String(a.by || "0000") < String(b.by || "0000") ? -1 : 1; });
      if (!list.length) return "";
      return '<h2 class="sec">' + names[lv][0] + " <span>(" + list.length + ')</span></h2><p class="small">' + names[lv][1] + '</p><ul class="grid plain checks">' + list.map(function (c) {
        var row = function (h, v) { return has(v) ? "<dt>" + h + "</dt><dd>" + esc(v) + "</dd>" : ""; };
        var links = arr(c.src).map(function (l) { return extLink(l.u, l.t || "Source", "btn", "ext"); }).join("") + (c.day && dayIndex(c.day) >= 0 ? '<a class="btn" href="#days/' + c.day + '">' + ic("days") + "<span>" + esc(fdate(c.day)) + "</span></a>" : "");
        return '<li class="card item lv-' + lv + (ticked("check:" + c.id) ? " done" : "") + '" id="check-' + esc(c.id) + '" tabindex="-1"><h3>' + esc(c.title) + "</h3>" +
          (c.by ? '<p><span class="pill ' + (lv === "fix" ? "no" : "wk") + '">By ' + esc(fdate(c.by)) + "</span></p>" : lv !== "tip" ? nowPill(c.day) : "") +
          "<dl class=\"audit\">" + row("The plan says", c.plan) + row("The problem", c.problem) + row("What to do instead", c.fix) + "</dl>" +
          (links ? '<div class="btns">' + links + "</div>" : "") + tickBox("check:" + c.id, "Sorted") + "</li>";
      }).join("") + "</ul>";
    }).join("");
    return head("Trip check", "We read through the plan and checked it. Tick things off as you sort them.") + (body ? '<p class="small" id="checkCount">' + open + " of " + T.check.length + " still open. Ticks are saved on this phone.</p>" + body : empty("No issues found."));
  }

  /* ---------- phrases ---------- */
  function viewPhrases() {
    var groups = uniqueId(T.phrases.map(function (p) { return p.g || "Useful"; }));
    return head("Phrases", "Tap one to show it large on your screen.") + (T.phrases.length ? groups.map(function (g) {
      return '<h2 class="sec">' + esc(g) + '</h2><div class="grid">' + T.phrases.map(function (p, i) {
        if ((p.g || "Useful") !== g) return "";
        return '<button type="button" class="card phrase" id="phrase-' + i + '" data-act="phrase" data-i="' + i + '"><span class="pjp" lang="ja">' + esc(p.jp) + '</span><span class="ro">' + esc(p.ro) + '</span><span class="en">' + esc(p.en) + "</span></button>";
      }).join("") + "</div>";
    }).join("") : empty("No phrases added yet."));
  }

  /* ---------- before, packing, diary, links, more ---------- */
  function viewBefore() {
    var done = T.before.filter(function (b) { return ticked("before:" + b.id); }).length;
    return head("Before you fly", "Do these before you leave Singapore.") + (T.before.length ?
      progress("beforeBar", done, T.before.length) + '<ul class="card plain rows">' + T.before.slice().sort(function (a, b) { return String(a.by || "0000") < String(b.by || "0000") ? -1 : 1; }).map(function (b) {
        return '<li class="' + (ticked("before:" + b.id) ? "done" : "") + '" id="before-' + esc(b.id) + '" tabindex="-1">' + tickBox("before:" + b.id, b.t) + (b.why ? '<p class="small">' + esc(b.why) + "</p>" : "") + (b.by ? '<p><span class="pill wk">By ' + esc(fdate(b.by)) + "</span></p>" : nowPill(T.start)) + "</li>";
      }).join("") + "</ul>" : empty("Nothing on this list yet."));
  }
  function progress(id, done, total) {
    return '<div class="prog" id="' + id + '"><p><b>' + done + "</b> of " + total + ' done</p><div class="bar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '"><i style="width:' + (total ? Math.round(done / total * 100) : 0) + '%"></i></div></div>';
  }
  function viewPacking() {
    var own = arr(store.get("own", []));
    var total = 0, done = 0;
    var card = function (h, items) {
      return '<section class="card"><h2 class="h3">' + esc(h) + '</h2><ul class="plain rows">' + items.map(function (it) {
        total++; if (ticked(it.key)) done++;
        return '<li class="' + (ticked(it.key) ? "done" : "") + (it.own !== undefined ? " own" : "") + '">' + tickBox(it.key, it.t) + (it.own !== undefined ? '<button type="button" class="ibtn" data-act="delown" data-i="' + it.own + '" aria-label="Remove ' + esc(it.t) + '">' + ic("close") + "</button>" : "") + "</li>";
      }).join("") + "</ul></section>";
    };
    var cards = T.packing.map(function (g) { return card(g.h, arr(g.items).map(function (t) { return { key: "pack:" + g.h + ":" + t, t: t }; })); }).join("");
    if (own.length) cards += card("My own items", own.map(function (t, i) { return { key: "own:" + t, t: t, own: i }; }));
    return head("Packing", "Ticks are saved on this phone.") + progress("packBar", done, total) +
      '<form class="card addform" id="addForm"><label class="field"><span>Add your own item</span><input type="text" id="addItem" maxlength="80" autocomplete="off"></label><button class="btn pri" type="submit">Add</button></form>' +
      '<div class="grid">' + cards + "</div>";
  }
  function viewDiary() {
    var diary = store.get("diary", {}) || {};
    return head("Trip diary", "A few lines a day. Saved on this phone only.") +
      '<div class="btns gap"><button type="button" class="btn" data-act="copydiary">' + ic("copy") + "<span>Copy all entries</span></button></div>" +
      '<div class="grid">' + DAYS.map(function (d, i) {
        return '<section class="card" id="diary-' + d.iso + '"><label class="field"><span><small>Day ' + (i + 1) + " · " + esc(fdate(d.iso)) + "</small><b>" + esc(d.title) + '</b></span><textarea rows="4" data-diary="' + d.iso + '" placeholder="Best moment, best bite, funniest thing">' + esc(diary[d.iso] || "") + "</textarea></label></section>";
      }).join("") + "</div>";
  }
  function photoUrls() {
    return uniqueId(Object.keys(PHOTOS).map(function (k) { return safeUrl(PHOTOS[k].src); }).filter(function (u) { return /^https:/.test(u); }));
  }
  function viewLinks() {
    var groups = T.links.map(function (g, gi) {
      return '<section class="card" id="links-' + gi + '" tabindex="-1"><h2 class="h3">' + esc(g.h) + '</h2><ul class="plain linklist">' + arr(g.items).map(function (l) {
        return safeUrl(l.u) ? '<li><a href="' + esc(l.u) + '" target="_blank" rel="noopener"><span><b>' + esc(l.t) + "</b>" + (l.d ? "<small>" + esc(l.d) + "</small>" : "") + "</span>" + ic("ext") + "</a></li>" : "";
      }).join("") + "</ul></section>";
    }).join("");
    var keys = Object.keys(PHOTOS);
    return head("Useful links", "Official sites and handy pages.") +
      '<section class="card offline"><h2 class="h3">No signal on the mountain?</h2><p>The pages work offline after your first visit. Tap this on Wi-Fi to keep the photos too. Maps still need a connection.</p><div class="btns"><button type="button" class="btn pri" data-act="savephotos"' + (keys.length ? "" : " disabled") + ">" + ic("download") + '<span>Save photos for offline</span></button></div><p class="small" id="saveState" role="status"></p></section>' +
      (groups ? '<div class="grid">' + groups + "</div>" : empty("No links added yet.")) +
      (keys.length ? '<details class="card credits"><summary>Photo credits (' + keys.length + ')</summary><ul class="plain">' + keys.map(function (k) { var p = PHOTOS[k]; return "<li>" + (p.alt ? "<span>" + esc(p.alt) + "</span> " : "") + credit(k) + "</li>"; }).join("") + "</ul></details>" : "");
  }
  function viewMore() {
    return head("Everything", "All the pages in one place.") + GROUPS.map(function (g) {
      return '<h2 class="sec">' + esc(g[0]) + '</h2><div class="tiles">' + g[1].map(function (v) { return '<a class="card tile" href="#' + v[0] + '">' + ic(v[0]) + "<span>" + esc(v[1]) + "</span></a>"; }).join("") + "</div>";
    }).join("");
  }

  var VIEWS = { planb: viewPlanb, home: viewHome, days: viewDays, bookings: viewBookings, map: viewMap, around: viewAround, weather: viewWeather, food: viewFood, check: viewCheck, phrases: viewPhrases, before: viewBefore, packing: viewPacking, know: viewKnow, diary: viewDiary, links: viewLinks, more: viewMore };

  /* with very large system text, shrink the big title and drop tab labels to icons instead of cutting words off */
  function fitText() {
    var tabs = $("#tabs"), h = $(".htit h1");
    tabs.classList.remove("tight");
    if ($$("a span", tabs).some(function (s) { return s.scrollWidth > s.parentNode.clientWidth - 2; })) tabs.classList.add("tight");
    if (!h) return;
    h.style.removeProperty("font-size");
    var size = parseFloat(getComputedStyle(h).fontSize);
    for (var i = 0; i < 12 && h.scrollWidth > h.clientWidth + 1; i++) { size *= 0.9; h.style.setProperty("font-size", size + "px", "important"); }
  }
  window.addEventListener("resize", fitText);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitText);

  /* ---------- router ---------- */
  var current = { view: "", param: "" };
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, "");
    try { h = decodeURIComponent(h); } catch (e) {}
    var i = h.indexOf("/");
    var v = i < 0 ? h : h.slice(0, i);
    var known = Object.prototype.hasOwnProperty.call(VIEWS, v) && (v !== "planb" || T.planb.length);
    return { view: known ? v : "home", param: i < 0 ? "" : h.slice(i + 1) };
  }
  function render(keepScroll) {
    var r = parseHash();
    var changed = r.view !== current.view || r.param !== current.param;
    var first = current.view === "";
    var viewChanged = r.view !== current.view;
    var y = window.scrollY;
    var strip = $("#dpick"), stripX = strip ? strip.scrollLeft : null;
    current = r;
    killMaps();
    main.dataset.view = r.view;
    main.className = viewChanged && !first ? "enter" : "";
    main.innerHTML = VIEWS[r.view](r.param);

    $$("[data-view]").forEach(function (a) {
      var on = a.dataset.view === r.view || (a.closest("#tabs") && a.dataset.view === "more" && ["home", "days", "bookings", "map"].indexOf(r.view) < 0);
      a.classList.toggle("on", !!on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var crumb = TITLES[r.view] + (r.view === "days" && curDay ? " · " + fdate(curDay.iso) : "");
    $("#crumb").innerHTML = "Japan / <b>" + esc(crumb) + "</b>";
    document.title = r.view === "home" ? "Japan trip" : crumb + " · Japan trip";
    tickClock();

    if (r.view === "days") {
      var strip2 = $("#dpick"), on = $("a.on", strip2);
      if (stripX !== null) strip2.scrollLeft = stripX;
      if (on) {
        var l = on.offsetLeft - strip2.offsetLeft, rr = l + on.offsetWidth;
        if (l < strip2.scrollLeft || rr > strip2.scrollLeft + strip2.clientWidth) strip2.scrollLeft = l - strip2.clientWidth / 2 + on.offsetWidth / 2;
      }
      initDayMap();
    }
    if (r.view === "map") initTripMap();
    if (r.view === "home") initHero();
    fitText();

    var PREFIX = { check: "check-", diary: "diary-", bookings: "book-", know: "know-", around: "around-", planb: "planb-", food: "food-", phrases: "phrase-", before: "before-", links: "links-" };
    var focusId = "";
    if (r.view === "days" && r.param.indexOf("/") > 0) focusId = "stop-" + r.param.slice(r.param.indexOf("/") + 1);
    else if (PREFIX[r.view] && r.param) focusId = PREFIX[r.view] + r.param;
    if (r.view === "days") {
      paintLive();
      var say = "Day " + (dayIndex(curDay.iso) + 1) + ", " + curDay.title;
      if ($("#live").textContent !== say) $("#live").textContent = say;
    }
    var target_ = focusId && document.getElementById(focusId);
    if (keepScroll) window.scrollTo(0, y);
    else if (target_) {
      target_.scrollIntoView({ block: "start" });
      target_.classList.add("flash");
      if (target_.hasAttribute("tabindex")) target_.focus({ preventScroll: true });
    } else if (changed) {
      window.scrollTo(0, 0);
      if (!first) main.focus({ preventScroll: true });
    }
  }
  window.addEventListener("hashchange", function () {
    if (location.hash === "#main") { history.replaceState(history.state, "", "#" + current.view + (current.param ? "/" + current.param : "")); main.focus(); return; }
    if (dlg.open) hideDialog();
    render(false);
  });

  /* ---------- hero slider ---------- */
  function initHero() {
    var s = $("#slides"); if (!s) return;
    var slides = $$(".slide", s), dots = $$(".dots button");
    var mark = function () {
      var i = Math.round(s.scrollLeft / (s.clientWidth || 1));
      heroAt = i;
      dots.forEach(function (b, j) { b.classList.toggle("on", i === j); if (i === j) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      slides.forEach(function (f, j) { if (i === j) f.removeAttribute("aria-hidden"); else f.setAttribute("aria-hidden", "true"); f.inert = i !== j; });
    };
    var t;
    s.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(mark, 60); }, { passive: true });
    if (heroAt > 0 && heroAt < slides.length) s.scrollLeft = heroAt * s.clientWidth;
    mark();
  }
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  function goSlide(i) {
    var s = $("#slides"); if (!s) return;
    var n = s.children.length;
    i = (i + n) % n;
    heroAt = i;
    s.scrollTo({ left: i * s.clientWidth, behavior: calm.matches ? "auto" : "smooth" });
  }

  /* ---------- dialog (search, show the driver, phrases) ---------- */
  var dlg = $("#dlg"), opener = null;
  function openDialog(html, cls) {
    opener = document.activeElement;
    dlg.className = "dlg " + (cls || "");
    dlg.innerHTML = html;
    if (!dlg.open) {
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      history.pushState({ dlg: 1 }, "");
    }
    document.body.classList.add("locked");
  }
  var wake = null, wantWake = false;
  function keepAwake(on) {
    wantWake = on;
    if (on && navigator.wakeLock && !wake) navigator.wakeLock.request("screen").then(function (w) {
      if (!wantWake) return w.release();
      wake = w; w.addEventListener("release", function () { wake = null; });
    }).catch(function () {});
    if (!on && wake) { wake.release().catch(function () {}); wake = null; }
  }
  document.addEventListener("visibilitychange", function () { if (wantWake && document.visibilityState === "visible") keepAwake(true); });
  function hideDialog() {
    keepAwake(false);
    if (dlg.close && dlg.open) dlg.close(); else dlg.removeAttribute("open");
    dlg.innerHTML = "";
    document.body.classList.remove("locked");
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    opener = null;
  }
  function closeDialog() {
    if (history.state && history.state.dlg) history.back(); else hideDialog();
  }
  window.addEventListener("popstate", function () { if (dlg.open && !(history.state && history.state.dlg)) hideDialog(); });
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); closeDialog(); });
  dlg.addEventListener("close", function () { keepAwake(false); if (dlg.innerHTML) { document.body.classList.remove("locked"); dlg.innerHTML = ""; if (history.state && history.state.dlg) history.back(); } });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); closeDialog(); return; }
    if (e.key !== "Tab") return;
    var f = $$('a[href],button:not([disabled]),input,textarea,select,[tabindex="0"]', dlg);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !dlg.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || !dlg.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
  });
  var closeBtn = function () { return '<button type="button" class="ibtn dclose" data-act="close" aria-label="Close">' + ic("close") + "</button>"; };
  function showBig(jp, line2, line3, lead) {
    openDialog(closeBtn() + '<div class="bigshow">' + (lead ? '<p class="lead" lang="ja">' + esc(lead) + "</p>" : "") + '<p class="huge' + (String(jp).length > 12 ? " long" : "") + '" lang="ja" id="dlgTitle">' + esc(jp) + "</p>" + (line2 ? '<p class="ro">' + esc(line2) + "</p>" : "") + (line3 ? '<p class="en">' + esc(line3) + "</p>" : "") + "</div>", "full");
    $(".dclose", dlg).focus();
  }

  var index = null;
  var ALIASES = [["universal studios", "usj"], ["usj", "universal studios japan"], ["onsen", "温泉 hot spring bath"], ["wi-fi", "wifi internet esim sim"], ["esim", "wifi internet sim"], ["toilet", "restroom washroom トイレ"], ["shinkansen", "bullet train 新幹線"], ["convenience store", "konbini"]];
  function norm(v) { return String(v).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replace(/[-'’]/g, ""); }
  function buildIndex() {
    if (index) return index;
    index = [];
    var add = function (kind, title, extra, href, body) {
      var text = [title, extra, body].filter(has).join(" ").toLowerCase();
      ALIASES.forEach(function (a) { if (text.indexOf(a[0]) >= 0) text += " " + a[1]; });
      index.push({ k: kind, t: title || "", x: extra || "", h: href, s: norm(text) });
    };
    var join = function () { return Array.prototype.filter.call(arguments, has).join(" "); };
    var enc = encodeURIComponent;
    DAYS.forEach(function (d) {
      add("Day", d.title, fdate(d.iso), "#days/" + d.iso, join(d.intro, area(d.area).name, d.sleep && d.sleep.name, arr(d.notes).map(function (n) { return join(n.h, n.p); }).join(" ")));
      arr(d.stops).forEach(function (s) { add("Stop", s.name, fdate(d.iso) + (timeText(s) ? " · " + timeText(s) : ""), stopHref(d, s), join(s.jp, s.note, s.warn, s.fee, arr(s.tags).join(" "), s.leg && s.leg.text)); });
    });
    T.book.forEach(function (b) { add("To book", b.title, "", "#bookings/" + enc(b.id), b.why); });
    T.transport.forEach(function (t) { add("Journey", join(t.from, "to", t.to), t.iso ? fdate(t.iso) : "", "#bookings/" + enc(t.id), join(t.label, t.kind, t.fromJp, t.toJp, t.note)); });
    T.food.forEach(function (f, i) { add("Food", f.name || f.h, f.area ? area(f.area).name : "", "#food/" + i, join(f.jp, f.what, f.note, f.p)); });
    T.check.forEach(function (c) { add("Trip check", c.title, "", "#check/" + enc(c.id), join(c.plan, c.problem, c.fix)); });
    T.phrases.forEach(function (p, i) { add("Phrase", p.en, p.ro, "#phrases/" + i, join(p.jp, p.g)); });
    [["Getting around", T.around, "#around/"], ["Backup plan", T.planb, "#planb/"], ["Good to know", T.know, "#know/"]].forEach(function (g) {
      g[1].forEach(function (k, i) { add(g[0], k.h, "", g[2] + i, k.p); });
    });
    T.before.forEach(function (b) { add("Before you fly", b.t, "", "#before/" + enc(b.id), b.why); });
    T.packing.forEach(function (g) { arr(g.items).forEach(function (it) { add("Packing", it, g.h, "#packing", ""); }); });
    T.links.forEach(function (g, gi) { arr(g.items).forEach(function (l) { add("Link", l.t, g.h, "#links/" + gi, l.d); }); });
    return index;
  }
  function searchResults(q) {
    q = norm(q.trim());
    var words = q.split(/\s+/);
    var list = !q ? [] : buildIndex().filter(function (r) { return words.every(function (w) { return r.s.indexOf(w) >= 0; }); }).slice(0, 40);
    if (!q) return '<p class="quiet">Try a place, a food or "cash".</p>';
    if (!list.length) return '<p class="quiet">Nothing found.</p>';
    return '<ul class="plain sres">' + list.map(function (r) { return '<li><a href="' + esc(r.h) + '" data-act="result"><small>' + esc(r.k + (r.x ? " · " + r.x : "")) + "</small><b>" + esc(r.t) + "</b></a></li>"; }).join("") + "</ul>";
  }
  function openSearch() {
    openDialog('<div class="shead"><h2 id="dlgTitle" class="sr">Search the trip</h2><input type="search" id="q" placeholder="Search stops, food, tips" aria-label="Search stops, food, tips" autocomplete="off">' + closeBtn() + '</div><div id="sres" aria-live="polite">' + searchResults("") + "</div>", "search");
    var q = $("#q");
    q.focus();
    q.addEventListener("input", function () { $("#sres").innerHTML = searchResults(q.value); });
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var a = $("#sres a"); if (a) a.click(); } });
  }

  /* ---------- events ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function jumpTo(id) {
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    if (el.hasAttribute("tabindex")) el.focus({ preventScroll: true });
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.dataset.act, i = +el.dataset.i;
    if (act === "slide") goSlide(heroAt + +el.dataset.by);
    else if (act === "dot") goSlide(i);
    else if (act === "realdate") setPretend("");
    else if (act === "noinstall") { store.set("noinstall", true); $("#installCard").remove(); }
    else if (act === "install") { if (installEvt) { installEvt.prompt(); installEvt = null; el.remove(); } }
    else if (act === "jump") { e.preventDefault(); jumpTo(el.dataset.id); }
    else if (act === "onmap") {
      var mk = dayMarkers[i];
      if (dayMap && mk) { jumpTo("dayside"); dayMap.setView(mk.getLatLng(), 16, { animate: false }); mk.openPopup(); }
      else toast("Map is not available right now");
    }
    else if (act === "driver") { var s = curDay.stops[i]; showBig(s.jp, s.name, "Please take me here.", "ここまでお願いします"); keepAwake(true); }
    else if (act === "phrase") { var p = T.phrases[i]; showBig(p.jp, p.ro, p.en); }
    else if (act === "area") { mapArea = el.dataset.k; render(true); var b = $('[data-act="area"][data-k="' + mapArea + '"]'); if (b) b.focus({ preventScroll: true }); }
    else if (act === "close") closeDialog();
    else if (act === "result") {
      e.preventDefault();
      var href = el.getAttribute("href");
      hideDialog();
      /* replace the dialog's history entry, so Back returns to where you searched from */
      if (location.hash === href) { history.replaceState(null, "", href); render(false); }
      else location.replace(href);
    }
    else if (act === "delown") { var own = arr(store.get("own", [])); var gone = own.splice(i, 1)[0]; delete ticks["own:" + gone]; store.set("own", own); store.set("ticks", ticks); render(true); $("#addItem").focus({ preventScroll: true }); }
    else if (act === "copydiary") copyDiary();
    else if (act === "copypriv") copyText((store.get("priv", {}) || {})[el.dataset.id] || "", "Copied");
    else if (act === "savephotos") savePhotos(el);
  });

  document.addEventListener("change", function (e) {
    var k = e.target.dataset && e.target.dataset.tick;
    if (!k) return;
    if (e.target.checked) ticks[k] = 1; else delete ticks[k];
    store.set("ticks", ticks);
    var li = e.target.closest("li"); if (li) li.classList.toggle("done", e.target.checked);
    var bar = current.view === "packing" ? "#packBar" : current.view === "before" ? "#beforeBar" : "";
    if (bar) {
      var boxes = $$("input[data-tick]", main), done = boxes.filter(function (b) { return b.checked; }).length;
      var el = $(bar);
      $("b", el).textContent = done;
      $(".bar", el).setAttribute("aria-valuenow", done);
      $(".bar i", el).style.width = Math.round(done / boxes.length * 100) + "%";
    }
    if (current.view === "bookings") $("#bookCount").textContent = $$('input[data-tick^="book:"]:checked', main).length + " of " + T.book.length + " done";
    if (current.view === "check") $("#checkCount").textContent = $$('input[data-tick]:not(:checked)', main).length + " of " + T.check.length + " still open. Ticks are saved on this phone.";
  });
  document.addEventListener("input", function (e) {
    var d = e.target.dataset || {};
    var bucket = d.priv !== undefined ? "priv" : d.diary !== undefined ? "diary" : "";
    if (!bucket) return;
    var o = store.get(bucket, {}) || {};
    var key = bucket === "priv" ? d.priv : d.diary;
    if (e.target.value) o[key] = e.target.value; else delete o[key];
    if (bucket === "priv") $(".copyb", e.target.closest(".privrow")).hidden = !e.target.value;
    store.set(bucket, o);
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id !== "addForm") return;
    e.preventDefault();
    var v = $("#addItem").value.trim(); if (!v) return;
    var own = arr(store.get("own", []));
    if (own.indexOf(v) >= 0) { toast("Already on your list"); $("#addItem").value = ""; return; }
    own.push(v);
    store.set("own", own);
    render(true);
    $("#addItem").focus({ preventScroll: true });
  });

  function copyDiary() {
    var o = store.get("diary", {}) || {};
    var text = DAYS.filter(function (d) { return o[d.iso]; }).map(function (d) { return fdate(d.iso) + " · " + d.title + "\n" + o[d.iso]; }).join("\n\n");
    if (!text) return toast("No entries yet");
    copyText(text, "Diary copied");
  }
  function copyText(text, done) {
    var fail = function () { toast("Could not copy. Select the text instead."); };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(text).then(function () { toast(done); }, fail);
  }
  function savePhotos(btn) {
    var out = $("#saveState"), urls = photoUrls(), ok = 0, n = 0;
    if (!window.caches) { out.textContent = "This browser cannot save for offline."; return; }
    btn.disabled = true;
    out.textContent = "Saving 0 of " + urls.length;
    caches.open("jp-ext-v2").then(function (cache) {
      var queue = urls.slice();
      var worker = function () {
        var u = queue.shift();
        if (!u) return Promise.resolve();
        return fetch(u, { mode: "cors", credentials: "omit" }).then(function (res) { if (!res.ok) throw 0; return cache.put(u, res); }).then(function () { ok++; }, function () {})
          .then(function () { n++; out.textContent = "Saving " + n + " of " + urls.length; return worker(); });
      };
      return Promise.all([worker(), worker(), worker()]);
    }).then(function () {
      out.textContent = ok === urls.length ? "All " + ok + " photos saved on this phone." : ok + " of " + urls.length + " photos saved. Try again on a better connection.";
      btn.disabled = false;
    }, function () { out.textContent = "Could not save the photos."; btn.disabled = false; });
  }

  /* swipe between days, only for clearly sideways swipes outside maps and scrollers */
  var sw = null;
  main.addEventListener("touchstart", function (e) {
    sw = null;
    if (current.view !== "days" || e.touches.length !== 1 || e.target.closest(".leaflet-container,.dpick,input,textarea,select")) return;
    var x = e.touches[0].clientX;
    if (x < 24 || x > innerWidth - 24) return; /* leave the phone's edge-swipe back gesture alone */
    sw = { x: x, y: e.touches[0].clientY, t: Date.now() };
  }, { passive: true });
  main.addEventListener("touchend", function (e) {
    if (!sw) return;
    var dx = e.changedTouches[0].clientX - sw.x, dy = e.changedTouches[0].clientY - sw.y, quick = Date.now() - sw.t < 700;
    sw = null;
    if (!quick || Math.abs(dx) < 70 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    var d = DAYS[dayIndex(curDay.iso) + (dx < 0 ? 1 : -1)];
    if (d) location.hash = "#days/" + d.iso;
  }, { passive: true });
  main.addEventListener("touchcancel", function () { sw = null; }, { passive: true });

  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "");
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) { e.preventDefault(); if (!dlg.open) openSearch(); }
  });
  $("#skip").addEventListener("click", function (e) { e.preventDefault(); main.focus(); });

  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); installEvt = e;
    var c = $("#installCard");
    if (c) c.outerHTML = installCard();
  });

  /* ---------- clocks ---------- */
  var lastMinute = "";
  setInterval(function () {
    var n = jst(), stamp = n.iso + n.hm;
    var c = $("#count");
    if (c && target && target.ms) c.innerHTML = countdownHtml(target.ms);
    if (stamp === lastMinute) return;
    var newDay = lastMinute && lastMinute.slice(0, 10) !== n.iso;
    lastMinute = stamp;
    tickClock();
    var busy = dlg.open || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "");
    if (!busy && ["home", "days"].indexOf(current.view) >= 0 && (newDay || (current.view === "home" && phase() !== "after" && keyOf(nextTarget()) !== targetKey))) render(true);
    else paintLive();
  }, 1000);

  /* ---------- start ---------- */
  buildNav();
  buildTop();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (history.state && history.state.dlg) history.replaceState(null, "");
  render(false);

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function () { return navigator.serviceWorker.ready; }).then(function () {
        /* keep the fonts and photos this first visit already loaded */
        setTimeout(function () {
          if (!window.caches) return;
          var urls = performance.getEntriesByType("resource").map(function (r) { return r.name; }).filter(function (u) { return /^https:\/\/(fonts\.gstatic\.com|fonts\.googleapis\.com|upload\.wikimedia\.org|thumb\.wikimedia\.org)\//.test(u); });
          caches.open("jp-ext-v2").then(function (cache) {
            urls.forEach(function (u) {
              cache.match(u).then(function (hit) {
                if (!hit) fetch(u, { mode: "cors", credentials: "omit" }).then(function (res) { if (res.ok) cache.put(u, res); }).catch(function () {});
              });
            });
          }).catch(function () {});
        }, 2500);
      }).catch(function () {});
    });
  }
})();
