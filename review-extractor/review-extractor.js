(() => {
  const link = document.getElementById('demo-video');
  if (!link) return;

  link.addEventListener('click', (event) => {
    // Keep the demo on the page instead of sending visitors to a separate tab.
    event.preventDefault();

    const frame = document.createElement('iframe');
    frame.className = 'video-fill';
    frame.src = link.href;
    frame.title = 'Multi-Retailer Review Extractor product demo';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.loading = 'lazy';

    const player = document.createElement('div');
    player.className = 'hero-media product-demo';
    player.append(frame);
    link.closest('.product-demo-wrap')?.classList.add('is-playing');
    link.replaceWith(player);
  });
})();
