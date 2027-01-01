(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "yubai-theme";

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
  var themeButtons = document.querySelectorAll("[data-theme-toggle]");

  function syncThemeButtons() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeButtons.forEach(function (button) {
      var label = button.querySelector("[data-theme-label]");
      var text = dark ? "切换到浅色模式" : "切换到深色模式";
      button.setAttribute("aria-label", text);
      button.setAttribute("title", text);
      if (label) label.textContent = dark ? "日间" : "夜间";
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#151513" : "#f3eee5");
  }

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* storage can be unavailable in private mode — theme still works */
      }
      syncThemeButtons();
    });
  });

  syncThemeButtons();

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  var header = document.querySelector(".site-header");
  var menuToggle = document.querySelector(".menu-toggle");
  var primaryNav = document.getElementById("primary-nav");

  if (header && menuToggle && primaryNav) {
    var setMenu = function (open) {
      header.classList.toggle("nav-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    menuToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      setMenu(!header.classList.contains("nav-open"));
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (header.classList.contains("nav-open") && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  var revealElements = document.querySelectorAll(".reveal");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealElements.length) {
    if (!("IntersectionObserver" in window) || reducedMotion) {
      revealElements.forEach(function (element) {
        element.classList.add("is-visible");
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries, io) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
      );
      revealElements.forEach(function (element) {
        observer.observe(element);
      });
    }
  }

  /* ------------------------------------------------------------------------
     A very gentle tilt on the hero artwork (fine pointers only)
     ------------------------------------------------------------------------ */
  var heroArt = document.querySelector(".hero-art");
  var artFrame = heroArt ? heroArt.querySelector(".art-frame") : null;
  var finePointer =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion;

  if (heroArt && artFrame && finePointer) {
    heroArt.addEventListener("pointermove", function (event) {
      var rect = heroArt.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      artFrame.style.transform =
        "rotate(" + (1.7 - x * 2.2).toFixed(2) + "deg) translate(" +
        (x * 7).toFixed(2) + "px, " + (y * 7 - 4).toFixed(2) + "px)";
    });

    heroArt.addEventListener("pointerleave", function () {
      artFrame.style.transform = "";
    });
  }

  /* ------------------------------------------------------------------------
     Archive: category filter + live search
     ------------------------------------------------------------------------ */
  var postList = document.getElementById("post-list");

  if (postList) {
    var rows = Array.prototype.slice.call(postList.querySelectorAll(".post-row"));
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
    var searchInput = document.getElementById("post-search");
    var postCount = document.getElementById("post-count");
    var emptyState = document.getElementById("empty-state");
    var activeFilter = "all";

    var normalize = function (value) {
      return (value || "").toLowerCase().replace(/\s+/g, " ").trim();
    };

    var applyFilters = function () {
      var query = normalize(searchInput ? searchInput.value : "");
      var shown = 0;

      rows.forEach(function (row) {
        var category = row.getAttribute("data-category") || "";
        var haystack = normalize(row.getAttribute("data-search") || row.textContent);
        var matchesCategory = activeFilter === "all" || category === activeFilter;
        var matchesQuery = !query || haystack.indexOf(query) !== -1;
        var visible = matchesCategory && matchesQuery;

        row.hidden = !visible;
        if (visible) shown += 1;
      });

      if (postCount) postCount.textContent = String(shown).padStart(2, "0");
      if (emptyState) emptyState.hidden = shown !== 0;
    };

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (item) {
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    applyFilters();
  }

  /* ------------------------------------------------------------------------
     Current year
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-current-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  /* ------------------------------------------------------------------------
     Article reading progress
     ------------------------------------------------------------------------ */
  var readingProgress = document.querySelector(".reading-progress");

  if (readingProgress) {
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var current = window.scrollY || doc.scrollTop;
      var ratio = max > 0 ? Math.min(Math.max(current / max, 0), 1) : 0;
      readingProgress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  /* ------------------------------------------------------------------------
     Copy article link
     ------------------------------------------------------------------------ */
  var copyButton = document.querySelector("[data-copy-link]");

  if (copyButton) {
    var copyLabel = copyButton.querySelector("[data-copy-label]");

    copyButton.addEventListener("click", function () {
      var original = copyLabel ? copyLabel.textContent : "复制链接";

      var done = function (success) {
        if (!copyLabel) return;
        copyLabel.textContent = success ? "已复制" : "请手动复制地址";
        copyButton.classList.toggle("is-copied", success);
        window.setTimeout(function () {
          copyLabel.textContent = original;
          copyButton.classList.remove("is-copied");
        }, 2200);
      };

      var fallbackCopy = function () {
        try {
          var textarea = document.createElement("textarea");
          textarea.value = window.location.href;
          textarea.setAttribute("readonly", "");
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          var ok = document.execCommand("copy");
          textarea.remove();
          done(Boolean(ok));
        } catch (error) {
          done(false);
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(window.location.href).then(
          function () {
            done(true);
          },
          fallbackCopy
        );
      } else {
        fallbackCopy();
      }
    });
  }
})();
