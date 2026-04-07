// ===== AquaDrip – Gallery Page Script =====

document.addEventListener('DOMContentLoaded', () => {

  // ─── MOBILE HAMBURGER MENU ────────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // ─── SCROLL TO TOP ────────────────────────────────────
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── FILTER TABS ─────────────────────────────────────
  const filterTabs = document.querySelectorAll('.filter-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryGrid = document.getElementById('gallery-grid');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      // Filter items with animation
      let delay = 0;
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          item.classList.remove('hide');
          item.style.display = '';
          item.classList.add('show');
          item.style.animationDelay = `${delay * 0.08}s`;
          delay++;
        } else {
          item.classList.add('hide');
          item.classList.remove('show');
          // After animation, hide completely
          setTimeout(() => {
            if (item.classList.contains('hide')) {
              item.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });

  // ─── LIGHTBOX ─────────────────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');

  let currentIndex = 0;
  let visibleItems = [];

  const getVisibleItems = () => {
    return Array.from(galleryItems).filter(item => !item.classList.contains('hide'));
  };

  const openLightbox = (index) => {
    visibleItems = getVisibleItems();
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  const updateLightbox = () => {
    const item = visibleItems[currentIndex];
    if (!item) return;

    const img = item.querySelector('.gallery-image img');
    const title = item.querySelector('.gallery-overlay h3');
    const desc = item.querySelector('.gallery-overlay p');

    // Use higher quality image
    const src = img.src.replace('w=600', 'w=1200').replace('w=900', 'w=1400');
    lightboxImg.src = src;
    lightboxImg.alt = img.alt;

    lightboxCaption.innerHTML = `
      <strong>${title ? title.textContent : ''}</strong>
      ${desc ? desc.textContent : ''}
    `;

    lightboxCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
  };

  const nextImage = () => {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightbox();
  };

  const prevImage = () => {
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightbox();
  };

  // Click on gallery items to open lightbox
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', (e) => {
      if (e.target.closest('.gallery-zoom-btn')) {
        // Zoom button clicked
      }
      const visItems = getVisibleItems();
      const visIndex = visItems.indexOf(item);
      openLightbox(visIndex >= 0 ? visIndex : 0);
    });
  });

  // Lightbox controls
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
  lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });

  // Close on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    switch (e.key) {
      case 'Escape': closeLightbox(); break;
      case 'ArrowRight': nextImage(); break;
      case 'ArrowLeft': prevImage(); break;
    }
  });

  // ─── TOUCH SWIPE FOR LIGHTBOX ─────────────────────────
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextImage(); // Swipe left = next
      } else {
        prevImage(); // Swipe right = prev
      }
    }
  }, { passive: true });

  // ─── GALLERY ITEMS LOAD ANIMATION ────────────────────
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  };

  const itemObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${i * 0.1}s`;
        entry.target.classList.add('show');
        itemObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  galleryItems.forEach(item => itemObserver.observe(item));

});
