/* ============================================================
   Nail Extension Collection — catalogue data & rendering
   Each design has its OWN unique photo (seeded placeholders —
   replace the `src` links with real salon photos when ready).
   ============================================================ */

// 10 signature designs, every one with a different photograph
const DESIGNS = [
  { name: "French Nail Extensions",  tag: "Classic",   seed: "nail-french-01",  cap: "French Nail Extensions — timeless white tips on a soft nude base." },
  { name: "Acrylic Nail Extensions", tag: "Durable",   seed: "nail-acrylic-02", cap: "Acrylic Nail Extensions — elegant, sculpted and long-lasting." },
  { name: "Gel Nail Extensions",     tag: "Glossy",    seed: "nail-gel-03",     cap: "Gel Nail Extensions — high-shine, lightweight gel finish." },
  { name: "Ombre Nail Extensions",   tag: "Soft",      seed: "nail-ombre-04",   cap: "Ombre Nail Extensions — a soft pink-to-white baby boomer blend." },
  { name: "Chrome Nail Extensions",  tag: "Mirror",    seed: "nail-chrome-05",  cap: "Chrome Nail Extensions — liquid-metal mirror shine." },
  { name: "Glitter Nail Extensions", tag: "Sparkle",   seed: "nail-glitter-06", cap: "Glitter Nail Extensions — sparkling fine-glitter overlay." },
  { name: "3D Nail Art",             tag: "Artistry",  seed: "nail-3d-07",      cap: "3D Nail Art — sculpted floral art with delicate detailing." },
  { name: "Cat Eye Nails",           tag: "Magnetic",  seed: "nail-cateye-08",  cap: "Cat Eye Nails — magnetic velvet line with a gemstone gleam." },
  { name: "Marble Nail Art",         tag: "Luxe",      seed: "nail-marble-09",  cap: "Marble Nail Art — luxurious veined marble with gold accents." },
  { name: "Bridal Nail Extensions",  tag: "Bridal",    seed: "nail-bridal-10",  cap: "Bridal Nail Extensions — elegant pearl-and-gold bridal set." }
];

// Unique placeholder photo URL per design (swap with real photos later)
function src(seed, w, h) {
  return "https://picsum.photos/seed/" + encodeURIComponent(seed) + "/" + w + "/" + h;
}

// Build one catalogue card (photo + name side-by-side block)
function nailCard(design) {
  const card = document.createElement("figure");
  card.className = "photo-card reveal";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "View photo: " + design.name);

  const img = document.createElement("img");
  img.className = "ph-img";
  img.src = src(design.seed, 600, 750);
  img.alt = design.name + " — nail design photograph";
  img.width = 600;
  img.height = 750;
  img.loading = "lazy";

  const body = document.createElement("figcaption");
  body.className = "ph-body";

  const cap = document.createElement("span");
  cap.className = "ph-cap";
  cap.textContent = design.name;          // textContent — safe for any name

  const tag = document.createElement("span");
  tag.className = "ph-tag";
  tag.textContent = design.tag;

  body.appendChild(cap);
  body.appendChild(tag);
  card.appendChild(img);
  card.appendChild(body);

  const open = () => openLightbox(design);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });

  return card;
}

// Featured strip in the hero (first 4 designs)
function renderStrip() {
  const strip = document.getElementById("heroStrip");
  if (!strip) return;
  DESIGNS.slice(0, 4).forEach((d) => {
    const tile = document.createElement("div");
    tile.className = "hp";
    const img = document.createElement("img");
    img.src = src(d.seed, 450, 600);
    img.alt = d.name;
    img.width = 450;
    img.height = 600;
    img.loading = "lazy";
    const label = document.createElement("span");
    label.textContent = d.name;
    tile.appendChild(img);
    tile.appendChild(label);
    strip.appendChild(tile);
  });
}

// Main catalogue grid (all 10 designs)
function renderGrid() {
  const grid = document.getElementById("photoGrid");
  if (!grid) return;
  DESIGNS.forEach((d) => grid.appendChild(nailCard(d)));
}

// Gallery section — same unique photos, larger view
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  DESIGNS.forEach((d) => grid.appendChild(nailCard(d)));
}

// ---------- Lightbox ----------
function openLightbox(design) {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const cap = document.getElementById("lbCap");
  if (!box || !img || !cap) return;
  img.src = src(design.seed, 1000, 1250);
  img.alt = design.name;
  cap.textContent = design.cap;
  box.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose")?.focus();
}

function closeLightbox() {
  const box = document.getElementById("lightbox");
  if (!box) return;
  box.hidden = true;
  document.body.style.overflow = "";
}

// ---------- Init ----------
renderStrip();
renderGrid();
renderGallery();

document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
document.getElementById("lightbox")?.addEventListener("click", (e) => {
  if (e.target.id === "lightbox") closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});