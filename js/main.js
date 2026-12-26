/* Lays out the content from data.js (PROFILE) and site.js (SITE). No libraries. */
(function () {
  "use strict";
  var P = window.PROFILE || {};
  var S = window.SITE || {};
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function isWeb(u) { return /^https:\/\//.test(u || ""); }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, Object.assign({}, P, S));
  }

  var years = Math.floor((Date.now() - new Date(P.careerStart || "2011-10-01").getTime()) / (365.25 * 864e5));
  var experience = P.experience || [];
  var projects = P.projects || {};

  // Which employer each project belongs to, for the period shown on cards
  var periodOf = {};
  experience.forEach(function (job) {
    (job.projects || []).forEach(function (id) { periodOf[id] = job.period.replace(/\s*–\s*/, " – "); });
  });

  // Project order: selected work first, then the rest in résumé order
  var selected = (S.selectedWork || []).filter(function (id) { return projects[id]; });
  var rest = [];
  experience.forEach(function (job) {
    (job.projects || []).forEach(function (id) { if (projects[id] && selected.indexOf(id) < 0 && rest.indexOf(id) < 0) rest.push(id); });
  });
  var order = selected.concat(rest);

  /* ---------- Simple text bindings ---------- */
  all("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (v != null) el.textContent = String(v).replace(/\{years\}/g, years);
  });
  $("years-text").textContent = years;
  $("year").textContent = new Date().getFullYear();

  var resumeUrl = P.resumeUrl || "resume.html";
  all(".resume-link").forEach(function (a) { a.setAttribute("href", resumeUrl); });

  /* ---------- Services ---------- */
  $("service-list").innerHTML = (S.services || []).map(function (s, i) {
    return '<article class="svc rise">' +
      '<span class="svc-n">(' + pad2(i + 1) + ')</span>' +
      '<div class="svc-body"><h3>' + esc(s.title) + '</h3>' +
      '<p>' + esc(s.text) + '</p>' +
      '<ul class="svc-tools">' + (s.tools || []).map(function (t, j) {
        return '<li><span class="mono">' + pad2(j + 1) + '</span><span>' + esc(t) + '</span></li>';
      }).join("") + '</ul></div></article>';
  }).join("");

  /* ---------- Generated map art for each project ---------- */
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6D2B79F5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ring(cx, cy, r, rnd, wob) {
    var pts = [], n = 28, k1 = rnd() * 6, k2 = rnd() * 6;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2;
      var rr = r * (1 + wob * Math.sin(a * 2 + k1) + wob * .6 * Math.sin(a * 3 + k2));
      pts.push([cx + Math.cos(a) * rr * 1.35, cy + Math.sin(a) * rr]);
    }
    // smooth closed path through the points
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var j = 0; j < n; j++) {
      var p0 = pts[(j - 1 + n) % n], p1 = pts[j], p2 = pts[(j + 1) % n], p3 = pts[(j + 2) % n];
      d += " C" + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + " " + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) +
        " " + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + " " + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) +
        " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
    }
    return d + "Z";
  }
  function art(id) {
    var rnd = seeded(id), W = 800, H = 500, out = [];
    out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">');
    out.push('<rect width="' + W + '" height="' + H + '" fill="#171715"/>');
    // faint survey grid
    for (var gx = 0; gx <= W; gx += 50) out.push('<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + H + '" stroke="#d6d5cc" stroke-opacity=".05"/>');
    for (var gy = 0; gy <= H; gy += 50) out.push('<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke="#d6d5cc" stroke-opacity=".05"/>');
    // contour rings around two highs
    for (var c = 0; c < 2; c++) {
      var cx = 120 + rnd() * 560, cy = 80 + rnd() * 340, wob = .08 + rnd() * .1;
      for (var r = 14; r < 260; r += 16 + rnd() * 6) {
        var op = (0.32 - r / 1000).toFixed(2);
        out.push('<path d="' + ring(cx, cy, r, rnd, wob) + '" fill="none" stroke="#d6d5cc" stroke-opacity="' + op + '" stroke-width="1"/>');
      }
    }
    // a line network with stations
    var x = -20, y = 60 + rnd() * 380, pts = [];
    while (x < W + 40) { pts.push([x, y]); x += 70 + rnd() * 90; y = Math.max(30, Math.min(H - 30, y + (rnd() - .5) * 180)); }
    var line = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(0) + " " + p[1].toFixed(0); }).join(" ");
    out.push('<path d="' + line + '" fill="none" stroke="#0a0a09" stroke-width="9" stroke-linejoin="round"/>');
    out.push('<path d="' + line + '" fill="none" stroke="#e9e6d8" stroke-width="2.6" stroke-linejoin="round"/>');
    // a branch
    var b = pts[1 + Math.floor(rnd() * (pts.length - 3))];
    var bx = b[0] + 60 + rnd() * 120, by = b[1] + (rnd() > .5 ? 1 : -1) * (80 + rnd() * 90);
    out.push('<path d="M' + b[0].toFixed(0) + " " + b[1].toFixed(0) + " L" + bx.toFixed(0) + " " + by.toFixed(0) + '" stroke="#e9e6d8" stroke-width="1.6" stroke-dasharray="6 6" fill="none"/>');
    pts.slice(1, -1).forEach(function (p, i) {
      var big = i % 2 === 0;
      out.push('<circle cx="' + p[0].toFixed(0) + '" cy="' + p[1].toFixed(0) + '" r="' + (big ? 7 : 4.5) + '" fill="#171715" stroke="#e9e6d8" stroke-width="2"/>');
    });
    out.push('<circle cx="' + bx.toFixed(0) + '" cy="' + by.toFixed(0) + '" r="5" fill="#e9e6d8"/>');
    // north arrow and scale bar
    out.push('<g transform="translate(' + (W - 50) + ',46)" fill="none" stroke="#d6d5cc" stroke-opacity=".55"><path d="M0 14 L0 -14 M-6 -6 L0 -14 L6 -6"/></g>');
    out.push('<text x="' + (W - 54) + '" y="82" fill="#d6d5cc" fill-opacity=".55" font-family="JetBrains Mono, monospace" font-size="13">N</text>');
    out.push('<g stroke="#d6d5cc" stroke-opacity=".5"><line x1="' + (W - 190) + '" y1="' + (H - 34) + '" x2="' + (W - 40) + '" y2="' + (H - 34) + '"/>' +
      '<line x1="' + (W - 190) + '" y1="' + (H - 40) + '" x2="' + (W - 190) + '" y2="' + (H - 28) + '"/><line x1="' + (W - 115) + '" y1="' + (H - 38) + '" x2="' + (W - 115) + '" y2="' + (H - 30) + '"/><line x1="' + (W - 40) + '" y1="' + (H - 40) + '" x2="' + (W - 40) + '" y2="' + (H - 28) + '"/></g>');
    out.push("</svg>");
    return out.join("");
  }

  /* ---------- Selected work cards ---------- */
  function subOf(p) { return p.client || p.company || ""; }
  $("work-list").innerHTML = selected.map(function (id, i) {
    var p = projects[id];
    return '<button class="card rise" type="button" data-open="' + esc(id) + '" data-n="' + (i + 1) + '" aria-label="' + esc(p.title) + ', open details">' +
      '<span class="card-art">' + art(id) + '<span class="tagline-chip">' + esc((p.tags || [])[0] || "") + '</span><span class="open" aria-hidden="true">↗</span></span>' +
      '<span class="card-meta"><span><span class="card-title">' + esc(p.title) + '</span><span class="card-sub">' + esc(subOf(p)) + '</span></span>' +
      '<span class="card-year">' + esc(periodOf[id] || "") + '</span></span>' +
      '<span class="card-blurb">' + esc(p.blurb) + '</span></button>';
  }).join("");
  $("count-of").textContent = "of " + pad2(selected.length) + " selected";

  /* ---------- Project index with filters ---------- */
  var cats = [{ id: "all", label: "All" }].concat(P.categories || []);
  $("index-filters").innerHTML = cats.map(function (c, i) {
    return '<button type="button" data-cat="' + esc(c.id) + '" aria-pressed="' + (i === 0) + '">' + esc(c.label) + '</button>';
  }).join("");
  $("index-list").innerHTML = order.map(function (id, i) {
    var p = projects[id];
    return '<li data-cats="' + esc((p.categories || []).join(" ")) + '"><button type="button" data-open="' + esc(id) + '">' +
      '<span class="ix-n">' + pad2(i + 1) + '</span><span class="ix-t">' + esc(p.title) + '</span>' +
      '<span class="ix-c">' + esc([p.client, p.company].filter(Boolean).join(" · ")) + '</span><span class="ix-a" aria-hidden="true">→</span></button></li>';
  }).join("");
  $("index-filters").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-cat]");
    if (!b) return;
    var cat = b.getAttribute("data-cat");
    all("button", this).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    all("#index-list li").forEach(function (li) {
      li.hidden = !(cat === "all" || (" " + li.getAttribute("data-cats") + " ").indexOf(" " + cat + " ") >= 0);
    });
  });

  /* ---------- Career ---------- */
  $("career-list").innerHTML = experience.map(function (job, i) {
    return '<li class="rise"><button class="job-btn" type="button" aria-expanded="false" aria-controls="job-' + i + '">' +
      '<span class="job-when">' + esc(job.period) + (job.location ? " · " + esc(job.location) : "") + '</span>' +
      '<span><span class="job-co">' + esc(job.company) + '</span><span class="job-role">' + esc(job.role) + '</span></span>' +
      '<span class="job-plus" aria-hidden="true">+</span></button>' +
      '<div class="job-more" id="job-' + i + '"><div><div class="job-more-in"><p>' + esc(job.summary) + '</p>' +
      '<div class="job-projects">' + (job.projects || []).filter(function (id) { return projects[id]; }).map(function (id) {
        return '<button type="button" data-open="' + esc(id) + '">' + esc(projects[id].title) + '</button>';
      }).join("") + '</div></div></div></div></li>';
  }).join("");
  $("career-list").addEventListener("click", function (e) {
    var b = e.target.closest(".job-btn");
    if (b) b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true"));
  });

  /* ---------- Skills, marquee, about ---------- */
  $("role-words").innerHTML = (S.roleWords || []).map(function (w, i, a) {
    return '<span class="line">' + esc(w) + (i === a.length - 1 ? " /" : "") + '</span>';
  }).join("");
  $("skill-cols").innerHTML = (P.skills || []).map(function (g) {
    return '<div><h3>' + esc(g.label) + '</h3><ul>' + g.items.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul></div>';
  }).join("");
  var gis = ((P.skills || []).filter(function (g) { return g.id === "gis"; })[0] || { items: [] }).items;
  var strip = gis.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join("");
  $("marquee").innerHTML = strip + strip;
  $("about-paras").innerHTML = (S.about || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("");
  $("edu-list").innerHTML = (P.education || []).map(function (e) {
    return '<li>' + esc(e.degree) + '<small>' + esc(e.school) + (e.year ? " · " + esc(e.year) : "") + '</small></li>';
  }).join("");
  $("cert-list").innerHTML = (P.certifications || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("");

  /* ---------- Contact ---------- */
  $("contact-h").innerHTML = (S.contactHeading || ["Get in touch"]).map(function (l) { return '<span class="line">' + esc(l) + '</span>'; }).join("");
  var ways = [];
  if (P.email) ways.push('<li><span class="k">Email</span><span class="v"><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a><button class="copy" type="button" data-copy="' + esc(P.email) + '">Copy</button></span></li>');
  if (P.phone) ways.push('<li><span class="k">Phone</span><span class="v"><a href="tel:' + esc(P.phone.replace(/[^\d+]/g, "")) + '">' + esc(P.phone) + '</a></span></li>');
  if (isWeb(P.linkedin)) ways.push('<li><span class="k">LinkedIn</span><span class="v"><a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">' + esc(P.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")) + ' ↗</a></span></li>');
  if (isWeb(P.github)) ways.push('<li><span class="k">GitHub</span><span class="v"><a href="' + esc(P.github) + '" target="_blank" rel="noopener">' + esc(P.github.replace(/^https:\/\//, "")) + ' ↗</a></span></li>');
  ways.push('<li><span class="k">Resume</span><span class="v"><a class="resume-link" href="' + esc(resumeUrl) + '">View or download ↗</a></span></li>');
  $("contact-ways").innerHTML = ways.join("");

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (!b) return;
    var text = b.getAttribute("data-copy");
    var done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1600); };
    try {
      navigator.clipboard.writeText(text).then(done, function () { b.textContent = "Select it"; });
    } catch (err) { b.textContent = "Select it"; }
  });

  $("note-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("note-name").value.trim();
    var msg = $("note-msg").value.trim();
    if (!msg) { $("note-hint").textContent = "Add a short message first."; $("note-msg").focus(); return; }
    var subject = "Hello from your website" + (name ? " (" + name + ")" : "");
    var body = msg + (name ? "\n\n" + name : "");
    $("note-hint").textContent = "Opening your email app. If nothing opens, write to " + P.email + ".";
    window.location.href = "mailto:" + encodeURIComponent(P.email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });

  var foot = [];
  if (isWeb(P.linkedin)) foot.push('<li><a class="roll" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener"><span data-t="LinkedIn ↗">LinkedIn ↗</span></a></li>');
  if (isWeb(P.github)) foot.push('<li><a class="roll" href="' + esc(P.github) + '" target="_blank" rel="noopener"><span data-t="GitHub ↗">GitHub ↗</span></a></li>');
  if (P.email) foot.push('<li><a class="roll" href="mailto:' + esc(P.email) + '"><span data-t="Email ↗">Email ↗</span></a></li>');
  foot.push('<li><a class="roll resume-link" href="' + esc(resumeUrl) + '"><span data-t="Resume ↗">Resume ↗</span></a></li>');
  $("foot-links").innerHTML = foot.join("");

  /* ---------- Local time ---------- */
  $("clock-place").textContent = S.location || "";
  function tick() {
    try {
      $("clock").textContent = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: S.timeZone || undefined, timeZoneName: "short" }).format(new Date());
    } catch (err) { $("clock").textContent = new Date().toLocaleTimeString(); }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Project drawer ---------- */
  var drawer = $("drawer"), panel = drawer.querySelector(".drawer-panel"), current = -1, lastFocus = null;
  function fill(id) {
    var p = projects[id];
    var h = '<p class="d-kicker">' + esc([p.client, p.company, periodOf[id]].filter(Boolean).join(" · ")) + '</p>' +
      '<h2 id="drawer-title">' + esc(p.title) + '</h2>' +
      '<div class="d-art">' + art(id) + '</div>' +
      '<p class="d-blurb">' + esc(p.blurb) + '</p>' +
      (p.intro ? '<p class="d-intro">' + esc(p.intro) + '</p>' : "") +
      '<div class="d-tags">' + (p.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join("") + '</div>';
    if (p.points && p.points.length) h += '<h3 class="d-h">What I did</h3><ul class="d-points">' + p.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
    if (p.widgets && p.widgets.length) h += '<h3 class="d-h">Widgets & tools built</h3><div class="d-widgets">' + p.widgets.map(function (w) { return '<div><b>' + esc(w.name) + '</b><span>' + esc(w.text) + '</span></div>'; }).join("") + '</div>';
    if (p.tech) h += '<h3 class="d-h">Environment</h3><p class="d-tech">' + esc(p.tech) + '</p>';
    $("drawer-body").innerHTML = h;
    panel.scrollTop = 0;
  }
  function openDrawer(id) {
    current = order.indexOf(id);
    if (current < 0) return;
    lastFocus = document.activeElement;
    fill(id);
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { requestAnimationFrame(function () { drawer.classList.add("open"); panel.focus(); }); });
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(function () { drawer.hidden = true; }, reduce ? 0 : 450);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function step(d) {
    current = (current + d + order.length) % order.length;
    fill(order[current]);
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { openDrawer(o.getAttribute("data-open")); return; }
    if (e.target.closest("[data-close]")) closeDrawer();
  });
  $("drawer-prev").addEventListener("click", function () { step(-1); });
  $("drawer-next").addEventListener("click", function () { step(1); });

  /* ---------- Floating menu ---------- */
  var fab = $("fab"), menu = $("menu");
  function setMenu(open) {
    fab.setAttribute("aria-expanded", String(open));
    fab.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add("open"); }); });
    } else {
      menu.classList.remove("open");
      setTimeout(function () { if (fab.getAttribute("aria-expanded") === "false") menu.hidden = true; }, reduce ? 0 : 600);
    }
  }
  $("menu").querySelector(".menu-foot span").textContent = P.email || "";
  fab.addEventListener("click", function () { setMenu(fab.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!drawer.hidden) closeDrawer();
    else if (fab.getAttribute("aria-expanded") === "true") setMenu(false);
  });
  drawer.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  $("to-top").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---------- Big type fitted to the page width ---------- */
  function fitAll() {
    all(".fit").forEach(function (box) {
      var inner = box.querySelector(".fit-in");
      if (!inner) return;
      var cs = getComputedStyle(box);
      var avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (box.classList.contains("foot-name")) avail = box.clientWidth;
      inner.style.fontSize = "100px";
      var w = inner.getBoundingClientRect().width;
      if (w > 0 && avail > 0) inner.style.fontSize = (100 * avail / w * 0.995).toFixed(2) + "px";
    });
  }
  var hero = document.querySelector(".hero");
  function heroTop() { hero.style.top = Math.min(0, window.innerHeight - hero.offsetHeight) + "px"; }
  window.addEventListener("resize", function () { fitAll(); heroTop(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitAll(); heroTop(); });

  /* ---------- Letter and word splitting ---------- */
  function splitChars(el, maskEach) {
    var text = el.textContent;
    var i = 0;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map(function (word) {
      return '<span class="w" aria-hidden="true">' + word.split("").map(function (ch) {
        var s = '<span class="ch" style="transition-delay:' + (i++ * 0.035).toFixed(3) + 's">' + esc(ch) + '</span>';
        return maskEach ? '<span class="mask">' + s + '</span>' : s;
      }).join("") + '</span>';
    }).join(" ");
  }
  var heroName = document.querySelector("#hero-name .fit-in");
  splitChars(heroName, true);
  heroName.removeAttribute("aria-label");
  $("hero-name").setAttribute("aria-label", P.name || heroName.textContent);
  fitAll();
  heroTop();
  all(".split").forEach(function (el) {
    if (el.querySelector(".line")) {
      var label = all(".line", el).map(function (line) { return line.textContent; }).join(" ");
      all(".line", el).forEach(function (line) { splitChars(line, false); line.removeAttribute("aria-label"); });
      el.setAttribute("aria-label", label);
    } else {
      splitChars(el, false);
    }
  });
  all(".words").forEach(function (el) {
    el.innerHTML = el.textContent.split(/\s+/).filter(Boolean).map(function (w) { return '<span class="wd">' + esc(w) + '</span>'; }).join(" ");
  });

  /* ---------- Scroll effects ---------- */
  var io = "IntersectionObserver" in window;
  if (io && !reduce) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); seen.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    all(".split, .rise").forEach(function (el) { seen.observe(el); });
  } else {
    all(".split, .rise").forEach(function (el) { el.classList.add("in"); });
  }

  // Words light up one by one as the paragraph moves up the screen
  var wordEls = all(".words");
  function wordsOnScroll() {
    var vh = window.innerHeight;
    wordEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var words = el.querySelectorAll(".wd");
      var prog = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (r.height + vh * 0.35)));
      var n = Math.round(prog * words.length);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i < n);
    });
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { wordsOnScroll(); ticking = false; });
  }, { passive: true });
  wordsOnScroll();

  // The big counter beside the project cards
  if (io) {
    var countEl = $("count-num");
    var counter = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = pad2(+en.target.getAttribute("data-n"));
        if (countEl.textContent !== n) {
          countEl.textContent = n;
          countEl.classList.remove("flip");
          void countEl.offsetWidth;
          countEl.classList.add("flip");
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    all(".card").forEach(function (c) { counter.observe(c); });

    var topWatch = new IntersectionObserver(function (entries) {
      fab.classList.toggle("show", !entries[0].isIntersecting);
    });
    topWatch.observe($("top"));
  } else {
    fab.classList.add("show");
  }

  /* ---------- Opening curtain ---------- */
  function revealHero() { $("hero-name").classList.add("in"); }
  var shown = false;
  try { shown = sessionStorage.getItem("introSeen") === "1"; sessionStorage.setItem("introSeen", "1"); } catch (err) { /* storage blocked */ }
  if (reduce || shown) {
    revealHero();
  } else {
    var cur = document.createElement("div");
    cur.className = "curtain";
    cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<span class="curtain-n">' + esc((P.name || "").toUpperCase()) + ' · <span id="curtain-pct">0</span>%</span>';
    document.body.appendChild(cur);
    var pct = 0, pctEl = cur.querySelector("#curtain-pct");
    var timer = setInterval(function () {
      pct = Math.min(100, pct + 7 + Math.round(Math.random() * 9));
      pctEl.textContent = pct;
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(function () {
          cur.classList.add("up");
          setTimeout(revealHero, 250);
          setTimeout(function () { cur.remove(); }, 1100);
        }, 150);
      }
    }, 70);
  }
})();
