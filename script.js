/**
 * File: script.js
 * Project: PixelVault – Image Gallery
 * Description: Main JavaScript for the PixelVault image gallery.
 *              Handles gallery rendering, category filtering, lightbox,
 *              navigation, keyboard support, and UI interactions.
 * CodeAlpha Frontend Development Internship – Task 1
 */
'use strict';
/* ===================================================
   1. GALLERY DATA
   Reliable Unsplash images via direct photo URLs.
   Replace src with local paths (e.g., 'assets/images/01.jpg')
   if you prefer offline images.
   =================================================== */
const galleryData = [
  /* ── Nature ── */
  {
    id: 1,
    title: 'Misty Forest Trail',
    category: 'nature',
    src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
    alt: 'A misty trail winding through a dense green forest at dawn',
  },
  {
    id: 2,
    title: 'Golden Hour Meadow',
    category: 'nature',
    src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
    alt: 'A vast meadow bathed in warm golden-hour sunlight with rolling hills',
  },
  {
    id: 3,
    title: 'Cascading Waterfall',
    category: 'nature',
    src: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80',
    alt: 'A tall cascading waterfall surrounded by lush tropical vegetation',
  },
  {
    id: 4,
    title: 'Cherry Blossom Path',
    category: 'nature',
    src: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80',
    alt: 'A serene pathway lined with blooming pink cherry blossom trees',
  },
  /* ── Travel ── */
  {
    id: 5,
    title: 'Santorini at Dusk',
    category: 'travel',
    src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
    alt: 'Iconic white-washed buildings with blue domes overlooking the Aegean Sea at dusk in Santorini, Greece',
  },
  {
    id: 6,
    title: 'Kyoto Temple Lanterns',
    category: 'travel',
    src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    alt: 'Rows of traditional red lanterns lining the walkway of a Kyoto temple',
  },
  {
    id: 7,
    title: 'Amalfi Coastal Road',
    category: 'travel',
    src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80',
    alt: 'The winding coastal road along the dramatic Amalfi Coast in southern Italy',
  },
  {
    id: 8,
    title: 'Maldives Overwater Villa',
    category: 'travel',
    src: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    alt: 'A luxury overwater bungalow surrounded by turquoise lagoon waters in the Maldives',
  },
  /* ── Animals ── */
  {
    id: 9,
    title: 'Majestic Bengal Tiger',
    category: 'animals',
    src: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800&q=80',
    alt: 'A majestic Bengal tiger with vivid orange and black stripes resting in dappled jungle light',
  },
  {
    id: 10,
    title: 'Arctic Fox in Snow',
    category: 'animals',
    src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80',
    alt: 'A white arctic fox with bright blue eyes standing in a snowy tundra landscape',
  },
  {
    id: 11,
    title: 'Humpback Whale Breach',
    category: 'animals',
    src: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800&q=80',
    alt: 'A massive humpback whale breaching dramatically out of the blue ocean',
  },
  /* ── Architecture ── */
  {
    id: 12,
    title: 'Colosseum at Sunrise',
    category: 'architecture',
    src: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
    alt: 'The ancient Roman Colosseum illuminated by the warm light of a spectacular sunrise',
  },
  {
    id: 13,
    title: 'Modern Glass Skyscraper',
    category: 'architecture',
    src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    alt: 'A sleek modern glass skyscraper reflecting the blue sky and surrounding cityscape',
  },
  {
    id: 14,
    title: 'Sagrada Família Detail',
    category: 'architecture',
    src: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80',
    alt: "Intricate stone facade detail of Antoni Gaudí's Sagrada Família basilica in Barcelona",
  },
  {
    id: 15,
    title: 'Japanese Zen Garden',
    category: 'architecture',
    src: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
    alt: 'A meticulously raked Zen garden with mossy stone lantern at a traditional Japanese temple',
  },
];
/* ===================================================
   2. STATE
   =================================================== */
let currentFilter = 'all';      // Active category filter
let filteredImages = [];        // Images currently visible
let lightboxIndex = 0;          // Active lightbox image index
/* ===================================================
   3. DOM REFERENCES
   =================================================== */
const galleryGrid       = document.getElementById('galleryGrid');
const galleryCount      = document.getElementById('galleryCount');
const emptyState        = document.getElementById('emptyState');
const filterBtns        = document.querySelectorAll('.filter-btn');
const footerYear        = document.getElementById('footerYear');
// Lightbox elements
const lightbox          = document.getElementById('lightbox');
const lightboxBackdrop  = document.getElementById('lightboxBackdrop');
const lightboxClose     = document.getElementById('lightboxClose');
const lightboxPrev      = document.getElementById('lightboxPrev');
const lightboxNext      = document.getElementById('lightboxNext');
const lightboxImg       = document.getElementById('lightboxImg');
const lightboxTitle     = document.getElementById('lightboxTitle');
const lightboxCategory  = document.getElementById('lightboxCategory');
const lightboxCounter   = document.getElementById('lightboxCounter');
const lightboxSpinner   = document.getElementById('lightboxSpinner');
const lightboxThumbnails = document.getElementById('lightboxThumbnails');
// Navbar elements
const navbar            = document.getElementById('navbar');
const navToggle         = document.getElementById('navToggle');
const navMenu           = document.getElementById('navMenu');
const navLinks          = document.querySelectorAll('.nav-link');
/* ===================================================
   4. UTILITY FUNCTIONS
   =================================================== */
/**
 * Capitalize the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
/**
 * Clamp a number between min and max.
 * @param {number} val
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}
/**
 * Wrap an index cyclically within [0, length).
 * @param {number} index
 * @param {number} length
 * @returns {number}
 */
function wrapIndex(index, length) {
  return ((index % length) + length) % length;
}
/* ===================================================
   5. GALLERY RENDERING
   =================================================== */
/**
 * Build the HTML for a single gallery card.
 * @param {Object} image  - Image data object
 * @param {number} index  - Index in filteredImages array
 * @returns {string} HTML string
 */
function createCardHTML(image, index) {
  return `
    <article
      class="gallery-card fade-in"
      role="listitem"
      data-id="${image.id}"
      data-index="${index}"
      tabindex="0"
      aria-label="View ${image.title} – ${capitalize(image.category)}"
      style="animation-delay: ${index * 60}ms"
    >
      <div class="card-image-wrapper">
        <img
          class="card-img"
          src="${image.src}"
          alt="${image.alt}"
          loading="lazy"
          onerror="this.src='https://placehold.co/800x600/12121f/7c6ee6?text=Image+Unavailable'"
        />
        <div class="card-overlay" aria-hidden="true">
          <span class="card-view-btn" aria-hidden="true">&#128065;</span>
        </div>
      </div>
      <div class="card-info">
        <span class="card-category">${capitalize(image.category)}</span>
        <p class="card-title">${image.title}</p>
      </div>
    </article>
  `;
}
/**
 * Render the gallery grid based on the active filter.
 * Updates filteredImages, count label, and empty state.
 */
function renderGallery() {
  // Filter images
  if (currentFilter === 'all') {
    filteredImages = [...galleryData];
  } else {
    filteredImages = galleryData.filter(img => img.category === currentFilter);
  }
  // Update count label
  const label = currentFilter === 'all' ? 'All categories' : capitalize(currentFilter);
  galleryCount.textContent = `Showing ${filteredImages.length} image${filteredImages.length !== 1 ? 's' : ''} · ${label}`;
  // Handle empty state
  if (filteredImages.length === 0) {
    galleryGrid.innerHTML = '';
    emptyState.hidden = false;
    galleryGrid.hidden = true;
    return;
  }
  emptyState.hidden = true;
  galleryGrid.hidden = false;
  // Build and inject cards
  galleryGrid.innerHTML = filteredImages.map((img, i) => createCardHTML(img, i)).join('');
  // Attach click and keyboard events to each card
  galleryGrid.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.index)));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(Number(card.dataset.index));
      }
    });
  });
}
/* ===================================================
   6. CATEGORY FILTER
   =================================================== */
/**
 * Handle filter button click — update active state and re-render.
 * @param {HTMLButtonElement} btn  - Clicked filter button
 */
function handleFilterClick(btn) {
  const filter = btn.dataset.filter;
  if (filter === currentFilter) return; // No change
  currentFilter = filter;
  // Update button states
  filterBtns.forEach(b => {
    const isActive = b.dataset.filter === filter;
    b.classList.toggle('active', isActive);
    b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
  renderGallery();
}
// Attach filter button listeners
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => handleFilterClick(btn));
});
/* ===================================================
   7. LIGHTBOX – OPEN & CLOSE
   =================================================== */
/**
 * Open the lightbox at a specific index within filteredImages.
 * @param {number} index
 */
function openLightbox(index) {
  if (!filteredImages.length) return;
  lightboxIndex = clamp(index, 0, filteredImages.length - 1);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Prevent background scroll
  updateLightboxContent();
  buildThumbnails();
  // Focus the close button for keyboard accessibility
  requestAnimationFrame(() => lightboxClose.focus());
}
/**
 * Close the lightbox and restore scrolling.
 */
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
/* ===================================================
   8. LIGHTBOX – CONTENT UPDATE
   =================================================== */
/**
 * Update the lightbox image, title, category, counter,
 * and thumbnail active state.
 */
function updateLightboxContent() {
  const image = filteredImages[lightboxIndex];
  if (!image) return;
  // Show spinner, hide image while loading
  lightboxImg.classList.add('loading');
  lightboxSpinner.classList.remove('hidden');
  // Update metadata
  lightboxTitle.textContent = image.title;
  lightboxCategory.textContent = capitalize(image.category);
  lightboxCounter.textContent = `${lightboxIndex + 1} / ${filteredImages.length}`;
  // Set image source – reveal when loaded
  lightboxImg.alt = image.alt;
  lightboxImg.src = '';
  // Small timeout so the browser resets the src properly
  setTimeout(() => {
    lightboxImg.src = image.src;
  }, 20);
  // Update active thumbnail
  document.querySelectorAll('.lightbox-thumb').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === lightboxIndex);
    if (i === lightboxIndex) {
      thumb.scrollIntoView({ inline: 'nearest', behavior: 'smooth' });
    }
  });
}
// When image finishes loading – hide spinner
lightboxImg.addEventListener('load', () => {
  lightboxImg.classList.remove('loading');
  lightboxSpinner.classList.add('hidden');
});
// If image fails to load – show fallback and hide spinner
lightboxImg.addEventListener('error', () => {
  lightboxImg.src = 'https://placehold.co/800x600/12121f/7c6ee6?text=Image+Unavailable';
  lightboxImg.classList.remove('loading');
  lightboxSpinner.classList.add('hidden');
});
/* ===================================================
   9. LIGHTBOX – NAVIGATION
   =================================================== */
/**
 * Go to the previous image (loops from first to last).
 */
function prevImage() {
  lightboxIndex = wrapIndex(lightboxIndex - 1, filteredImages.length);
  updateLightboxContent();
}
/**
 * Go to the next image (loops from last to first).
 */
function nextImage() {
  lightboxIndex = wrapIndex(lightboxIndex + 1, filteredImages.length);
  updateLightboxContent();
}
// Button listeners
lightboxPrev.addEventListener('click', prevImage);
lightboxNext.addEventListener('click', nextImage);
lightboxClose.addEventListener('click', closeLightbox);
// Backdrop click – close lightbox (but not clicking the image itself)
lightboxBackdrop.addEventListener('click', closeLightbox);
/* ===================================================
   10. LIGHTBOX – THUMBNAILS
   =================================================== */
/**
 * Build the thumbnail strip for the current filteredImages.
 */
function buildThumbnails() {
  lightboxThumbnails.innerHTML = filteredImages.map((img, i) => `
    <button
      class="lightbox-thumb ${i === lightboxIndex ? 'active' : ''}"
      role="listitem"
      data-index="${i}"
      aria-label="Go to ${img.title}"
      tabindex="${i === lightboxIndex ? '0' : '-1'}"
    >
      <img
        src="${img.src}"
        alt="${img.alt}"
        loading="lazy"
        onerror="this.src='https://placehold.co/80x60/12121f/7c6ee6?text=?'"
      />
    </button>
  `).join('');
  // Attach thumbnail click listeners
  lightboxThumbnails.querySelectorAll('.lightbox-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      lightboxIndex = Number(thumb.dataset.index);
      updateLightboxContent();
      // Update tabindex
      lightboxThumbnails.querySelectorAll('.lightbox-thumb').forEach((t, i) => {
        t.setAttribute('tabindex', i === lightboxIndex ? '0' : '-1');
      });
    });
  });
}
/* ===================================================
   11. KEYBOARD NAVIGATION
   =================================================== */
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  switch (e.key) {
    case 'ArrowLeft':
      e.preventDefault();
      prevImage();
      break;
    case 'ArrowRight':
      e.preventDefault();
      nextImage();
      break;
    case 'Escape':
      e.preventDefault();
      closeLightbox();
      break;
    default:
      break;
  }
});
/* ===================================================
   12. NAVBAR – SCROLL & MOBILE TOGGLE
   =================================================== */
// Add 'scrolled' class to navbar after scrolling down
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveNavLink();
}, { passive: true });
/**
 * Toggle mobile navigation menu.
 */
function toggleMobileNav() {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}
navToggle.addEventListener('click', toggleMobileNav);
// Close mobile nav when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});
/**
 * Highlight the active nav link based on scroll position.
 */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id], .hero[id]');
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href')?.replace('#', '');
    const isActive = href === currentSection;
    link.classList.toggle('active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : '');
  });
}
/* ===================================================
   13. SMOOTH SCROLL FOR CTA BUTTON
   =================================================== */
const exploreBtn = document.getElementById('exploreBtn');
if (exploreBtn) {
  exploreBtn.addEventListener('click', e => {
    e.preventDefault();
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}
/* ===================================================
   14. DYNAMIC FOOTER YEAR
   =================================================== */
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
/* ===================================================
   15. INTERSECTION OBSERVER – Reveal on scroll
   =================================================== */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px',
};
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);
/**
 * Observe cards for scroll reveal after rendering.
 * Called after renderGallery() populates the DOM.
 */
function observeGalleryCards() {
  galleryGrid.querySelectorAll('.gallery-card').forEach(card => {
    card.style.animationPlayState = 'paused';
    revealObserver.observe(card);
  });
}
// Override renderGallery to also observe cards
const _renderGallery = renderGallery;
/* ===================================================
   16. FEATURE CARD REVEAL OBSERVER
   =================================================== */
document.querySelectorAll('.feature-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = `opacity 0.5s ease ${i * 120}ms, transform 0.5s ease ${i * 120}ms`;
  const featureObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
      featureObserver.disconnect();
    }
  }, { threshold: 0.15 });
  featureObserver.observe(card);
});
/* ===================================================
   17. INITIALISATION
   =================================================== */
/**
 * Initialize the application on DOM ready.
 */
function init() {
  // Render full gallery on load
  renderGallery();
  // Observe gallery cards for scroll reveal
  observeGalleryCards();
  // Set initial nav active state
  updateActiveNavLink();
  console.info('PixelVault Gallery initialized — %d images loaded.', galleryData.length);
}
// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

