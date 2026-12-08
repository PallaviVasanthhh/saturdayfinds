/* Shared: mobile menu, bag and saved lists, demo login state. */
(function () {
  var KEYS = { bag: "sf_bag", saved: "sf_saved", user: "sf_user", sold: "sf_sold", orders: "sf_orders" };

  function read(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
  }

  var SF = window.SF = {
    list: function (name) {
      /* Ignore ids that are not in the catalogue any more, and sold pieces in the bag. */
      var l = read(KEYS[name], []);
      if (name === "orders" || !window.PRODUCTS) return l;
      var sold = name === "bag" ? read(KEYS.sold, []) : [];
      return l.filter(function (id) {
        return window.PRODUCTS.some(function (p) { return p.id === id; }) && sold.indexOf(id) === -1;
      });
    },
    has: function (name, id) { return SF.list(name).indexOf(id) !== -1; },
    add: function (name, id) {
      var l = SF.list(name);
      if (l.indexOf(id) === -1) l.push(id);
      write(KEYS[name], l); SF.refresh();
    },
    remove: function (name, id) {
      write(KEYS[name], SF.list(name).filter(function (x) { return x !== id; })); SF.refresh();
    },
    toggle: function (name, id) { SF.has(name, id) ? SF.remove(name, id) : SF.add(name, id); },
    clear: function (name) { write(KEYS[name], []); SF.refresh(); },
    user: function () { return read(KEYS.user, null); },
    login: function (user) { write(KEYS.user, user); SF.refresh(); },
    logout: function () { try { localStorage.removeItem(KEYS.user); } catch (e) {} SF.refresh(); },
    isSold: function (id) { return SF.list("sold").indexOf(id) !== -1; },
    orders: function () { return read(KEYS.orders, []); },
    placeOrder: function (order) {
      var all = SF.orders(); all.unshift(order); write(KEYS.orders, all);
      var sold = SF.list("sold");
      order.items.forEach(function (i) { if (sold.indexOf(i.id) === -1) sold.push(i.id); });
      write(KEYS.sold, sold);
      var bag = SF.list("bag").filter(function (id) { return order.items.every(function (i) { return i.id !== id; }); });
      write(KEYS.bag, bag);
      var saved = SF.list("saved").filter(function (id) { return order.items.every(function (i) { return i.id !== id; }); });
      write(KEYS.saved, saved);
      SF.refresh();
    },
    money: function (n) { return "₹" + n.toLocaleString("en-IN"); },
    product: function (id) {
      return (window.PRODUCTS || []).filter(function (p) { return p.id === id; })[0];
    },
    refresh: function () {
      document.querySelectorAll("[data-count]").forEach(function (el) {
        var n = SF.list(el.getAttribute("data-count")).length;
        el.textContent = n; el.setAttribute("data-count-value", n);
      });
      var u = SF.user();
      var hasOrders = SF.orders().length > 0;
      document.querySelectorAll("[data-when='orders']").forEach(function (el) { el.hidden = !hasOrders; });
      document.querySelectorAll("[data-when='in']").forEach(function (el) { el.hidden = !u; });
      document.querySelectorAll("[data-when='out']").forEach(function (el) { el.hidden = !!u; });
      document.querySelectorAll("[data-user-name]").forEach(function (el) { el.textContent = u ? u.name : ""; });
      document.dispatchEvent(new CustomEvent("sf:change"));
    }
  };

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-links");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (menu.classList.contains("is-open") && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    window.matchMedia("(min-width: 860px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  var logout = document.getElementById("logout");
  if (logout) logout.addEventListener("click", function () { SF.logout(); });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  SF.refresh();
})();
