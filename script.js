(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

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

  function initHeroVideo() {
    const video = document.getElementById('hero-video');
    const hero = video?.closest('.home-hero');
    if (!video || !hero) return;

    // The gradient fallback remains visible for reduced-motion visitors.
    if (reduceMotion.matches) {
      hero.classList.add('motion-reduced');
      video.pause();
      video.removeAttribute('autoplay');
      return;
    }

    video.addEventListener('error', () => {
      hero.classList.add('video-unavailable');
    }, { once: true });

    // Autoplay can be blocked by a browser setting; the static hero still looks complete.
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch(() => {
        hero.classList.add('video-unavailable');
      });
    }
  }

  initReveal();
  initHeroVideo();
})();
