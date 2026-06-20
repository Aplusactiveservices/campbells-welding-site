/* ============================================================
   CAMPBELL'S WELDING & FABRICATION — MAIN JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- STICKY NAV ---- */
  const nav = document.querySelector('.nav');
  const SCROLL_THRESHOLD = 60;

  function updateNav() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      nav.classList.add('scrolled');
      nav.classList.remove('transparent');
    } else {
      nav.classList.remove('scrolled');
      nav.classList.add('transparent');
    }
  }

  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  /* ---- MOBILE MENU ---- */
  const menuBtn = document.querySelector('.nav-menu-btn');
  const drawer = document.querySelector('.nav-drawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.classList.toggle('open');
      drawer.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- SCROLL REVEAL (Intersection Observer) ---- */
  const revealClasses = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];
  const revealEls = document.querySelectorAll(revealClasses.join(', '));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- COUNTER ANIMATION ---- */
  const statNumbers = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function update(timestamp) {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  /* ---- VIDEO PLAY BUTTONS ---- */
  document.querySelectorAll('.video-item').forEach(item => {
    const video = item.querySelector('video');
    const playBtn = item.querySelector('.video-play-btn');

    if (!video || !playBtn) return;

    playBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        playBtn.style.opacity = '0';
        playBtn.style.pointerEvents = 'none';
      }
    });

    video.addEventListener('pause', () => {
      playBtn.style.opacity = '1';
      playBtn.style.pointerEvents = 'all';
    });

    video.addEventListener('ended', () => {
      playBtn.style.opacity = '1';
      playBtn.style.pointerEvents = 'all';
    });
  });

  /* ---- FILE UPLOAD PREVIEW ---- */
  const fileInput = document.querySelector('#jobImages');
  const preview = document.querySelector('#imagePreview');

  if (fileInput && preview) {
    fileInput.addEventListener('change', () => {
      preview.innerHTML = '';
      const files = Array.from(fileInput.files).slice(0, 8);

      files.forEach(file => {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = e => {
          const wrap = document.createElement('div');
          wrap.className = 'file-preview-item';
          const img = document.createElement('img');
          img.src = e.target.result;
          img.alt = 'Preview';
          wrap.appendChild(img);
          preview.appendChild(wrap);
        };
        reader.readAsDataURL(file);
      });
    });

    // Drag and drop
    const dropArea = document.querySelector('.file-upload-area');
    if (dropArea) {
      ['dragenter', 'dragover'].forEach(evt => {
        dropArea.addEventListener(evt, e => {
          e.preventDefault();
          dropArea.classList.add('drag-over');
        });
      });

      ['dragleave', 'drop'].forEach(evt => {
        dropArea.addEventListener(evt, () => {
          dropArea.classList.remove('drag-over');
        });
      });

      dropArea.addEventListener('drop', e => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length) {
          fileInput.files = files;
          fileInput.dispatchEvent(new Event('change'));
        }
      });
    }
  }

  /* ---- QUOTE FORM SUBMIT ---- */
  const quoteForm = document.querySelector('#quoteForm');

  if (quoteForm) {
    quoteForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = quoteForm.querySelector('[type="submit"]');
      const original = btn.innerHTML;

      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Quote Request Sent!';
      btn.disabled = true;
      btn.style.background = '#2d6a4f';

      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        btn.style.background = '';
        quoteForm.reset();
        const previewEl = document.querySelector('#imagePreview');
        if (previewEl) previewEl.innerHTML = '';
      }, 4000);
    });
  }

  /* ---- SMOOTH SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '76', 10);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- FLOATING BUTTON VISIBILITY ---- */
  const floatingBtn = document.querySelector('.floating-quote-btn');

  if (floatingBtn) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 400;
      floatingBtn.style.opacity = scrolled ? '1' : '0';
      floatingBtn.style.pointerEvents = scrolled ? 'all' : 'none';
    }, { passive: true });
  }

  /* ---- PORTFOLIO HOVER (touch devices) ---- */
  if ('ontouchstart' in window) {
    document.querySelectorAll('.portfolio-item').forEach(item => {
      item.addEventListener('click', () => {
        item.classList.toggle('touch-active');
      });
    });
  }

});
