/* Home page: four pieces stuck on the hero. */
(function () {
  var box = document.getElementById("collage");
  var picks = [13, 4, 1, 7].map(SF.product).filter(Boolean);
  box.innerHTML = picks.map(function (p) {
    return '<a class="collage-item" href="shop.html" aria-label="' + p.name + ', ' + SF.money(p.price) + '">' +
      '<span class="garment" style="--tint:' + p.tint + '">' + garmentHTML(p) +
      '<span class="price">' + SF.money(p.price) + '</span><span class="one-of-one">1 of 1</span></span></a>';
  }).join("");
})();
