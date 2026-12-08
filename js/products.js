/* Sample stock. Replace with the shop's real pieces.
   Photos are free-licence images from Unsplash; see credits.html. */
window.PRODUCTS = [
  { id: 1, name: "Dark denim jacket with cord collar", category: "Denim", type: "jacket", size: "M", price: 1400, condition: "Good", image: "images/denim-jacket.jpg", tint: "#898a8e", measure: "Chest 108 cm, length 60 cm", note: "Dark rinse denim with a corduroy collar and two chest pockets." },
  { id: 2, name: "Washed blue denim jacket", category: "Denim", type: "jacket", size: "L", price: 1200, condition: "Well loved", image: "images/washed-jacket.jpg", tint: "#dfdfdf", measure: "Chest 116 cm, length 62 cm", note: "Soft, faded denim with a fleece collar." },
  { id: 3, name: "Brown knit jumper", category: "Tops", type: "sweater", size: "M", price: 950, condition: "Like new", image: "images/brown-sweater.jpg", tint: "#beafaa", measure: "Chest 110 cm, length 62 cm", note: "Chunky knit with a relaxed fit and gathered sleeves." },
  { id: 4, name: "Black sleeveless top", category: "Tops", type: "shirt", size: "S", price: 450, condition: "Good", image: "images/black-top.jpg", tint: "#d2d2d3", measure: "Bust 88 cm, length 58 cm", note: "A plain black top that goes with almost anything." },
  { id: 5, name: "Black check flannel shirt", category: "Tops", type: "shirt", size: "L", price: 700, condition: "Good", image: "images/checked-shirt.jpg", tint: "#8d8c8d", measure: "Chest 114 cm, length 74 cm", note: "Thick flannel with two chest pockets and snap buttons." },
  { id: 6, name: "White lace and tulle dress", category: "Dresses", type: "dress", size: "S", price: 1800, condition: "Like new", image: "images/lace-dress.jpg", tint: "#c0b8b3", measure: "Bust 86 cm, length 120 cm", note: "Lace bodice with a layered tulle skirt." },
  { id: 7, name: "Crochet granny-square cardigan", category: "Outerwear", type: "jacket", size: "M", price: 1300, condition: "Good", image: "images/crochet-jacket.jpg", tint: "#dfd6cf", measure: "Chest 112 cm, length 70 cm", note: "Hand-crocheted squares in rust, cream and mustard." },
  { id: 8, name: "Woven tan leather bag", category: "Bags", type: "bag", size: "Free", price: 2200, condition: "Good", image: "images/brown-handbag.jpg", tint: "#ddd0cc", measure: "40 x 30 cm", note: "Basket-weave leather with a gold chain handle." },
  { id: 9, name: "Red top-handle bag", category: "Bags", type: "bag", size: "Free", price: 1900, condition: "Like new", image: "images/red-handbag.jpg", tint: "#d8beb5", measure: "25 x 20 cm", note: "Structured red leather with a metal clasp." },
  { id: 10, name: "Beige eco tote", category: "Bags", type: "bag", size: "Free", price: 350, condition: "Good", image: "images/eco-bag.jpg", tint: "#d7d4d0", measure: "36 x 38 cm", note: "Light, sturdy and good for everyday errands." },
  { id: 11, name: "Tan crossbody bag", category: "Bags", type: "bag", size: "Free", price: 1100, condition: "Good", image: "images/sling-bag.jpg", tint: "#ebe3e1", measure: "24 x 17 cm", note: "Flap closure and a long adjustable strap." },
  { id: 12, name: "Striped fringe scarf", category: "Bags", type: "scarf", size: "Free", price: 500, condition: "Like new", image: "images/striped-scarf.jpg", tint: "#9d9699", measure: "180 x 40 cm", note: "Wide scarf in red, grey and navy stripes with long fringe." },
  { id: 13, name: "Black tote bag", category: "Bags", type: "bag", size: "Free", price: 400, condition: "Good", image: "images/tote-black.jpg", tint: "#b7aa9f", measure: "38 x 42 cm", note: "Long handles and a simple line print." }
];

/* Draws a simple garment so the shop works without photos. */
(function () {
  var shapes = {
    shirt: 'M60 74 L100 66 L140 74 L172 100 L152 122 L140 110 L140 206 H60 V110 L48 122 L28 100 Z',
    sweater: 'M60 74 L100 66 L140 74 L178 154 L156 162 L140 122 L140 206 H60 V122 L44 162 L22 154 Z',
    jacket: 'M58 74 L100 66 L142 74 L176 150 L154 158 L142 118 L142 200 H58 V118 L46 158 L24 150 Z',
    coat: 'M58 74 L100 66 L142 74 L176 164 L154 172 L144 130 L148 218 H52 L56 130 L46 172 L24 164 Z',
    dress: 'M74 72 L100 66 L126 72 L132 112 L162 216 H38 L68 112 Z',
    jeans: 'M64 72 H136 L144 216 H108 L100 122 L92 216 H56 Z',
    skirt: 'M64 72 H136 L160 192 H40 Z',
    dungarees: 'M76 66 H124 V108 H140 L148 216 H108 L100 144 L92 216 H52 L60 108 H76 Z',
    bag: 'M48 108 H152 L160 208 H40 Z',
    scarf: 'M38 84 C78 62 122 110 162 88 L166 122 C124 144 82 98 42 120 Z M104 118 L132 204 L108 200 L92 122 Z'
  };
  var uid = 0;

  function garmentSVG(p) {
    var id = "g" + (++uid), s = shapes[p.type] || shapes.shirt, pat = "";
    var stroke = 'stroke="#1d2a24" stroke-opacity=".55" stroke-width="2" stroke-linejoin="round"';
    var hanger = (p.type === "bag" || p.type === "scarf") ? "" :
      '<path d="M100 44 V34 C100 22 114 22 114 31" fill="none" ' + stroke + '/><path d="M100 44 L36 68 H164 Z" fill="none" ' + stroke + '/>';
    if (p.pattern === "stripe") {
      for (var y = 70; y < 216; y += 12) pat += '<rect x="0" y="' + y + '" width="200" height="4" fill="#28463a" fill-opacity=".45"/>';
    } else if (p.pattern === "dots") {
      for (var r = 0; r < 12; r++) for (var c = 0; c < 9; c++) pat += '<circle cx="' + (24 + c * 19 + (r % 2) * 9) + '" cy="' + (76 + r * 12) + '" r="2.6" fill="#fbf6e8" fill-opacity=".8"/>';
    }
    var extra = "";
    if (p.type === "jacket" || p.type === "coat") extra = '<path d="M100 66 V204" fill="none" ' + stroke + '/>';
    if (p.type === "jeans") extra = '<path d="M64 88 H136 M100 88 V122" fill="none" ' + stroke + '/>';
    if (p.type === "bag") extra = '<path d="M72 108 C72 62 128 62 128 108" fill="none" ' + stroke + ' stroke-width="4"/>';
    if (p.type === "shirt" || p.type === "sweater") extra = '<path d="M84 69 Q100 88 116 69" fill="none" ' + stroke + '/>';
    return '<svg viewBox="0 0 200 240" role="img" aria-label="' + p.name + '" focusable="false">' +
      '<defs><clipPath id="' + id + '"><path d="' + s + '"/></clipPath></defs>' + hanger +
      '<path d="' + s + '" fill="' + p.color + '" ' + stroke + '/>' +
      '<g clip-path="url(#' + id + ')">' + pat + '</g>' + extra + '</svg>';
  }

  window.garmentHTML = function (p) {
    if (p.image) return '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">';
    return garmentSVG(p);
  };
})();
