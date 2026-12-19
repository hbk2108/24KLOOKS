(function () {
  const config = window.SALON_CONFIG || {};
  const brandTargets = document.querySelectorAll("[data-salon-brand]");

  brandTargets.forEach((target) => {
    const image = document.createElement("img");
    image.alt = config.name + " logo";
    image.src = config.logo || "";
    image.addEventListener("error", () => {
      image.remove();
      const fallback = document.createElement("span");
      fallback.className = "brand-fallback";
      fallback.innerHTML = "<span>24K</span> Looks";
      target.appendChild(fallback);
    });
    target.appendChild(image);
  });

  document.querySelectorAll("[data-maps]").forEach((el) => { el.href = config.mapsUrl; });
  document.querySelectorAll("[data-instagram]").forEach((el) => { el.href = config.instagramUrl; });
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.href = "mailto:" + config.email;
    if (el.dataset.emailText) el.textContent = config.email;
  });
  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.textContent = config.phoneDisplay;
    if (config.phoneLink) el.href = "tel:" + config.phoneLink;
  });
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.href = config.whatsappLink || "https://wa.me/";
  });

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  window.addEventListener("scroll", () => header?.classList.toggle("scrolled", window.scrollY > 20));
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });
  navLinks?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }));

  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll(".hero-dot")];
  let currentSlide = 0;
  let timer;
  const showSlide = (index) => {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  };
  const restartCarousel = () => {
    clearInterval(timer);
    timer = setInterval(() => showSlide(currentSlide + 1), 4500);
  };
  document.querySelector(".hero-arrow.next")?.addEventListener("click", () => { showSlide(currentSlide + 1); restartCarousel(); });
  document.querySelector(".hero-arrow.prev")?.addEventListener("click", () => { showSlide(currentSlide - 1); restartCarousel(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartCarousel(); }));
  showSlide(0);
  restartCarousel();

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = document.querySelector(".lightbox img");
  document.querySelectorAll(".gallery-item").forEach((item) => item.addEventListener("click", () => {
    const source = item.querySelector("img")?.src;
    if (lightbox && lightboxImage && source) {
      lightboxImage.src = source;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    }
  }));
  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
  };
  document.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeLightbox(); });

  // Frontend-only demonstration: replace localStorage with a backend/database visitor counter in production.
  const visitorKey = "24k-looks-visitor-count";
  let visits = Number.parseInt(localStorage.getItem(visitorKey) || "0", 10);
  visits += 1;
  localStorage.setItem(visitorKey, String(visits));
  document.querySelectorAll("[data-visitor-count]").forEach((el) => { el.textContent = visits.toLocaleString(); });

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
