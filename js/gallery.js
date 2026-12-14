// Maison Ongles — reference gallery
// 500 procedurally generated nail-design swatches (deterministic, seeded),
// with shape/finish filters and batched "load more" rendering.
// Every swatch is drawn live with CSS — swap in real salon photos any time.

(function () {
  "use strict";

  var COUNT = 500;
  var BATCH = 60;

  var SHAPES = ["almond", "coffin", "stiletto", "round", "square"];
  var FINISHES = ["gloss", "french", "chrome", "glitter", "floral", "crystal", "ombre"];

  var COLORS = [
    { name: "Blush Veil",   base: "#f2d3d0", deep: "#dcaaa4" },
    { name: "Rosewater",    base: "#f6dfe2", deep: "#e0b4bc" },
    { name: "Rosalie",      base: "#e6b7c1", deep: "#c98d9c" },
    { name: "Champagne",    base: "#f0dfc4", deep: "#d9bd93" },
    { name: "Nude Silk",    base: "#f3ddc9", deep: "#dcb494" },
    { name: "Ivory Pearl",  base: "#faf4ec", deep: "#e3d5c2" },
    { name: "Mauve Mist",   base: "#ddc3cd", deep: "#bd9aae" },
    { name: "Petal Pink",   base: "#f4c9c2", deep: "#dda19a" },
    { name: "Rose Gold",    base: "#eec3a4", deep: "#d9976f" },
    { name: "Golden Beige", base: "#e9cfa8", deep: "#cfae7f" },
    { name: "Cocoa Rose",   base: "#d8b3a5", deep: "#b78d7f" },
    { name: "Soft Coral",   base: "#f2c4b0", deep: "#db9d87" }
  ];

  /* deterministic PRNG — the library looks identical on every visit */
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var grid = document.getElementById("refGrid");
  var countEl = document.getElementById("refCount");
  var moreBtn = document.getElementById("loadMore");
  if (!grid) return;

  var state = { shape: "all", finish: "all", shown: 0, items: [] };

  function pick(rnd, arr) { return arr[Math.floor(rnd() * arr.length)]; }
  function pad(n) { return n < 10 ? "00" + n : n < 100 ? "0" + n : String(n); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function gloss(c) {
    return "radial-gradient(120% 90% at 30% 78%, rgba(255,255,255,.7) 0%, rgba(255,255,255,0) 45%), " +
      "linear-gradient(0deg, " + c.deep + " 0%, " + c.base + " 60%, #fbe9e4 100%)";
  }

  /* Build all 500 items once — heavy strings are pre-computed for fast rendering */
  function buildLibrary() {
    var rnd = mulberry32(20240521);
    for (var i = 1; i <= COUNT; i++) {
      var item = {
        no: i,
        shape: pick(rnd, SHAPES),
        finish: pick(rnd, FINISHES),
        color: pick(rnd, COLORS),
        accent: pick(rnd, COLORS),
        angle: Math.floor(rnd() * 360),
        tipH: 20 + Math.floor(rnd() * 18),
        petals: Math.floor(rnd() * 360),
        dots: []
      };
      for (var d = 0; d < 6; d++) {
        item.dots.push([
          12 + Math.floor(rnd() * 76),  // x %
          10 + Math.floor(rnd() * 60),  // y %
          5 + Math.floor(rnd() * 4)     // crystal size px
        ]);
      }
      item.html = nailHTML(item);
      state.items.push(item);
    }
  }

  function nailHTML(it) {
    var bg = gloss(it.color);
    var inner = '<span class="rn-shine"></span>';

    if (it.finish === "french") {
      inner += '<span class="rn-tip" style="height:' + it.tipH +
        "%;background:linear-gradient(180deg," + it.accent.base + " 0%," +
        it.accent.base + " 66%,rgba(250,244,236,0) 100%)"></span>';
    } else if (it.finish === "chrome") {
      bg = "linear-gradient(" + it.angle + "deg," + it.color.base + " 0%," +
        it.color.deep + " 26%,#ffffff 48%," + it.color.deep + " 68%," +
        it.color.base + " 100%)";
    } else if (it.finish === "glitter") {
      var dots = [];
      for (var g = 0; g < 6; g++) {
        dots.push("radial-gradient(2px 2px at " + it.dots[g][0] + "% " + it.dots[g][1] +
          "%, rgba(255,246,224,.95), rgba(255,246,224,0) 60%)");
      }
      bg = dots.join(",") + "," + bg;
    } else if (it.finish === "floral") {
      inner += flowerHTML(it);
    } else if (it.finish === "crystal") {
      inner += crystalHTML(it);
    } else if (it.finish === "ombre") {
      bg = "linear-gradient(180deg," + it.color.base + " 0%," + it.accent.deep + " 100%)";
    }

    return '<div class="rn rn--' + it.shape + '" style="background:' + bg + '">' + inner + "</div>";
  }

  function flowerHTML(it) {
    var s = '<span class="rn-flower">';
    for (var p = 0; p < 5; p++) {
      s += '<i style="transform:rotate(' + (it.petals + p * 72) + 'deg) translate(5px,-5px);' +
        "background:linear-gradient(140deg," + it.accent.base + "," + it.accent.deep + ')"></i>';
    }
    return s + "<b></b></span>";
  }

  function crystalHTML(it) {
    var s = "";
    var n = 2 + (it.no % 2);
    for (var c = 0; c < n; c++) {
      s += '<span class="rn-crystal" style="top:' + it.dots[c][1] + "%;left:" +
        it.dots[c][0] + "%;width:" + it.dots[c][2] + "px;height:" + it.dots[c][2] + 'px"></span>';
    }
    return s;
  }

  function cardHTML(it) {
    return '<figure class="ref-card">' +
      '<div class="ref-stage">' + it.html + "</div>" +
      "<figcaption>No. " + pad(it.no) + " · " + it.color.name + " " +
      cap(it.finish) + " · " + cap(it.shape) + "</figcaption>" +
      "</figure>";
  }

  function filtered() {
    return state.items.filter(function (it) {
      return (state.shape === "all" || it.shape === state.shape) &&
             (state.finish === "all" || it.finish === state.finish);
    });
  }

  function render(reset) {
    if (reset) { grid.innerHTML = ""; state.shown = 0; }
    var list = filtered();
    var end = Math.min(state.shown + BATCH, list.length);
    var frag = "";
    for (var i = state.shown; i < end; i++) frag += cardHTML(list[i]);
    grid.insertAdjacentHTML("beforeend", frag);
    state.shown = end;
    countEl.textContent = "Showing " + end + " of " + list.length + " designs" +
      (list.length !== COUNT ? " · filtered from " + COUNT : "");
    moreBtn.style.display = end < list.length ? "" : "none";
  }

  function buildChips(row, values, key) {
    var html = '<button class="chip is-active" type="button" data-v="all">All</button>';
    values.forEach(function (v) {
      html += '<button class="chip" type="button" data-v="' + v + '">' + cap(v) + "</button>";
    });
    row.innerHTML = html;
    row.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      row.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-active"); });
      btn.classList.add("is-active");
      state[key] = btn.dataset.v;
      render(true);
    });
  }

  buildLibrary();

  var shapeRow = document.getElementById("shapeChips");
  var finishRow = document.getElementById("finishChips");
  if (shapeRow) buildChips(shapeRow, SHAPES, "shape");
  if (finishRow) buildChips(finishRow, FINISHES, "finish");

  if (moreBtn) moreBtn.addEventListener("click", function () { render(false); });

  render(true);
})();