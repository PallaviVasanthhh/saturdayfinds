/* Order confirmation and the list of demo orders kept in this browser. */
(function () {
  var confirmEl = document.getElementById("confirmation");
  var listEl = document.getElementById("order-list");
  var emptyEl = document.getElementById("orders-empty");
  var id = new URLSearchParams(location.search).get("id");

  function fmtDate(iso) {
    try { return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
    catch (e) { return ""; }
  }

  function next(o) {
    if (o.method === "Pay at the shop") return "Pay when you collect your order at the shop. Quote this number at the counter.";
    if (o.how === "delivery") return "In a real shop we'd confirm delivery to " + o.city + " by phone. Quote this number if you get in touch.";
    return "Show this number at the shop to pick up your order.";
  }

  function card(o) {
    return '<li class="order-card"><h3>' + o.id + '</h3>' +
      '<p class="muted">' + fmtDate(o.date) + ' · ' + o.method + '</p>' +
      '<p>' + o.items.map(function (i) { return i.name; }).join(", ") + '</p>' +
      '<p><strong>' + SF.money(o.total) + '</strong></p></li>';
  }

  var orders = SF.orders();
  var current = orders.filter(function (o) { return o.id === id; })[0];

  if (current) {
    confirmEl.hidden = false;
    confirmEl.querySelector("[data-id]").textContent = current.id;
    confirmEl.querySelector("[data-name]").textContent = current.name;
    confirmEl.querySelector("[data-items]").textContent = current.items.map(function (i) { return i.name; }).join(", ");
    confirmEl.querySelector("[data-total]").textContent = SF.money(current.total);
    confirmEl.querySelector("[data-method]").textContent = current.method;
    confirmEl.querySelector("[data-next]").textContent = next(current);
    document.title = "Order " + current.id + " | SaturdayFinds";
    confirmEl.setAttribute("tabindex", "-1");
    confirmEl.focus();
  } else if (id) {
    document.getElementById("not-found").hidden = false;
  }

  var past = orders.filter(function (o) { return !current || o.id !== current.id; });
  listEl.innerHTML = past.map(card).join("");
  emptyEl.hidden = orders.length > 0;
  document.getElementById("past-heading").hidden = past.length === 0;
})();
