/* Builds the printable resume from data.js (PROFILE). */
(function () {
  "use strict";
  var P = window.PROFILE || {};
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  function isWeb(u) { return /^https:\/\//.test(u || ""); }

  $("r-name").textContent = P.name || "";
  $("r-title").textContent = P.title || "";

  var c = [];
  if (P.email) c.push('<li><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a></li>');
  if (P.phone) c.push('<li>' + esc(P.phone) + '</li>');
  if (isWeb(P.linkedin)) c.push('<li><a href="' + esc(P.linkedin) + '">' + esc(P.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")) + '</a></li>');
  if (isWeb(P.github)) c.push('<li><a href="' + esc(P.github) + '">' + esc(P.github.replace(/^https:\/\//, "")) + '</a></li>');
  $("r-contact").innerHTML = c.join("");

  var overview = [P.summary].concat((P.highlights || []).map(function (h) { return h.text; })).filter(Boolean);
  $("r-overview").innerHTML = overview.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("");

  $("r-skills").innerHTML = (P.skills || []).map(function (g) {
    return '<dt>' + esc(g.label) + '</dt><dd>' + esc(g.items.join(", ")) + '</dd>';
  }).join("");

  var projects = P.projects || {};
  $("r-jobs").innerHTML = (P.experience || []).map(function (job) {
    var proj = (job.projects || []).filter(function (id) { return projects[id]; }).map(function (id) {
      var p = projects[id];
      var lines = (p.points || []).slice();
      if (!lines.length && p.widgets) lines = p.widgets.map(function (w) { return w.name + ": " + w.text; });
      return '<div class="proj"><h4>' + esc(p.title) + (p.client ? ' <span>· ' + esc(p.client) + '</span>' : "") + '</h4>' +
        (p.intro ? '<p>' + esc(p.intro) + '</p>' : "") +
        (lines.length ? '<ul class="r-bullets">' + lines.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>' : '<p>' + esc(p.blurb) + '</p>') +
        (p.tech ? '<p class="tech">Environment: ' + esc(p.tech) + '</p>' : "") + '</div>';
    }).join("");
    return '<div class="job"><div class="job-top"><h3>' + esc(job.company) + '</h3><span class="job-when">' + esc(job.period) +
      (job.location ? " · " + esc(job.location) : "") + '</span></div>' +
      '<p class="job-role">' + esc(job.role) + '</p>' +
      (job.summary ? '<p class="job-sum">' + esc(job.summary) + '</p>' : "") + proj + '</div>';
  }).join("");

  $("r-edu").innerHTML = (P.education || []).map(function (e) {
    return '<li><b>' + esc(e.degree) + '</b><span>' + esc(e.school) + (e.year ? ", " + esc(e.year) : "") + '</span></li>';
  }).join("");
  $("r-certs").innerHTML = (P.certifications || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("");

  // Optional PDF: set resumePdf in data.js to show a download button
  if (P.resumePdf) {
    var a = $("pdf-link");
    a.href = P.resumePdf;
    a.hidden = false;
  }

  $("print-btn").addEventListener("click", function () {
    var t0 = Date.now();
    try { window.print(); } catch (err) { /* blocked */ }
    // A real print dialog pauses the page; if print() came straight back it was blocked (as in previews)
    if (Date.now() - t0 < 150) $("print-hint").hidden = false;
  });
})();
