// =========================================================
// Movimento do site. Tudo respeita "reduzir movimento".
// =========================================================
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1) Blocos que aparecem ao rolar (.reveal) + números que contam ([data-count])
const countUp = (el) => {
  const end = parseFloat(el.dataset.count);
  const dec = (el.dataset.count.split('.')[1] || '').length;
  const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  if (calm) { el.textContent = pre + end.toFixed(dec) + suf; return; }
  const t0 = performance.now(), dur = 1600;
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = pre + (end * e).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const watched = document.querySelectorAll('.reveal, [data-count]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      if (e.target.matches('[data-count]')) countUp(e.target);
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  watched.forEach((el) => io.observe(el));
} else {
  watched.forEach((el) => { el.classList.add('is-in'); if (el.dataset.count) countUp(el); });
}

// 2) Menu em pílula: marca a seção atual
const links = [...document.querySelectorAll('.nav__pill a')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const setActive = () => {
  if (!sections.length) return;
  const y = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach((s) => { if (s.offsetTop <= y) current = s; });
  links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id));
};

// 3) Linha do tempo que se preenche com a rolagem ([data-timeline])
const timeline = document.querySelector('[data-timeline]');
const steps = timeline ? [...timeline.querySelectorAll('.step')] : [];
const updateTimeline = () => {
  if (!timeline) return;
  const r = timeline.getBoundingClientRect();
  const start = window.innerHeight * 0.8;
  const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start * 0.4)));
  timeline.style.setProperty('--progress', (p * 100).toFixed(1) + '%');
  steps.forEach((s, i) => s.classList.toggle('is-on', p >= (i + 0.2) / steps.length));
};

// 4) Parallax leve ([data-parallax="0.08"]): use em no máximo 1 ou 2 elementos
const para = calm ? [] : [...document.querySelectorAll('[data-parallax]')];
const updateParallax = () => {
  para.forEach((el) => {
    const r = el.getBoundingClientRect();
    const mid = r.top + r.height / 2 - window.innerHeight / 2;
    el.style.translate = `0 ${(-mid * parseFloat(el.dataset.parallax || 0.06)).toFixed(1)}px`;
  });
};

let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { setActive(); updateTimeline(); updateParallax(); ticking = false; });
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

// 5) Ano automático no rodapé
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// 6) Formulário que abre o WhatsApp com a mensagem pronta (sem servidor): <form data-whatsapp="55...">
document.querySelectorAll('form[data-whatsapp]').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const linhas = [...new FormData(f).entries()].filter(([, v]) => String(v).trim()).map(([k, v]) => `*${k}:* ${v}`);
  const url = `https://wa.me/${f.dataset.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site.\n' + linhas.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
}));
