/* ============================================================
   LuxeNails — catalogue artwork + lightbox
   Each design can show a REAL photo: put its URL in `img`.
   If `img` is empty (or fails to load), the self-contained
   SVG nail illustration is used instead — never a broken image.
   ============================================================ */

'use strict';

/* ---------- shared SVG helpers ---------- */

// Almond nail path on a 200x320 canvas (tip pointing down)
function nailPath() {
  return 'M62,34 Q100,6 138,34 L138,196 Q138,262 100,276 Q62,262 62,196 Z';
}

function mBow(x, y, s, col) {
  return '<path d="M' + x + ' ' + y + ' q-' + (9 * s) + ' -' + (7 * s) + ' -' + (9 * s) + ' ' + (2 * s) +
    ' q0 ' + (7 * s) + ' ' + (9 * s) + ' ' + (2 * s) +
    ' q' + (9 * s) + ' ' + (7 * s) + ' ' + (9 * s) + ' -' + (2 * s) +
    ' q0 -' + (7 * s) + ' -' + (9 * s) + ' -' + (2 * s) +
    ' q' + (5 * s) + ' ' + (4 * s) + ' 0 ' + (6 * s) +
    ' q-' + (5 * s) + ' ' + (2 * s) + ' 0 ' + (6 * s) + ' z"' +
    ' fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linejoin="round"/>';
}

function mHeart(x, y, s, col) {
  return '<path d="M' + x + ' ' + (y + 4 * s) +
    ' c-' + (6 * s) + ' -' + (5 * s) + ' -' + (12 * s) + ' 0 -' + (6 * s) + ' ' + (6 * s) +
    ' l' + (6 * s) + ' ' + (5 * s) + ' l' + (6 * s) + ' -' + (5 * s) +
    ' c' + (6 * s) + ' -' + (6 * s) + ' 0 -' + (11 * s) + ' -' + (6 * s) + ' -' + (6 * s) + ' z"' +
    ' fill="' + col + '"/>';
}

function mCherry(x, y, s) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + (7 * s) + '" fill="url(#chr)"/>' +
    '<circle cx="' + (x + 13 * s) + '" cy="' + (y + 4 * s) + '" r="' + (7 * s) + '" fill="url(#chr)"/>' +
    '<path d="M' + x + ' ' + (y - 7 * s) + ' q' + (2 * s) + ' -' + (10 * s) + ' ' + (10 * s) + ' -' + (12 * s) +
    ' M' + (x + 13 * s) + ' ' + (y - 3 * s) + ' q-' + (2 * s) + ' -' + (12 * s) + ' -' + (3 * s) + ' -' + (12 * s) + '"' +
    ' stroke="#3e7d4f" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
}

function mRhinestone(x, y, r, id) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#rg' + id + ')" stroke="#fff" stroke-width="0.6"/>' +
    '<path d="M' + (x - r * 0.4) + ' ' + (y - r * 0.4) + ' l' + (r * 0.8) + ' ' + (r * 0.8) +
    ' M' + (x + r * 0.4) + ' ' + (y - r * 0.4) + ' l-' + (r * 0.8) + ' ' + (r * 0.8) + '"' +
    ' stroke="#fff" stroke-width="0.7" opacity="0.9"/>';
}

function mSparkle(x, y, s, col) {
  return '<path d="M' + x + ' ' + (y - 5 * s) + ' L' + (x + 1.4 * s) + ' ' + (y - 1.4 * s) +
    ' L' + (x + 5 * s) + ' ' + y + ' L' + (x + 1.4 * s) + ' ' + (y + 1.4 * s) +
    ' L' + x + ' ' + (y + 5 * s) + ' L' + (x - 1.4 * s) + ' ' + (y + 1.4 * s) +
    ' L' + (x - 5 * s) + ' ' + y + ' L' + (x - 1.4 * s) + ' ' + (y - 1.4 * s) + ' Z"' +
    ' fill="' + col + '"/>';
}

/* ---------- per-design painters (each returns SVG inner markup) ---------- */

function bowRhin(u) { // Image 1: sheer pink, white tip, bow + rhinestone
  return mBow(100, 96, 2.2, '#fff') + mRhinestone(100, 116, 4, u) + mSparkle(78, 88, 1.1, '#fff');
}

function polkaHearts(u) { // Image 2: red polka-dot tip, hearts, cherries
  let d = '';
  for (let i = 0; i < 5; i++) d += '<circle cx="' + (72 + i * 14) + '" cy="' + 52 + '" r="2.4" fill="#fff"/>';
  d += mHeart(88, 74, 1.4, '#fff') + mHeart(112, 78, 1.1, '#fff');
  d += '<g transform="translate(76,120) scale(1.15)">' + mCherry(0, 0, 1) + '</g>';
  d += mSparkle(124, 120, 1.2, '#fff');
  return d;
}

function bowsRhinRow(u) { // Image 3: nude base, thin tip, bows + rhinestones
  return mBow(100, 92, 1.8, '#fff') + mRhinestone(84, 60, 3, u) + mRhinestone(116, 60, 3, u) +
    mRhinestone(100, 52, 2.4, u) + mSparkle(122, 100, 1, '#fff');
}

function goldLine(u) {
  return '<path d="M64 74 Q100 60 136 74" stroke="#b98a3d" stroke-width="2.4" fill="none"/>' +
    mRhinestone(100, 66, 3, u);
}

function glitter(u) {
  let d = '<path d="M62 40 L138 40 L138 96 Q100 108 62 96 Z" fill="url(#gl' + u + ')"/>';
  d += mSparkle(84, 62, 1.4, '#fff') + mSparkle(112, 78, 1.1, '#ffe9f0') + mSparkle(98, 50, 0.9, '#fff');
  return d;
}

function chromeStreak(u) {
  return '<path d="M70 44 Q100 30 130 44 L130 150 Q100 162 70 150 Z" fill="url(#cm' + u + ')"/>' +
    mSparkle(100, 90, 1.6, '#fff');
}

function catEye(u) {
  return '<ellipse cx="100" cy="96" rx="46" ry="60" fill="url(#ce' + u + ')"/>' +
    '<path d="M70 120 Q100 96 130 120" stroke="#fff" stroke-width="1.2" opacity="0.7" fill="none"/>';
}

function marble(u) {
  return '<path d="M66 50 q20 24 -4 48 q26 10 44 -6 q-8 30 22 40" stroke="#c98a8f" stroke-width="2" fill="none" opacity="0.8"/>' +
    '<path d="M74 150 q30 -18 52 4" stroke="#b98a3d" stroke-width="1.4" fill="none" opacity="0.7"/>' +
    mSparkle(84, 70, 1, '#fff');
}

function rhinCrown(u) {
  let d = mBow(100, 88, 1.6, '#c98a8f');
  for (let i = 0; i < 5; i++) d += mRhinestone(76 + i * 12, 56 + (i % 2) * 6, 3, u);
  return d;
}

function sheerGloss() {
  return mHeart(100, 84, 1.6, 'rgba(255,255,255,.85)') + mSparkle(80, 110, 0.9, '#fff');
}

/* ---------- full SVG composition ---------- */

function nailArt(i, p) {
  const u = i; // unique gradient suffix
  const painters = [bowRhin, polkaHearts, bowsRhinRow, goldLine, glitter,
    chromeStreak, catEye, marble, rhinCrown, sheerGloss];
  const art = painters[i % painters.length](u);

  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" role="img" aria-label="' +
    p.aria + '">' +
    '<defs>' +
    '<radialGradient id="bg' + u + '" cx="50%" cy="35%" r="80%">' +
    '<stop offset="0%" stop-color="#fdf3f1"/><stop offset="100%" stop-color="#f3e2e0"/></radialGradient>' +
    '<linearGradient id="skin' + u + '" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0%" stop-color="#eec6bd"/><stop offset="45%" stop-color="#f7ddd6"/>' +
    '<stop offset="100%" stop-color="#e3b3ac"/></linearGradient>' +
    '<linearGradient id="nail' + u + '" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0%" stop-color="' + p.c1 + '"/><stop offset="50%" stop-color="' + p.c2 + '"/>' +
    '<stop offset="100%" stop-color="' + p.c1 + '"/></linearGradient>' +
    '<linearGradient id="tip' + u + '" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="' + p.tip + '"/><stop offset="100%" stop-color="' + p.tip + '" stop-opacity="0.92"/></linearGradient>' +
    '<radialGradient id="chr" cx="35%" cy="30%" r="75%">' +
    '<stop offset="0%" stop-color="#e4565c"/><stop offset="100%" stop-color="#c0272d"/></radialGradient>' +
    '<radialGradient id="rg' + u + '" cx="35%" cy="30%" r="80%">' +
    '<stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#dfe6ee"/>' +
    '<stop offset="100%" stop-color="#aab6c4"/></radialGradient>' +
    '<linearGradient id="gl' + u + '" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="#f6d9de"/><stop offset="100%" stop-color="#e9bfc8"/></linearGradient>' +
    '<linearGradient id="cm' + u + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#f3d9dd"/><stop offset="45%" stop-color="#d9a3ab"/>' +
    '<stop offset="60%" stop-color="#fbeef0"/><stop offset="100%" stop-color="#c98a8f"/></linearGradient>' +
    '<linearGradient id="ce' + u + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#caa0a6"/><stop offset="50%" stop-color="#8f5a60"/>' +
    '<stop offset="100%" stop-color="#e8c4bd"/></linearGradient>' +
    '<radialGradient id="gloss' + u + '" cx="35%" cy="22%" r="60%">' +
    '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>' +
    '<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient>' +
    '</defs>' +

    '<rect width="200" height="320" fill="url(#bg' + u + ')"/>' +
    // finger
    '<path d="M52 120 Q52 96 100 96 Q148 96 148 120 L148 300 Q148 316 100 316 Q52 316 52 300 Z" fill="url(#skin' + u + ')"/>' +
    '<ellipse cx="100" cy="132" rx="30" ry="10" fill="#e0aca4" opacity="0.5"/>' + // cuticle shadow
    // nail bed + free edge
    '<path d="' + nailPath() + '" fill="url(#nail' + u + ')"/>' +
    '<path d="M62 196 Q100 214 138 196 Q138 262 100 276 Q62 262 62 196 Z" fill="#fff" opacity="0.55"/>' +
    '<path d="' + nailPath() + '" fill="none" stroke="' + p.tip + '" stroke-width="' + p.tipW + '"/>' +
    // design + gloss + rim light
    '<g>' + art + '</g>' +
    '<ellipse cx="86" cy="70" rx="26" ry="40" fill="url(#gloss' + u + ')"/>' +
    '<path d="M66 44 Q100 20 134 44" stroke="#fff" stroke-width="2" opacity="0.55" fill="none"/>' +
    '<path d="M138 60 L138 200" stroke="#fff" stroke-width="1.4" opacity="0.35"/>' +
    '</svg>';
}

/* ---------- catalogue data ----------
   img: paste a REAL photo URL here (your own photo, or a free-stock
   link from Unsplash/Pexels). Empty string = SVG artwork is shown. */
const PHOTOS = [
  { name: 'French Nail Extensions', tag: 'French tips', c1: '#e9b7be', c2: '#f2c9cf', tip: '#ffffff', tipW: 5, img: '', aria: 'Almond nail with sheer pink base, crisp white French tip and a small white bow with a rhinestone' },
  { name: 'Cherry Nail Art', tag: 'Cherry nail art', c1: '#e5b3ba', c2: '#f0cdd2', tip: '#c0272d', tipW: 14, img: '', aria: 'Almond nail with pink base, red polka-dot French tip, white hearts and hand-painted red cherries with green stems' },
  { name: 'Bridal Nail Extensions', tag: 'Bridal nails', c1: '#dfb3ac', c2: '#e8c4bd', tip: '#ffffff', tipW: 3, img: '', aria: 'Almond nail with nude-pink glossy base, thin white French tip, rhinestones and a white bow' },
  { name: 'Rose Gold Accent', tag: 'Minimal', c1: '#eec3c8', c2: '#f6d9de', tip: '#b98a3d', tipW: 3, img: '', aria: 'Almond nail with blush pink base and a fine rose-gold line with a small rhinestone' },
  { name: 'Glitter Fade Tips', tag: 'Party', c1: '#eec3c8', c2: '#f6d9de', tip: '#e9bfc8', tipW: 4, img: '', aria: 'Almond nail with blush pink base fading into a sparkly glitter tip' },
  { name: 'Chrome Blush Mirror', tag: 'Chrome', c1: '#d9a3ab', c2: '#f3d9dd', tip: '#c98a8f', tipW: 3, img: '', aria: 'Almond nail with mirrored chrome blush finish and a soft highlight streak' },
  { name: 'Velvet Cat-Eye', tag: 'Cat-eye', c1: '#b98a92', c2: '#caa0a6', tip: '#8f5a60', tipW: 3, img: '', aria: 'Almond nail with a magnetic velvet cat-eye glow in dusty rose' },
  { name: 'Marble Rose Swirl', tag: 'Marble', c1: '#f0d5d9', c2: '#f8e6e9', tip: '#c98a8f', tipW: 3, img: '', aria: 'Almond nail with soft marble swirls in rose and champagne gold' },
  { name: 'Rhinestone Crown', tag: 'Rhinestones', c1: '#eec3c8', c2: '#f6d9de', tip: '#ffffff', tipW: 4, img: '', aria: 'Almond nail with pink base, white tip and a crown of silver rhinestones with a rose-gold bow' },
  { name: 'Sheer Gloss Hearts', tag: 'Coquette nails', c1: '#f2c9cf', c2: '#fadde1', tip: '#ffffff', tipW: 3, img: '', aria: 'Almond nail with a sheer glossy pink base and a tiny white heart' }
];

/* ---------- helpers used by cards, strip and lightbox ---------- */

// Returns the real photo URL when provided, otherwise the SVG data URI.
function src(p, i) {
  if (p.img) return p.img;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(nailArt(i, p));
}

function bowIcon() {
  return '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false">' +
    '<path d="M12 10 q-6 -5 -6 1 q0 4 6 1 q6 4 6 -1 q0 -6 -6 -1 q3 2 0 3 q-3 1 0 3 z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
}

function nailCard(p, i) {
  const card = document.createElement('article');
  card.className = 'photo-card reveal';
  card.innerHTML =
    '<div class="ph-img"><img src="' + src(p, i) + '" alt="' + p.aria + '" width="200" height="320" loading="lazy"></div>' +
    '<div class="ph-body">' +
    '<span class="ph-num">' + String(i + 1).padStart(2, '0') + '</span>' +
    '<h3 class="ph-cap">' + p.name + '</h3>' +
    '<span class="ph-tag">' + p.tag + '</span>' +
    '<button class="ph-view" type="button" data-i="' + i + '">' + bowIcon() + ' View Photo</button>' +
    '</div>';
  // graceful fallback: if a real photo URL fails, show the SVG artwork
  const im = card.querySelector('img');
  im.addEventListener('error', function () {
    if (im.src !== src(p, i)) im.src = src(p, i);
  });
  return card;
}

function wireCards(root) {
  root.querySelectorAll('.ph-view').forEach(function (btn) {
    btn.addEventListener('click', function () { openLightbox(Number(btn.dataset.i)); });
  });
}

function renderStrip() {
  const strip = document.getElementById('heroStrip');
  if (!strip) return;
  strip.innerHTML = '';
  PHOTOS.slice(0, 4).forEach(function (p, i) {
    const d = document.createElement('div');
    d.className = 'hp';
    d.innerHTML = '<img src="' + src(p, i) + '" alt="' + p.aria + '" width="200" height="320" loading="lazy">';
    strip.appendChild(d);
  });
}

function renderGrid() {
  const grid = document.getElementById('photoGrid');
  if (!grid) return;
  grid.innerHTML = '';
  PHOTOS.forEach(function (p, i) { grid.appendChild(nailCard(p, i)); });
  wireCards(grid);
  observeReveals(grid);
}

function renderGallery() {
  const g = document.getElementById('galleryGrid');
  if (!g) return;
  g.innerHTML = '';
  PHOTOS.forEach(function (p, i) { g.appendChild(nailCard(p, i)); });
  wireCards(g);
  observeReveals(g);
}

/* ---------- lightbox (opens/closes via the .open class only) ---------- */

let lastFocus = null;

function openLightbox(i) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCap');
  if (!lb || !img || !cap) return;
  lastFocus = document.activeElement;
  img.src = src(PHOTOS[i], i);
  img.alt = PHOTOS[i].aria;
  cap.textContent = PHOTOS[i].name + ' — ' + PHOTOS[i].tag;
  lb.classList.add('open');
  document.getElementById('lbClose').focus();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  if (lastFocus) lastFocus.focus();
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lbClose');
  if (!lb || !closeBtn) return;
  closeBtn.addEventListener('click', closeLightbox);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('open')) closeLightbox();
  });
}

/* ---------- scroll reveal ---------- */

function observeReveals(root) {
  const els = (root || document).querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', function () {
  renderStrip();
  renderGrid();
  renderGallery();
  initLightbox();
});