(() => {
  const root = document.documentElement;
  const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.append(...kids); return e; };
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const main = document.querySelector('main');
  const heads = [...main.querySelectorAll('h2')];

  // Collapsible headings: each h2 and h3 folds everything up to the next heading of its level or higher
  const folds = [];
  const setFold = (h, open) => { h.foldBody.hidden = !open; h.setAttribute('aria-expanded', String(open)); };
  for (const tag of ['H3', 'H2']) {
    main.querySelectorAll(tag).forEach(h => {
      const body = el('div', { class: 'body' });
      while (h.nextSibling && !(h.nextSibling.tagName === 'H2' || h.nextSibling.tagName === tag)) body.append(h.nextSibling);
      h.after(body); h.foldBody = body; folds.push(h);
      h.classList.add('fold'); h.tabIndex = 0; h.setAttribute('aria-expanded', 'true');
      h.addEventListener('click', () => setFold(h, body.hidden));
      h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFold(h, body.hidden); } });
    });
  }

  // Open whatever hides an element, then scroll to it
  function reveal(node) {
    folds.forEach(h => { if (h === node || h.foldBody.contains(node)) setFold(h, true); });
    for (let d = node.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    node.scrollIntoView({ block: node.tagName === 'H2' ? 'start' : 'center' });
  }

  // Floating menu
  const launch = el('button', { class: 'launch', type: 'button', 'aria-controls': 'menu' }, el('span', { class: 'burger' }), el('span', {}, 'Contents'), el('b'));
  const close = el('button', { class: 'icon', type: 'button', 'aria-label': 'Minimise menu', title: 'Minimise menu' }, '–');
  const menu = el('nav', { id: 'menu', 'aria-label': 'Contents' });
  menu.append(el('div', { class: 'top' }, el('a', { href: 'index.html', class: 'home' }, '← All topics'), close));
  const bar = el('div', { id: 'progress', 'aria-hidden': 'true' });
  document.body.append(bar, menu, launch);

  const wide = matchMedia('(min-width:72rem)');
  const show = open => {
    document.body.classList.toggle('menu-open', open);
    launch.setAttribute('aria-expanded', String(open));
  };
  const toggle = open => { show(open); if (wide.matches) store('menu', open ? 'open' : 'min'); };
  launch.addEventListener('click', () => toggle(true));
  close.addEventListener('click', () => toggle(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  const fit = () => show(wide.matches && store('menu') !== 'min' && heads.length > 0);
  wide.addEventListener('change', fit);

  const button = (label, onClick) => { const b = el('button', { type: 'button' }, label); b.addEventListener('click', () => onClick(b)); return b; };
  const tools = el('div', { class: 'tools' });
  const light = root.dataset.theme === 'light';
  const themeButton = button(light ? 'Dark mode' : 'Light mode', () => { store('theme', light ? 'dark' : 'light'); location.reload(); });

  let links = [], percent;
  if (heads.length) {
    const search = el('input', { type: 'search', placeholder: 'Search these notes', 'aria-label': 'Search these notes' });
    const results = el('ul', { class: 'results' });
    const list = el('ul', { class: 'outline' });
    links = heads.map(h => {
      const a = el('a', { href: '#' + h.id }, h.textContent);
      a.addEventListener('click', e => { e.preventDefault(); history.replaceState(null, '', '#' + h.id); reveal(h); if (!wide.matches) show(false); });
      list.append(el('li', {}, a)); return a;
    });
    percent = el('span');
    const fill = el('i');
    const meter = el('div', { class: 'meter' }, el('div', { class: 'track' }, fill), percent);
    meter.fill = fill;

    const collapse = button('Collapse all', b => {
      const shut = b.textContent === 'Collapse all';
      folds.forEach(h => setFold(h, !shut));
      b.textContent = shut ? 'Expand all' : 'Collapse all';
      if (shut) scrollTo(0, 0);
    });
    const answers = button('Show answers', b => {
      const open = b.textContent === 'Show answers';
      main.querySelectorAll('details').forEach(d => { d.open = open; });
      b.textContent = open ? 'Hide answers' : 'Show answers';
    });
    tools.append(collapse, answers, themeButton);
    if (!main.querySelector('details')) answers.remove();

    // Search: paragraphs, list items, table rows, headings and questions
    const blocks = [...main.querySelectorAll('h2,h3,p,li,tr,summary')].filter(n => !n.closest('.disclaimer,figure'))
      .map(n => {
        const copy = n.cloneNode(true);
        copy.querySelectorAll('.katex-mathml').forEach(m => m.remove());
        const text = (n.tagName === 'TR' ? [...copy.children].map(c => c.textContent).join(' · ') : copy.textContent).replace(/\s+/g, ' ').trim();
        let section = null; for (const h of heads) if (h === n || h.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) section = h;
        return { n, text, section };
      });
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      results.textContent = ''; list.hidden = q.length > 1;
      if (q.length < 2) return;
      const hits = blocks.filter(b => b.text.toLowerCase().includes(q));
      results.append(el('li', { class: 'count' }, hits.length ? `${hits.length} match${hits.length > 1 ? 'es' : ''}${hits.length > 30 ? ', first 30 shown' : ''}` : 'No matches'));
      hits.slice(0, 30).forEach(hit => {
        const at = hit.text.toLowerCase().indexOf(q), from = Math.max(0, at - 30);
        const b = button('', () => {
          if (!wide.matches) show(false);
          reveal(hit.n);
          document.querySelectorAll('.found').forEach(f => f.classList.remove('found'));
          hit.n.classList.add('found'); setTimeout(() => hit.n.classList.remove('found'), 2500);
        });
        b.append(el('small', {}, hit.section ? hit.section.textContent : 'Introduction'),
          (from ? '…' : '') + hit.text.slice(from, at), el('mark', {}, hit.text.slice(at, at + q.length)), hit.text.slice(at + q.length, at + 60));
        results.append(el('li', {}, b));
      });
    });
    menu.append(search, meter, tools, list, results);

    const onScroll = () => {
      const max = root.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 1;
      const label = Math.round(p * 100) + '%';
      bar.style.width = meter.fill.style.width = label; percent.textContent = label; launch.querySelector('b').textContent = label;
      let now = -1; heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) now = i; });
      links.forEach((a, i) => a.classList.toggle('on', i === now));
    };
    addEventListener('scroll', onScroll, { passive: true });
    new ResizeObserver(onScroll).observe(main);
    onScroll();
  } else {
    // Home and placeholder pages: the menu lists the topics
    const list = el('ul', { class: 'outline' });
    JSON.parse(document.body.dataset.topics)
      .forEach(([n, t]) => list.append(el('li', {}, el('a', { href: `topic-${n}.html` }, `${n}. ${t}`))));
    list.append(el('li', {}, el('a', { href: 'exam-strategy.html' }, 'Exam strategy')));
    list.append(el('li', {}, el('a', { href: 'answering-guide.html' }, 'Answering guide')));
    list.append(el('li', {}, el('a', { href: 'practice.html' }, 'Practice questions')));
    list.append(el('li', {}, el('a', { href: 'revision.html' }, 'Revision')));
    tools.append(themeButton);
    menu.append(list, tools);
  }
  fit();
})();

// Back to top
(() => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'totop'; b.textContent = '↑ Back to Top';
  b.addEventListener('click', () => scrollTo({ top: 0 }));
  document.body.append(b);
  const update = () => b.classList.toggle('show', scrollY > 500);
  addEventListener('scroll', update, { passive: true }); update();
})();

// Light particles drifting in the background
(() => {
  const c = document.querySelector('.particles'), ctx = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const colour = getComputedStyle(document.documentElement).getPropertyValue('--head').trim(); // same green as the headings
  let w, h, dots = [];
  const make = () => ({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.2, a: .15 + Math.random() * .25, dx: (Math.random() - .5) * .12, dy: -.03 - Math.random() * .1 });
  const size = () => {
    const d = devicePixelRatio || 1;
    w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    dots = Array.from({ length: Math.min(90, Math.round(w * h / 14000)) }, make);
    draw();
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of dots) { ctx.fillStyle = colour; ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
  };
  const tick = () => {
    for (const p of dots) { p.x = (p.x + p.dx + w) % w; p.y = (p.y + p.dy + h) % h; }
    draw(); requestAnimationFrame(tick);
  };
  addEventListener('resize', size); size();
  if (!still) requestAnimationFrame(tick);
})();
