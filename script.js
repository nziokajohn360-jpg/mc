/* =============================================
   MC KEVIN THE HOST — MAIN JAVASCRIPT
   script.js
   All interactivity and animations
============================================= */

'use strict';

/* ── DOM REFS ── */
const introOverlay   = document.getElementById('intro-overlay');
const mainSite       = document.getElementById('main-site');
const enterBtn       = document.getElementById('enter-btn');
const introLine1     = document.getElementById('intro-line-1');
const introLine2     = document.getElementById('intro-line-2');
const siteHeader     = document.getElementById('site-header');
const hamburger      = document.getElementById('hamburger');
const mobileMenu     = document.getElementById('mobile-menu');
const playBtn        = document.getElementById('play-btn');
const videoModal     = document.getElementById('video-modal');
const modalClose     = document.getElementById('modal-close');
const modalBackdrop  = document.getElementById('modal-backdrop');
const floatingWa     = document.getElementById('floating-wa');
const vpParticles    = document.getElementById('vp-particles');
const checkAvailBtn  = document.getElementById('check-avail-btn');
const typedTagline   = document.getElementById('typed-tagline');
const marqueeTrack   = document.getElementById('marquee-track');


/* ============================================
   1. INTRO SEQUENCE
   Staggered text reveal → Enter button
============================================= */
(function initIntro() {

  // Animate first line words
  const words1 = introLine1.querySelectorAll('.intro-word');
  words1.forEach((word, i) => {
    setTimeout(() => word.classList.add('visible'), 300 + i * 180);
  });

  // After first line settles, swap to second line
  setTimeout(() => {
    introLine1.style.transition = 'opacity 0.5s, transform 0.5s';
    introLine1.style.opacity    = '0';
    introLine1.style.transform  = 'translateY(-20px)';

    setTimeout(() => {
      introLine1.classList.add('hidden');
      introLine2.classList.remove('hidden');

      const words2 = introLine2.querySelectorAll('.intro-word');
      words2.forEach((word, i) => {
        setTimeout(() => word.classList.add('visible'), 100 + i * 200);
      });

      // Show enter button after second line
      setTimeout(() => {
        enterBtn.classList.remove('hidden');
        setTimeout(() => enterBtn.classList.add('visible'), 50);
      }, 900);

    }, 500);
  }, 2200);

})();


/* Enter button click — dismiss intro, show site */
enterBtn.addEventListener('click', function dismissIntro() {
  // Lock scroll during transition
  document.body.classList.add('no-scroll');

  // Fade out overlay
  introOverlay.classList.add('fade-out');

  // Reveal main site
  mainSite.classList.remove('hidden');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mainSite.classList.add('visible');
      document.body.classList.remove('no-scroll');
    });
  });

  // Show floating WhatsApp button after site is visible
  setTimeout(() => floatingWa.classList.add('visible'), 1200);

  // Start all site-level effects
  setTimeout(() => {
    startTypingEffect();
    startCounters();
    initParticles();
  }, 400);
});


/* ============================================
   2. TYPING EFFECT
   Cycles through tagline phrases
============================================= */
const taglinePhrases = [
  'Bringing Energy. Creating Moments. Owning The Stage.',
  'Nairobi\'s Most In-Demand MC.',
  'Your Event. Elevated.',
  '500+ Events. Zero Boring Nights.',
];

let phraseIndex    = 0;
let charIndex      = 0;
let isDeleting     = false;
let typingTimeout  = null;

function typeChar() {
  const current = taglinePhrases[phraseIndex];

  if (!isDeleting) {
    // Typing forward
    typedTagline.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      // Pause at end before deleting
      typingTimeout = setTimeout(() => {
        isDeleting = true;
        typeChar();
      }, 2800);
      return;
    }
  } else {
    // Deleting
    typedTagline.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % taglinePhrases.length;
    }
  }

  const speed = isDeleting ? 30 : 60;
  typingTimeout = setTimeout(typeChar, speed);
}

function startTypingEffect() {
  clearTimeout(typingTimeout);
  typeChar();
}


/* ============================================
   3. ANIMATED STAT COUNTERS
   Count up from 0 to target value
============================================= */
function startCounters() {
  const stats = document.querySelectorAll('.stat__num[data-count]');

  stats.forEach(el => {
    const target   = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const stepTime = 16; // ~60fps
    const steps    = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, stepTime);
  });
}


/* ============================================
   4. FLOATING PARTICLES (video bg)
============================================= */
function initParticles() {
  if (!vpParticles) return;

  const colors = ['#00f0ff', '#8b5cf6', '#ff2d6e', '#ffffff'];
  const count  = 28;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size   = Math.random() * 4 + 1;
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const left   = Math.random() * 100;
    const delay  = Math.random() * 12;
    const dur    = Math.random() * 10 + 8;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      animation-duration: ${dur}s;
      animation-delay: -${delay}s;
      box-shadow: 0 0 ${size * 3}px ${color};
    `;

    vpParticles.appendChild(p);
  }
}


/* ============================================
   5. STICKY HEADER — Add class on scroll
============================================= */
function handleHeaderScroll() {
  if (window.scrollY > 40) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });


/* ============================================
   6. MOBILE MENU TOGGLE
============================================= */
hamburger.addEventListener('click', function () {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen.toString());
  mobileMenu.setAttribute('aria-hidden', (!isOpen).toString());

  // Prevent body scroll when menu open
  document.body.classList.toggle('no-scroll', isOpen);
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}


/* ============================================
   7. SMOOTH SCROLL
   Handles all internal anchor links
============================================= */
document.addEventListener('click', function (e) {
  const anchor = e.target.closest('a[href^="#"]');
  if (!anchor) return;

  const target = document.querySelector(anchor.getAttribute('href'));
  if (!target) return;

  e.preventDefault();

  const headerOffset = parseInt(getComputedStyle(document.documentElement)
    .getPropertyValue('--header-h'), 10) || 72;

  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({ top, behavior: 'smooth' });
  closeMobileMenu();
});


/* ============================================
   8. VIDEO MODAL
============================================= */
playBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && videoModal.classList.contains('open')) {
    closeModal();
  }
});

function openModal() {
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  modalClose.focus();
}

function closeModal() {
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  playBtn.focus();
}


/* ============================================
   9. SCROLL REVEAL
   IntersectionObserver for fade-in elements
============================================= */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.event-card, .why-statement, .gallery-item, .stat, .booking-inner'
  );

  // Add reveal class
  revealEls.forEach((el, i) => {
    el.classList.add('reveal-up');
    // Stagger cards in same parent
    const siblings = el.parentElement.querySelectorAll('.event-card, .gallery-item');
    if (siblings.length > 1) {
      const idx = Array.from(siblings).indexOf(el);
      el.style.transitionDelay = `${idx * 0.08}s`;
    }
  });

  // Why statements use their own delay via CSS, but we still observe them
  const whyStatements = document.querySelectorAll('.why-statement');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px',
  });

  revealEls.forEach(el    => observer.observe(el));
  whyStatements.forEach(el => observer.observe(el));
}


/* ============================================
   10. SECTION LABEL REVEAL
   Animate .section-label and .section-title
============================================= */
function initSectionHeaders() {
  const headers = document.querySelectorAll('.section-header, .why-left, .booking-inner > *');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'none';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  headers.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.19,1,0.22,1), transform 0.8s cubic-bezier(0.19,1,0.22,1)';
    obs.observe(el);
  });
}


/* ============================================
   11. EVENT CARD — keyboard support
   Cards should activate on Enter/Space
============================================= */
document.querySelectorAll('.event-card').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const cta = card.querySelector('.event-card__cta');
      if (cta) cta.click();
    }
  });
});


/* ============================================
   12. CHECK AVAILABILITY BUTTON
   Simple UI feedback animation
============================================= */
if (checkAvailBtn) {
  checkAvailBtn.addEventListener('click', function () {
    const originalHTML = this.innerHTML;

    // Briefly change button text
    this.innerHTML = '<span>Checking…</span>';
    this.disabled  = true;
    this.style.opacity = '0.8';

    setTimeout(() => {
      this.innerHTML = '<span>✓ Date Available! WhatsApp Kevin →</span>';
      this.style.opacity = '1';
      this.style.background = '#25d366';
      this.style.color = '#fff';
    }, 1400);

    setTimeout(() => {
      this.innerHTML  = originalHTML;
      this.disabled   = false;
      this.style.background = '';
      this.style.color  = '';
      this.style.opacity  = '1';
    }, 4000);
  });
}


/* ============================================
   13. GALLERY ITEMS — keyboard hover
============================================= */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      item.querySelector('.gph-overlay').style.opacity = '1';
    }
  });
  item.addEventListener('blur', () => {
    item.querySelector('.gph-overlay').style.opacity = '';
  });
});


/* ============================================
   14. MARQUEE — Duplicate content check
   Ensure enough content for seamless loop
============================================= */
(function ensureMarqueeLoop() {
  if (!marqueeTrack) return;
  // Content is already doubled in HTML; JS duplication not needed
  // but we guard against very wide screens
  const trackWidth = marqueeTrack.scrollWidth;
  const viewWidth  = window.innerWidth;

  if (trackWidth < viewWidth * 2) {
    marqueeTrack.innerHTML += marqueeTrack.innerHTML;
  }
})();


/* ============================================
   15. PARALLAX TILT on event cards (desktop)
============================================= */
function initCardTilt() {
  if (window.matchMedia('(hover: none)').matches) return; // skip touch devices

  document.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect    = this.getBoundingClientRect();
      const cx      = rect.left + rect.width  / 2;
      const cy      = rect.top  + rect.height / 2;
      const dx      = (e.clientX - cx) / (rect.width  / 2);
      const dy      = (e.clientY - cy) / (rect.height / 2);
      const rotateX = dy * -6;
      const rotateY = dx * 6;

      this.style.transform = `translateY(-8px) scale(1.01) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = '';
    });
  });
}


/* ============================================
   16. CURSOR GLOW EFFECT (desktop only)
============================================= */
function initCursorGlow() {
  if (window.matchMedia('(hover: none)').matches) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,240,255,0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    transition: left 0.12s ease, top 0.12s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}


/* ============================================
   17. ACTIVE NAV LINK HIGHLIGHT
   Highlights nav item matching current section
============================================= */
function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link:not(.nav-link--cta)');
  const headerH   = parseInt(getComputedStyle(document.documentElement)
                      .getPropertyValue('--header-h'), 10) || 72;

  function onScroll() {
    let current = '';

    sections.forEach(section => {
      const top = section.offsetTop - headerH - 80;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      const href = link.getAttribute('href').replace('#', '');
      if (href === current) {
        link.style.color = 'var(--neon)';
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}


/* ============================================
   INITIALISE SITE-LEVEL FEATURES
   (runs immediately — don't need intro done)
============================================= */
initScrollReveal();
initSectionHeaders();
initCardTilt();
initCursorGlow();
initActiveNav();


/* ============================================
   ACCESSIBILITY — skip to main content
============================================= */
(function addSkipLink() {
  const skip = document.createElement('a');
  skip.href      = '#video-section';
  skip.textContent = 'Skip to content';
  skip.style.cssText = `
    position: fixed;
    top: -40px;
    left: 12px;
    background: var(--neon);
    color: var(--black);
    padding: 8px 16px;
    border-radius: 0 0 8px 8px;
    font-weight: 700;
    font-size: 0.85rem;
    z-index: 10000;
    transition: top 0.3s;
  `;
  skip.addEventListener('focus', () => { skip.style.top = '0'; });
  skip.addEventListener('blur',  () => { skip.style.top = '-40px'; });
  document.body.prepend(skip);
})();


/* ============================================
   WINDOW RESIZE — Close mobile menu
============================================= */
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    closeMobileMenu();
  }
}, { passive: true });


/* ============================================
   CONSOLE EASTER EGG 🎤
============================================= */
console.log(
  '%c🎤 MC KEVIN THE HOST',
  'font-family: sans-serif; font-size: 24px; font-weight: bold; color: #00f0ff; text-shadow: 0 0 10px #00f0ff;'
);
console.log(
  '%cBringing Energy. Creating Moments. Owning The Stage.\nNairobi, Kenya 🇰🇪',
  'font-family: sans-serif; font-size: 13px; color: #888;'
);
