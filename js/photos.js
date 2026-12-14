// js/photos.js — photo gallery + lightbox (sirf nail-art photos)
// Real photos lane ke liye har item ka "src" apni image ke link se badal dein.

const PHOTOS = [
  { src: "https://picsum.photos/seed/nail-red-gloss/800/800",  cap: "Classic red gel nails" },
  { src: "https://picsum.photos/seed/nail-french-tip/800/800", cap: "French tips, clean finish" },
  { src: "https://picsum.photos/seed/nail-ombre/800/800",      cap: "Ombre glitter set" },
  { src: "https://picsum.photos/seed/nail-bridal/800/800",     cap: "Bridal nail art" },
  { src: "https://picsum.photos/seed/nail-matte-nude/800/800", cap: "Matte nude collection" },
  { src: "https://picsum.photos/seed/nail-chrome/800/800",     cap: "Chrome mirror finish" },
  { src: "https://picsum.photos/seed/nail-marble/800/800",     cap: "Marble effect nails" },
  { src: "https://picsum.photos/seed/nail-stud/800/800",       cap: "Studded accent nails" },
  { src: "https://picsum.photos/seed/nail-pastel/800/800",     cap: "Pastel spring set" },
  { src: "https://picsum.photos/seed/nail-gold/800/800",       cap: "Black matte with gold" },
  { src: "https://picsum.photos/seed/nail-neon/800/800",       cap: "Neon summer tips" },
  { src: "https://picsum.photos/seed/nail-pearl/800/800",      cap: "Pearl accent nails" }
];

// Photo ka src nikalne ke liye chhota helper
function src(p) {
  return p.src;
}

// Ek gallery card banao (caption textContent me hai, XSS safe)
function nailCard(p, i) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "photo-card";
  card.setAttribute("aria-label", "Bara view: " + p.cap);

  const img = document.createElement("img");
  img.src = src(p);
  img.alt = p.cap;
  img.loading = "lazy";
  img.width = 800;
  img.height = 800;

  const cap = document.createElement("span");
  cap.className = "ph-cap";
  cap.textContent = p.cap;

  card.append(img, cap);
  card.addEventListener("click", function () { openLightbox(i); });
  return card;
}

// Hero strip me sirf pehli 5 nail photos
function renderStrip() {
  const strip = document.getElementById("heroStrip");
  if (!strip) return;
  strip.innerHTML = "";
  PHOTOS.slice(0, 5).forEach(function (p, i) {
    const img = document.createElement("img");
    img.className = "hp";
    img.src = src(p);
    img.alt = p.cap;
    img.loading = "lazy";
    img.width = 400;
    img.height = 400;
    img.addEventListener("click", function () { openLightbox(i); });
    strip.appendChild(img);
  });
}

// Poora grid (12 nail photos)
function renderGrid() {
  const grid = document.getElementById("photoGrid");
  if (!grid) return;
  grid.innerHTML = "";
  PHOTOS.forEach(function (p, i) {
    grid.appendChild(nailCard(p, i));
  });
}

// Lightbox kholo (bara view + caption)
function openLightbox(i) {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const cap = document.getElementById("lbCap");
  if (!box || !img || !cap) return;
  const p = PHOTOS[i];
  img.src = src(p);
  img.alt = p.cap;
  cap.textContent = p.cap;
  box.classList.add("open");
  box.setAttribute("aria-hidden", "false");
}

// Lightbox band karo
function closeLightbox() {
  const box = document.getElementById("lightbox");
  if (!box) return;
  box.classList.remove("open");
  box.setAttribute("aria-hidden", "true");
}

// Wiring: close button, background click, Esc key
document.addEventListener("DOMContentLoaded", function () {
  renderStrip();
  renderGrid();

  const closeBtn = document.getElementById("lbClose");
  const box = document.getElementById("lightbox");
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (box) {
    box.addEventListener("click", function (e) {
      if (e.target === box) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });
});