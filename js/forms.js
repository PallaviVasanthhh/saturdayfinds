/* Login, contact and sell/donate forms. All client side: nothing is sent or stored on a server. */
(function () {
  var wire = SFForm.wire;

  function showNotice(form, title, text) {
    var box = form.querySelector(".notice");
    box.querySelector("strong").textContent = title;
    box.querySelector("span").textContent = text;
    box.hidden = false;
    box.setAttribute("tabindex", "-1");
    box.focus();
  }

  var login = document.getElementById("login-form");
  if (login) wire(login, function (form) {
    var email = form.elements.email.value.trim();
    var raw = email.split("@")[0].replace(/[._-]+/g, " ").trim();
    var name = raw.replace(/\b\w/g, function (c) { return c.toUpperCase(); }) || "Friend";
    SF.login({ name: name, email: email });
    var next = new URLSearchParams(location.search).get("next");
    location.href = next && /^[a-z]+\.html$/.test(next) ? next : "shop.html";
  });

  var contact = document.getElementById("contact-form");
  if (contact) wire(contact, function (form) {
    var name = form.elements.name.value.trim();
    showNotice(form, "Thanks, " + name + ".", "This is a demo form, so nothing was sent. Once the shop's email is added, replies will go to " + form.elements.email.value.trim() + ".");
    form.reset();
  });

  var sell = document.getElementById("sell-form");
  if (sell) wire(sell, function (form) {
    var how = form.querySelector("input[name='how']:checked").value;
    showNotice(form, "Thanks, " + form.elements.name.value.trim() + ".", "This is a demo form, so nothing was sent. We would reach out about " + how + " once it's connected to the shop's email.");
    form.reset();
  });

  var user = window.SF && SF.user();
  if (user) {
    document.querySelectorAll("[data-prefill='name']").forEach(function (i) { i.value = user.name; });
    document.querySelectorAll("[data-prefill='email']").forEach(function (i) { i.value = user.email; });
  }
})();
