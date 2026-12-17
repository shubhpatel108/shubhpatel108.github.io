(() => {
  document.documentElement.classList.add('js');

  // Nav border once the page scrolls
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Highlight the nav link of the section in view
  const links = new Map([...document.querySelectorAll('.nav__links a')].map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.remove('is-active'));
      links.get(e.target.id)?.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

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

  // Travel board: stagger pin drops, link pins and list, count states
  const board = document.querySelector('.board');
  if (board) {
    const pins = [...board.querySelectorAll('.pin')];
    const rows = [...board.querySelectorAll('.board__list li')];
    pins.forEach((p, i) => p.style.setProperty('--i', i));
    const hot = (id, on) => {
      pins[id]?.classList.toggle('is-hot', on);
      rows[id]?.classList.toggle('is-hot', on);
    };
    [...pins, ...rows].forEach(el => {
      const id = +el.dataset.city;
      ['mouseenter', 'focus'].forEach(ev => el.addEventListener(ev, () => hot(id, true)));
      ['mouseleave', 'blur'].forEach(ev => el.addEventListener(ev, () => hot(id, false)));
    });
    const states = new Set(rows.map(r => r.querySelector('.board__st').textContent).filter(s => s !== 'DC'));
    document.getElementById('pin-count').textContent = rows.length;
    document.getElementById('state-count').textContent = states.size;
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { board.classList.add('is-in'); o.disconnect(); } }), { threshold: .15 }).observe(board);
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
