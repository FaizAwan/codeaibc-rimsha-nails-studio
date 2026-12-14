/* ============================================================
   NAIL EXTENSION COLLECTION - photo data + rendering
   Har design ki apni unique photo, naam photo ke saath.
   ============================================================ */

const PHOTOS = [
  { name: "French Nail Extensions",  tag: "Classic white tips",      seed: "frenchnails01" },
  { name: "Acrylic Nail Extensions", tag: "Elegant & durable",       seed: "acrylicnails02" },
  { name: "Gel Nail Extensions",     tag: "Glossy high-shine",       seed: "gelnails03" },
  { name: "Ombre Nail Extensions",   tag: "Soft pink to white",      seed: "ombrenails04" },
  { name: "Chrome Nail Extensions",  tag: "Mirror metallic finish",  seed: "chromenails05" },
  { name: "Glitter Nail Extensions", tag: "Sparkling luxury",        seed: "glitternails06" },
  { name: "3D Nail Art",             tag: "Sculpted floral design",  seed: "nailart3d07" },
  { name: "Cat Eye Nails",           tag: "Magnetic velvet effect",  seed: "cateyenails08" },
  { name: "Marble Nail Art",         tag: "Luxurious stone swirl",   seed: "marblenails09" },
  { name: "Bridal Nail Extensions",  tag: "Elegant bridal set",      seed: "bridalnails10" }
];

/* Full image URL for a photo (replace seed with your own photo link) */
function src(p, w, h) {
  return "https://picsum.photos/seed/" + p.seed + "/" + w + "/" + h;
}

/* Catalogue card: photo LEFT, naam RIGHT (side by side) */
function nailCard(p, i) {
  const card = document.createElement("article");
  card.className = "photo-card reveal";

  card.innerHTML =
    '<div class="ph-img">' +
      '<img src="' + src(p, 600, 600) + '" alt="' + p.name + ' nail design" width="600" height="600" loading="lazy">' +
    '</div>' +
    '<div class="ph-body">' +
      '<span class="ph-num">' + String(i + 1).padStart(2, "0") + '</span>' +
      '<h3 class="ph-cap">' + p.name + '</h3>' +
      '<p class="ph-tag">' + p.tag + '</p>' +
      '<button class="ph-view" type="button">View Photo</button>' +
    '</div>';

  /* Poori card click par lightbox khulti hai */
  card.addEventListener("click", function () { open(p, i); });
  return card;
}

/* Hero strip: pehli 4 designs ki chhoti photos */
function renderStrip() {
  const strip = document.getElementById("heroStrip");
  if (!strip) return;
  strip.innerHTML = "";
  PHOTOS.slice(0, 4).forEach(function (p) {
    const fig = document.createElement("div");
    fig.className = "hp";
    fig.innerHTML =
      '<img src="' + src(p, 400, 500) + '" alt="' + p.name + '" width="400" height="500" loading="lazy">' +
      '<span>' + p.name + '</span>';
    strip.appendChild(fig);
  });
}

/* Main catalogue grid: photo + naam side by side */
function renderGrid() {
  const grid = document.getElementById("photoGrid");
  if (!grid) return;
  grid.innerHTML = "";
  PHOTOS.forEach(function (p, i) { grid.appendChild(nailCard(p, i)); });
  observeReveals(grid);
}

/* Extra gallery grid (same cards) */
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  grid.innerHTML = "";
  PHOTOS.forEach(function (p, i) { grid.appendChild(nailCard(p, i)); });
  observeReveals(grid);
}

/* ---------- Lightbox ---------- */
function openLightbox(p, i) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const cap = document.getElementById("lbCap");
  if (!lb || !img || !cap) return;
  img.src = src(p, 1000, 1000);
  img.alt = p.name;
  cap.textContent = p.name + " - " + p.tag;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  lb.dataset.index = i;
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
}

/* Short alias used by cards */
function open(p, i) { openLightbox(p, i); }

/* Reveal-on-scroll helper (app.js ka observer use karta hai agar maujood ho) */
function observeReveals(root) {
  if (!root) return;
  const items = root.querySelectorAll(".reveal");
  if (typeof IntersectionObserver === "undefined") {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  items.forEach(function (el) { io.observe(el); });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderStrip();
  renderGrid();
  renderGallery();

  const lb = document.getElementById("lightbox");
  const btn = document.getElementById("lbClose");
  if (btn) btn.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
});