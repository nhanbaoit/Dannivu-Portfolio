// Lightbox preview for all portfolio artworks
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

document.querySelectorAll(".zoomable").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

// Highlight active section in floating nav
const navLinks = document.querySelectorAll(".nav-links a");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: "-25% 0px -60% 0px" }
);

sections.forEach((sec) => navObserver.observe(sec));

// Back to Top button
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener(
  "scroll",
  () => {
    if (backToTopBtn) backToTopBtn.classList.toggle("visible", window.scrollY > 500);
  },
  { passive: true }
);

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Scroll Reveal with stagger effect for multi-image grids
const revealTargets = document.querySelectorAll(
  ".about-sidebar, .about-main, .toc-left, .toc-right, .project-header, .category-bar, .category-bar-split, .artwork-single, .artwork-grid-2 img, .artwork-grid-asym img, .artwork-grid-4 img, .artwork-grid-7 img, .social-row-1 > *, .social-row-2 > *, .pass-row img, .awards-grid img, .split-artwork"
);

// Assign stagger delays within grid containers
document
  .querySelectorAll(".artwork-grid-2, .artwork-grid-asym, .artwork-grid-4, .artwork-grid-7, .social-row-1, .social-row-2, .pass-row, .awards-grid")
  .forEach((grid) => {
    Array.from(grid.children).forEach((child, index) => {
      const delay = Math.min(index, 8) * 65;
      child.style.setProperty("--reveal-delay", `${delay}ms`);
    });
  });

revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
);

revealTargets.forEach((el) => revealObserver.observe(el));
