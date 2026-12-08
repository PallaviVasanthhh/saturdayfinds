/* Shared form checks. Fields opt in with data-rule="phone|pincode|upi|card|expiry|cvv". */
(function () {
  var messages = {
    name: "Enter your name.",
    email: "Enter an email address like name@example.com.",
    password: "Use at least 4 characters.",
    message: "Write a short message so we know how to help.",
    what: "Tell us what you'd like to hand over.",
    items: "Choose roughly how many pieces.",
    address: "Enter your street address.",
    city: "Enter your city.",
    phone: "Enter a 10 digit mobile number.",
    pincode: "Enter a 6 digit pincode.",
    upi: "Enter a UPI ID like name@bank.",
    card: "Enter a 16 digit card number. For the demo, use 4242 4242 4242 4242.",
    expiry: "Enter a future date as MM/YY.",
    cvv: "Enter the 3 digit code, for example 123."
  };

  function luhn(num) {
    var sum = 0, alt = false;
    for (var i = num.length - 1; i >= 0; i--) {
      var n = +num[i];
      if (alt) { n *= 2; if (n > 9) n -= 9; }
      sum += n; alt = !alt;
    }
    return sum % 10 === 0;
  }

  var rules = {
    phone: function (v) { return /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")); },
    pincode: function (v) { return /^\d{6}$/.test(v); },
    upi: function (v) { return /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(v); },
    card: function (v) { var d = v.replace(/\s/g, ""); return /^\d{16}$/.test(d) && luhn(d); },
    expiry: function (v) {
      var m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v); if (!m) return false;
      var now = new Date(), yy = now.getFullYear() % 100, mm = now.getMonth() + 1;
      var y = +m[2], mo = +m[1];
      return y > yy || (y === yy && mo >= mm);
    },
    cvv: function (v) { return /^\d{3}$/.test(v); }
  };

  function setError(field, text) {
    var wrap = field.closest(".field");
    var err = wrap.querySelector(".error");
    wrap.classList.toggle("invalid", !!text);
    field.setAttribute("aria-invalid", text ? "true" : "false");
    err.textContent = text || "";
  }

  function check(field) {
    if (field.closest("[hidden]")) { setError(field, ""); return true; }
    var value = field.value.trim(), text = "";
    var rule = field.getAttribute("data-rule");
    if (field.required && !value) text = messages[rule || field.name] || "This field is required.";
    else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) text = messages.email;
    else if (field.name === "password" && value.length < 4) text = messages.password;
    else if (rule && value && rules[rule] && !rules[rule](value)) text = messages[rule];
    setError(field, text);
    return !text;
  }

  function wire(form, onValid) {
    var fields = Array.prototype.slice.call(form.querySelectorAll("input[name], select[name], textarea[name]"))
      .filter(function (f) { return f.type !== "radio" && f.type !== "checkbox"; });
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

  window.SFForm = { check: check, wire: wire, setError: setError };
})();
