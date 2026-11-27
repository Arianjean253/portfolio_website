/* ==========================================================================
   Portfolio Interactive Scripts (Vanilla JavaScript)
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js-enabled');

  /* ------------------------------------------------------------------------
     1. Footer Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Image Fallback Handler (Zero-Broken-Image Resilience)
     ------------------------------------------------------------------------ */
  const mediaImages = document.querySelectorAll('.photo-frame img, .project-media img');
  mediaImages.forEach((img) => {
    const markFallback = () => {
      if (img.parentElement) {
        img.parentElement.classList.add('is-fallback');
      }
    };

    img.addEventListener('error', markFallback);
    if (img.complete && img.naturalWidth === 0) {
      markFallback();
    }
  });

  /* ------------------------------------------------------------------------
     3. Mobile Hamburger Menu Toggle
     ------------------------------------------------------------------------ */
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setMenuOpen(isOpen) {
    if (!menuToggleBtn || !mobileNav) return;
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    menuToggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileNav.hidden = !isOpen;
  }

  if (menuToggleBtn && mobileNav) {
    menuToggleBtn.addEventListener('click', () => {
      const isCurrentlyOpen = menuToggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isCurrentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Smooth Scrolling to Sections
     ------------------------------------------------------------------------ */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      if (history.pushState) {
        try {
          history.pushState(null, '', targetId);
        } catch (error) {
          // Some browsers reject history updates for file:// documents.
          // The in-page scroll above still works, so this is safe to ignore.
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Highlight Active Nav Link on Scroll
     ------------------------------------------------------------------------ */
  const trackedSections = document.querySelectorAll('main section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function setActiveLink(sectionId) {
    allNavLinks.forEach((link) => {
      const matches = link.getAttribute('data-section') === sectionId;
      link.classList.toggle('is-active', matches);
      if (matches) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    trackedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     7. Subtle Fade-In Animation on Scroll
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     8. Contact Form Front-End Validation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formStatus = document.getElementById('form-status');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, message) {
    const errorEl = document.getElementById(`${input.id}-error`);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = `Error: ${message}`;
      return false;
    }
    input.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      return setFieldError(nameInput, 'Please enter your name.');
    }
    if (value.length < 2) {
      return setFieldError(nameInput, 'Name must be at least 2 characters.');
    }
    return setFieldError(nameInput, '');
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return setFieldError(emailInput, 'Please enter your email address.');
    }
    if (!emailPattern.test(value)) {
      return setFieldError(emailInput, 'Please enter a valid email address (e.g., name@domain.com).');
    }
    return setFieldError(emailInput, '');
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      return setFieldError(messageInput, 'Please enter a message.');
    }
    if (value.length < 10) {
      return setFieldError(messageInput, 'Message must be at least 10 characters long.');
    }
    return setFieldError(messageInput, '');
  }

  if (contactForm && nameInput && emailInput && messageInput && formStatus) {
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        formStatus.hidden = false;
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please fix the highlighted errors above before submitting.';

        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      const senderName = nameInput.value.trim();
      contactForm.reset();
      [nameInput, emailInput, messageInput].forEach((input) =>
        input.removeAttribute('aria-invalid')
      );

      formStatus.hidden = false;
      formStatus.className = 'form-status is-success';
      formStatus.textContent = `Thank you, ${senderName}. Your message passed validation and is ready to send via arianjean.astorga@wvsu.edu.ph.`;
    });
  }
})();
