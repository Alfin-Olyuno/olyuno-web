(function () {
  "use strict";

  /* ---------- Info rilis terbaru (versi dan ukuran file) ---------- */
  function formatSize(bytes) {
    return "Ukuran " + (bytes / 1048576).toFixed(1).replace(".", ",") + " MB";
  }

  function initLatest() {
    var versionEls = document.querySelectorAll("[data-version]");
    var sizeEls = document.querySelectorAll("[data-size]");
    if (!versionEls.length) return;

    fetch("/api/latest")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.available) return;
        if (d.tag) {
          var tag = /^\d/.test(d.tag) ? "v" + d.tag : d.tag;
          versionEls.forEach(function (el) { el.textContent = tag; });
        }
        if (d.size) {
          sizeEls.forEach(function (el) {
            el.textContent = formatSize(d.size);
            el.hidden = false;
          });
        }
      })
      .catch(function () { /* tetap pakai teks bawaan */ });
  }

  /* ---------- Changelog ---------- */
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function inline(s) {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }

  // Penyaji markdown kecil: judul, daftar, paragraf, tebal, kode, tautan. Teks di-escape dulu.
  function renderNotes(md) {
    var out = [];
    var inList = false;
    function closeList() { if (inList) { out.push("</ul>"); inList = false; } }

    md.split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim();
      var item = /^[-*]\s+(.*)$/.exec(line);
      var head = /^#{1,6}\s+(.*)$/.exec(line);
      if (item) {
        if (!inList) { out.push("<ul>"); inList = true; }
        out.push("<li>" + inline(item[1]) + "</li>");
      } else if (head) {
        closeList();
        out.push("<h3>" + inline(head[1]) + "</h3>");
      } else if (line) {
        closeList();
        out.push("<p>" + inline(line) + "</p>");
      } else {
        closeList();
      }
    });
    closeList();
    return out.join("");
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return ""; }
  }

  function initChangelog() {
    var box = document.querySelector("[data-releases]");
    if (!box) return;

    fetch("/api/releases")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.releases || !d.releases.length) return; // biarkan isi bawaan
        box.innerHTML = d.releases.map(function (r) {
          var notes = r.notes && r.notes.trim()
            ? renderNotes(r.notes)
            : '<p class="empty">Belum ada catatan untuk versi ini.</p>';
          return '<article class="release"><header><h2>' + esc(r.name || r.tag) + "</h2>" +
            (r.prerelease ? '<span class="tag">Beta</span>' : "") +
            (r.published ? '<time datetime="' + esc(r.published) + '">' + formatDate(r.published) + "</time>" : "") +
            '</header><div class="notes">' + notes + "</div></article>";
        }).join("");
      })
      .catch(function () { /* tetap pakai isi bawaan */ });
  }

  /* ---------- Halaman status ---------- */
  function initStatus() {
    var hero = document.querySelector('[data-st="hero"]');
    if (!hero) return;
    var q = function (n) { return document.querySelector('[data-st="' + n + '"]'); };
    var LABEL = { crash: "Aplikasi berhenti", playback: "Gagal putar", load: "Gagal muat" };
    var MODE = {
      normal: ["ok", "Semua layanan normal", "Normal"],
      gangguan: ["down", "Layanan sedang gangguan", "Gangguan"],
      perbaikan: ["warn", "Layanan sedang perbaikan", "Perbaikan"]
    };

    function set(state, title, msg, app, server) {
      hero.setAttribute("data-state", state);
      q("title").textContent = title;
      q("msg").textContent = msg || "";
      q("msg").hidden = !msg;
      q("app").textContent = app;
      q("server").textContent = server;
    }

    function renderCards(days) {
      var grid = q("grid");
      grid.textContent = "";
      Object.keys(LABEL).forEach(function (kind) {
        var vals = days.map(function (d) { return d[kind]; });
        var max = Math.max.apply(null, vals.concat(1));
        var card = document.createElement("div");
        card.className = "st-card";
        var total = document.createElement("b");
        total.textContent = vals.reduce(function (a, b) { return a + b; }, 0);
        var small = document.createElement("small");
        small.textContent = LABEL[kind];
        var bars = document.createElement("div");
        bars.className = "st-bars";
        var lab = document.createElement("div");
        lab.className = "st-days";
        days.forEach(function (d, i) {
          var bar = document.createElement("i");
          bar.style.height = Math.max((vals[i] / max) * 100, 5) + "%";
          bar.title = d.day + ": " + vals[i];
          bars.appendChild(bar);
          var l = document.createElement("span");
          l.textContent = d.day.slice(-2);
          lab.appendChild(l);
        });
        card.appendChild(total); card.appendChild(small); card.appendChild(bars); card.appendChild(lab);
        grid.appendChild(card);
      });
    }

    function load() {
      fetch("/api/status", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || !d.available) {
            set("load", "Status belum bisa dimuat", "Coba lagi beberapa saat lagi.", "–", "Tidak terjangkau");
            return;
          }
          var m = MODE[d.mode] || MODE.normal;
          set(m[0], m[1], d.mode === "normal" ? "" : d.message, m[2], "Normal");
          q("time").textContent = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
          if (d.days && d.days.length) renderCards(d.days);
        })
        .catch(function () {
          set("load", "Status belum bisa dimuat", "Coba lagi beberapa saat lagi.", "–", "Tidak terjangkau");
        });
    }

    load();
    setInterval(load, 30000);
  }

  initLatest();
  initChangelog();
  initStatus();
})();
