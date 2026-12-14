// Maison Ongles — interactions
// 1) Scroll reveal via IntersectionObserver
// 2) Demo booking form saved to localStorage (browser only)

(function () {
  "use strict";

  /* ---- Scroll reveal ---- */
  const revealTargets = document.querySelectorAll(".section h2, .card, .palette li, .book");
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("in"));
  }

  /* ---- Demo booking form (localStorage) ---- */
  const form = document.getElementById("bookForm");
  const msg = document.getElementById("formMsg");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const date = form.date.value;

      msg.className = "form-msg";

      if (!name) {
        msg.textContent = "Please tell us your name.";
        msg.classList.add("err");
        form.name.focus();
        return;
      }
      if (!date) {
        msg.textContent = "Please choose a preferred date.";
        msg.classList.add("err");
        form.date.focus();
        return;
      }
      const chosen = new Date(date + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        msg.textContent = "Please pick a date in the future.";
        msg.classList.add("err");
        return;
      }

      try {
        const key = "maison-ongles-requests";
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        existing.push({
          name: name,
          date: date,
          length: form.length.value,
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem(key, JSON.stringify(existing));
      } catch (err) {
        // Storage unavailable — still confirm visually, data not persisted.
      }

      msg.textContent = "Merci, " + name + " — your " + form.length.value.toLowerCase() +
        " request for " + date + " is noted. We will confirm shortly.";
      msg.classList.add("ok");
      form.reset();
    });
  }
})();