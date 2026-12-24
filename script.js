(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initMobileNavigation() {
    const toggles = [...document.querySelectorAll('.menu-toggle')];
    toggles.forEach((toggle) => {
      const navigation = document.getElementById(toggle.getAttribute('aria-controls'));
      if (!navigation) return;

      const close = () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        navigation.classList.remove('mobile-nav-open');
      };
      const open = () => {
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');
        navigation.classList.add('mobile-nav-open');
      };

      toggle.addEventListener('click', () => {
        toggle.getAttribute('aria-expanded') === 'true' ? close() : open();
      });
      navigation.addEventListener('click', (event) => {
        if (event.target.closest('a')) close();
      });
      document.addEventListener('click', (event) => {
        if (!navigation.contains(event.target) && !toggle.contains(event.target)) close();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          close();
          toggle.focus();
        }
      });
    });
  }
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    // Keep everything visible when motion is reduced or IntersectionObserver is unavailable.
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    items.forEach((item) => observer.observe(item));
  }

  function initNetworks() {
    const scenes = [...document.querySelectorAll('[data-network-scene]')];
    if (!scenes.length) return;
    const updates = [];

    scenes.forEach((scene, sceneIndex) => {
      const canvas = scene.querySelector('.network-canvas');
      const context = canvas?.getContext('2d');
      if (!canvas || !context) return;

      const points = [];
      let width = 0;
      let height = 0;
      let frame = 0;
      let active = sceneIndex === 0 || !('IntersectionObserver' in window);
      let previousTime = 0;
      const productHero = scene.classList.contains('product-hero');
      const heroScene = scene.classList.contains('home-hero') || productHero;
      const accentScene = scene.classList.contains('network-accent');
      const pointer = { x: -1000, y: -1000, active: false };

      function resize() {
        const bounds = scene.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        width = bounds.width;
        height = bounds.height;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const multiplier = accentScene ? 1.12 : heroScene ? 1.38 : 1;
        const limit = accentScene ? 100 : heroScene ? 138 : 82;
        const count = Math.max(22, Math.min(limit, Math.round(width * height / 12500 * multiplier)));
        points.length = 0;
        for (let i = 0; i < count; i += 1) {
          points.push({ x: Math.random() * width, y: Math.random() * height,
            vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
            radius: 1.2 + Math.random() * 1.2, phase: Math.random() * Math.PI * 2 });
        }
        draw(0, false);
      }

      function draw(time, animate) {
        context.clearRect(0, 0, width, height);
        const distanceLimit = width < 600 ? (accentScene ? 108 : heroScene ? 112 : 100) : (accentScene ? 160 : heroScene ? 165 : 150);
        const delta = animate ? Math.min((time - (previousTime || time)) / 16.67, 2) : 0;
        if (animate) previousTime = time;

        points.forEach((point) => {
          if (animate) {
            point.x += point.vx * delta + Math.sin(time * .00035 + point.phase) * .12 * delta;
            point.y += point.vy * delta + Math.cos(time * .0003 + point.phase) * .12 * delta;
            if (pointer.active) {
              const dx = point.x - pointer.x;
              const dy = point.y - pointer.y;
              const distance = Math.hypot(dx, dy);
              if (distance > 0 && distance < 150) {
                const force = (1 - distance / 150) * .3 * delta;
                point.x += dx / distance * force;
                point.y += dy / distance * force;
              }
            }
            if (point.x < -4) point.x = width + 4;
            if (point.x > width + 4) point.x = -4;
            if (point.y < -4) point.y = height + 4;
            if (point.y > height + 4) point.y = -4;
          }
        });

        for (let i = 0; i < points.length; i += 1) {
          for (let j = i + 1; j < points.length; j += 1) {
            const a = points[i];
            const b = points[j];
            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            if (distance < distanceLimit) {
              context.strokeStyle = heroScene
                ? `rgba(193,222,201,${(1 - distance / distanceLimit) * .28})`
                : `rgba(43,80,66,${(1 - distance / distanceLimit) * (accentScene ? .31 : .25)})`;
              context.lineWidth = .7;
              context.beginPath();
              context.moveTo(a.x, a.y);
              context.lineTo(b.x, b.y);
              context.stroke();
            }
          }
        }

        points.forEach((point) => {
          context.beginPath();
          context.arc(point.x, point.y, point.radius + (accentScene ? .1 : 0), 0, Math.PI * 2);
          context.fillStyle = heroScene ? 'rgba(203,229,209,.7)' : accentScene ? 'rgba(49,92,76,.64)' : 'rgba(49,92,76,.55)';
          context.fill();
        });
      }

      function animate(time) {
        if (!active || document.hidden || reduceMotion.matches) { frame = 0; return; }
        draw(time, true);
        frame = requestAnimationFrame(animate);
      }

      function update() {
        if (active && !document.hidden && !reduceMotion.matches && !frame) {
          previousTime = 0;
          frame = requestAnimationFrame(animate);
        } else if ((!active || document.hidden || reduceMotion.matches) && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      }
      updates.push(update);

      scene.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const bounds = scene.getBoundingClientRect();
        pointer.x = event.clientX - bounds.left;
        pointer.y = event.clientY - bounds.top;
        pointer.active = true;
      });
      scene.addEventListener('pointerleave', () => { pointer.active = false; });
      if ('ResizeObserver' in window) new ResizeObserver(resize).observe(scene);
      else window.addEventListener('resize', resize, { passive: true });
      if (sceneIndex !== 0 && 'IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => { active = entry.isIntersecting; update(); },
          { rootMargin: '100px 0px', threshold: .01 }).observe(scene);
      }
      resize();
      update();
    });

    document.addEventListener('visibilitychange', () => updates.forEach((update) => update()));
    reduceMotion.addEventListener?.('change', () => updates.forEach((update) => update()));
  }

  initMobileNavigation();
  initReveal();
  initNetworks();
})();
