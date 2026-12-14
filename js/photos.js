/* Nail art photos: hero strip + grid + lightbox.
   Real photos ke liye sirf PHOTOS array ke src links apni images se badlein. */
(function () {
  "use strict";

  // Seeded picsum placeholders (replace src with your own nail photos)
  var PHOTOS = [
    { src: "https://picsum.photos/seed/nail1/600/600",  cap: "French tips with gold accent" },
    { src: "https://picsum.photos/seed/nail2/600/600",  cap: "Matte maroon classic set" },
    { src: "https://picsum.photos/seed/nail3/600/600",  cap: "Baby pink gel polish" },
    { src: "https://picsum.photos/seed/nail4/600/600",  cap: "Glitter ombre nails" },
    { src: "https://picsum.photos/seed/nail5/600/600",  cap: "Minimal nude line art" },
    { src: "https://picsum.photos/seed/nail6/600/600",  cap: "Red stiletto acrylics" },
    { src: "https://picsum.photos/seed/nail7/600/600",  cap: "Bridal stone work set" },
    { src: "https://picsum.photos/seed/nail8/600/600",  cap: "Pastel chrome finish" },
    { src: "https://picsum.photos/seed/nail9/600/600",  cap: "White floral hand paint" },
    { src: "https://picsum.photos/seed/nail10/600/600", cap: "Black glossy almond nails" },
    { src: "https://picsum.photos/seed/nail11/600/600", cap: "Navy blue with silver foil" },
    { src: "https://picsum.photos/seed/nail12/600/600", cap: "Peach cat-eye gel nails" }
  ];

  function src(i, size) {
    // size "full" gives the big lightbox image
    return size === "full"
      ? PHOTOS[i].src.replace("/600/600", "/1000/1000")
      : PHOTOS[i].src;
  }

  // One grid card (also used by the hero strip)
  function nailCard(i, extraClass) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "photo-card " + (extraClass || "");
    card.setAttribute("aria-label", "View photo: " + PHOTOS[i].cap);

    var img = document.createElement("img");
    img.src = src(i);
    img.alt = PHOTOS[i].cap;
    img.loading = "lazy";
    img.width = 600;
    img.height = 600;

    var cap = document.createElement("span");
    cap.className = "ph-cap";
    cap.textContent = PHOTOS[i].cap;

    card.appendChild(img);
    card.appendChild(cap);
    card.addEventListener("click", function () { openLightbox(i); });
    return card;
  }

  // Small strip under the hero (first 4 photos)
  function renderStrip() {
    var strip = document.getElementById("heroStrip");
    if (!strip) return;
    strip.innerHTML = "";
    for (var i = 0; i < 4; i++) strip.appendChild(nailCard(i, "hp"));
  }

  // Main nail gallery grid
  function renderGrid() {
    var grid = document.getElementById("photoGrid");
    if (!grid) return;
    grid.innerHTML = "";
    PHOTOS.forEach(function (_p, i) { grid.appendChild(nailCard(i, "")); });
  }

  // Lightbox: big view
  function openLightbox(i) {
    var lb = document.getElementById("lightbox");
    var img = document.getElementById("lbImg");
    var cap = document.getElementById("lbCap");
    if (!lb || !img || !cap) return;
    img.src = src(i, "full");
    img.alt = PHOTOS[i].cap;
    cap.textContent = PHOTOS[i].cap;
    lb.hidden = false;
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.hidden = true;
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Wire close button + Esc key
  document.addEventListener("DOMContentLoaded", function () {
    var closeBtn = document.getElementById("lbClose");
    var lb = document.getElementById("lightbox");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (lb) lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
    renderStrip();
    renderGrid();
  });
})();