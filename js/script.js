
/* =========================================================
   INNOVATEHER — MAIN JAVASCRIPT
   Mobile navigation, tabs, event filters, modals and forms.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. MOBILE NAVIGATION ---------- */

  const navToggle = document.querySelector(".nav-toggle");
  const siteHeader = document.querySelector(".site-header");

  if (navToggle && siteHeader) {
    navToggle.addEventListener("click", function () {
      const isOpen = siteHeader.classList.toggle("menu-open");

      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteHeader.classList.remove("menu-open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) {
        siteHeader.classList.remove("menu-open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }


  /* ---------- 2. MODALS ---------- */

  const modalTriggers = document.querySelectorAll("[data-modal-target]");
  const modalOverlays = document.querySelectorAll(".modal-overlay");

  function openModal(trigger) {
    const targetId = trigger.getAttribute("data-modal-target");
    const modal = document.getElementById(targetId);

    if (modal) {
      modal.classList.add("open");
      document.body.style.overflow = "hidden";

      const closeButton = modal.querySelector(".modal-close");
      if (closeButton) closeButton.focus();
    }
  }

  function closeModal(modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";

    const trigger = document.querySelector(
      '[data-modal-target="' + modal.id + '"]'
    );

    if (trigger) trigger.focus();
  }

  modalTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openModal(trigger);
    });

    trigger.addEventListener("keydown", function (event) {
      if (
        (event.key === "Enter" || event.key === " ") &&
        trigger.tagName !== "BUTTON" &&
        trigger.tagName !== "A"
      ) {
        event.preventDefault();
        openModal(trigger);
      }
    });
  });

  modalOverlays.forEach(function (modal) {
    const closeButton = modal.querySelector(".modal-close");

    if (closeButton) {
      closeButton.addEventListener("click", function () {
        closeModal(modal);
      });
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modalOverlays.forEach(function (modal) {
        if (modal.classList.contains("open")) {
          closeModal(modal);
        }
      });
    }
  });


  /* ---------- 3. GET INVOLVED TABS ---------- */

  const involveTabs = document.querySelectorAll(".involve-tab");
  const involvePanels = document.querySelectorAll(".involve-panel");

  involveTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetId = tab.getAttribute("data-tab-target");

      involveTabs.forEach(function (item) {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });

      involvePanels.forEach(function (panel) {
        panel.classList.remove("active");
        panel.hidden = true;
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const targetPanel = document.getElementById(targetId);

      if (targetPanel) {
        targetPanel.classList.add("active");
        targetPanel.hidden = false;
      }
    });
  });


  /* ---------- 4. RESOURCES TABS ---------- */

  const resourceTabs = document.querySelectorAll(".resource-tab");
  const resourcePanels = document.querySelectorAll(".resource-panel");

  resourceTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetId = tab.getAttribute("data-tab-target");

      resourceTabs.forEach(function (item) {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });

      resourcePanels.forEach(function (panel) {
        panel.classList.remove("active");
        panel.hidden = true;
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const targetPanel = document.getElementById(targetId);

      if (targetPanel) {
        targetPanel.classList.add("active");
        targetPanel.hidden = false;
      }
    });
  });


  /* ---------- 5. EVENTS CATEGORY FILTER ---------- */

  const filterTabs = document.querySelectorAll(".filter-tab");
  const eventCards = document.querySelectorAll("[data-event-category]");
  const eventsEmpty = document.getElementById("events-empty");

  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const filter = tab.getAttribute("data-filter");
      let visibleCount = 0;

      filterTabs.forEach(function (item) {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      tab.classList.add("active");
      tab.setAttribute("aria-pressed", "true");

      eventCards.forEach(function (card) {
        const category = card.getAttribute("data-event-category");
        const shouldShow = filter === "all" || filter === category;

        card.hidden = !shouldShow;

        if (shouldShow) visibleCount++;
      });

      if (eventsEmpty) {
        eventsEmpty.classList.toggle("show", visibleCount === 0);
      }
    });
  });


  /* ---------- 6. DEMO FORMS ---------- */

  const demoForms = document.querySelectorAll("[data-demo-form]");

  demoForms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const successMessage = form.querySelector(".form-success");

      if (successMessage) {
        successMessage.classList.add("show");
        successMessage.setAttribute("role", "status");
      }

      form.reset();
    });
  });

});
