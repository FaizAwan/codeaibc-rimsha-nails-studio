/* =========================================================
   LuxeNails — realistic SVG nail artwork catalogue
   All imagery is self-contained inline SVG (data URIs),
   no external photo requests. ids/classes match the graph:
   #heroStrip #photoGrid #galleryGrid #lightbox #lbImg
   #lbCap #lbClose · .photo-card .ph-img .ph-body .ph-num
   .ph-cap .ph-tag .ph-view .hp .reveal .in .open
   ========================================================= */

/* ---------- shared geometry ---------- */

// Almond nail silhouette (front view, tip at top)
function nailPath() {
  return 'M160 184 C160 132 172 94 200 78 C228 94 240 132 240 184 C240 194 224 200 200 200 C176 200 160 194 160 184 Z';
}
const NAIL = nailPath();
const FINGER = 'M118 302 L118 198 C118 128 148 72 200 62 C252 72 282 128 282 198 L282 302 Z';

/* ---------- hand-drawn motif helpers (1.5px strokes) ---------- */

function mBow(x, y, s, c) {
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0 0 C-9 -8 -19 -7 -19 1 C-19 8 -8 7 0 0 Z" fill="${c}" fill-opacity=".14"/>
    <path d="M0 0 C9 -8 19 -7 19 1 C19 8 8 7 0 0 Z" fill="${c}" fill-opacity=".14"/>
    <path d="M-1 1 C-5 7 -9 12 -13 15"/>
    <path d="M1 1 C5 7 9 12 13 15"/>
    <ellipse rx="2.8" ry="2.4" fill="${c}" stroke="none"/>
  </g>`;
}

function mHeart(x, y, s, c) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 3 C-0.6 1 -3 -1.2 -5 0.4 C-7.2 2 -5 5.6 0 8.6 C5 5.6 7.2 2 5 0.4 C3 -1.2 0.6 1 0 3 Z"
      fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="1.4" stroke-linejoin="round"/>
  </g>`;
}

function mCherry(x, y, s, u) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-5 2 C-6 -6 -1 -12 5 -14" stroke="#3e7d4f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M6 0 C5 -8 3 -12 5 -14" stroke="#3e7d4f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M5 -14 C10 -17 14 -14 15 -9 C10 -8 6 -10 5 -14 Z" fill="#4f9163"/>
    <circle cx="-5" cy="7" r="5.5" fill="url(#ch${u})"/>
    <circle cx="6" cy="5" r="5" fill="url(#ch${u})"/>
    <circle cx="-7" cy="5" r="1.4" fill="#fff" opacity=".85"/>
    <circle cx="4.6" cy="3.4" r="1.2" fill="#fff" opacity=".85"/>
  </g>`;
}

function mRhinestone(x, y, r, c, u) {
  const g = c === 'g' ? `ry${u}` : `rg${u}`;
  return `<g transform="translate(${x} ${y})">
    <ellipse cx="0" cy="${r * 0.55}" rx="${r * 1.15}" ry="${r * 0.9}" fill="#7a4a3a" opacity=".28" filter="url(#bl${u})"/>
    <circle r="${r}" fill="url(#${g})" stroke="#fff" stroke-opacity=".75" stroke-width=".7"/>
    <circle cx="${-r * 0.3}" cy="${-r * 0.3}" r="${r * 0.28}" fill="#fff" opacity=".9"/>
    ${mSparkle(r * 0.95, -r * 0.95, 0.5, '#fff', 0.9)}
  </g>`;
}

function mSparkle(x, y, s, c, o) {
  return `<path transform="translate(${x} ${y}) scale(${s})"
    d="M0 -6 C0.8 -1.6 1.6 -0.8 6 0 C1.6 0.8 0.8 1.6 0 6 C-0.8 1.6 -1.6 0.8 -6 0 C-1.6 -0.8 -0.8 -1.6 0 -6 Z"
    fill="${c}" opacity="${o}"/>`;
}

/* ---------- per-design painters (drawn inside the nail clip) ---------- */

// 1. French: sheer pink, crisp white tip, white bow + rhinestone at the knot
function bowRhin(u) {
  return `<path d="M150 124 Q200 102 250 124 L250 50 L150 50 Z" fill="#ffffff"/>
    ${mBow(200, 144, 0.8, '#ffffff')}
    ${mRhinestone(200, 144, 2.6, 'w', u)}
    ${mSparkle(174, 134, 0.5, '#fff', 0.8)}`;
}

// 2. Cherry: red polka-dot tip, tiny white hearts, red cherries with green stems
function polkaHearts(u) {
  const dots = [[170, 112], [186, 98], [204, 104], [222, 110], [196, 90]]
    .map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.8" fill="#fff"/>`).join('');
  return `<path d="M150 128 Q200 104 250 128 L250 50 L150 50 Z" fill="#c0272d"/>
    ${dots}
    ${mHeart(180, 140, 0.8, '#ffffff')}
    ${mHeart(222, 138, 0.7, '#ffffff')}
    ${mCherry(200, 166, 0.95, u)}
    ${mSparkle(168, 88, 0.5, '#fff', 0.8)}`;
}

// 3. Bridal: nude pink, thin white tip line, rhinestone row + two small bows
function bowsRhinRow(u) {
  return `<path d="M150 112 Q200 92 250 112 L250 50 L150 50 Z" fill="#ffffff" opacity=".95"/>
    ${mRhinestone(170, 118, 3, 'w', u)}
    ${mRhinestone(186, 110, 3, 'w', u)}
    ${mRhinestone(200, 107, 3.2, 'w', u)}
    ${mRhinestone(214, 110, 3, 'w', u)}
    ${mRhinestone(230, 118, 3, 'w', u)}
    ${mBow(184, 150, 0.5, '#ffffff')}
    ${mBow(220, 146, 0.45, '#ffffff')}`;
}

// 4. Gold line minimal
function goldLine(u) {
  return `<path d="M168 124 Q200 104 232 124" stroke="#b98a3d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${mRhinestone(200, 148, 3, 'g', u)}
    ${mSparkle(178, 102, 0.45, '#e3bd72', 0.9)}`;
}

// 5. Glitter fade — dense sparkle near the tip, fading down
function glitter(u) {
  const sp = [[168, 120, .5, '#fff', .9], [184, 104, .6, '#f3d9a0', .9], [202, 112, .5, '#fff', .7],
    [220, 100, .55, '#fff', .9], [232, 122, .4, '#f3d9a0', .8], [192, 128, .45, '#fff', .6],
    [210, 126, .4, '#fff', .7], [176, 92, .45, '#fff', .8]]
    .map(p => mSparkle(p[0], p[1], p[2], p[3], p[4])).join('');
  return `<path d="M150 136 Q200 114 250 136 L250 50 L150 50 Z" fill="#ecc2cf"/>
    <circle cx="178" cy="112" r="1.3" fill="#fff" opacity=".85"/>
    <circle cx="214" cy="118" r="1.2" fill="#fff" opacity=".8"/>
    <circle cx="198" cy="100" r="1.2" fill="#fff" opacity=".85"/>
    ${sp}`;
}

// 6. Blush chrome — diagonal molten streak
function chromeStreak(u) {
  return `<path d="M172 176 C182 138 202 104 226 84" stroke="url(#cm${u})" stroke-width="13" fill="none" stroke-linecap="round" opacity=".85" filter="url(#bl${u})"/>
    <path d="M176 172 C186 138 204 106 224 88" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8" filter="url(#bl${u})"/>
    ${mSparkle(222, 92, 0.5, '#fff', 0.9)}`;
}

// 7. Cat eye mauve — magnetic light streak
function catEye(u) {
  return `<ellipse cx="200" cy="122" rx="46" ry="12" transform="rotate(-22 200 122)" fill="#f2dce8" opacity=".55" filter="url(#bl${u})"/>
    <path d="M162 140 C180 118 214 104 238 96" stroke="#f7e7f0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9" filter="url(#bl${u})"/>
    ${mSparkle(214, 104, 0.5, '#fff', 0.9)}`;
}

// 8. Pink marble — soft blotches, pink veins, one gold vein
function marble(u) {
  return `<ellipse cx="188" cy="120" rx="26" ry="34" fill="#f0b9c4" opacity=".35" filter="url(#bs${u})"/>
    <path d="M164 168 C180 150 172 128 190 110 C202 98 210 92 216 80" stroke="#d795a3" stroke-width="2" fill="none" opacity=".65" filter="url(#bl${u})"/>
    <path d="M232 160 C222 140 236 124 224 104 C218 94 216 88 218 78" stroke="#d795a3" stroke-width="1.6" fill="none" opacity=".55" filter="url(#bl${u})"/>
    <path d="M176 150 C190 138 206 132 226 128" stroke="#c9a24b" stroke-width="1.3" fill="none" opacity=".7"/>
    ${mSparkle(206, 96, 0.45, '#fff', 0.8)}`;
}

// 9. Rhinestone crown arc + small white bow
function rhinCrown(u) {
  return `${mRhinestone(168, 160, 3.4, 'w', u)}
    ${mRhinestone(184, 150, 3.8, 'w', u)}
    ${mRhinestone(200, 147, 4, 'w', u)}
    ${mRhinestone(216, 150, 3.8, 'w', u)}
    ${mRhinestone(232, 160, 3.4, 'w', u)}
    ${mBow(200, 120, 0.5, '#ffffff')}`;
}

// 10. Classic sheer gloss — one tiny white heart
function sheerGloss(u) {
  return `${mHeart(200, 148, 0.9, '#ffffff')}
    ${mSparkle(180, 110, 0.45, '#fff', 0.8)}`;
}

/* ---------- catalogue data ---------- */

const PHOTOS = [
  { name: 'French Nail Extensions', tag: 'French Tips', paint: bowRhin,
    c: ['#f6d7da', '#f2c9cf', '#e7b6bd'],
    alt: 'Almond nail with a sheer pink base, crisp white French tip, a small hand-drawn white bow and a tiny rhinestone at its centre.' },
  { name: 'Cherry Nail Art', tag: 'Cherry Red', paint: polkaHearts,
    c: ['#f5d4d8', '#f0cdd2', '#e4bcc3'],
    alt: 'Almond nail with a sheer pink base, cherry-red French tip with white polka dots, tiny white hearts and hand-painted red cherries with green stems.' },
  { name: 'Bridal Nail Extensions', tag: 'Bridal', paint: bowsRhinRow,
    c: ['#efd6cf', '#e8c4bd', '#dbb0a8'],
    alt: 'Almond nail with a nude-pink glossy base, thin white tip line, a row of small rhinestones and two delicate white bows.' },
  { name: 'Gold Line Minimal', tag: 'Minimal', paint: goldLine,
    c: ['#f3ddd2', '#ecd0c2', '#dfbfae'],
    alt: 'Almond nail with a nude-pink base, a thin gold arc near the tip and one small gold stud.' },
  { name: 'Glitter Fade', tag: 'Glitter', paint: glitter,
    c: ['#f4cfd6', '#eeb9c4', '#e0a3b2'],
    alt: 'Almond nail with a rosy pink base and a glitter fade of white and gold sparkles densest at the tip.' },
  { name: 'Blush Chrome', tag: 'Chrome', paint: chromeStreak,
    c: ['#f2d3d8', '#e9bfc8', '#d9a8b4'],
    alt: 'Almond nail with a blush pink base and a diagonal molten chrome streak in white, lilac and gold.' },
  { name: 'Cat Eye Mauve', tag: 'Cat Eye', paint: catEye,
    c: ['#c9a3b4', '#b98aa0', '#a5768d'],
    alt: 'Almond nail in deep mauve with a glowing diagonal cat-eye light streak.' },
  { name: 'Pink Marble', tag: 'Marble', paint: marble,
    c: ['#f8efeb', '#f3e3de', '#e9d3cd'],
    alt: 'Almond nail with a soft white-pink marble pattern, blush blotches, pink veins and one gold vein.' },
  { name: 'Rhinestone Crown', tag: 'Rhinestone', paint: rhinCrown,
    c: ['#eed3cb', '#e6c3ba', '#d8b0a6'],
    alt: 'Almond nail with a nude-pink base, an arc of five rhinestones like a crown and a small white bow.' },
  { name: 'Classic Sheer Gloss', tag: 'Natural', paint: sheerGloss,
    c: ['#f6d9dc', '#f0c8ce', '#e5b6be'],
    alt: 'Almond nail with a glossy sheer pink finish and one tiny hand-drawn white heart.' }
];

/* ---------- realistic nail scene builder ---------- */

function nailArt(d, i) {
  const u = 'x' + i; // unique id suffix (each data URI is its own document)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${d.alt}">
  <defs>
    <radialGradient id="bg${u}" cx="35%" cy="28%" r="95%">
      <stop offset="0" stop-color="#fdfaf6"/><stop offset=".55" stop-color="#f3e9e2"/><stop offset="1" stop-color="#e2d3c9"/>
    </radialGradient>
    <linearGradient id="sk${u}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#d99f86"/><stop offset=".2" stop-color="#f0c8b0"/>
      <stop offset=".48" stop-color="#fbe6d8"/><stop offset=".8" stop-color="#eec2aa"/>
      <stop offset="1" stop-color="#c98f74"/>
    </linearGradient>
    <linearGradient id="nb${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${d.c[0]}"/><stop offset=".5" stop-color="${d.c[1]}"/><stop offset="1" stop-color="${d.c[2]}"/>
    </linearGradient>
    <radialGradient id="gl${u}" cx="32%" cy="22%" r="75%">
      <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".18"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="rg${u}" cx="35%" cy="30%" r="80%">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#dfe4ea"/><stop offset="1" stop-color="#98a1ad"/>
    </radialGradient>
    <radialGradient id="ry${u}" cx="35%" cy="30%" r="80%">
      <stop offset="0" stop-color="#fff3cf"/><stop offset=".5" stop-color="#e3bd72"/><stop offset="1" stop-color="#a97f2c"/>
    </radialGradient>
    <radialGradient id="ch${u}" cx="35%" cy="30%" r="80%">
      <stop offset="0" stop-color="#f0625f"/><stop offset=".55" stop-color="#c0272d"/><stop offset="1" stop-color="#8f141b"/>
    </radialGradient>
    <linearGradient id="cm${u}" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#f9dde3"/><stop offset=".35" stop-color="#ffffff"/>
      <stop offset=".65" stop-color="#cfc4de"/><stop offset="1" stop-color="#e6c7a0"/>
    </linearGradient>
    <filter id="bl${u}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="bs${u}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
    <clipPath id="nc${u}"><path d="${NAIL}"/></clipPath>
  </defs>

  <!-- studio backdrop + soft blush glow + cast shadow -->
  <rect width="400" height="300" fill="url(#bg${u})"/>
  <ellipse cx="200" cy="120" rx="150" ry="120" fill="#f3d7da" opacity=".35" filter="url(#bs${u})"/>
  <ellipse cx="200" cy="292" rx="128" ry="14" fill="#a97d63" opacity=".3" filter="url(#bs${u})"/>

  <!-- finger: cylindrical skin shading, knuckle light, creases -->
  <path d="${FINGER}" fill="url(#sk${u})"/>
  <path d="M120 302 L120 198 C120 130 150 76 200 66 C162 88 144 138 144 210 L144 302 Z" fill="#c08a6e" opacity=".38" filter="url(#bl${u})"/>
  <path d="M280 302 L280 198 C280 130 250 76 200 66 C238 88 256 138 256 210 L256 302 Z" fill="#c08a6e" opacity=".3" filter="url(#bl${u})"/>
  <ellipse cx="200" cy="252" rx="30" ry="44" fill="#fff" opacity=".22" filter="url(#bl${u})"/>
  <path d="M168 236 Q200 246 232 236" stroke="#c08a6e" stroke-width="1.5" fill="none" opacity=".3"/>
  <path d="M172 264 Q200 272 228 264" stroke="#c08a6e" stroke-width="1.5" fill="none" opacity=".25"/>
  <path d="M156 194 Q200 212 244 194" stroke="#a96a52" stroke-width="9" fill="none" opacity=".3" filter="url(#bl${u})"/>

  <!-- nail plate + design layer (clipped) + depth shading -->
  <path d="${NAIL}" fill="url(#nb${u})"/>
  <g clip-path="url(#nc${u})">
    ${d.paint(u)}
    <path d="M150 104 Q200 80 250 104 L250 50 L150 50 Z" fill="#fff" opacity=".16"/>
    <path d="${NAIL}" fill="none" stroke="#a35c4c" stroke-opacity=".3" stroke-width="3"/>
  </g>

  <!-- glossy finish: broad sheen, main highlight, rim light, side glint -->
  <path d="${NAIL}" fill="url(#gl${u})"/>
  <ellipse cx="184" cy="102" rx="12" ry="26" fill="#fff" opacity=".65" transform="rotate(-16 184 102)" filter="url(#bl${u})"/>
  <ellipse cx="226" cy="150" rx="6" ry="20" fill="#fff" opacity=".25" transform="rotate(14 226 150)" filter="url(#bl${u})"/>
  <path d="M164 172 C164 128 172 98 196 84" stroke="#fff" stroke-width="2" fill="none" opacity=".55" filter="url(#bl${u})"/>
  ${mSparkle(224, 92, 0.5, '#fff', 0.7)}
  </svg>`;
}

// Data URI so the same artwork feeds <img> elements and the lightbox
function src(d, i) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(nailArt(d, i));
}

// Small inline bow icon for buttons (uses currentColor)
function bowIcon() {
  return `<svg class="bow-ic" viewBox="-22 -12 44 30" width="18" height="13" aria-hidden="true" focusable="false">${mBow(0, 0, 1, 'currentColor')}</svg>`;
}

/* ---------- cards, hero strip, gallery ---------- */

function nailCard(d, i) {
  const num = String(i + 1).padStart(2, '0');
  return `<figure class="photo-card reveal" tabindex="0" role="button" data-i="${i}" aria-label="View ${d.name} design">
    <div class="ph-img"><img src="${src(d, i)}" alt="${d.alt}" width="400" height="300" loading="lazy" decoding="async"></div>
    <figcaption class="ph-body">
      <span class="ph-num">${num}</span>
      <span class="ph-cap">${d.name}</span>
      <span class="ph-tag">${d.tag}</span>
      <button class="ph-view" type="button">${bowIcon()} View Photo</button>
    </figcaption>
  </figure>`;
}

// One delegated listener per grid: click + keyboard (Enter/Space)
function wireCards(container) {
  container.addEventListener('click', function (e) {
    const card = e.target.closest('.photo-card, .hp');
    if (card) openLightbox(Number(card.dataset.i));
  });
  container.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.photo-card');
    if (!card) return;
    e.preventDefault();
    openLightbox(Number(card.dataset.i));
  });
}

function renderStrip() {
  const strip = document.getElementById('heroStrip');
  if (!strip) return;
  strip.innerHTML = PHOTOS.slice(0, 4).map(function (d, i) {
    return `<button class="hp" type="button" data-i="${i}" aria-label="View ${d.name} design">
      <img src="${src(d, i)}" alt="${d.alt}" width="400" height="300" loading="lazy" decoding="async">
      <span class="hp-name">${d.name}</span>
    </button>`;
  }).join('');
  wireCards(strip);
}

function renderGrid() {
  const grid = document.getElementById('photoGrid');
  if (!grid) return;
  grid.innerHTML = PHOTOS.map(nailCard).join('');
  wireCards(grid);
  observeReveals();
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = PHOTOS.map(nailCard).join('');
  wireCards(grid);
  observeReveals();
}

/* ---------- lightbox (only .open class — no hidden attribute) ---------- */

let lastFocus = null;

function openLightbox(i) {
  const d = PHOTOS[i];
  if (!d) return;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCap');
  lastFocus = document.activeElement;
  img.src = src(d, i);
  img.alt = d.alt;
  cap.textContent = d.name + ' — ' + d.tag;
  lb.classList.add('open');
  document.getElementById('lbClose').focus();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('open');
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', function (e) {
    if (e.target === lb) closeLightbox(); // backdrop click
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('open')) closeLightbox();
  });
}

/* ---------- scroll reveal ---------- */

function observeReveals() {
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
}

/* ---------- init ---------- */

renderStrip();
renderGrid();
renderGallery();
initLightbox();