/* Lumière — salon photos: hero strip, photo grid and lightbox.
   Images are seeded placeholders from picsum.photos (free placeholder service).
   Replace each src with your own real salon photo when ready. */
(function () {
  "use strict";

  /* 12 photos: seed, caption, alt text. */
  var PHOTOS = [
    { seed: "lumiere-interior", cap: "The studio, morning light", alt: "Salon interior with soft morning light and clean manicure stations" },
    { seed: "lumiere-chair",    cap: "Your chair by the window",  alt: "Manicure chair beside a large window" },
    { seed: "lumiere-shades",   cap: "This season's shade wall",  alt: "Wall display of nail polish shades in warm tones" },
    { seed: "lumiere-tools",    cap: "Sterilised, always",        alt: "Neatly arranged sterilised manicure tools on a tray" },
    { seed: "lumiere-work",     cap: "Art in progress",           alt: "Nail artist hand-painting a design on a client's nails" },
    { seed: "lumiere-detail",   cap: "Crystal placement",         alt: "Close-up of tiny crystals being placed on a nail" },
    { seed: "lumiere-gold",     cap: "Gold leaf finish",          alt: "Finished nails with a delicate gold leaf finish" },
    { seed: "lumiere-french",   cap: "A classic, redone",         alt: "Modern French manicure on almond-shaped nails" },
    { seed: "lumiere-counter",  cap: "Reception and retail",      alt: "Salon reception counter with care products on display" },
    { seed: "lumiere-lamp",     cap: "Curing under the lamp",     alt: "Hands curing gel polish under a UV lamp" },
    { seed: "lumiere-floral",   cap: "Hand-painted florals",      alt: "Nails decorated with hand-painted floral art" },
    { seed: "lumiere-evening",  cap: "Evening glow",              alt: "Salon interior glowing warmly in the evening" }
  ];

  function src(seed, w, h) {
    return "https://picsum.photos/seed/" + encodeURIComponent(seed) + "/" + w + "/" + h;
  }

  /* Hero mini strip: first 4 photos */
  var strip = document.getElementById("heroStrip");
  if (strip) {
    PHOTOS.slice(0, 4).forEach(function (p) {
      var d = document.createElement("div");
      d.className = "hp";
      var img = document.createElement("img");
      img.src = src(p.seed, 480, 360);
      img.alt = p.alt;
      img.loading = "lazy";
      img.width = 480;
      img.height = 360;
      d.appendChild(img);
      strip.appendChild(d);
    });
  }

  /* Main photo grid with lightbox triggers */
  var grid = document.getElementById("photoGrid");
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbClose = document.getElementById("lbClose");

  function openLightbox(p) {
    if (!lb) return;
    lbImg.src = src(p.seed, 1200, 900);
    lbImg.alt = p.alt;
    lbCap.textContent = p.cap;
    lb.hidden = false;
    lbClose.focus();
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    lbImg.src = "";
  }

  if (grid) {
    PHOTOS.forEach(function (p, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "photo-card";
      btn.setAttribute("aria-label", "View photo: " + p.cap);

      var img = document.createElement("img");
      img.src = src(p.seed, 480, 640);
      img.alt = p.alt;
      img.loading = "lazy";
      img.width = 480;
      img.height = 640;
      btn.appendChild(img);

      var cap = document.createElement("span");
      cap.className = "ph-cap";
      cap.textContent = p.cap;
      btn.appendChild(cap);

      btn.addEventListener("click", function () { openLightbox(p); });
      grid.appendChild(btn);
    });
  }

  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
    lbClose.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lb.hidden) closeLightbox();
    });
  }
})();