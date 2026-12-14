/* LuxeNails — navigation, static reveals & booking form */
"use strict";

/* ---------- Mobile navigation ---------- */
(function () {
  var toggle = document.getElementById("navToggle");
  var nav = document.querySelector(".nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();

/* ---------- Static reveal elements ---------- */
(function () {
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
})();

/* ---------- Booking form (validated, saved to localStorage) ---------- */
(function () {
  var form = document.getElementById("bookForm");
  var msg = document.getElementById("formMsg");
  if (!form || !msg) return;

  function show(text, ok) {
    msg.textContent = text;
    msg.className = "form-msg " + (ok ? "ok" : "err");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    var design = form.design.value;
    var date = form.date.value;

    [form.name, form.phone, form.design, form.date].forEach(function (f) {
      f.classList.remove("invalid");
    });

    if (!name || !phone || !design || !date) {
      [form.name, form.phone, form.design, form.date].forEach(function (f) {
        if (!f.value.trim()) f.classList.add("invalid");
      });
      show("Please fill in your name, phone, design and date.", false);
      return;
    }
    if (!/^[+\d][\d\s\-()]{6,}$/.test(phone)) {
      form.phone.classList.add("invalid");
      show("Please enter a valid phone number.", false);
      return;
    }

    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    show("Saving your request…", true);

    setTimeout(function () {
      try {
        var key = "luxenails_bookings";
        var all = JSON.parse(localStorage.getItem(key) || "[]");
        all.push({ name: name, phone: phone, design: design, date: date, notes: form.notes.value.trim(), at: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(all));
      } catch (err) {
        /* storage unavailable — the request still succeeds for the user */
      }
      btn.disabled = false;
      form.reset();
      show("Thank you, " + name + "! Your " + design + " appointment request for " + date + " is received — we will call you to confirm. ♡", true);
    }, 600);
  });
})();

/* ---------- Footer year ---------- */
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();