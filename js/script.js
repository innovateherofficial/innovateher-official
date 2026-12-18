/* =========================================================
   INNOVATEHER — MAIN JAVASCRIPT
   Mobile navigation + working contact forms.

   Note: the Resources tabs, Get Involved tabs and Events filters
   are pure CSS (hidden radio buttons), so they need no JavaScript.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. MOBILE NAVIGATION ---------- */

  var navToggle = document.querySelector(".nav-toggle");
  var siteHeader = document.querySelector(".site-header");

  function closeMenu() {
    if (!siteHeader || !navToggle) return;
    siteHeader.classList.remove("menu-open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && siteHeader) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteHeader.classList.toggle("menu-open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }


  /* ---------- 2. FORMS (sent to Formspree) ---------- */

  document.querySelectorAll("[data-demo-form]").forEach(function (form) {
    var success = form.querySelector(".form-success");
    var button = form.querySelector('button[type="submit"]');

    // Add an error message area if the page doesn't have one
    var error = form.querySelector(".form-error");
    if (!error) {
      error = document.createElement("p");
      error.className = "form-error";
      error.setAttribute("role", "alert");
      error.textContent = "Something went wrong sending your message. Please try again or email innovateheroffcl@gmail.com.";
      form.appendChild(error);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (success) success.classList.remove("show");
      error.classList.remove("show");

      var originalLabel = button ? button.textContent : "";
      if (button) {
        button.disabled = true;
        button.textContent = "Sending…";
      }

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          form.reset();
          if (success) {
            success.setAttribute("role", "status");
            success.classList.add("show");
          }
        })
        .catch(function () {
          error.classList.add("show");
        })
        .then(function () {
          if (button) {
            button.disabled = false;
            button.textContent = originalLabel;
          }
        });
    });
  });

  /* ---------- 3. CHAPTERS: click a state with no chapter yet ---------- */

  var stateTiles = document.querySelectorAll(".state-tile[data-state]");
  var statePanel = document.getElementById("state-panel");
  var statePanelTitle = document.getElementById("state-panel-title");

  if (stateTiles.length && statePanel && statePanelTitle) {
    stateTiles.forEach(function (tile) {
      tile.addEventListener("click", function () {
        stateTiles.forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
        tile.setAttribute("aria-pressed", "true");
        statePanelTitle.textContent = "No chapter in " + tile.getAttribute("data-state") + " yet";
        statePanel.hidden = false;
        statePanel.scrollIntoView({ behavior: "smooth", block: "center" });
        statePanel.focus({ preventScroll: true });
      });
    });
  }


  /* ---------- 4. GET INVOLVED: open the right tab from a link ---------- */
  /* e.g. get-involved.html?tab=chapter opens "Start a chapter" */

  var tabParam = new URLSearchParams(window.location.search).get("tab");
  if (tabParam === "chapter") {
    var chapterRadio = document.getElementById("tab-chapter");
    if (chapterRadio) chapterRadio.checked = true;
  }

});
