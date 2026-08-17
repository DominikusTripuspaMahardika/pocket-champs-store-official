
/*
 * Pocket Champs Store — shared vanilla JavaScript.
 * No framework, no build step and no unsafe innerHTML operations.
 */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Load Lucide only once. The site remains functional if the icon CDN fails.
  const iconLoader = document.createElement("script");
  iconLoader.src = "https://unpkg.com/lucide@latest";
  iconLoader.async = true;
  iconLoader.onload = () => window.lucide?.createIcons();
  document.head.appendChild(iconLoader);

  // -----------------------------
  // Persistent light/dark theme.
  // -----------------------------
  const themeButton = $(".theme-button");
  const savedTheme = localStorage.getItem("pc-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.dataset.theme = savedTheme;
  }

  const refreshIcons = () => window.lucide?.createIcons();

  themeButton?.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    localStorage.setItem("pc-theme", dark ? "light" : "dark");
    refreshIcons();
  });

  // -----------------------------
  // Accessible mobile navigation.
  // -----------------------------
  const menuButton = $(".menu-button");
  const navMenu = $(".nav-menu");

  const closeMenu = () => {
    navMenu?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  };

  menuButton?.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  $$(".nav-menu a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // -----------------------------
  // Scroll reveal using IO.
  // -----------------------------
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // -----------------------------
  // Depth-based parallax.
  // -----------------------------
  const depthLayers = $$("[data-depth]");
  if (depthLayers.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let ticking = false;
    const updateParallax = () => {
      const y = window.scrollY;
      depthLayers.forEach(layer => {
        const depth = Number(layer.dataset.depth || 0);
        layer.style.transform = `translate3d(0, ${y * depth}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // -----------------------------
  // Back-to-top button.
  // -----------------------------
  const backTop = $(".back-top");
  const updateBackTop = () => backTop?.classList.toggle("visible", window.scrollY > 600);
  window.addEventListener("scroll", updateBackTop, { passive: true });
  updateBackTop();
  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // -----------------------------
  // Catalog filters.
  // -----------------------------
  const filters = $$(".filter");
  const cards = $$(".catalog-grid .product-card");
  filters.forEach(filter => filter.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;
    let visible = 0;
    cards.forEach(card => {
      const show = category === "all" || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible++;
    });

    const count = $("#result-count");
    if (count) count.textContent = `${visible} product${visible === 1 ? "" : "s"}`;
  }));

  // -----------------------------
  // Testimonial carousel.
  // -----------------------------
  const reviews = $$(".review");
  let reviewIndex = 0;

  const showReview = index => {
    if (!reviews.length) return;
    reviewIndex = (index + reviews.length) % reviews.length;
    reviews.forEach((review, i) => review.classList.toggle("active", i === reviewIndex));
  };

  $(".carousel-next")?.addEventListener("click", () => showReview(reviewIndex + 1));
  $(".carousel-prev")?.addEventListener("click", () => showReview(reviewIndex - 1));

  if (reviews.length > 1) {
    window.setInterval(() => showReview(reviewIndex + 1), 6500);
  }

  // -----------------------------
  // Accessible image lightbox.
  // -----------------------------
  const lightbox = $("#lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxClose = $(".lightbox-close");
  let lastFocusedElement = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
  };

  $$(".open-lightbox").forEach(button => {
    button.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      lastFocusedElement = button;
      lightboxImage.src = button.dataset.image || "";
      lightboxImage.alt = "Expanded product preview";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightboxClose?.focus();
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  // -----------------------------
  // Frontend contact form.
  // Replace this handler with your
  // real form endpoint in production.
  // -----------------------------
  const contactForm = $("#contact-form");
  contactForm?.addEventListener("submit", event => {
    event.preventDefault();
    const status = $("#form-status");

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    status.textContent = "Inquiry validated successfully. Connect this form to your production support endpoint to send it.";
    contactForm.reset();
  });

  // Allow Escape to close the lightbox.
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  // Render icons after DOM is fully ready.
  setTimeout(refreshIcons, 250);
})();
