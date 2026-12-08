/* Shop page: search, filters, sort, product cards and the detail popup. */
(function () {
  var all = window.PRODUCTS.slice();
  var els = {
    q: document.getElementById("q"),
    size: document.getElementById("size"),
    price: document.getElementById("price"),
    sort: document.getElementById("sort"),
    hideSold: document.getElementById("hide-sold"),
    chips: document.getElementById("chips"),
    grid: document.getElementById("grid"),
    count: document.getElementById("result-count"),
    empty: document.getElementById("empty"),
    reset: document.querySelectorAll("[data-reset]"),
    dialog: document.getElementById("detail"),
    body: document.getElementById("detail-body")
  };
  var state = { category: "All" };
  var lastOpener = null;

  var categories = ["All"].concat(all.map(function (p) { return p.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var catLabel = { Bags: "Bags and accessories" };

  els.chips.innerHTML = categories.map(function (c) {
    return '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (c === "All") + '">' + (catLabel[c] || c) + "</button>";
  }).join("");

  var sizes = all.map(function (p) { return p.size; }).filter(function (s, i, a) { return a.indexOf(s) === i; });
  var order = ["XS", "S", "M", "L", "XL", "Free"];
  sizes.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
  els.size.innerHTML = '<option value="">Any size</option>' + sizes.map(function (s) {
    return '<option value="' + s + '">' + (s === "Free" ? "One size" : s) + "</option>";
  }).join("");

  function heartIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1.1 8.3 3.1 5 6.4 5c2 0 3.5 1.1 5.6 3.3C14.1 6.1 15.6 5 17.6 5c3.3 0 5.3 3.3 3.9 6.8C19.5 16.4 12 21 12 21z"/></svg>';
  }

  function filtered() {
    var q = els.q.value.trim().toLowerCase();
    var size = els.size.value, price = els.price.value;
    var list = all.filter(function (p) {
      if (state.category !== "All" && p.category !== state.category) return false;
      if (size && p.size !== size) return false;
      if (els.hideSold.checked && SF.isSold(p.id)) return false;
      if (q && (p.name + " " + p.category + " " + p.condition).toLowerCase().indexOf(q) === -1) return false;
      if (price) {
        var parts = price.split("-"), lo = +parts[0], hi = +parts[1];
        if (p.price < lo || p.price > hi) return false;
      }
      return true;
    });
    var s = els.sort.value;
    if (s === "low") list.sort(function (a, b) { return a.price - b.price; });
    else if (s === "high") list.sort(function (a, b) { return b.price - a.price; });
    else list.sort(function (a, b) { return b.id - a.id; });
    return list;
  }

  function card(p) {
    var inBag = SF.has("bag", p.id), saved = SF.has("saved", p.id), sold = SF.isSold(p.id);
    return '<li class="product' + (sold ? ' is-sold' : '') + '" data-id="' + p.id + '">' +
      '<button type="button" class="product-open" data-open="' + p.id + '" aria-label="View ' + p.name + ', ' + SF.money(p.price) + (sold ? ', sold' : '') + '">' +
        '<span class="garment" style="--tint:' + p.tint + '">' + garmentHTML(p) + stickers(p) + '</span>' +
        '<span class="product-name">' + p.name + '</span>' +
        '<span class="product-meta"><span class="dot ' + dotClass(p.condition) + '"></span>' + p.condition + ' · ' + (p.size === "Free" ? "One size" : "Size " + p.size) + '</span>' +
      '</button>' +
      '<div class="product-actions">' +
        (sold ? '<button type="button" class="btn btn-small" disabled>Sold</button>' :
          '<button type="button" class="btn btn-small' + (inBag ? " btn-ghost" : "") + '" data-bag="' + p.id + '">' + (inBag ? "In your bag" : "Add to bag") + '</button>') +
        '<button type="button" class="heart" data-save="' + p.id + '" aria-pressed="' + saved + '" aria-label="' + (saved ? "Remove " : "Save ") + p.name + (saved ? " from saved" : " for later") + '">' + heartIcon() + '</button>' +
      '</div></li>';
  }

  function stickers(p) {
    var sold = SF.isSold(p.id);
    return '<span class="price">' + SF.money(p.price) + '</span>' +
      (sold ? '<span class="sold-sticker"><span>Sold</span></span>' : '<span class="one-of-one">1 of 1</span>');
  }

  function dotClass(c) { return c === "Like new" ? "dot-new" : c === "Good" ? "dot-good" : "dot-loved"; }

  function render() {
    var list = filtered();
    els.grid.innerHTML = list.map(card).join("");
    els.grid.hidden = !list.length;
    els.empty.hidden = !!list.length;
    els.count.textContent = list.length + (list.length === 1 ? " piece" : " pieces");
  }

  function resetAll() {
    els.q.value = ""; els.size.value = ""; els.price.value = ""; els.sort.value = "new"; els.hideSold.checked = false;
    state.category = "All";
    syncChips(); render();
  }

  function syncChips() {
    els.chips.querySelectorAll(".chip").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === state.category));
    });
  }

  els.chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    state.category = b.getAttribute("data-cat"); syncChips(); render();
  });
  [els.q, els.size, els.price, els.sort, els.hideSold].forEach(function (el) {
    el.addEventListener(el === els.q ? "input" : "change", render);
  });
  els.reset.forEach(function (b) { b.addEventListener("click", resetAll); });
  document.getElementById("filters").addEventListener("submit", function (e) { e.preventDefault(); });

  /* Detail popup */
  function openDetail(id, opener) {
    var p = SF.product(id); if (!p) return;
    lastOpener = opener;
    els.body.innerHTML = detailHTML(p);
    if (typeof els.dialog.showModal === "function") els.dialog.showModal(); else els.dialog.setAttribute("open", "");
    els.dialog.querySelector(".detail-close").focus();
  }
  function detailHTML(p) {
    var inBag = SF.has("bag", p.id), saved = SF.has("saved", p.id), sold = SF.isSold(p.id);
    return '<div class="detail-grid">' +
      '<div class="detail-img' + (sold ? ' is-sold' : '') + '" style="--tint:' + p.tint + '"><span class="garment">' + garmentHTML(p) + (sold ? '<span class="sold-sticker"><span>Sold</span></span>' : '<span class="one-of-one">1 of 1</span>') + '</span></div>' +
      '<div class="detail-body" data-pid="' + p.id + '">' +
        '<button type="button" class="detail-close" aria-label="Close">×</button>' +
        '<h2 id="detail-title">' + p.name + '</h2>' +
        '<p><span class="price price-inline">' + SF.money(p.price) + '</span></p>' +
        '<p>' + p.note + '</p>' +
        '<dl><dt>Condition</dt><dd><span class="dot ' + dotClass(p.condition) + '"></span> ' + p.condition + '</dd>' +
        '<dt>Size</dt><dd>' + (p.size === "Free" ? "One size" : p.size) + '</dd>' +
        '<dt>Measures</dt><dd>' + p.measure + '</dd>' +
        '<dt>Category</dt><dd>' + (catLabel[p.category] || p.category) + '</dd></dl>' +
        '<div class="detail-actions">' +
          (sold ? '<button type="button" class="btn" disabled>Sold</button>' : '<button type="button" class="btn" data-bag="' + p.id + '">' + (inBag ? "Remove from bag" : "Add to bag") + '</button>') +
          '<button type="button" class="btn btn-ghost" data-save="' + p.id + '">' + (saved ? "Saved" : "Save for later") + '</button>' +
        '</div></div></div>';
  }
  function closeDetail() {
    if (typeof els.dialog.close === "function") els.dialog.close(); else els.dialog.removeAttribute("open");
  }
  els.dialog.addEventListener("close", function () { if (lastOpener && document.contains(lastOpener)) lastOpener.focus(); });
  els.dialog.addEventListener("click", function (e) {
    if (e.target === els.dialog || e.target.closest(".detail-close")) closeDetail();
  });

  /* Actions, shared by cards and popup */
  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    if (open) { openDetail(+open.getAttribute("data-open"), open); return; }
    var bag = e.target.closest("[data-bag]");
    if (bag) { SF.toggle("bag", +bag.getAttribute("data-bag")); return; }
    var save = e.target.closest("[data-save]");
    if (save) { SF.toggle("saved", +save.getAttribute("data-save")); }
  });

  document.addEventListener("sf:change", function () {
    var scroll = window.scrollY, active = document.activeElement, sel = null;
    if (active && els.grid.contains(active)) {
      ["data-bag", "data-save", "data-open"].forEach(function (a) {
        if (active.hasAttribute(a)) sel = "[" + a + '="' + active.getAttribute(a) + '"]';
      });
    }
    render();
    window.scrollTo(0, scroll);
    if (sel) { var again = els.grid.querySelector(sel); if (again) again.focus(); }
    if (els.dialog.open) {
      var id = SF.product(+(els.body.querySelector("[data-pid]") || {getAttribute: function () {}}).getAttribute("data-pid"));
      if (id) {
        var focused = document.activeElement && document.activeElement.getAttribute("data-bag") ? "bag" : (document.activeElement && document.activeElement.getAttribute("data-save") ? "save" : "");
        els.body.innerHTML = detailHTML(id);
        var target = els.body.querySelector(focused === "bag" ? "[data-bag]" : focused === "save" ? "[data-save]" : ".detail-close");
        if (target) target.focus();
      }
    }
  });

  render();
})();
