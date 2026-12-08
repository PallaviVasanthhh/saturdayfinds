/* Checkout: a demo. No payment is taken and no card number is stored or sent anywhere. */
(function () {
  var DELIVERY_FEE = 60;
  var form = document.getElementById("checkout-form");
  var wrap = document.getElementById("checkout");
  var empty = document.getElementById("checkout-empty");
  var linesEl = document.getElementById("mini-lines");
  var totalsEl = document.getElementById("totals");
  var addressBlock = document.getElementById("address-block");
  var placeBtn = document.getElementById("place-order");
  var statusEl = document.getElementById("place-status");

  function items() {
    return SF.list("bag").map(SF.product).filter(function (p) { return p && !SF.isSold(p.id); });
  }

  function how() { return form.querySelector("input[name='how']:checked").value; }
  function pay() { return form.querySelector("input[name='pay']:checked").value; }

  function render() {
    var list = items();
    wrap.hidden = list.length === 0;
    empty.hidden = list.length > 0;
    if (!list.length) return;
    linesEl.innerHTML = list.map(function (p) {
      return '<li class="mini-line"><span class="garment" style="--tint:' + p.tint + '">' + garmentHTML(p) + '</span>' +
        '<span>' + p.name + '<br><span class="muted">' + (p.size === "Free" ? "One size" : "Size " + p.size) + '</span></span>' +
        '<strong>' + SF.money(p.price) + '</strong></li>';
    }).join("");
    var sub = list.reduce(function (s, p) { return s + p.price; }, 0);
    var fee = how() === "delivery" ? DELIVERY_FEE : 0;
    totalsEl.innerHTML =
      '<div><span>Pieces (' + list.length + ')</span><span>' + SF.money(sub) + '</span></div>' +
      '<div><span>' + (fee ? "Delivery" : "Pick up at the shop") + '</span><span>' + (fee ? SF.money(fee) : "Free") + '</span></div>' +
      '<div class="grand"><span>Total</span><span>' + SF.money(sub + fee) + '</span></div>';
    return { list: list, sub: sub, fee: fee };
  }

  function syncVisibility() {
    addressBlock.hidden = how() !== "delivery";
    ["upi", "card", "shop"].forEach(function (k) {
      document.getElementById("pay-" + k).hidden = pay() !== k;
    });
    render();
  }

  form.addEventListener("change", function (e) {
    if (e.target.name === "how" || e.target.name === "pay") syncVisibility();
  });

  var cardInput = document.getElementById("card-number");
  cardInput.addEventListener("input", function () {
    var d = cardInput.value.replace(/\D/g, "").slice(0, 16);
    cardInput.value = d.replace(/(.{4})/g, "$1 ").trim();
  });
  var expiry = document.getElementById("card-expiry");
  expiry.addEventListener("input", function () {
    var d = expiry.value.replace(/\D/g, "").slice(0, 4);
    expiry.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  });
  var cvv = document.getElementById("card-cvv");
  cvv.addEventListener("input", function () { cvv.value = cvv.value.replace(/\D/g, "").slice(0, 3); });

  SFForm.wire(form, function () {
    var data = render();
    if (!data || !data.list.length) return;
    placeBtn.disabled = true;
    placeBtn.textContent = "Placing order…";
    statusEl.textContent = "Placing your order.";
    var method = pay() === "upi" ? "UPI" : pay() === "card" ? "Card ending " + cardInput.value.replace(/\D/g, "").slice(-4) : "Pay at the shop";
    var order = {
      id: "SF-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
      date: new Date().toISOString(),
      name: form.elements.name.value.trim(),
      how: how(),
      city: how() === "delivery" ? form.elements.city.value.trim() : "",
      method: method,
      items: data.list.map(function (p) { return { id: p.id, name: p.name, price: p.price }; }),
      subtotal: data.sub, delivery: data.fee, total: data.sub + data.fee
    };
    setTimeout(function () {
      SF.placeOrder(order);
      location.href = "order.html?id=" + order.id;
    }, 900);
  });

  var user = SF.user();
  if (user) {
    form.elements.name.value = user.name;
    form.elements.email.value = user.email;
  }
  syncVisibility();
})();
