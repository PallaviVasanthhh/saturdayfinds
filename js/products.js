/* Sample stock. Replace with the shop's real pieces.
   To use a real photo, add  image: "images/your-photo.jpg"  to an item. */
window.PRODUCTS = [
  { id: 1,  name: "Boxy denim jacket",      category: "Outerwear",  type: "jacket",  size: "M",    price: 1400, condition: "Good",     color: "#5b7fa6", tint: "#dfe6ea", measure: "Chest 112 cm, length 58 cm", note: "Soft from years of washing, with a light fade at the cuffs." },
  { id: 2,  name: "Cream cable-knit jumper", category: "Tops",       type: "sweater", size: "L",    price: 900,  condition: "Like new", color: "#efe6d2", tint: "#e9dfc9", measure: "Chest 116 cm, length 66 cm", note: "Thick wool blend. No pilling." },
  { id: 3,  name: "Mustard corduroy shirt",  category: "Tops",       type: "shirt",   size: "M",    price: 650,  condition: "Good",     color: "#d9a62e", tint: "#efe3c2", measure: "Chest 108 cm, length 72 cm", note: "Worn open over a tee or buttoned up." },
  { id: 4,  name: "Floral midi dress",       category: "Dresses",    type: "dress",   size: "S",    price: 1100, condition: "Good",     color: "#c26a58", tint: "#f0dcd2", pattern: "dots", measure: "Bust 88 cm, length 112 cm", note: "Falls below the knee, with a side zip." },
  { id: 5,  name: "Wide-leg jeans",          category: "Denim",      type: "jeans",   size: "M",    price: 1250, condition: "Good",     color: "#46688f", tint: "#dbe3e8", measure: "Waist 76 cm, inseam 78 cm", note: "High waist, straight wide leg." },
  { id: 6,  name: "Striped linen shirt",     category: "Tops",       type: "shirt",   size: "L",    price: 550,  condition: "Well loved", color: "#f4efe3", tint: "#e4ddc9", pattern: "stripe", measure: "Chest 112 cm, length 74 cm", note: "Thin and cool. A small mark near the hem." },
  { id: 7,  name: "Wool overcoat",           category: "Outerwear",  type: "coat",    size: "XL",   price: 2400, condition: "Like new", color: "#6b5b4b", tint: "#e2d8c8", measure: "Chest 124 cm, length 104 cm", note: "Fully lined, with two deep pockets." },
  { id: 8,  name: "Black slip dress",        category: "Dresses",    type: "dress",   size: "M",    price: 950,  condition: "Like new", color: "#262a2b", tint: "#dcd6c6", measure: "Bust 92 cm, length 108 cm", note: "Satin finish with thin straps." },
  { id: 9,  name: "Canvas tote",             category: "Bags",       type: "bag",     size: "Free", price: 350,  condition: "Good",     color: "#cdb98f", tint: "#ece2c8", measure: "38 x 40 cm", note: "Roomy, with a zip pocket inside." },
  { id: 10, name: "Leather crossbody bag",   category: "Bags",       type: "bag",     size: "Free", price: 1600, condition: "Good",     color: "#7a4a2e", tint: "#e8d9c4", measure: "24 x 17 cm", note: "Adjustable strap. Edges are lightly scuffed." },
  { id: 11, name: "Faded band tee",          category: "Tops",       type: "shirt",   size: "M",    price: 450,  condition: "Well loved", color: "#3c3f45", tint: "#dad6ca", measure: "Chest 106 cm, length 70 cm", note: "Washed grey and very soft." },
  { id: 12, name: "Denim mini skirt",        category: "Denim",      type: "skirt",   size: "S",    price: 800,  condition: "Good",     color: "#6a8db3", tint: "#dde5e8", measure: "Waist 68 cm, length 42 cm", note: "Button front, two back pockets." },
  { id: 13, name: "Green windbreaker",       category: "Outerwear",  type: "jacket",  size: "L",    price: 1000, condition: "Good",     color: "#3f7d52", tint: "#dbe3d0", measure: "Chest 118 cm, length 68 cm", note: "Light and water resistant, with a hood." },
  { id: 14, name: "Printed silk scarf",      category: "Bags",       type: "scarf",   size: "Free", price: 400,  condition: "Like new", color: "#b23a26", tint: "#efdcc6", pattern: "dots", measure: "70 x 70 cm", note: "Wear it round the neck, in your hair or on a bag." },
  { id: 15, name: "Rust maxi dress",         category: "Dresses",    type: "dress",   size: "M",    price: 1350, condition: "Like new", color: "#a8532f", tint: "#ecd9c6", measure: "Bust 94 cm, length 138 cm", note: "Long and flowing, with a tie waist." },
  { id: 16, name: "Denim dungarees",         category: "Denim",      type: "dungarees", size: "M",  price: 1500, condition: "Good",     color: "#4f739b", tint: "#dbe3e8", measure: "Waist 80 cm, inseam 70 cm", note: "Adjustable straps and roomy pockets." }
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
