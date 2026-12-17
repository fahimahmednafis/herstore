// HerStore by Zagle — GSAP animations
// Everything is visible by default; animations only run when GSAP loads
// and the visitor has not asked for reduced motion.

(function () {
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!window.gsap) return;
  const { gsap } = window;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  // Count a number up from 0 when it scrolls into view (or immediately).
  function countUp(el, opts = {}) {
    const target = Number(el.dataset.count);
    if (!target) return;
    const obj = { v: 0 };
    el.textContent = '0';
    gsap.to(obj, {
      v: target,
      duration: opts.duration || 1.4,
      ease: 'power2.out',
      delay: opts.delay || 0,
      scrollTrigger: opts.trigger ? { trigger: opts.trigger, start: 'top 85%', once: true } : undefined,
      onUpdate: () => { el.textContent = fmt(obj.v); },
    });
  }

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // ---------- Hero entrance ----------
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('[data-hero]', { y: 28, opacity: 0, duration: 0.9, stagger: 0.1 })
      .from('.hero-arch', { scaleY: 0.6, opacity: 0, duration: 1.1 }, 0.1)
      .from('.hero-portrait', { y: 40, opacity: 0, duration: 1.1 }, 0.2)
      .from('.hero-title .hl', { backgroundSize: '0% 38%', duration: 0.8, ease: 'power2.inOut' }, 0.7)
      .from('.float-order', { x: -30, opacity: 0, scale: 0.92, duration: 0.7, ease: 'back.out(1.6)' }, 0.9)
      .from('.float-live', { x: 30, opacity: 0, scale: 0.92, duration: 0.7, ease: 'back.out(1.6)' }, 1.05);

    // Gentle float on the hero cards after they land
    gsap.to('.float-order', { y: -8, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
    gsap.to('.float-live', { y: 8, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 });
    gsap.to('.live-dot', { scale: 1.25, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1 });

    // Hero counters
    document.querySelectorAll('.hero-stats [data-count]').forEach((el, i) => countUp(el, { delay: 0.8 + i * 0.1 }));

    // ---------- Integrations marquee ----------
    const track = document.querySelector('.marquee-track');
    if (track) {
      // Duplicate the pills once so the loop is seamless
      track.innerHTML += track.innerHTML;
      track.querySelectorAll('li').forEach((li, i, all) => { if (i >= all.length / 2) li.setAttribute('aria-hidden', 'true'); });
      const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });
      track.addEventListener('mouseenter', () => gsap.to(loop, { timeScale: 0.15, duration: 0.6 }));
      track.addEventListener('mouseleave', () => gsap.to(loop, { timeScale: 1, duration: 0.6 }));
    }

    if (!window.ScrollTrigger) return;

    // ---------- Generic reveals ----------
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 32, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    gsap.utils.toArray('[data-stagger]').forEach((group) => {
      gsap.from(group.children, {
        y: 28, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: group, start: 'top 85%', once: true },
      });
    });

    // Highlighter wipe on the other serif highlights
    gsap.utils.toArray('.statement .hl, .final-title .hl').forEach((el) => {
      gsap.from(el, {
        backgroundSize: '0% 38%', duration: 0.9, ease: 'power2.inOut',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
    });

    // ---------- Package: strike the old price, land the new one ----------
    const pkg = document.querySelector('.package');
    if (pkg) {
      const ptl = gsap.timeline({ scrollTrigger: { trigger: pkg, start: 'top 75%', once: true } });
      ptl.from('.price-old .strike', { scaleX: 0, duration: 0.6, ease: 'power2.inOut' }, 0.4)
         .from('.price-new', { y: 20, scale: 0.7, opacity: 0, duration: 0.7, ease: 'back.out(2)' }, 0.85);
      document.querySelectorAll('.limits [data-count]').forEach((el) => countUp(el, { trigger: pkg, duration: 1.2 }));
    }

    // Free badges on the feature cards
    gsap.from('.get-card-feature .free-badge', {
      scale: 0, rotate: -12, duration: 0.6, ease: 'back.out(2.5)', stagger: 0.15,
      scrollTrigger: { trigger: '.gets-hero', start: 'top 80%', once: true },
    });

    // ---------- Steps: draw the top lines in sequence ----------
    gsap.from('.step-line', {
      scaleX: 0, duration: 0.8, ease: 'power2.inOut', stagger: 0.18,
      scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true },
    });

    // ---------- Product image: slight parallax ----------
    gsap.fromTo('.product-img img', { y: 30 }, {
      y: -30, ease: 'none',
      scrollTrigger: { trigger: '.product', start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
})();
