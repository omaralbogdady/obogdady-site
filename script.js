(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Achievement data (edit captions and images here) ----------
     Each entry shows in the grid and in the lightbox, in this order.
     Keep entries sorted newest first by date. Verified details come from
     the images themselves. Leave date or description as "" when there is
     nothing to show. */
  var ACHIEVEMENTS = [
    {
      src: "assets/achievements/achievement-20.png",
      width: 2953,
      height: 2090,
      title: "One Million Prompters Certificate",
      date: "December 21, 2026",
      description: "Omar completed the 1 Million Prompters AI training program (dub.ai).",
      alt: "Omar completed the 1 Million Prompters AI training program (dub.ai)."
    },
    {
      src: "assets/achievements/achievement-01.webp",
      width: 1200,
      height: 740,
      title: "Intro to Machine Learning",
      date: "December 13, 2026",
      description: "Completed Kaggle's Intro to Machine Learning course.",
      alt: "Kaggle Certificate of Completion for Omar Albogdady for the Intro to Machine Learning course, dated December 13, 2026."
    },
    {
      src: "assets/achievements/achievement-15.png",
      width: 1200,
      height: 848,
      title: "Dubai Hackathon — Certificate of Participation",
      date: "November 2026",
      description: "Participated in the Dubai Hackathon with the OpenSabis team.",
      alt: "Hackathon UAE certificate of participation for Omar Albogdady for taking part in the Dubai Hackathon with the OpenSabis team."
    },
    {
      src: "assets/achievements/achievement-16.webp",
      width: 1200,
      height: 902,
      title: "UAE Hackathon 2026 — Certificate of Appreciation",
      date: "November 2026",
      description: "Recognized by TDRA for valuable participation in the UAE Hackathon 2026.",
      alt: "TDRA Certificate of Appreciation for Omar Albogdady for valuable participation in the UAE Hackathon 2026."
    },
    {
      src: "assets/achievements/achievement-14.webp",
      width: 1200,
      height: 849,
      title: "Your Future in Green Jobs",
      date: "October 2026",
      description: "Completed the 'Your Future in Green Jobs' online course, awarded by the Ban Ki-moon Centre for Global Citizens and partners.",
      alt: "Certificate of Completion awarded to Omar Albogdady for completing the Your Future in Green Jobs online course, from the Ban Ki-moon Centre for Global Citizens and partners."
    },
    {
      src: "assets/achievements/achievement-02.png",
      width: 1200,
      height: 848,
      title: "CS50P: Introduction to Programming with Python",
      date: "August 24, 2026",
      description: "Completed HarvardX's CS50P course on edX.",
      alt: "HarvardX verified certificate from edX for Omar Albogdady for CS50P: CS50's Introduction to Programming with Python, issued August 24, 2026."
    },
    {
      src: "assets/achievements/achievement-03.webp",
      width: 1200,
      height: 927,
      title: "CS50 Certificate: Introduction to Programming with Python",
      date: "August 24, 2026",
      description: "Completed CS50P, including nine problem sets and one final project.",
      alt: "CS50 certificate congratulating Omar Albogdady on completing CS50's Introduction to Programming with Python, including nine problem sets and one final project, dated 2026."
    },
    {
      src: "assets/achievements/achievement-04.webp",
      width: 1200,
      height: 851,
      title: "Certificate of Appreciation",
      date: "June 1, 2026",
      description: "Recognized by The International School of Choueifat - Dubai for supporting fellow students with their academic goals.",
      alt: "Certificate of Appreciation from The International School of Choueifat - Dubai presented to Omar Al Bogdady of class 8F, dated 01-06-2026."
    },
    {
      src: "assets/achievements/achievement-05.webp",
      width: 1200,
      height: 1600,
      title: "Grade 9 Product Design display",
      date: "May 21, 2026",
      description: "Omar standing next to his 3D-printed desk organizer project at his school's design exhibition.",
      alt: "Omar standing next to his 3D-printed desk organizer project at his school's design exhibition."
    },
    {
      src: "assets/achievements/achievement-06.webp",
      width: 1200,
      height: 843,
      title: "2026 SABIS STEAM Competition — Generation Innovate (3D Printing)",
      date: "February 7, 2026",
      description: "3D Printing category certificate from the SABIS STEAM Competition, representing The International School of Choueifat - Dubai.",
      alt: "2026 SABIS STEAM Competition certificate for Omar Albogdady from The International School of Choueifat - Dubai in the 3D Printing category at Generation Innovate, dated February 7, 2026."
    },
    {
      src: "assets/achievements/achievement-07.webp",
      width: 1200,
      height: 740,
      title: "Python",
      date: "December 10, 2025",
      description: "Completed Kaggle's Python course.",
      alt: "Kaggle Certificate of Completion for Omar Albogdady for the Python course, dated December 10, 2025."
    },
    {
      src: "assets/achievements/achievement-11.webp",
      width: 1200,
      height: 740,
      title: "Intro to Programming Certificate",
      date: "December 2, 2025",
      description: "Completed Kaggle's Intro to Programming course.",
      alt: "Kaggle Certificate of Completion for Omar Albogdady for the Intro to Programming course, dated December 2, 2025."
    },
    {
      src: "assets/achievements/achievement-08.webp",
      width: 1200,
      height: 854,
      title: "Young Mechatronics Master",
      date: "July 7, 2025",
      description: "Received a BrightCHAMPS Certificate of Achievement for completing the course.",
      alt: "BrightCHAMPS Certificate of Achievement presented to Omar for completing the Young Mechatronics Master course, dated 11-07-2025."
    },
    {
      src: "assets/achievements/achievement-09.jpeg",
      width: 1035,
      height: 600,
      title: "Certificate presentation at Qatar Academy",
      date: "2025",
      description: "Omar received a certificate and two trophies at a Qatar Academy Doha event.",
      alt: "Omar received a certificate and two trophies at a Qatar Academy Doha event."
    },
    {
      src: "assets/achievements/achievement-12.jpg",
      width: 960,
      height: 1280,
      title: "World Mathematics Team Championship Qatar 2024",
      date: "November 28, 2024",
      description: "Photo with his medal, certificate, and trophy at the championship.",
      alt: "Omar wearing a medal and holding a certificate and a Top Team trophy in front of a 2024 World Mathematics Team Championship Qatar backdrop."
    },
    {
      src: "assets/achievements/achievement-18.jpeg",
      width: 1200,
      height: 675,
      title: "QCPC — High school teams",
      date: "September 28, 2024",
      description: "Omar and his teammate won 5th place at QCPC (Qatar Collegiate Programming Contest).",
      alt: "Omar and his teammate won 5th place at QCPC (Qatar Collegiate Programming Contest)."
    },
    {
      src: "assets/achievements/achievement-19.webp",
      width: 1152,
      height: 2048,
      title: "QCPC — Team Optical Sparks",
      date: "September 28, 2024",
      description: "Omar and a teammate competing at QCPC (Qatar Collegiate Programming Contest), at the Optical Sparks team table.",
      alt: "Omar and a teammate competing at QCPC (Qatar Collegiate Programming Contest), at the Optical Sparks team table."
    },
    {
      src: "assets/achievements/achievement-13.jpeg",
      width: 1200,
      height: 1600,
      title: "QCPC event",
      date: "September 27, 2024",
      description: "Omar at a QCPC event, wearing the event shirt and badge.",
      alt: "Omar standing in front of a QCPC backdrop, wearing a QCPC shirt and event badge."
    },
    {
      src: "assets/achievements/achievement-10.webp",
      width: 1200,
      height: 1600,
      title: "World Mathematics Team Championship Qatar 2024 — Top Team",
      date: "2024",
      description: "Received the Top Team trophy at the World Mathematics Team Championship Qatar.",
      alt: "Glass trophy on a white cushion reading Top Team and World Mathematics Team Championship Qatar 2024, with the Qatar Foundation logo."
    },
    {
      src: "assets/achievements/achievement-17.jpg",
      width: 960,
      height: 1280,
      title: "QF Schools Jr. Botball Competition — Winner 2023",
      date: "2023",
      description: "Omar won a trophy at the QF Schools STEM Day 2023.",
      alt: "Omar won a trophy at the QF Schools STEM Day 2023."
    },
  ];

  /* ---------- Scroll reveals ---------- */
  var revealItems = $$(".reveal");
  function showAllReveals() {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  }
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -5% 0px" });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    showAllReveals();
  }

  /* ---------- Shared pager helper ---------- */
  function buildPager(container, count, onSelect) {
    var buttons = [];
    for (var i = 0; i < count; i += 1) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "pager-dot";
      var dot = document.createElement("span");
      button.appendChild(dot);
      (function (index) {
        button.addEventListener("click", function () { onSelect(index); });
      })(i);
      container.appendChild(button);
      buttons.push(button);
    }
    return buttons;
  }

  function renderPager(buttons, options) {
    var total = options.total;
    var active = options.active;
    var windowStart = options.windowStart;
    var visible = options.visible;
    var label = options.label;
    var x = 4;
    buttons.forEach(function (button, index) {
      var inWindow = index >= windowStart && index < windowStart + visible;
      var width = index === active ? 26 : 14;
      button.style.width = width + "px";
      button.style.transform = "translateX(" + x + "px)";
      button.classList.toggle("is-active", index === active);
      button.classList.toggle("is-hidden", !inWindow);
      button.disabled = !inWindow;
      button.tabIndex = inWindow ? 0 : -1;
      button.setAttribute("aria-label", "Go to " + label + " " + (index + 1));
      if (index === active) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
      if (inWindow) {
        button.removeAttribute("aria-hidden");
        x += width;
      } else {
        button.setAttribute("aria-hidden", "true");
      }
      button.firstElementChild.style.width = (index === active ? 20 : 8) + "px";
    });
  }

  /* ---------- Project slider ---------- */
  var viewport = $("#projects-viewport");
  var slides = $$(".project-slide", viewport);
  var prevButton = $("#projects-prev");
  var nextButton = $("#projects-next");
  var projectPager = $("#projects-pager");
  var projectButtons = [];
  var activeProject = 0;
  var manualScroll = false;

  projectButtons = projectPager ? buildPager(projectPager, slides.length, function (index) {
    goToProject(index);
  }) : [];

  function updateProjectControls() {
    var visible = 6;
    var windowStart = Math.min(Math.max(activeProject - 4, 0), Math.max(0, slides.length - visible));
    renderPager(projectButtons, {
      total: slides.length,
      active: activeProject,
      windowStart: windowStart,
      visible: visible,
      label: "link"
    });
    if (prevButton) prevButton.disabled = activeProject === 0;
    if (nextButton) nextButton.disabled = activeProject === slides.length - 1;
  }

  function projectTarget(index) {
    var slide = slides[index];
    var viewportRect = viewport.getBoundingClientRect();
    var slideRect = slide.getBoundingClientRect();
    var left = viewport.scrollLeft + (slideRect.left - viewportRect.left);
    var target = left - (viewport.clientWidth - slide.offsetWidth) / 2;
    var max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    return Math.min(Math.max(0, target), max);
  }

  function goToProject(index) {
    index = Math.min(Math.max(index, 0), slides.length - 1);
    activeProject = index;
    updateProjectControls();
    viewport.scrollTo({
      left: projectTarget(index),
      behavior: reduceMotion.matches ? "auto" : "smooth"
    });
  }

  if (prevButton) prevButton.addEventListener("click", function () { goToProject(activeProject - 1); });
  if (nextButton) nextButton.addEventListener("click", function () { goToProject(activeProject + 1); });

  if (viewport) ["pointerdown", "touchstart", "wheel"].forEach(function (type) {
    viewport.addEventListener(type, function () { manualScroll = true; }, { passive: true });
  });

  var scrollTimer = 0;
  if (viewport) viewport.addEventListener("scroll", function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () {
      if (!manualScroll) return;
      manualScroll = false;
      var viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      var nearest = 0;
      var nearestDistance = Infinity;
      slides.forEach(function (slide, index) {
        var viewportRect = viewport.getBoundingClientRect();
        var slideRect = slide.getBoundingClientRect();
        var center = viewport.scrollLeft + (slideRect.left - viewportRect.left) + slide.offsetWidth / 2;
        var distance = Math.abs(center - viewportCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = index;
        }
      });
      activeProject = nearest;
      updateProjectControls();
    }, 130);
  }, { passive: true });

  updateProjectControls();

  /* ---------- Lightbox ---------- */
  var lightbox = $("#lightbox");
  var lightboxStage = $("#lightbox-stage");
  var lightboxImg = $("#lightbox-img");
  var lightboxClose = $("#lightbox-close");
  var lightboxPrev = $("#lightbox-prev");
  var lightboxNext = $("#lightbox-next");
  var lightboxPager = $("#lightbox-pager");
  var lightboxCount = $("#lightbox-count");
  var lightboxTitle = $("#lightbox-title");
  var lightboxMeta = $("#lightbox-meta");
  var lightboxDesc = $("#lightbox-desc");
  var lightboxButtons = [];
  var lightboxIndex = 0;
  var lightboxOpen = false;
  var lightboxCloseTimer = 0;
  var lastLightboxFocus = null;

  /* The grid shows only the first N items when data-limit is set (home page).
     The all-achievements page has no data-limit, so it shows every item. */
  var galleryGrid = $("#gallery-grid");
  var galleryLimit = parseInt(galleryGrid && galleryGrid.getAttribute("data-limit"), 10);
  var galleryItems = galleryLimit > 0 ? ACHIEVEMENTS.slice(0, galleryLimit) : ACHIEVEMENTS;
  var lightboxFigures = galleryItems;

  lightboxButtons = buildPager(lightboxPager, 6, function (slot) {
    var start = lightboxWindowStart();
    goToLightboxImage(start + slot);
  });

  function lightboxWindowStart() {
    return Math.min(Math.max(lightboxIndex - 2, 0), Math.max(0, lightboxFigures.length - 6));
  }

  function updateLightbox() {
    var item = lightboxFigures[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCount.textContent = "Image " + (lightboxIndex + 1) + " of " + lightboxFigures.length;
    lightboxTitle.textContent = item.title;
    lightboxMeta.textContent = item.date || "";
    lightboxMeta.hidden = !item.date;
    lightboxDesc.textContent = item.description || "";
    lightboxDesc.hidden = !item.description;
    lightboxPrev.disabled = lightboxIndex === 0;
    lightboxNext.disabled = lightboxIndex === lightboxFigures.length - 1;
    renderPager(lightboxButtons, {
      total: lightboxFigures.length,
      active: lightboxIndex,
      windowStart: lightboxWindowStart(),
      visible: 6,
      label: "image"
    });
  }

  function goToLightboxImage(index) {
    index = Math.min(Math.max(index, 0), lightboxFigures.length - 1);
    if (index === lightboxIndex) return;
    lightboxIndex = index;
    updateLightbox();
    lightboxImg.style.animation = "none";
    void lightboxImg.offsetWidth;
    lightboxImg.style.animation = "";
  }

  function openLightbox(index, trigger) {
    clearTimeout(lightboxCloseTimer);
    lastLightboxFocus = trigger || document.activeElement;
    lightboxIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    lightboxOpen = true;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(function () { lightbox.classList.add("is-open"); });
    if (miniHeader && miniHeader.classList.contains("is-visible")) {
      miniHeader.classList.remove("is-visible");
      miniHeader.setAttribute("aria-hidden", "true");
      miniHeader.inert = true;
    }
    closeMiniMenu();
    lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightboxOpen) return;
    lightboxOpen = false;
    lightbox.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    lightboxCloseTimer = setTimeout(function () {
      lightbox.hidden = true;
      lightboxImg.removeAttribute("src");
    }, reduceMotion.matches ? 0 : 200);
    if (lastLightboxFocus && typeof lastLightboxFocus.focus === "function") {
      lastLightboxFocus.focus({ preventScroll: true });
    }
    updateMiniHeader();
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", function () { goToLightboxImage(lightboxIndex - 1); });
  lightboxNext.addEventListener("click", function () { goToLightboxImage(lightboxIndex + 1); });
  lightboxStage.addEventListener("click", function (event) {
    if (event.target === lightboxStage) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (lightboxOpen) {
      if (event.key === "Escape") { event.preventDefault(); closeLightbox(); }
      else if (event.key === "ArrowLeft" && !lightboxPrev.disabled) { event.preventDefault(); goToLightboxImage(lightboxIndex - 1); }
      else if (event.key === "ArrowRight" && !lightboxNext.disabled) { event.preventDefault(); goToLightboxImage(lightboxIndex + 1); }
      return;
    }
    if (event.key === "Escape" && miniMenuOpen) closeMiniMenu();
  });

  /* ---------- Achievement gallery ---------- */
  function renderAchievements() {
    if (!galleryGrid) return;
    var fragment = document.createDocumentFragment();
    galleryItems.forEach(function (item, index) {
      var figure = document.createElement("figure");
      figure.className = "gallery-item";

      var button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-open";
      button.setAttribute("aria-label", "Open larger image: " + item.title);

      var img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.width = item.width;
      img.height = item.height;
      img.loading = "lazy";
      img.decoding = "async";
      img.draggable = false;
      img.style.aspectRatio = item.width + " / " + item.height;
      button.appendChild(img);

      var caption = document.createElement("figcaption");
      caption.className = "gallery-caption";

      var title = document.createElement("p");
      title.className = "gallery-caption-title";
      title.textContent = item.title;
      caption.appendChild(title);

      if (item.date) {
        var meta = document.createElement("p");
        meta.className = "gallery-caption-meta";
        meta.textContent = item.date;
        caption.appendChild(meta);
      }

      if (item.description) {
        var desc = document.createElement("p");
        desc.className = "gallery-caption-desc";
        desc.textContent = item.description;
        caption.appendChild(desc);
      }

      figure.appendChild(button);
      figure.appendChild(caption);
      fragment.appendChild(figure);

      button.addEventListener("click", function () { openLightbox(index, button); });
    });
    galleryGrid.appendChild(fragment);
  }

  renderAchievements();

  /* ---------- Mini header ---------- */
  var miniHeader = $("#mini-header");
  var miniMenuToggle = $("#mini-menu-toggle");
  var miniMenu = $("#mini-menu");
  var miniMenuOpen = false;
  var hero = $("#hero");
  var miniFrame = 0;

  function updateMiniHeader() {
    if (!hero || !miniHeader) return;
    var threshold = hero.offsetTop + hero.offsetHeight - 80;
    var shouldShow = window.scrollY > threshold && !lightboxOpen;
    miniHeader.classList.toggle("is-visible", shouldShow);
    miniHeader.setAttribute("aria-hidden", shouldShow ? "false" : "true");
    miniHeader.inert = !shouldShow;
    if (!shouldShow && miniMenuOpen) closeMiniMenu();
  }

  function openMiniMenu() {
    miniMenuOpen = true;
    miniMenu.hidden = false;
    miniMenuToggle.setAttribute("aria-expanded", "true");
    miniMenuToggle.setAttribute("aria-label", "Close menu");
  }

  function closeMiniMenu() {
    miniMenuOpen = false;
    if (!miniMenu || !miniMenuToggle) return;
    miniMenu.hidden = true;
    miniMenuToggle.setAttribute("aria-expanded", "false");
    miniMenuToggle.setAttribute("aria-label", "Open menu");
  }

  if (miniMenuToggle) miniMenuToggle.addEventListener("click", function () {
    if (miniMenuOpen) closeMiniMenu();
    else openMiniMenu();
  });

  document.addEventListener("click", function (event) {
    if (miniMenuOpen && miniHeader && !miniHeader.contains(event.target)) closeMiniMenu();
  });

  if (miniMenu) $$("a", miniMenu).forEach(function (link) {
    link.addEventListener("click", closeMiniMenu);
  });

  window.addEventListener("scroll", function () {
    cancelAnimationFrame(miniFrame);
    miniFrame = requestAnimationFrame(updateMiniHeader);
  }, { passive: true });
  window.addEventListener("resize", updateMiniHeader);
  updateMiniHeader();
})();
