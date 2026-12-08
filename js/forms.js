/* Login, contact and sell/donate forms. All client side: nothing is sent or stored on a server. */
(function () {
  var messages = {
    name: "Enter your name.",
    email: "Enter an email address like name@example.com.",
    password: "Use at least 4 characters.",
    message: "Write a short message so we know how to help.",
    what: "Tell us what you'd like to hand over.",
    items: "Choose roughly how many pieces."
  };

  function setError(field, text) {
    var wrap = field.closest(".field");
    var err = wrap.querySelector(".error");
    wrap.classList.toggle("invalid", !!text);
    field.setAttribute("aria-invalid", text ? "true" : "false");
    err.textContent = text || "";
  }

  function check(field) {
    var value = field.value.trim(), text = "";
    if (field.required && !value) text = messages[field.name] || "This field is required.";
    else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) text = messages.email;
    else if (field.name === "password" && value.length < 4) text = messages.password;
    setError(field, text);
    return !text;
  }

  function wire(form, onValid) {
    var fields = Array.prototype.slice.call(form.querySelectorAll("input[name], select[name], textarea[name]"))
      .filter(function (f) { return f.type !== "radio"; });
    fields.forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value) check(f); });
      f.addEventListener("input", function () { if (f.closest(".field").classList.contains("invalid")) check(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      fields.forEach(function (f) { if (!check(f) && !firstBad) firstBad = f; });
      if (firstBad) { firstBad.focus(); return; }
      onValid(form);
    });
  }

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
  var prefill = document.querySelectorAll("[data-prefill='name']");
  if (user) prefill.forEach(function (i) { i.value = user.name; });
  var prefillEmail = document.querySelectorAll("[data-prefill='email']");
  if (user) prefillEmail.forEach(function (i) { i.value = user.email; });
})();
