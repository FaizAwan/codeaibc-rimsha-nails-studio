/* LuxeNails — catalogue data, SVG nail artwork, grids & lightbox */
"use strict";

/* ---------- SVG nail artwork builder ----------
   Each design is a self-contained inline SVG: three almond nails on a
   soft blush backdrop, with glossy shine and per-design decoration. */

function nailPath(x, y, w, h) {
  return "M" + x + " " + (y + h) +
    " C" + x + " " + (y + h * 0.42) + " " + (x + w * 0.18) + " " + (y + h * 0.06) + " " + (x + w / 2) + " " + y +
    " C" + (x + w * 0.82) + " " + (y + h * 0.06) + " " + (x + w) + " " + (y + h * 0.42) + " " + x + " " + (y + h) + " Z";
}

/* Small hand-drawn motifs (thin 1.5px strokes) */
function mBow(cx, cy, s, col) {
  return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + '" stroke="' + col + '" stroke-width="1.5" fill="none" stroke-linecap="round">' +
    '<path d="M0 0 C-9 -7 -13 3 -1 2 C13 3 9 -7 0 0 Z"/>' +
    '<path d="M-1 2 L-4 9 M-1 2 L3 9"/>' +
    '<circle cx="0" cy="1" r="1.6" fill="' + col + '" stroke="none"/></g>';
}
function mHeart(cx, cy, s, col) {
  return '<path transform="translate(' + cx + ' ' + cy + ') scale(' + s + '" d="M0 2 C-1.6 -1.4 -5.5 0.2 0 5.4 C5.5 0.2 1.6 -1.4 0 2 Z" fill="' + col + '"/>';
}
function mCherry(cx, cy, s) {
  return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' +
    '<path d="M0 0 C-2 5 -5 7 -6 10 M0 0 C2 5 5 7 6 10" fill="none" stroke="#3e7d4f" stroke-width="1.5" stroke-linecap="round"/>' +
    '<circle cx="-6" cy="12" r="4" fill="#c0272d"/><circle cx="6" cy="12" r="4" fill="#c0272d"/>' +
    '<circle cx="-7.2" cy="10.8" r="1.1" fill="#ffffff" opacity=".7"/><circle cx="4.8" cy="10.8" r="1.1" fill="#ffffff" opacity=".7"/></g>';
}
function mRhinestone(cx, cy, r) {
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" opacity=".95"/>' +
    '<path d="M' + cx + ' ' + (cy - r - 2.5) + ' L' + cx + ' ' + (cy - r + 1) + ' M' + cx + ' ' + (cy + r - 1) + ' L' + cx + ' ' + (cy + r + 2.5) + '" stroke="#ffffff" stroke-width="1" opacity=".8"/>';
}
function mSparkle(cx, cy, s, col) {
  return '<path d="M' + cx + ' ' + (cy - s) + ' L' + cx + ' ' + (cy + s) + ' M' + (cx - s) + ' ' + cy + ' L' + (cx + s) + ' ' + cy + '" stroke="' + col + '" stroke-width="1.3" stroke-linecap="round" opacity=".9"/>';
}

/* Build one design artwork. o: {bg1,bg2,base,base2,tip,tipH,deco,accent,shine} */
function nailArt(uid, o) {
  var nails = [{ x: 46, w: 62 }, { x: 130, w: 62 }, { x: 214, w: 62 }];
  var Y = 52, H = 128;
  var s = '<svg viewBox="0 0 320 230" role="img" aria-label="' + o.alt + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<defs>';
  s += '<linearGradient id="' + uid + '-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + o.bg1 + '"/><stop offset="1" stop-color="' + o.bg2 + '"/></linearGradient>';
  if (o.base2) {
    s += '<linearGradient id="' + uid + '-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + o.base + '"/><stop offset="1" stop-color="' + o.base2 + '"/></linearGradient>';
  } else {
    s += '<linearGradient id="' + uid + '-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + o.base + '"/><stop offset="1" stop-color="' + o.base + '"/></linearGradient>';
  }
  s += '<linearGradient id="' + uid + '-shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-color="#ffffff" stop-opacity=".3"/></linearGradient>';
  s += '</defs>';
  s += '<rect width="320" height="230" fill="url(#' + uid + '-bg)"/>';
  s += '<ellipse cx="160" cy="196" rx="118" ry="12" fill="#3d2f2c" opacity=".07"/>';

  nails.forEach(function (n, i) {
    var d = nailPath(n.x, Y, n.w, H);
    s += '<clipPath id="' + uid + '-c' + i + '"><path d="' + d + '"/></clipPath>';
    s += '<path d="' + d + '" fill="url(#' + uid + '-base)"/>';
    if (o.tip) {
      s += '<g clip-path="url(#' + uid + '-c' + i + ')"><rect x="' + n.x + '" y="' + Y + '" width="' + n.w + '" height="' + (H * o.tipH) + '" fill="' + o.tip + '"/></g>';
    }
    s += '<path d="' + d + '" fill="none" stroke="#3d2f2c" stroke-opacity=".12" stroke-width="1.5"/>';
    /* glossy shine highlight along the left edge */
    s += '<g clip-path="url(#' + uid + '-c' + i + ')"><path d="M' + (n.x + 10) + ' ' + (Y + 16) + ' C' + (n.x + 4) + ' ' + (Y + 60) + ' ' + (n.x + 6) + ' ' + (Y + 100) + ' ' + (n.x + 14) + ' ' + (Y + H - 10) + ' L' + (n.x + 22) + ' ' + (Y + H - 10) + ' C' + (n.x + 14) + ' ' + (Y + 96) + ' ' + (n.x + 13) + ' ' + (Y + 56) + ' ' + (n.x + 19) + ' ' + (Y + 18) + ' Z" fill="url(#' + uid + '-shine)"/></g>';
    /* decorations on the accent nail */
    if (i === (o.accent || 1) && o.deco) {
      var cx = n.x + n.w / 2;
      s += o.deco(cx, Y, n.w, H, uid, i);
    }
  });
  s += '</svg>';
  return s;
}

/* Per-design decoration layers */
var DECOS = {
  bowRhin: function (cx, Y, w, H) {
    return mBow(cx, Y + H * 0.42, 1.1, "#ffffff") + mRhinestone(cx, Y + H * 0.62, 3);
  },
  polkaHearts: function (cx, Y, w, H, uid, i) {
    var out = '<g clip-path="url(#' + uid + '-c' + i + ')">';
    out += '<circle cx="' + (cx - 14) + '" cy="' + (Y + 14) + '" r="2.4" fill="#ffffff"/><circle cx="' + (cx + 6) + '" cy="' + (Y + 22) + '" r="2.4" fill="#ffffff"/><circle cx="' + (cx + 20) + '" cy="' + (Y + 10) + '" r="2.4" fill="#ffffff"/>';
    out += '</g>' + mHeart(cx - 10, Y + H * 0.62, 1.4, "#ffffff") + mCherry(cx + 8, Y + H * 0.5, 0.9);
    return out;
  },
  bowsRhinRow: function (cx, Y, w, H) {
    return mBow(cx, Y + H * 0.34, 0.95, "#ffffff") + mRhinestone(cx - 14, Y + 16, 2.4) + mRhinestone(cx + 14, Y + 16, 2.4) + mRhinestone(cx, Y + H * 0.66, 2.6);
  },
  goldLine: function (cx, Y, w, H) {
    return '<path d="M' + (cx - 16) + ' ' + (Y + H * 0.55) + ' Q' + cx + ' ' + (Y + H * 0.45) + ' ' + (cx + 16) + ' ' + (Y + H * 0.55) + '" fill="none" stroke="#b98a3d" stroke-width="1.6" stroke-linecap="round"/>';
  },
  glitter: function (cx, Y, w, H, uid, i) {
    var out = '<g clip-path="url(#' + uid + '-c' + i + ')">';
    [[-16, 24, 3], [4, 40, 2.2], [18, 20, 2.6], [-8, 62, 2.4], [12, 74, 3], [-18, 92, 2.2], [8, 104, 2.4], [20, 56, 1.8]].forEach(function (p) {
      out += mSparkle(cx + p[0], Y + p[1], p[2], "#ffffff");
    });
    return out + '</g>';
  },
  chromeStreak: function (cx, Y, w, H, uid, i) {
    return '<g clip-path="url(#' + uid + '-c' + i + ')"><path d="M' + (cx - 6) + ' ' + Y + ' L' + (cx + 10) + ' ' + (Y + H) + ' L' + (cx + 20) + ' ' + (Y + H) + ' L' + (cx + 4) + ' ' + Y + ' Z" fill="#ffffff" opacity=".55"/></g>';
  },
  catEye: function (cx, Y, w, H, uid, i) {
    return '<g clip-path="url(#' + uid + '-c' + i + ')"><ellipse cx="' + cx + '" cy="' + (Y + H * 0.45) + '" rx="7" ry="' + (H * 0.42) + '" fill="#ffffff" opacity=".5" transform="rotate(-14 ' + cx + ' ' + (Y + H * 0.45) + ')"/></g>';
  },
  marble: function (cx, Y, w, H, uid, i) {
    return '<g clip-path="url(#' + uid + '-c' + i + ')" fill="none" stroke-linecap="round">' +
      '<path d="M' + (cx - 20) + ' ' + (Y + 20) + ' C' + (cx + 4) + ' ' + (Y + 44) + ' ' + (cx - 12) + ' ' + (Y + 78) + ' ' + (cx + 14) + ' ' + (Y + 108) + '" stroke="#8a746e" stroke-width="1.4" opacity=".7"/>' +
      '<path d="M' + (cx + 16) + ' ' + (Y + 14) + ' C' + (cx - 4) + ' ' + (Y + 52) + ' ' + (cx + 18) + ' ' + (Y + 84) + ' ' + (cx - 8) + ' ' + (Y + 116) + '" stroke="#b98a3d" stroke-width="1.4" opacity=".85"/></g>';
  },
  rhinCrown: function (cx, Y, w, H) {
    return mRhinestone(cx, Y + 12, 3) + mRhinestone(cx - 13, Y + 26, 2.2) + mRhinestone(cx + 13, Y + 26, 2.2) + mBow(cx, Y + H * 0.6, 0.9, "#ffffff");
  }
};

/* ---------- Catalogue data ---------- */
var PHOTOS = [
  { name: "French Nail Extensions", tag: "Sheer pink, crisp white tips, bow accent", alt: "Almond nails with sheer pink base, crisp white French tips and a small white bow with a rhinestone on the accent nail", art: { bg1: "#fbeef0", bg2: "#f2ddd8", base: "#f2c9cf", tip: "#ffffff", tipH: 0.2, deco: DECOS.bowRhin, accent: 1 } },
  { name: "Acrylic Nail Extensions", tag: "Sculpted length, glossy nude finish", alt: "Long almond acrylic nails with a glossy nude-pink finish and a fine gold accent line", art: { bg1: "#f6ece6", bg2: "#ecdcd2", base: "#e8c4bd", tip: null, deco: DECOS.goldLine, accent: 1 } },
  { name: "Gel Nail Extensions", tag: "High-shine sheer pink gel", alt: "Almond gel nails with a glossy sheer pink finish and bright shine highlights", art: { bg1: "#fbeef0", bg2: "#f0dcd9", base: "#f0cdd2", tip: null, deco: null, accent: 1 } },
  { name: "Ombre Nail Extensions", tag: "Soft pink melting into white", alt: "Almond nails with a soft pink-to-white ombre gradient and a glossy finish", art: { bg1: "#fbeef0", bg2: "#f0dcd9", base: "#f2c9cf", base2: "#ffffff", tip: null, deco: null, accent: 1 } },
  { name: "Chrome Nail Extensions", tag: "Mirror-metallic rose chrome", alt: "Almond nails with a metallic rose-chrome mirror finish and a light streak", art: { bg1: "#f3e9ee", bg2: "#e4d3dd", base: "#d9b6c4", base2: "#f6e3ea", tip: null, deco: DECOS.chromeStreak, accent: 1 } },
  { name: "Glitter Nail Extensions", tag: "Sparkle-dusted blush pink", alt: "Almond nails with a blush pink base covered in sparkling white glitter flecks", art: { bg1: "#fbeef0", bg2: "#f0dcd9", base: "#efc2c9", tip: null, deco: DECOS.glitter, accent: 1 } },
  { name: "Cat Eye Nails", tag: "Magnetic velvet light streak", alt: "Almond nails with a deep rose cat-eye magnetic finish and a glowing light streak", art: { bg1: "#f3e6e6", bg2: "#e2cfd0", base: "#b97f86", base2: "#8e565e", tip: null, deco: DECOS.catEye, accent: 1 } },
  { name: "Marble Nail Art", tag: "Veined marble with gold thread", alt: "Almond nails with a white marble finish, grey veining and gold threads", art: { bg1: "#f7f1ea", bg2: "#eae0d6", base: "#faf6f0", tip: null, deco: DECOS.marble, accent: 1 } },
  { name: "Cherry Nail Art", tag: "Red polka tips, hearts & cherries", alt: "Almond nails with a sheer pink base, red polka-dot French tips, tiny white hearts and hand-painted red cherries with green stems", art: { bg1: "#fbeef0", bg2: "#f0d8d4", base: "#f0cdd2", tip: "#c0272d", tipH: 0.24, deco: DECOS.polkaHearts, accent: 1 } },
  { name: "Bridal Nail Extensions", tag: "Nude pink, rhinestones & bows", alt: "Almond bridal nails with a nude-pink base, thin white tips, rhinestones near the tips and white bows", art: { bg1: "#faf4ef", bg2: "#eddfd6", base: "#e8c4bd", tip: "#ffffff", tipH: 0.12, deco: DECOS.bowsRhinRow, accent: 1 } }
];

/* ---------- Rendering ---------- */
function src(p, uid) { return nailArt(uid, p.art); }

function nailCard(p, i, compact) {
  var uid = "n" + i;
  var card = document.createElement(compact ? "div" : "button");
  card.className = "photo-card reveal";
  if (!compact) { card.type = "button"; card.setAttribute("aria-label", "View " + p.name + " design"); }
  card.innerHTML =
    '<div class="ph-img">' + src(p, uid) + '</div>' +
    '<div class="ph-body">' +
      '<span class="ph-num">No. ' + (i + 1) + '</span>' +
      '<span class="ph-cap">' + p.name + '</span>' +
      '<span class="ph-tag">' + p.tag + '</span>' +
      '<span class="ph-view">' + mBow(0, 0, 1, "currentColor").replace('<g transform="translate(0 0)', '<g transform="translate(10 8)') + 'View Photo</span>' +
    '</div>';
  card.addEventListener("click", function () { openLightbox(i); });
  card.addEventListener("keydown", function (e) {
    if (compact && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(i); }
  });
  if (compact) { card.setAttribute("tabindex", "0"); card.setAttribute("role", "button"); }
  return card;
}

function renderStrip() {
  var host = document.getElementById("heroStrip");
  if (!host) return;
  PHOTOS.slice(0, 4).forEach(function (p, i) {
    var d = document.createElement("div");
    d.className = "hp";
    d.innerHTML = src(p, "s" + i) + "<span>" + p.name + "</span>";
    host.appendChild(d);
  });
}

function renderGrid() {
  var host = document.getElementById("photoGrid");
  if (!host) return;
  PHOTOS.forEach(function (p, i) { host.appendChild(nailCard(p, i, false)); });
  observeReveals();
}

function renderGallery() {
  var host = document.getElementById("galleryGrid");
  if (!host) return;
  PHOTOS.slice(2, 8).forEach(function (p, i) { host.appendChild(nailCard(p, i + 2, true)); });
  observeReveals();
}

/* ---------- Lightbox (class-based open/close, focus managed) ---------- */
var lastFocus = null;

function openLightbox(i) {
  var lb = document.getElementById("lightbox");
  var p = PHOTOS[i];
  if (!lb || !p) return;
  document.getElementById("lbImg").innerHTML = src(p, "lb");
  document.getElementById("lbCap").textContent = p.name + " — " + p.tag;
  lastFocus = document.activeElement;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.getElementById("lbClose").focus();
}

function closeLightbox() {
  var lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  if (lastFocus) lastFocus.focus();
}

function initLightbox() {
  var lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeLightbox();
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lb.classList.contains("open")) closeLightbox();
  });
}

/* ---------- Scroll reveal ---------- */
function observeReveals() {
  var els = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
}

/* ---------- Init ---------- */
renderStrip();
renderGrid();
renderGallery();
initLightbox();