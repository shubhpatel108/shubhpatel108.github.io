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

  // Travel board: pins and red yarn come from the "Been there" card, so that list is the one place to edit
  const list = document.getElementById('cities');
  const pinLayer = document.querySelector('.poster__pins');
  const yarn = document.querySelector('.poster__yarn');
  if (list && pinLayer && yarn) {
    const rows = [...list.children];
    const colors = ['#c8102e', '#f4b400', '#2a7fd4', '#2e8b57', '#f6f1e4', '#e0607e'];
    const pts = rows.map(li => ({ x: +li.dataset.x, y: +li.dataset.y, name: li.firstChild.textContent.trim(), st: li.querySelector('span').textContent }));
    pinLayer.innerHTML = pts.map((p, i) =>
      `<button class="pin${i ? '' : ' pin--home'}" style="--x:${(p.x / 9.75).toFixed(2)}%;--y:${(p.y / 6.1).toFixed(2)}%;--c:${i ? colors[i % colors.length] : '#1d1d1f'}" data-i="${i}"><span class="pin__label"></span></button>`
    ).join('');
    const pins = [...pinLayer.children];
    pins.forEach((b, i) => { b.querySelector('span').textContent = `${pts[i].name}, ${pts[i].st}${i ? '' : ' (home)'}`; });

    // string sags a little between each pair of pins, like real yarn
    const lift = 12;
    let d = '';
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], c = pts[i];
      const len = Math.hypot(c.x - a.x, c.y - a.y);
      d += `M${a.x} ${a.y - lift}Q${(a.x + c.x) / 2} ${(a.y + c.y) / 2 - lift + Math.min(40, len * .14)} ${c.x} ${c.y - lift}`;
    }
    yarn.innerHTML = `<path d="${d}" stroke="rgba(40,20,5,.28)" stroke-width="3" transform="translate(3 5)"/>` +
      `<path d="${d}" stroke="#b5121b" stroke-width="2.4"/><path d="${d}" stroke="rgba(255,255,255,.35)" stroke-width=".8" stroke-dasharray="3 4"/>`;

    const hot = (i, on) => { pins[i]?.classList.toggle('is-hot', on); rows[i]?.classList.toggle('is-hot', on); };
    [...pins, ...rows].forEach(el => {
      const i = el.dataset.i != null ? +el.dataset.i : rows.indexOf(el);
      ['mouseenter', 'focus'].forEach(ev => el.addEventListener(ev, () => hot(i, true)));
      ['mouseleave', 'blur'].forEach(ev => el.addEventListener(ev, () => hot(i, false)));
    });
    document.getElementById('pin-count').textContent = pts.length;
    document.getElementById('state-count').textContent = new Set(pts.map(p => p.st).filter(s => s !== 'DC')).size;
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
