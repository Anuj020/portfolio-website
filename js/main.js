/* ═══════════════════════════════════════════════════════════════
   MAIN.JS — Portfolio Interactions
   Smooth scroll, scroll reveal, sticky nav, mobile menu
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── DOM References ──────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const contactForm = document.getElementById('contactForm');
  const allNavLinks = document.querySelectorAll('.navbar__link');
  const sections = document.querySelectorAll('section[id]');

  // ─── Mobile Overlay ──────────────────────────────────────────
  // Create overlay element for mobile menu
  const overlay = document.createElement('div');
  overlay.className = 'mobile-overlay';
  document.body.appendChild(overlay);


  /* ═══════════════════════════════════════════════════════════
     1. STICKY NAVBAR — Background change on scroll
     ═══════════════════════════════════════════════════════════ */
  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });


  /* ═══════════════════════════════════════════════════════════
     2. ACTIVE SECTION HIGHLIGHTING
     Highlights the nav link corresponding to the visible section
     ═══════════════════════════════════════════════════════════ */
  function highlightActiveSection() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        allNavLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveSection, { passive: true });


  /* ═══════════════════════════════════════════════════════════
     3. SMOOTH SCROLL — Click navigation
     ═══════════════════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();

        // Close mobile menu if open
        closeMobileMenu();

        // Scroll to target
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });


  /* ═══════════════════════════════════════════════════════════
     4. MOBILE HAMBURGER MENU
     ═══════════════════════════════════════════════════════════ */
  function openMobileMenu() {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    navLinks.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  overlay.addEventListener('click', closeMobileMenu);

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });


  /* ═══════════════════════════════════════════════════════════
     5. SCROLL REVEAL ANIMATIONS — IntersectionObserver
     Elements with class "reveal" fade in when scrolled into view
     ═══════════════════════════════════════════════════════════ */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      // Fallback: show everything immediately
      reveals.forEach(function (el) {
        el.classList.add('revealed');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Stagger animations for sibling elements
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          let delay = 0;

          siblings.forEach(function (sibling) {
            if (sibling === entry.target || entry.target.contains(sibling)) {
              return;
            }
          });

          entry.target.style.transitionDelay = delay + 'ms';
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    reveals.forEach(function (el, index) {
      // Add stagger delay based on position in parent
      const parent = el.parentElement;
      const siblings = Array.from(parent.querySelectorAll(':scope > .reveal'));
      const siblingIndex = siblings.indexOf(el);
      if (siblingIndex > 0) {
        el.style.transitionDelay = (siblingIndex * 100) + 'ms';
      }

      observer.observe(el);
    });
  }

  initScrollReveal();


  /* ═══════════════════════════════════════════════════════════
     6. CONTACT FORM HANDLER
     Uses mailto: as fallback with formatted subject/body
     ═══════════════════════════════════════════════════════════ */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !subject || !message) {
        return;
      }

      // Build mailto link with proper encoding
      const mailtoBody = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      const mailtoLink = 'mailto:2000anujpatel@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(mailtoBody);

      window.location.href = mailtoLink;

      // Show success feedback
      var btn = contactForm.querySelector('button[type="submit"]');
      var originalText = btn.innerHTML;
      btn.innerHTML = 'Message Sent! ✓';
      btn.style.background = '#2d7d46';

      setTimeout(function () {
        btn.innerHTML = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    });
  }


  /* ═══════════════════════════════════════════════════════════
     7. SCROLL DOWN INDICATOR — Hide after scrolling
     ═══════════════════════════════════════════════════════════ */
  var scrollIndicator = document.querySelector('.hero__scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 200) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = '';
      }
    }, { passive: true });
  }


  /* ═══════════════════════════════════════════════════════════
     8. PARALLAX EFFECT — Subtle hero background movement
     ═══════════════════════════════════════════════════════════ */
  var heroSection = document.querySelector('.hero');
  if (heroSection) {
    window.addEventListener('scroll', function () {
      var scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroSection.style.transform = 'translateY(' + (scrolled * 0.2) + 'px)';
      }
    }, { passive: true });
  }

})();
