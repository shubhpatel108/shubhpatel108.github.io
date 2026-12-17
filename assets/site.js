(() => {
  document.documentElement.classList.add('js');

  // Nav border once the page scrolls
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Highlight the nav link of the section in view
  // (the address bar only follows once the visitor scrolls, so a shared link like /#gallery is kept)
  let userScrolled = false;
  const mark = () => { userScrolled = true; };
  ['wheel', 'touchmove', 'keydown'].forEach(t => window.addEventListener(t, mark, { passive: true, once: true }));
  const links = new Map([...document.querySelectorAll('.nav__links a')].map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.remove('is-active'));
      const a = links.get(e.target.id);
      a?.classList.add('is-active');
      // keep the address bar on the section in view, so it can be shared
      const want = a && a.getAttribute('href').startsWith('#') ? '#' + e.target.id : location.pathname;
      if (userScrolled && location.hash !== want && (want.startsWith('#') || location.hash)) history.replaceState(null, '', want);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  const hero = document.querySelector('.hero'); if (hero) spy.observe(hero);

  // Gentle reveal as sections scroll in
  const targets = document.querySelectorAll('.section__head, .role, .rec, .talk, .project, .edu__item, .stat, .badge');
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); reveal.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach(t => { t.classList.add('reveal'); reveal.observe(t); });

  // Gallery lightbox
  const box = document.getElementById('lightbox');
  if (box && box.showModal) {
    const img = box.querySelector('img');
    const cap = box.querySelector('p');
    document.querySelectorAll('.shot').forEach(btn => btn.addEventListener('click', () => {
      img.src = btn.dataset.src;
      img.alt = cap.textContent = btn.querySelector('span').textContent;
      box.showModal();
    }));
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
