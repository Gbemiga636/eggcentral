(function () {
  "use strict";

  var WA_NUMBER = "2349131717170";
  var GENERAL_MSG =
    "Hello Egg Central, I’d like to order fresh eggs. Please send me the available options and delivery details.";

  function waUrl(message) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function initAos() {
    if (!window.AOS) return;
    window.AOS.init({
      duration: 800,
      once: true,
      offset: 80,
      easing: "ease-out-cubic",
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  }

  function hideLoader() {
    var loader = document.getElementById("page-loader");
    document.body.classList.remove("is-loading");
    if (loader) {
      loader.classList.add("is-done");
      setTimeout(function () {
        if (loader.parentNode) loader.remove();
      }, 700);
    }
    requestAnimationFrame(function () {
      initAos();
    });
  }

  function startTypewriter() {
    var typeEl = document.getElementById("typewriter");
    if (!typeEl) return;

    var phrases = [
      "From 1 crate for homes.",
      "From 10 crates for wholesale.",
      "Delivered straight to you."
    ];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typeEl.textContent = phrases[0];
      return;
    }

    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function tick() {
      var current = phrases[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        typeEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }
        setTimeout(tick, 58);
        return;
      }

      charIndex -= 1;
      typeEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 220);
        return;
      }
      setTimeout(tick, 30);
    }

    typeEl.textContent = "";
    tick();
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hideLoader();
  } else {
    setTimeout(hideLoader, 2800);
  }

  startTypewriter();

  function openWhatsApp(message) {
    var url = waUrl(message);
    var win = window.open(url, "_blank");
    if (!win) window.location.href = url;
  }

  function sizeMessage(size) {
    return (
      "Hello Egg Central, I’d like to order " +
      size +
      " eggs. Please confirm availability and delivery details."
    );
  }

  /* Hero slideshow */
  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".hero-dot");
  var slideIndex = 0;
  var slideTimer;

  function showSlide(n) {
    if (!slides.length) return;
    slideIndex = (n + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === slideIndex);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === slideIndex);
    });
  }

  function startSlideshow() {
    stopSlideshow();
    slideTimer = setInterval(function () {
      showSlide(slideIndex + 1);
    }, 4500);
  }

  function stopSlideshow() {
    if (slideTimer) clearInterval(slideTimer);
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      showSlide(parseInt(dot.getAttribute("data-i"), 10) || 0);
      startSlideshow();
    });
  });
  startSlideshow();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    stopSlideshow();
  }

  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");

  function closeMenu() {
    document.body.classList.remove("menu-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 900) closeMenu();
  });

  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  // WhatsApp order CTAs now scroll to the form first.
  document.querySelectorAll("[data-wa='general']").forEach(function (el) {
    el.setAttribute("href", "#order-form");
  });

  document.querySelectorAll("[data-wa='delivery']").forEach(function (el) {
    el.setAttribute(
      "href",
      waUrl(
        "Hello Egg Central, I’d like to check if you deliver to my area. Please confirm delivery coverage."
      )
    );
  });

  var sizeInput = document.getElementById("eggSize");
  var sizePills = document.querySelectorAll("[data-size-value]");
  var priceCards = document.querySelectorAll(".price-card");

  function setEggSize(size, scrollToForm) {
    if (!size) return;
    if (sizeInput) sizeInput.value = size;
    sizePills.forEach(function (btn) {
      var on = btn.getAttribute("data-size-value") === size;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    priceCards.forEach(function (card) {
      card.classList.toggle("is-selected", card.getAttribute("data-size") === size);
    });
    var field = sizeInput && sizeInput.closest(".field");
    if (field) {
      field.classList.remove("is-invalid");
      var err = field.querySelector(".field-error");
      if (err) err.textContent = "";
    }
    if (scrollToForm) {
      var form = document.getElementById("order");
      if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.querySelectorAll("[data-select-size]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setEggSize(btn.getAttribute("data-select-size"), true);
    });
  });

  priceCards.forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("[data-wa='size'], .price-order")) return;
      setEggSize(card.getAttribute("data-size"), true);
    });
  });

  sizePills.forEach(function (btn) {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", function () {
      setEggSize(btn.getAttribute("data-size-value"), false);
    });
  });

  // Size buttons/links should pre-select size and bring user to the form.
  document.querySelectorAll("[data-wa='size']").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var size = el.getAttribute("data-size") || el.getAttribute("data-select-size");
      setEggSize(size, true);
    });
  });

  var typeInput = document.getElementById("customerType");
  var bizFields = document.getElementById("biz-fields");
  var typeBtns = document.querySelectorAll(".order-type [data-type]");
  var cratesInput = document.getElementById("crates");
  var cratesHint = document.getElementById("crates-hint");
  var jumboPill = document.querySelector('[data-size-value="Jumbo"]');

  function crateMinimum(type) {
    return type === "Business" ? 10 : 1;
  }

  function applyCrateRules(type) {
    var min = crateMinimum(type);
    if (cratesInput) {
      cratesInput.min = String(min);
      cratesInput.placeholder = min === 10 ? "10 or more" : "1 or more";
      var current = Number(cratesInput.value);
      if (cratesInput.value && Number.isFinite(current) && current < min) {
        cratesInput.value = String(min);
      }
    }
    if (cratesHint) {
      cratesHint.textContent =
        type === "Business"
          ? "Wholesale orders start from 10 crates."
          : "Homes can order from 1 crate. Switch to wholesale for 10 crates or more.";
    }
    if (jumboPill) {
      jumboPill.classList.toggle("is-hidden", type === "Business");
    }
    if (type === "Business" && sizeInput && sizeInput.value === "Jumbo") {
      setEggSize("Large", false);
    }
    formEl && formEl.classList.toggle("is-wholesale", type === "Business");
  }

  function setCustomerType(type) {
    if (typeInput) typeInput.value = type;
    typeBtns.forEach(function (btn) {
      var on = btn.getAttribute("data-type") === type;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (bizFields) bizFields.classList.toggle("is-hidden", type !== "Business");
    applyCrateRules(type);
    clearError("crates");
  }

  typeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setCustomerType(btn.getAttribute("data-type"));
    });
  });

  document.querySelectorAll("[data-order-type]").forEach(function (el) {
    el.addEventListener("click", function () {
      setCustomerType(el.getAttribute("data-order-type"));
    });
  });

  var floatBtn = document.getElementById("wa-float");
  var formEl = document.getElementById("order-form");
  if (floatBtn && formEl && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          floatBtn.classList.toggle("is-away", entry.isIntersecting);
        });
      },
      { threshold: 0.28 }
    );
    io.observe(formEl);
  }

  var faqs = document.querySelectorAll(".faq-list details");
  faqs.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqs.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  function digits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function isValidPhone(value) {
    var d = digits(value);
    if (d.indexOf("234") === 0 && d.length === 13) return true;
    if (d.charAt(0) === "0" && d.length === 11) return true;
    if (d.length === 10 && /^[789]/.test(d)) return true;
    return false;
  }

  function showError(id, message) {
    var input = document.getElementById(id);
    if (!input) return;
    var field = input.closest(".field") || input.parentElement;
    field.classList.add("is-invalid");
    var err = document.querySelector('[data-error-for="' + id + '"]');
    if (err) err.textContent = message;
  }

  function clearError(id) {
    var input = document.getElementById(id);
    if (!input) return;
    var field = input.closest(".field") || input.parentElement;
    field.classList.remove("is-invalid");
    var err = document.querySelector('[data-error-for="' + id + '"]');
    if (err) err.textContent = "";
  }

  ["fullName", "whatsapp", "area", "eggSize", "crates"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", function () {
      clearError(id);
    });
    el.addEventListener("change", function () {
      clearError(id);
    });
  });

  function validate() {
    var ok = true;
    var name = (document.getElementById("fullName").value || "").trim();
    var phone = (document.getElementById("whatsapp").value || "").trim();
    var area = document.getElementById("area").value;
    var size = document.getElementById("eggSize").value;
    var cratesRaw = document.getElementById("crates").value;
    var crates = Number(cratesRaw);

    if (!name) {
      showError("fullName", "Please enter your name.");
      ok = false;
    }
    if (!phone) {
      showError("whatsapp", "Please enter your WhatsApp number.");
      ok = false;
    } else if (!isValidPhone(phone)) {
      showError("whatsapp", "Enter a valid WhatsApp number.");
      ok = false;
    }
    if (!area) {
      showError("area", "Please select your area.");
      ok = false;
    }
    if (!size) {
      showError("eggSize", "Please choose an egg size.");
      ok = false;
    }
    if (!cratesRaw || !Number.isFinite(crates) || crates <= 0 || !Number.isInteger(crates)) {
      showError("crates", "Enter a valid number of crates.");
      ok = false;
    } else {
      var type = (document.getElementById("customerType") && document.getElementById("customerType").value) || "Home";
      var min = crateMinimum(type);
      if (crates < min) {
        showError(
          "crates",
          type === "Business"
            ? "Wholesale orders start from 10 crates."
            : "Homes can order from 1 crate."
        );
        ok = false;
      }
    }

    return ok;
  }

  function line(label, value) {
    if (!value) return "";
    return label + ": " + value + "\n";
  }

  function buildMessage(data) {
    var msg =
      "Hello Egg Central 👋\n\n" +
      "I’d like to place an order.\n\n" +
      line("Name", data.name) +
      line("WhatsApp", data.phone) +
      line("Customer Type", data.type === "Business" ? "Wholesale" : "Home / Retail") +
      line("Area", data.area) +
      line("Estate", data.estate) +
      line("Street", data.street) +
      line("House Number", data.house) +
      line("Egg Size", data.size) +
      line("Number of Crates", String(data.crates));

    if (data.type === "Business") {
      msg += line("Business Name", data.biz);
      msg += line("Supply Schedule", data.schedule);
    }

    msg += line("Preferred Day", data.day);
    msg += line("Additional Notes", data.notes);
    msg += "\nPlease confirm my order, total price and delivery fee.";
    return msg;
  }

  if (formEl) {
    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        var first = formEl.querySelector(".is-invalid");
        if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      var data = {
        name: document.getElementById("fullName").value.trim(),
        phone: document.getElementById("whatsapp").value.trim(),
        type: document.getElementById("customerType").value,
        area: document.getElementById("area").value,
        estate: document.getElementById("estate").value.trim(),
        street: document.getElementById("street").value.trim(),
        house: document.getElementById("houseNumber").value.trim(),
        size: document.getElementById("eggSize").value,
        crates: parseInt(document.getElementById("crates").value, 10),
        biz: document.getElementById("businessName").value.trim(),
        schedule: document.getElementById("schedule").value,
        day: document.getElementById("preferredDay").value.trim(),
        notes: document.getElementById("notes").value.trim()
      };

      openWhatsApp(buildMessage(data));
    });
  }
})();
