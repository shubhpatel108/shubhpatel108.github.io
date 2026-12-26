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
    const shots = [...document.querySelectorAll('.shot')];
    let at = 0;
    const show = i => {
      at = (i + shots.length) % shots.length;
      const btn = shots[at];
      img.src = btn.dataset.src;
      cap.textContent = btn.querySelector('span').innerText.replace(/\s*\n\s*/g, ' · ');
      img.alt = btn.querySelector('img')?.alt || cap.textContent;
      const next = shots[(at + 1) % shots.length];
      if (next) new Image().src = next.dataset.src;   // preload the next one
    };
    shots.forEach((btn, i) => btn.addEventListener('click', () => { show(i); box.showModal(); }));
    box.querySelector('.lightbox__prev')?.addEventListener('click', () => show(at - 1));
    box.querySelector('.lightbox__next')?.addEventListener('click', () => show(at + 1));
    box.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    });
    // swipe on phones
    let x0 = null;
    box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    });
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => shots[at]?.focus());
  }

  // Work numbers count up when they scroll into view
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const fmt = (v, comma) => comma ? Math.round(v).toLocaleString('en-US') : String(Math.round(v));
    const counter = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return; counter.unobserve(e.target);
      const el = e.target, text = el.dataset.final;
      const m = text.match(/([\d,]+)(?!.*\d)/); if (!m) return;
      const end = parseInt(m[1].replace(/,/g, ''), 10), comma = m[1].includes(','), pre = text.slice(0, m.index), post = text.slice(m.index + m[1].length);
      const t0 = performance.now();
      (function step(t) { const k = Math.min(1, (t - t0) / 1300), v = end * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + fmt(v, comma) + post; if (k < 1) requestAnimationFrame(step); else el.textContent = text; })(t0);
    }), { threshold: 0.6 });
    document.querySelectorAll('.case__stats dt').forEach(dt => { dt.dataset.final = dt.textContent; counter.observe(dt); });
  }

  // portrait drifts a few pixels with the pointer
  const intro = document.querySelector('.tile--intro'), pimg = document.querySelector('.hero__portrait img');
  if (intro && pimg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    intro.addEventListener('pointermove', e => { const r = intro.getBoundingClientRect();
      pimg.style.setProperty('--px', (((e.clientX - r.left) / r.width - .5) * 10).toFixed(1) + 'px');
      pimg.style.setProperty('--py', (((e.clientY - r.top) / r.height - .5) * 8).toFixed(1) + 'px'); });
    intro.addEventListener('pointerleave', () => { pimg.style.setProperty('--px', '0px'); pimg.style.setProperty('--py', '0px'); });
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
