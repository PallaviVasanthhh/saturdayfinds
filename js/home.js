/* Home page: the four pieces hanging on the rail. */
(function () {
  var rail = document.getElementById("rail");
  var picks = [13, 4, 1, 7].map(SF.product).filter(Boolean);
  rail.innerHTML = picks.map(function (p) {
    return '<a class="rail-item" href="shop.html" aria-label="' + p.name + ', ' + SF.money(p.price) + '">' +
      '<figure><span class="garment">' + garmentHTML(p) + '</span><span class="price">' + SF.money(p.price) + '</span></figure></a>';
  }).join("");
})();
