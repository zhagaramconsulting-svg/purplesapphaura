(() => {
  'use strict';

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  const closeNav = () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  const openNav = () => {
    mainNav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.contains('is-open');
    isOpen ? closeNav() : openNav();
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 940) closeNav();
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('is-open');
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- Multi-step reflection form ---------- */
  const form = document.getElementById('reflectionForm');
  if (form) {
    const steps = Array.from(form.querySelectorAll('.form-step'));
    const stepDots = Array.from(document.querySelectorAll('.steps .step'));
    const stepLines = Array.from(document.querySelectorAll('.steps .step-line'));
    const backBtn = document.getElementById('formBack');
    const nextBtn = document.getElementById('formNext');
    const submitBtn = document.getElementById('formSubmit');
    const successMsg = document.querySelector('.form-success');
    let current = 0;

    const render = () => {
      steps.forEach((step, i) => step.classList.toggle('is-active', i === current));
      stepDots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === current);
        dot.classList.toggle('is-done', i < current);
      });
      stepLines.forEach((line, i) => line.classList.toggle('is-done', i < current));

      backBtn.disabled = current === 0;
      const isLast = current === steps.length - 1;
      nextBtn.hidden = isLast;
      submitBtn.hidden = !isLast;
    };

    const validateStep = () => {
      const fields = steps[current].querySelectorAll('[required]');
      for (const field of fields) {
        if (!field.value.trim()) {
          field.focus();
          field.style.borderColor = '#b5495a';
          return false;
        }
        field.style.borderColor = '';
      }
      return true;
    };

    nextBtn.addEventListener('click', () => {
      if (!validateStep()) return;
      if (current < steps.length - 1) {
        current += 1;
        render();
      }
    });

    backBtn.addEventListener('click', () => {
      if (current > 0) {
        current -= 1;
        render();
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep()) return;
      steps.forEach((s) => (s.style.display = 'none'));
      document.querySelector('.form-nav').style.display = 'none';
      document.querySelector('.steps').style.display = 'none';
      successMsg.hidden = false;
      form.reset();
    });

    render();
  }
})();
