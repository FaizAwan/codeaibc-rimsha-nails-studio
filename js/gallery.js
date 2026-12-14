// Maison Ongles — gallery UI
// Renders the reference library into the grid, with shape/finish filter chips
// and batched "load more" rendering. Data comes from js/gallery-data.js.

(function () {
  "use strict";

  var data = window.MaisonGalleryData;
  var BATCH = 60;

  var grid = document.getElementById("refGrid");
  var countEl = document.getElementById("refCount");
  var moreBtn = document.getElementById("loadMore");
  if (!grid || !data) return;

  var state = {
    shape: "all",
    finish: "all",
    shown: 0,
    items: data.buildLibrary(data.COUNT)
  };

  function pad(n) {
    return n < 10 ? "00" + n : n < 100 ? "0" + n : String(n);
  }

  function cap(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function cardHTML(it) {
    return '<figure class="ref-card">' +
      '<div class="ref-stage">' + it.html + "</div>" +
      "<figcaption>No. " + pad(it.no) + " · " + it.color.name + " " +
      cap(it.finish) + " · " + cap(it.shape) + "</figcaption>" +
      "</figure>";
  }

  function filtered() {
    return state.items.filter(function (it) {
      return (state.shape === "all" || it.shape === state.shape) &&
             (state.finish === "all" || it.finish === state.finish);
    });
  }

  function render(reset) {
    if (reset) {
      grid.innerHTML = "";
      state.shown = 0;
    }
    var list = filtered();
    var end = Math.min(state.shown + BATCH, list.length);
    var frag = "";
    for (var i = state.shown; i < end; i++) {
      frag += cardHTML(list[i]);
    }
    grid.insertAdjacentHTML("beforeend", frag);
    state.shown = end;
    countEl.textContent = "Showing " + end + " of " + list.length + " designs" +
      (list.length !== data.COUNT ? " · filtered from " + data.COUNT : "");
    moreBtn.style.display = end < list.length ? "" : "none";
  }

  function buildChips(row, values, key) {
    var html = '<button class="chip is-active" type="button" data-v="all">All</button>';
    values.forEach(function (v) {
      html += '<button class="chip" type="button" data-v="' + v + '">' + cap(v) + "</button>";
    });
    row.innerHTML = html;
    row.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      row.querySelectorAll(".chip").forEach(function (c) {
        c.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      state[key] = btn.dataset.v;
      render(true);
    });
  }

  var shapeRow = document.getElementById("shapeChips");
  var finishRow = document.getElementById("finishChips");
  if (shapeRow) buildChips(shapeRow, data.SHAPES, "shape");
  if (finishRow) buildChips(finishRow, data.FINISHES, "finish");

  if (moreBtn) {
    moreBtn.addEventListener("click", function () {
      render(false);
    });
  }

  render(true);
})();