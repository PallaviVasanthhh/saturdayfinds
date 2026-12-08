/* Bag page: bag list and saved list. Checkout happens on checkout.html. */
(function () {
  var bagEl = document.getElementById("bag-lines");
  var savedEl = document.getElementById("saved-lines");
  var summary = document.getElementById("bag-summary");
  var totalEl = document.getElementById("bag-total");
  var bagEmpty = document.getElementById("bag-empty");
  var savedEmpty = document.getElementById("saved-empty");

  function line(p, kind) {
    var sold = SF.isSold(p.id);
    var actions = kind === "bag"
      ? '<button type="button" class="linkbtn" data-remove-bag="' + p.id + '">Remove</button>' +
        '<button type="button" class="linkbtn" data-to-saved="' + p.id + '">Save for later</button>'
      : (sold ? '<span class="muted">Sold</span>' : '<button type="button" class="btn btn-small" data-to-bag="' + p.id + '">Move to bag</button>') +
        '<button type="button" class="linkbtn" data-remove-saved="' + p.id + '">Remove</button>';
    return '<li class="line' + (sold ? ' is-sold' : '') + '"><span class="garment" style="--tint:' + p.tint + '">' + garmentHTML(p) + '</span>' +
      '<div><h3>' + p.name + '</h3>' +
      '<p class="muted">' + p.condition + ' · ' + (p.size === "Free" ? "One size" : "Size " + p.size) + '</p>' +
      '<p><strong>' + SF.money(p.price) + '</strong></p>' +
      '<div class="line-actions">' + actions + '</div></div></li>';
  }

  function items(name) {
    return SF.list(name).map(SF.product).filter(Boolean);
  }

  function render() {
    var bag = items("bag").filter(function (p) { return !SF.isSold(p.id); }), saved = items("saved");
    bagEl.innerHTML = bag.map(function (p) { return line(p, "bag"); }).join("");
    savedEl.innerHTML = saved.map(function (p) { return line(p, "saved"); }).join("");
    bagEmpty.hidden = bag.length > 0;
    summary.hidden = bag.length === 0;
    savedEmpty.hidden = saved.length > 0;
    totalEl.textContent = SF.money(bag.reduce(function (s, p) { return s + p.price; }, 0));
    document.getElementById("bag-count-text").textContent = bag.length + (bag.length === 1 ? " piece" : " pieces");
  }

  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-remove-bag]"))) SF.remove("bag", +t.getAttribute("data-remove-bag"));
    else if ((t = e.target.closest("[data-remove-saved]"))) SF.remove("saved", +t.getAttribute("data-remove-saved"));
    else if ((t = e.target.closest("[data-to-saved]"))) { var a = +t.getAttribute("data-to-saved"); SF.add("saved", a); SF.remove("bag", a); }
    else if ((t = e.target.closest("[data-to-bag]"))) { var b = +t.getAttribute("data-to-bag"); SF.add("bag", b); SF.remove("saved", b); }
  });

  document.addEventListener("sf:change", render);
  render();
})();
