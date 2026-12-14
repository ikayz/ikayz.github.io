(function () {
  // 0. Mobile Hamburger Menu
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  function closeMobileMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("is-open");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navMenu.classList.toggle("is-open", !isOpen);
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });

    document.addEventListener("click", function (event) {
      if (!navMenu.classList.contains("is-open")) return;
      const nav = document.querySelector(".site-nav");
      if (nav && !nav.contains(event.target)) {
        closeMobileMenu();
      }
    });
  }

  // 1. Expand / Collapse sections (Work Experience & Certifications)
  function bindToggle(buttonId, targetId) {
    const toggleBtn = document.getElementById(buttonId);
    const targetEl = document.getElementById(targetId);

    if (toggleBtn && targetEl) {
      toggleBtn.addEventListener("click", function () {
        const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
        const nextExpanded = !isExpanded;

        toggleBtn.setAttribute("aria-expanded", String(nextExpanded));
        targetEl.hidden = !nextExpanded;
        toggleBtn.textContent = nextExpanded ? "Show less" : "Show more";
      });
    }
  }

  bindToggle("toggle-experience", "more-experience");
  bindToggle("toggle-certifications", "more-certifications");

  // 2. Navigation Wayfinding (Scroll Spy)
  const navLinks = Array.from(document.querySelectorAll(".nav-menu a[href^='#']"));
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActiveLink(activeId) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSection() {
    if (!sections.length) return;

    // Highlight Contact when scrolled to the bottom of the page
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      setActiveLink(sections[sections.length - 1].id);
      return;
    }

    const nav = document.querySelector(".site-nav");
    const offset = (nav ? nav.offsetHeight : 56) + 32;
    let currentId = sections[0].id;

    for (let i = 0; i < sections.length; i++) {
      const rect = sections[i].getBoundingClientRect();
      if (rect.top <= offset) {
        currentId = sections[i].id;
      } else {
        break;
      }
    }

    setActiveLink(currentId);
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection, { passive: true });
  updateActiveSection();
})();
