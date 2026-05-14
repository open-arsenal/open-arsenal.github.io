/**
 * layout.ts
 * Client-side logic for the global site layout, including navigation 
 * and dynamic positioning of UI elements.
 */

export function initNavigation() {
  const hamburger = document.getElementById("hamburger-menu");
  const navLinks = document.getElementById("nav-links");

  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("is-active");
    navLinks?.classList.toggle("nav-open");
  });

  // Handle mobile dropdown toggles
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".dropdown-trigger");
    trigger?.addEventListener("click", (e) => {
      if (window.innerWidth <= 1150) {
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle("is-open");
      }
    });
  });
}

export function initTocSync() {
  const siteHeader = document.querySelector("header");
  const tocContainer = document.getElementById("tocContainer");

  function syncTocOffset() {
    if (siteHeader && tocContainer) {
      const headerHeight = siteHeader.getBoundingClientRect().height;
      tocContainer.style.top = `${headerHeight}px`;
    }
  }

  if (siteHeader && tocContainer) {
    syncTocOffset();
    const resizeObserver = new ResizeObserver(syncTocOffset);
    resizeObserver.observe(siteHeader);
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initTocSync();
});

// Also handle Astro transitions if they are added later
document.addEventListener("astro:page-load", () => {
  initNavigation();
  initTocSync();
});
