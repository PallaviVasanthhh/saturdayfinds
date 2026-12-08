/* Bag page: bag list, saved list and a demo "reserve" step. Nothing is sent anywhere. */
(function () {
  var bagEl = document.getElementById("bag-lines");
  var savedEl = document.getElementById("saved-lines");
  var summary = document.getElementById("bag-summary");
  var totalEl = document.getElementById("bag-total");
  var bagEmpty = document.getElementById("bag-empty");
  var savedEmpty = document.getElementById("saved-empty");
  var done = document.getElementById("reserved");
  var reserveBtn = document.getElementById("reserve");

  function line(p, kind) {
    var actions = kind === "bag"
      ? '<button type="button" class="linkbtn" data-remove-bag="' + p.id + '">Remove</button>' +
        '<button type="button" class="linkbtn" data-to-saved="' + p.id + '">Save for later</button>'
      : '<button type="button" class="btn btn-small" data-to-bag="' + p.id + '">Move to bag</button>' +
        '<button type="button" class="linkbtn" data-remove-saved="' + p.id + '">Remove</button>';
    return '<li class="line"><span class="garment" style="--tint:' + p.tint + '">' + garmentHTML(p) + '</span>' +
      '<div><h3>' + p.name + '</h3>' +
      '<p class="muted">' + p.condition + ' · ' + (p.size === "Free" ? "One size" : "Size " + p.size) + '</p>' +
      '<p><strong>' + SF.money(p.price) + '</strong></p>' +
      '<div class="line-actions">' + actions + '</div></div></li>';
  }

  function items(name) {
    return SF.list(name).map(SF.product).filter(Boolean);
  }

  function render() {
    var bag = items("bag"), saved = items("saved");
    bagEl.innerHTML = bag.map(function (p) { return line(p, "bag"); }).join("");
    savedEl.innerHTML = saved.map(function (p) { return line(p, "saved"); }).join("");
    bagEmpty.hidden = bag.length > 0 || !done.hidden;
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

  reserveBtn.addEventListener("click", function () {
    var bag = items("bag"); if (!bag.length) return;
    var code = "SF-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    var u = SF.user();
    done.querySelector("[data-code]").textContent = code;
    done.querySelector("[data-who]").textContent = u ? u.name : "you";
    done.querySelector("[data-list]").textContent = bag.map(function (p) { return p.name; }).join(", ");
    done.hidden = false;
    SF.clear("bag");
    done.setAttribute("tabindex", "-1");
    done.focus();
  });

  document.addEventListener("sf:change", render);
  render();
})();
