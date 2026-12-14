/* ============================================================
   Nail art photos: real stock photos with SVG fallback art.
   Every painter draws one design; src() picks photo or SVG.
   ============================================================ */

/* ---------- Design data (img = real photo URL, '' = SVG only) ---------- */
const PHOTOS = [
  { cap: 'Bow & rhinestone accent', tag: 'Signature', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80' },
  { cap: 'Polka hearts & cherries', tag: 'Playful', img: 'https://images.unsplash.com/photo-1632345062737-8bf4a d0d0c00?w=800&q=80' },
  { cap: 'Rhinestone bow row', tag: 'Glam', img: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80' },
  { cap: 'Gold line minimal', tag: 'Minimal', img: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=800&q=80' },
  { cap: 'Glitter fade', tag: 'Party', img: 'https://images.unsplash.com/photo-1636041293178-808a6762ab39?w=800&q=80' },
  { cap: 'Chrome streak', tag: 'Modern', img: 'https://images.unsplash.com/photo-1632345063727-7a1ee1cbb4a8?w=800&q=80' },
  { cap: 'Velvet cat-eye', tag: 'Trend', img: '' },
  { cap: 'Blush marble', tag: 'Elegant', img: '' },
  { cap: 'Rhinestone crown', tag: 'Bridal', img: '' },
  { cap: 'Sheer gloss heart', tag: 'Everyday', img: '' }
];

/* ---------- Shared SVG helpers ---------- */
const NAIL = 'M60 18 C 78 18, 96 34, 96 62 C 96 96, 84 122, 60 132 C 36 122, 24 96, 24 62 C 24 34, 42 18, 60 18 Z';

function nailPath() { return NAIL; }

function mBow(x, y, s, fill) {
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
    '<path d="M0 0 C -8 -7 -18 -6 -18 2 C -18 9 -8 9 0 2 C 8 9 18 9 18 2 C 18 -6 8 -7 0 0 Z" fill="' + fill + '"/>' +
    '<circle cx="0" cy="1" r="3.4" fill="' + fill + '"/>' +
    '<circle cx="-2" cy="0" r="1.1" fill="#ffffff" opacity="0.7"/></g>';
}

function mHeart(x, y, s, fill) {
  return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" ' +
    'd="M0 3 C -4 -2 -9 0 -9 4 C -9 8 -4 11 0 14 C 4 11 9 8 9 4 C 9 0 4 -2 0 3 Z" fill="' + fill + '"/>';
}

function mCherry(x, y, s) {
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
    '<circle cx="-4" cy="8" r="4.4" fill="#c22f4b"/>' +
    '<circle cx="5" cy="9" r="4.4" fill="#a82440"/>' +
    '<path d="M-4 4 Q 0 -6 8 -7 M5 5 Q 4 -4 8 -7" stroke="#5d7a4a" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="-5.5" cy="6.5" r="1.2" fill="#ffffff" opacity="0.75"/></g>';
}

function mRhinestone(x, y, r, tone) {
  const c = tone || '#e9edf5';
  return '<g>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#rhinShade)"/>' +
    '<circle cx="' + (x - r * 0.3) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.3) + '" fill="#ffffff" opacity="0.9"/></g>';
}

function mSparkle(x, y, s, color) {
  return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" ' +
    'd="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="' + (color || '#f6e7a8') + '"/>';
}

/* ---------- Design painters (each returns SVG body inside the nail clip) ---------- */

function bowRhin() {
  return mBow(60, 62, 1.6, '#d4497f') + mRhinestone(60, 40, 5) + mRhinestone(42, 84, 4) +
    mRhinestone(78, 84, 4) + mSparkle(84, 34, 1.2) + mSparkle(34, 44, 0.9);
}

function polkaHearts() {
  let s = '';
  [[40, 40], [76, 34], [58, 62], [40, 88], [78, 90]].forEach(function (p, i) {
    s += mHeart(p[0], p[1], 1.1, i % 2 ? '#e58aa8' : '#d4497f');
  });
  return s + mCherry(58, 108, 0.9) + mSparkle(88, 62, 0.9);
}

function bowsRhinRow() {
  let s = mBow(60, 34, 0.9, '#c96a8e') + mBow(60, 62, 0.9, '#d4497f') + mBow(60, 90, 0.9, '#b8547a');
  s += mRhinestone(38, 48, 3) + mRhinestone(82, 48, 3) + mRhinestone(38, 76, 3) + mRhinestone(82, 76, 3);
  return s + mSparkle(88, 30, 1);
}

function goldLine() {
  return '<path d="M40 30 L40 116" stroke="#d8b25e" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M52 44 L52 102" stroke="#e6c87e" stroke-width="2" stroke-linecap="round"/>' +
    mRhinestone(60, 26, 3.4) + mSparkle(76, 40, 0.9, '#e6c87e');
}

function glitter() {
  let s = '';
  const pts = [[38, 36], [52, 30], [70, 34], [84, 44], [44, 52], [66, 56], [80, 66], [36, 70], [56, 76], [74, 84], [46, 94], [64, 104], [80, 100], [38, 110]];
  pts.forEach(function (p, i) { s += mSparkle(p[0], p[1], i % 3 ? 0.8 : 1.2, i % 2 ? '#f6e7a8' : '#ffffff'); });
  return s;
}

function chromeStreak() {
  return '<path d="M34 96 C 48 74, 52 52, 50 30" stroke="#cfd8e6" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/>' +
    '<path d="M46 100 C 60 78, 66 54, 64 30" stroke="#eef3fa" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    mSparkle(80, 44, 1.1, '#ffffff') + mSparkle(70, 88, 0.8, '#ffffff');
}

function catEye() {
  return '<ellipse cx="60" cy="66" rx="34" ry="20" fill="url(#catGlow)" transform="rotate(-18 60 66)"/>' +
    '<path d="M34 78 C 50 66, 74 60, 88 50" stroke="#bfa2e8" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>' +
    mSparkle(82, 36, 0.9, '#e6d6ff');
}

function marble() {
  return '<path d="M30 44 C 52 36, 60 58, 84 50" stroke="#c98d9d" stroke-width="2.4" fill="none" opacity="0.85"/>' +
    '<path d="M28 72 C 54 64, 66 88, 92 76" stroke="#b06e83" stroke-width="1.8" fill="none" opacity="0.8"/>' +
    '<path d="M34 98 C 56 92, 70 108, 88 100" stroke="#d8a8b5" stroke-width="1.6" fill="none" opacity="0.75"/>' +
    mSparkle(76, 40, 0.9, '#ffffff');
}

function rhinCrown() {
  let s = mBow(60, 34, 1, '#d4497f');
  [[36], [48], [60], [72], [84]].forEach(function (x, i) { s += mRhinestone(x[0], 58 + (i % 2 ? 8 : 0), 3.6); });
  s += mRhinestone(60, 88, 5) + mRhinestone(42, 104, 3.4) + mRhinestone(78, 104, 3.4);
  return s + mSparkle(88, 40, 1);
}

function sheerGloss() {
  return mHeart(60, 52, 1.4, '#f0b7c9') + mSparkle(80, 40, 0.9, '#ffffff') +
    mSparkle(40, 92, 0.7, '#ffffff');
}

/* ---------- Assemble one nail SVG ---------- */
function nailArt(i) {
  const painters = [bowRhin, polkaHearts, bowsRhinRow, goldLine, glitter, chromeStreak, catEye, marble, rhinCrown, sheerGloss];
  const paint = painters[i % painters.length];
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" role="img" aria-label="' + PHOTOS[i].cap + ' nail art illustration">' +
    '<defs>' +
    '<linearGradient id="skinG" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#f6d9c4"/><stop offset="0.55" stop-color="#eec3a8"/><stop offset="1" stop-color="#dca98c"/></linearGradient>' +
    '<linearGradient id="nailG" x1="0" y1="0" x2="0.4" y2="1">' +
    '<stop offset="0" stop-color="#fdf3f6"/><stop offset="0.6" stop-color="#f7dfe7"/><stop offset="1" stop-color="#eec6d3"/></linearGradient>' +
    '<radialGradient id="rhinShade" cx="0.35" cy="0.3" r="1">' +
    '<stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="1" stop-color="#9aa7bd" stop-opacity="0.6"/></radialGradient>' +
    '<radialGradient id="catGlow" cx="0.5" cy="0.5" r="0.5">' +
    '<stop offset="0" stop-color="#c9aef0" stop-opacity="0.9"/><stop offset="1" stop-color="#c9aef0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="shadowG" cx="0.5" cy="0.5" r="0.5">' +
    '<stop offset="0" stop-color="#000000" stop-opacity="0.28"/><stop offset="1" stop-color="#000000" stop-opacity="0"/></radialGradient>' +
    '<clipPath id="nailClip' + i + '"><path d="' + NAIL + '"/></clipPath>' +
    '</defs>' +
    /* finger with soft shading */
    '<ellipse cx="60" cy="140" rx="42" ry="10" fill="url(#shadowG)"/>' +
    '<rect x="20" y="60" width="80" height="86" rx="34" fill="url(#skinG)"/>' +
    '<ellipse cx="42" cy="86" rx="12" ry="26" fill="#ffffff" opacity="0.18"/>' +
    '<path d="M28 128 Q 60 118 92 128" stroke="#c98f74" stroke-width="2" fill="none" opacity="0.35"/>' +
    /* nail bed + free edge */
    '<path d="' + NAIL + '" fill="url(#nailG)"/>' +
    '<path d="M30 108 C 44 122, 76 122, 90 108 C 84 126, 70 134, 60 134 C 50 134, 36 126, 30 108 Z" fill="#ffffff" opacity="0.55"/>' +
    /* design clipped inside nail */
    '<g clip-path="url(#nailClip' + i + ')">' + paint() + '</g>' +
    /* cuticle shadow, gloss and rim light */
    '<path d="' + NAIL + '" fill="none" stroke="#d8a4b4" stroke-width="2" opacity="0.5"/>' +
    '<ellipse cx="46" cy="42" rx="12" ry="20" fill="#ffffff" opacity="0.4" transform="rotate(-14 46 42)"/>' +
    '<ellipse cx="76" cy="52" rx="4" ry="12" fill="#ffffff" opacity="0.5" transform="rotate(12 76 52)"/>' +
    '</svg>';
  return svg;
}

/* ---------- Photo or SVG source ---------- */
function src(i) {
  const p = PHOTOS[i];
  if (p.img) {
    return '<img src="' + p.img + '" alt="' + p.cap + '" width="800" height="800" loading="lazy" ' +
      'onerror="this.outerHTML=window.__nailSvg(' + i + ')">';
  }
  return nailArt(i);
}

/* exposed for the onerror fallback */
window.__nailSvg = function (i) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(nailArt(i));
};

/* ---------- Icons ---------- */
function bowIcon() {
  return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
    '<path d="M12 12 C 5 6 1 9 3 13 C 4.6 16 9 15 12 12 C 15 15 19.4 16 21 13 C 23 9 19 6 12 12 Z" fill="currentColor"/>' +
    '<circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>';
}

/* ---------- Cards ---------- */
function nailCard(i) {
  return '<article class="photo-card reveal">' +
    '<div class="ph-img">' + src(i) +
    '<button class="ph-view" type="button" data-i="' + i + '" aria-label="View ' + PHOTOS[i].cap + ' larger">' + bowIcon() + '</button>' +
    '</div>' +
    '<div class="ph-body">' +
    '<span class="ph-num">' + String(i + 1).padStart(2, '0') + '</span>' +
    '<h3 class="ph-cap">' + PHOTOS[i].cap + '</h3>' +
    '<span class="ph-tag">' + PHOTOS[i].tag + '</span>' +
    '</div></article>';
}

function wireCards(scope) {
  scope.querySelectorAll('.ph-view').forEach(function (btn) {
    btn.addEventListener('click', function () { openLightbox(Number(btn.dataset.i)); });
  });
}

/* ---------- Renders ---------- */
function renderStrip() {
  const host = document.getElementById('heroStrip');
  if (!host) return;
  host.innerHTML = [0, 1, 2, 3, 4].map(function (i) {
    return '<div class="hp">' + src(i) + '</div>';
  }).join('');
}

function renderGrid() {
  const host = document.getElementById('photoGrid');
  if (!host) return;
  host.innerHTML = PHOTOS.map(function (_, i) { return nailCard(i); }).join('');
  wireCards(host);
  observeReveals(host);
}

function renderGallery() {
  const host = document.getElementById('galleryGrid');
  if (!host) return;
  host.innerHTML = PHOTOS.map(function (_, i) { return nailCard(i); }).join('');
  wireCards(host);
  observeReveals(host);
}

/* ---------- Lightbox ---------- */
function openLightbox(i) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCap');
  if (!lb || !img || !cap) return;
  img.outerHTML = src(i).replace('<img ', '<img id="lbImg" ');
  cap.textContent = PHOTOS[i].cap + ' — ' + PHOTOS[i].tag;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  const close = document.getElementById('lbClose');
  if (close) close.addEventListener('click', closeLightbox);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });
}

/* ---------- Scroll reveals ---------- */
function observeReveals(scope) {
  const els = (scope || document).querySelectorAll('.reveal:not(.in)');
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

/* ---------- Boot ---------- */
renderStrip();
renderGrid();
renderGallery();
initLightbox();