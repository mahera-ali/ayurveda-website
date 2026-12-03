/* ==========================================================================
   Dr. Veda — Reusable Cinematic Preloader Component
   Uses GSAP when available with non-blocking Web Animations / CSS fallback.
   ========================================================================== */

(function () {
  'use strict';

  function initDrVedaPreloader(options) {
    const config = Object.assign(
      {
        preloaderId: 'drvedaPreloader',
        storageKey: 'drveda_intro_played',
        mainSelector: 'main',
        headerSelector: '.site-header',
        gsapWaitMs: 260
      },
      options || {}
    );

    const preloader = document.getElementById(config.preloaderId);
    const root = document.documentElement;
    if (!preloader) {
      root.classList.remove('preloader-pending');
      return;
    }

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldPlay = !prefersReducedMotion && root.classList.contains('preloader-pending');

    if (!shouldPlay) {
      preloader.hidden = true;
      preloader.setAttribute('aria-hidden', 'true');
      root.classList.remove('preloader-pending');
      return;
    }

    const leafWrap = preloader.querySelector('.preloader-leaf-layer');
    const wordmarkWrap = preloader.querySelector('.preloader-wordmark-layer');
    const taglineEl = preloader.querySelector('.preloader-tagline');
    const progressFill = preloader.querySelector('.preloader-progress-fill');
    const skipBtn = preloader.querySelector('.preloader-skip-btn');
    const bgLeaves = Array.from(preloader.querySelectorAll('.preloader-bg-leaf'));
    const mainEl = document.querySelector(config.mainSelector);
    const headerEl = document.querySelector(config.headerSelector);

    let started = false;
    let finished = false;
    let activeTimeline = null;
    let failsafeTimer = null;

    try {
      window.sessionStorage.setItem(config.storageKey, '1');
    } catch {
      // Ignore storage restrictions
    }

    function completePreloader(immediate) {
      if (finished) return;
      finished = true;

      if (failsafeTimer) {
        window.clearTimeout(failsafeTimer);
        failsafeTimer = null;
      }

      if (activeTimeline && typeof activeTimeline.kill === 'function') {
        activeTimeline.kill();
      }

      const finishCleanup = () => {
        preloader.hidden = true;
        preloader.setAttribute('aria-hidden', 'true');
        root.classList.remove('preloader-pending');
        if (mainEl) {
          mainEl.style.transform = '';
          mainEl.style.opacity = '';
        }
        if (headerEl) {
          headerEl.style.opacity = '';
        }
      };

      if (immediate) {
        finishCleanup();
        return;
      }

      if (window.gsap) {
        const exitTl = window.gsap.timeline({ onComplete: finishCleanup });
        if (mainEl) {
          window.gsap.set(mainEl, { transformOrigin: 'center top' });
          exitTl.fromTo(
            mainEl,
            { opacity: 0.85, scale: 1.022 },
            { opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            0
          );
        }
        exitTl.to(
          preloader,
          { opacity: 0, scale: 1.015, duration: 0.55, ease: 'power2.inOut' },
          0
        );
      } else {
        preloader.classList.add('is-exiting');
        if (mainEl && typeof mainEl.animate === 'function') {
          mainEl.animate(
            [
              { opacity: 0.85, transform: 'scale(1.022)' },
              { opacity: 1, transform: 'scale(1)' }
            ],
            { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
          );
        }
        window.setTimeout(finishCleanup, 560);
      }
    }

    function startSequence() {
      if (started || finished) return;
      started = true;

      if (window.gsap) {
        const gsap = window.gsap;

        gsap.set(leafWrap, {
          opacity: 0,
          scale: 0.86,
          clipPath: 'inset(65.1% 0% 34.9% 0%)',
          transformOrigin: 'center 42%'
        });
        gsap.set(wordmarkWrap, { opacity: 0, y: 16 });
        gsap.set(taglineEl, { opacity: 0, y: 10, letterSpacing: '0.22em' });
        gsap.set(progressFill, { scaleX: 0, transformOrigin: 'left center' });
        if (bgLeaves.length) {
          gsap.set(bgLeaves, { opacity: 0, scale: 0.94 });
        }

        activeTimeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          onComplete: () => completePreloader(false)
        });

        if (bgLeaves.length) {
          activeTimeline.to(
            bgLeaves,
            { opacity: 0.14, scale: 1, duration: 0.9, stagger: 0.1, ease: 'power2.out' },
            0
          );
        }

        activeTimeline
          .to(
            leafWrap,
            {
              opacity: 1,
              scale: 1,
              clipPath: 'inset(0% 0% 34.9% 0%)',
              duration: 0.82,
              ease: 'power3.out'
            },
            0.08
          )
          .to(
            wordmarkWrap,
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              ease: 'power3.out'
            },
            0.68
          )
          .to(
            taglineEl,
            {
              opacity: 1,
              y: 0,
              letterSpacing: '0.14em',
              duration: 0.6,
              ease: 'power2.out'
            },
            1.02
          )
          .to(
            progressFill,
            {
              scaleX: 1,
              duration: 0.85,
              ease: 'power2.inOut'
            },
            1.02
          )
          .to({}, { duration: 0.34 });
      } else {
        preloader.classList.add('is-fallback-playing');
        window.setTimeout(() => completePreloader(false), 2200);
      }
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', () => completePreloader(false));
    }

    const onKeySkip = (e) => {
      if (e.key === 'Escape' && !finished) {
        completePreloader(false);
        document.removeEventListener('keydown', onKeySkip);
      }
    };
    document.addEventListener('keydown', onKeySkip);

    // Hard failsafe ensures preloader never stalls on slow devices
    failsafeTimer = window.setTimeout(() => completePreloader(true), 3800);

    if (window.gsap) {
      startSequence();
    } else {
      const startAt = Date.now();
      const pollTimer = window.setInterval(() => {
        if (window.gsap || Date.now() - startAt >= config.gsapWaitMs) {
          window.clearInterval(pollTimer);
          startSequence();
        }
      }, 25);
    }
  }

  window.initDrVedaPreloader = initDrVedaPreloader;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initDrVedaPreloader());
  } else {
    initDrVedaPreloader();
  }
})();
