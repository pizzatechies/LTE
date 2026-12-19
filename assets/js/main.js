/* Leadership & Team Essentials Limited — site interactions (no dependencies) */
(function () {
  "use strict";

  var CONTACT_EMAIL = "info@leadershipandteamessentials.co.ke";
  var WHATSAPP_NUMBER = "254722295386";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    if (!header || !toggle) return;
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) {
        setNav(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (header.classList.contains("nav-open") && !header.contains(e.target)) setNav(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setNav(false);
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Hero word rotator ---------- */
  var words = document.querySelectorAll(".rotator__word");
  if (words.length > 1) {
    var current = 0;
    words[0].classList.add("is-active");
    if (!reduceMotion) {
      setInterval(function () {
        words[current].classList.remove("is-active");
        current = (current + 1) % words.length;
        words[current].classList.add("is-active");
      }, 2600);
    }
  }

  /* ---------- Generic filter (services + blog) ---------- */
  function setupFilter(root) {
    var chips = root.querySelectorAll("[data-filter]");
    var items = document.querySelectorAll(root.getAttribute("data-filter-target"));
    var search = root.querySelector("input[type='search']");
    var empty = document.querySelector(root.getAttribute("data-filter-empty") || "#__none");
    var active = "all";

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      items.forEach(function (item) {
        var cats = (item.getAttribute("data-cat") || "").split(" ");
        var text = item.textContent.toLowerCase();
        var ok = (active === "all" || cats.indexOf(active) !== -1) && (!q || text.indexOf(q) !== -1);
        item.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.classList.toggle("is-visible", shown === 0);
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        active = chip.getAttribute("data-filter");
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
  }
  document.querySelectorAll("[data-filter-target]").forEach(setupFilter);

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var topicSelect = form.querySelector("#topic");
    var params = new URLSearchParams(window.location.search);
    var preset = params.get("topic") || params.get("service");
    if (preset && topicSelect) {
      var match = topicSelect.querySelector("option[value='" + preset.replace(/[^a-z0-9-]/gi, "") + "']");
      if (match) topicSelect.value = match.value;
    }

    function fieldValue(name) {
      var el = form.elements[name];
      return el ? el.value.trim() : "";
    }

    function validate() {
      var ok = true;
      ["name", "email", "message"].forEach(function (name) {
        var el = form.elements[name];
        var wrap = el.closest(".field");
        var valid = el.value.trim() !== "" && (name !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        wrap.classList.toggle("has-error", !valid);
        el.setAttribute("aria-invalid", String(!valid));
        if (!valid && ok) { el.focus(); ok = false; }
      });
      return ok;
    }

    function buildMessage() {
      var topicLabel = topicSelect ? topicSelect.options[topicSelect.selectedIndex].text : "Enquiry";
      var lines = [
        "Name: " + fieldValue("name"),
        "Email: " + fieldValue("email"),
        fieldValue("phone") ? "Phone: " + fieldValue("phone") : "",
        fieldValue("organisation") ? "Organisation: " + fieldValue("organisation") : "",
        "Interested in: " + topicLabel,
        "",
        fieldValue("message")
      ].filter(function (l, i) { return l !== "" || i === 5; });
      return { subject: topicLabel + " — " + fieldValue("name"), body: lines.join("\n") };
    }

    var status = document.getElementById("form-status");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      var msg = buildMessage();
      window.location.href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(msg.subject) +
        "&body=" + encodeURIComponent(msg.body);
      if (status) {
        status.textContent = "Thank you! Your email app should now open with your message ready to send. If it doesn't, email us at " + CONTACT_EMAIL + " or call +254 722 295 386.";
        status.classList.add("is-visible");
      }
    });

    var waBtn = document.getElementById("send-whatsapp");
    if (waBtn) {
      waBtn.addEventListener("click", function () {
        if (!validate()) return;
        var msg = buildMessage();
        window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg.body), "_blank", "noopener");
      });
    }

    form.addEventListener("input", function (e) {
      var wrap = e.target.closest(".field");
      if (wrap && wrap.classList.contains("has-error") && e.target.value.trim() !== "") {
        wrap.classList.remove("has-error");
        e.target.setAttribute("aria-invalid", "false");
      }
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
