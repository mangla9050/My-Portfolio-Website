(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "mm-portfolio-theme";

  function readTheme() {
    try {
      return window.localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // Ignore storage errors in sandboxed/private contexts.
    }
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", isDark ? "Light theme" : "Dark theme");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#111317" : "#FAF9F7");
    }
  }

  // Default stays crisp light (matching the resume) unless the visitor chose dark.
  var savedTheme = readTheme();
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }

  // Mobile navigation menu
  var menuBtn = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");

  function closeMenu() {
    if (siteNav && menuBtn) {
      siteNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  }

  if (menuBtn && siteNav) {
    menuBtn.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", function (e) {
      if (siteNav.classList.contains("is-open") &&
          !siteNav.contains(e.target) &&
          !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // In-page navigation (supports both <a href="#id"> and <button data-scroll="id">)
  var scrollTriggers = document.querySelectorAll("[data-scroll]");
  scrollTriggers.forEach(function (el) {
    el.addEventListener("click", function (e) {
      var targetId = el.getAttribute("data-scroll");
      closeMenu();
      if (targetId === "top") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Highlight active section in header nav (clears at top, picks Contact at bottom)
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav .nav-link[data-scroll]"));
  var sections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute("data-scroll"));
    })
    .filter(Boolean);

  function updateActiveNav() {
    var activeId = "";
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
    if (scrollY >= 180) {
      if (atBottom && sections.length) {
        activeId = sections[sections.length - 1].id;
      } else {
        for (var i = 0; i < sections.length; i++) {
          if (sections[i].getBoundingClientRect().top <= 160) {
            activeId = sections[i].id;
          }
        }
      }
    }
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-scroll") === activeId);
    });
  }

  if (sections.length) {
    var navTicking = false;
    window.addEventListener("scroll", function () {
      if (!navTicking) {
        navTicking = true;
        window.requestAnimationFrame(function () {
          updateActiveNav();
          navTicking = false;
        });
      }
    }, { passive: true });
    updateActiveNav();
  }

  // Project category filters
  var filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  var projectItems = document.querySelectorAll("[data-category]");
  var filterStatus = document.getElementById("filter-status");
  var projectsGrid = document.getElementById("projects-grid");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      var visible = 0;
      var gridVisible = 0;
      projectItems.forEach(function (item) {
        var cats = (item.getAttribute("data-category") || "").split(/\s+/);
        var match = filter === "all" || cats.indexOf(filter) !== -1;
        item.classList.toggle("is-hidden", !match);
        if (match) {
          visible += 1;
          if (item.classList.contains("project-card")) {
            gridVisible += 1;
          }
        }
      });
      if (projectsGrid) {
        projectsGrid.classList.toggle("is-hidden", gridVisible === 0);
      }
      if (filterStatus) {
        filterStatus.textContent = "Showing " + visible + (visible === 1 ? " project." : " projects.");
      }
    });
  });

  // Expandable disclosures (PSPA methodology & additional training)
  var disclosureBtns = document.querySelectorAll(".disclosure-btn[aria-controls]");
  disclosureBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      var label = btn.querySelector(".disclosure-label");
      if (label) {
        var openText = btn.getAttribute("data-open-label");
        var closedText = btn.getAttribute("data-closed-label");
        if (openText && closedText) {
          label.textContent = expanded ? closedText : openText;
        }
      }
    });
  });

  // Copy email button with graceful fallback
  var copyBtn = document.getElementById("copy-email-btn");
  var copyStatus = document.getElementById("copy-status");
  var emailTextEl = document.getElementById("contact-email-link");
  var EMAIL = "mangla9050@gmail.com";
  var copyTimer = null;

  function showCopyMessage(msg) {
    if (!copyStatus) return;
    copyStatus.textContent = msg;
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      copyStatus.textContent = "";
    }, 3500);
  }

  function selectEmailFallback() {
    try {
      if (emailTextEl && window.getSelection && document.createRange) {
        var range = document.createRange();
        range.selectNodeContents(emailTextEl);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } catch (e) {
      // Ignore selection errors.
    }
    showCopyMessage("Email selected: " + EMAIL + " (press Ctrl/Cmd+C to copy).");
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(
          function () {
            showCopyMessage("Copied " + EMAIL + " to clipboard.");
          },
          function () {
            selectEmailFallback();
          }
        );
      } else {
        selectEmailFallback();
      }
    });
  }

  // Keep footer year current
  var yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
