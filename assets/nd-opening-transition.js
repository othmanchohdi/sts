/* A single, optional introduction. Scrolling always belongs to the visitor. */
(() => {
  const origin = document.querySelector('.origin');
  const product = document.getElementById('begin');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const navigation = performance.getEntriesByType('navigation')[0];
  if (window.Shopify?.designMode || !origin || !product || location.hash || motion.matches || navigation?.type === 'back_forward' || scrollY > 8) return;

  let state = 'waiting', timer, cover, animation;
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  const stop = () => {
    clearTimeout(timer);
    state = 'done';
    animation?.cancel();
    cover?.remove();
    controller.abort();
  };
  async function reveal() {
    if (state !== 'waiting' || document.hidden || motion.matches || scrollY > 8) return stop();
    if (document.activeElement !== document.body && document.activeElement !== document.documentElement) return stop();
    state = 'fading';
    clearTimeout(timer);
    const rect = origin.getBoundingClientRect();
    cover = origin.cloneNode(true);
    cover.classList.add('opening-fade-cover');
    cover.setAttribute('aria-hidden', 'true');
    cover.inert = true;
    cover.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    Object.assign(cover.style, { top: rect.top + 'px', height: rect.height + 'px' });
    origin.parentElement.append(cover);
    const headerHeight = document.querySelector('.ssland-sticky-bar')?.offsetHeight || 64;
    // Keep the real opening above the product, so visitors can scroll back to it.
    window.scrollTo({ top: scrollY + product.getBoundingClientRect().top - headerHeight, behavior: 'instant' });
    animation = cover.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 2200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards'
    });
    try { await animation.finished; } catch (_) { /* Interrupted by visitor input. */ }
    stop();
  }
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) window.addEventListener(event, stop, options);
  window.addEventListener('scroll', () => { if (state === 'waiting' && scrollY > 8) stop(); }, options);
  window.addEventListener('pagehide', stop, options);
  window.addEventListener('hashchange', stop, options);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }, options);
  motion.addEventListener('change', stop, { signal: controller.signal });
  const images = [origin.querySelector('img'), product.querySelector('img')];
  Promise.all(images.map(img => img?.decode().catch(() => {}))).then(() => document.fonts.ready).then(() => {
    if (state === 'waiting' && !document.hidden) timer = setTimeout(() => reveal(), 2000);
  });
})();
