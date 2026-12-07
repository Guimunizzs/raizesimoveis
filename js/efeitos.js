// =========================================================
// EFEITOS (opcional). Cada bloco só roda se o elemento existir.
// Catálogo: references/efeitos.md · Demonstração: assets/vitrine-efeitos.html
// =========================================================
(() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const onView = (els, fn, opts = { threshold: 0.3 }) => {
    if (!('IntersectionObserver' in window)) return els.forEach(fn);
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), opts);
    els.forEach((el) => io.observe(el));
  };

  // ---------- Palavra que gira ----------
  $$('[data-rotate]').forEach((el) => {
    const words = el.dataset.rotate.split('|');
    el.classList.add('rotate');
    el.innerHTML = words.map((w, i) => `<span class="${i ? 'is-wait' : ''}">${w}</span>`).join('');
    if (calm) return;
    const spans = [...el.children]; let i = 0;
    setInterval(() => {
      const cur = spans[i], next = spans[(i + 1) % spans.length];
      cur.className = 'is-out';
      next.className = '';
      setTimeout(() => { cur.className = 'is-wait'; }, 700);
      i = (i + 1) % spans.length;
    }, +(el.dataset.interval || 2600));
  });

  // ---------- Digitando ----------
  $$('[data-type]').forEach((el) => {
    const list = el.dataset.type.split('|');
    if (calm) { el.textContent = list[0]; return; }
    let w = 0, c = 0, del = false;
    const tick = () => {
      const word = list[w];
      el.textContent = word.slice(0, c);
      if (!del && c < word.length) { c++; return setTimeout(tick, 70); }
      if (!del) { del = true; return setTimeout(tick, 1600); }
      if (c > 0) { c--; return setTimeout(tick, 35); }
      del = false; w = (w + 1) % list.length; setTimeout(tick, 300);
    };
    onView([el], tick);
  });

  // ---------- Palavras surgindo (blur) ----------
  $$('[data-split]').forEach((el) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(part);
            const s = document.createElement('span'); s.className = 'split-w'; s.textContent = part; frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('split-w')) walk(n);
      });
    };
    walk(el);
    $$('.split-w', el).forEach((s, i) => s.style.setProperty('--i', i));
    onView([el], (t) => t.classList.add('is-in'), { threshold: 0.2 });
  });

  // ---------- Texto que acende com a rolagem ----------
  const reveals = $$('.text-reveal');
  reveals.forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="tr-w">${w}</span>`).join(' ');
  });

  // ---------- Embaralhado ----------
  $$('[data-scramble]').forEach((el) => {
    const final = el.textContent, chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    if (calm) return;
    onView([el], () => {
      let f = 0;
      const id = setInterval(() => {
        el.textContent = final.split('').map((ch, i) => (i < f / 2 || ch === ' ') ? ch : chars[Math.random() * chars.length | 0]).join('');
        if (++f > final.length * 2) { clearInterval(id); el.textContent = final; }
      }, 35);
    });
  });

  // ---------- Meteoros ----------
  $$('[data-meteors]').forEach((el) => {
    if (calm) return;
    const n = +el.dataset.meteors || 12;
    for (let i = 0; i < n; i++) {
      const m = document.createElement('span'); m.className = 'meteor';
      m.style.left = Math.random() * 110 + '%';
      m.style.animationDelay = (Math.random() * 6).toFixed(2) + 's';
      m.style.animationDuration = (3 + Math.random() * 6).toFixed(2) + 's';
      el.append(m);
    }
  });

  // ---------- Ondas: cria os anéis ----------
  $$('.bg-ripple').forEach((el) => {
    if (el.querySelector('i')) return;
    const n = +(el.dataset.rings || 6);
    for (let i = 0; i < n; i++) { const r = document.createElement('i'); r.style.setProperty('--n', i); el.prepend(r); }
  });

  // ---------- Mouse: holofote, card com luz, inclinação 3D, botão magnético ----------
  if (fine && !calm) {
    $$('.bg-spotlight').forEach((bg) => {
      const host = bg.parentElement;
      host.addEventListener('pointermove', (e) => {
        const r = host.getBoundingClientRect();
        bg.style.setProperty('--mx', e.clientX - r.left + 'px'); bg.style.setProperty('--my', e.clientY - r.top + 'px');
      });
    });
    $$('.spot-card').forEach((c) => c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
    $$('[data-tilt]').forEach((c) => {
      const max = +c.dataset.tilt || 8;
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
    $$('.btn--magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    $$('.hover-slide').forEach((g) => {
      const bg = document.createElement('span'); bg.className = 'hover-slide__bg'; g.prepend(bg);
      [...g.children].filter((c) => c !== bg).forEach((c) => c.addEventListener('pointerenter', () => {
        bg.style.width = c.offsetWidth + 'px'; bg.style.height = c.offsetHeight + 'px';
        bg.style.transform = `translate(${c.offsetLeft}px, ${c.offsetTop}px)`; bg.style.opacity = 1;
      }));
      g.addEventListener('pointerleave', () => { bg.style.opacity = 0; });
    });
  }

  // ---------- Clique com onda ----------
  $$('[data-ripple]').forEach((b) => b.addEventListener('pointerdown', (e) => {
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), ink = document.createElement('span');
    ink.className = 'ripple-ink'; ink.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.append(ink); setTimeout(() => ink.remove(), 650);
  }));

  // ---------- Antes e depois ----------
  $$('.compare').forEach((c) => {
    if (!c.querySelector('input[type=range]')) {
      const inp = document.createElement('input'); inp.type = 'range'; inp.min = 0; inp.max = 100; inp.value = 50;
      inp.setAttribute('aria-label', 'Comparar antes e depois'); c.append(inp);
    }
    const inp = c.querySelector('input[type=range]');
    inp.addEventListener('input', () => c.style.setProperty('--pos', inp.value + '%'));
  });

  // ---------- Galeria acordeão (toque abre no celular) ----------
  $$('.accordion-gallery').forEach((g) => {
    const items = [...g.children];
    items.forEach((it) => it.addEventListener('click', () => { items.forEach((x) => x.classList.toggle('is-open', x === it)); }));
  });

  // ---------- Órbita: posiciona os itens ----------
  $$('.orbit__ring').forEach((ring) => {
    const items = $$('.orbit__item', ring), R = ring.offsetWidth / 2;
    items.forEach((it, i) => { it.style.setProperty('--a', (360 / items.length) * i + 'deg'); it.style.setProperty('--r', R); });
    new ResizeObserver(() => items.forEach((it) => it.style.setProperty('--r', ring.offsetWidth / 2))).observe(ring);
  });

  // ---------- Lista animada (vai adicionando itens) ----------
  $$('[data-anim-list]').forEach((list) => {
    const tpl = [...list.children]; list.innerHTML = '';
    if (calm) { tpl.forEach((t) => list.append(t)); return; }
    const max = +(list.dataset.max || 4); let i = 0;
    onView([list], () => {
      const add = () => {
        list.prepend(tpl[i % tpl.length].cloneNode(true));
        while (list.children.length > max) list.lastElementChild.remove();
        i++; setTimeout(add, 2200);
      };
      add();
    });
  });

  // ---------- Abas ----------
  $$('[data-tabs]').forEach((t) => {
    const btns = $$('.tabs__bar button', t), panels = $$('.tabs__panel', t), bar = t.querySelector('.tabs__bar');
    const ind = document.createElement('span'); ind.className = 'tabs__ind'; bar.prepend(ind);
    const sel = (i) => {
      btns.forEach((b, j) => b.setAttribute('aria-selected', i === j));
      panels.forEach((p, j) => { p.hidden = i !== j; });
      ind.style.left = btns[i].offsetLeft + 'px'; ind.style.width = btns[i].offsetWidth + 'px';
    };
    btns.forEach((b, i) => { b.setAttribute('role', 'tab'); b.addEventListener('click', () => sel(i)); });
    sel(0); addEventListener('resize', () => sel(btns.findIndex((b) => b.getAttribute('aria-selected') === 'true')));
  });

  // ---------- Vídeo em janela ----------
  $$('[data-video]').forEach((b) => b.addEventListener('click', () => {
    const m = document.createElement('div'); m.className = 'video-modal';
    const src = b.dataset.video;
    m.innerHTML = /\.(mp4|webm)$/i.test(src)
      ? `<video src="${src}" controls autoplay playsinline></video><button aria-label="Fechar">×</button>`
      : `<iframe src="${src}${src.includes('?') ? '&' : '?'}autoplay=1" allow="autoplay; fullscreen" allowfullscreen title="Vídeo"></iframe><button aria-label="Fechar">×</button>`;
    const close = () => { m.remove(); document.removeEventListener('keydown', esc); };
    const esc = (e) => e.key === 'Escape' && close();
    m.addEventListener('click', (e) => { if (e.target === m || e.target.tagName === 'BUTTON') close(); });
    document.addEventListener('keydown', esc); document.body.append(m);
  }));

  // ---------- Vídeo de fundo: só carrega no computador, sem "reduzir movimento" e sem economia de dados ----------
  $$('video[data-src]').forEach((v) => {
    const save = navigator.connection && navigator.connection.saveData;
    if (calm || save || innerWidth < 768) return; // fica só o poster
    v.src = v.dataset.src; v.muted = true; v.play().catch(() => {});
  });

  // ---------- Rolagem: progresso, cards empilhados, horizontal, sticky reveal, 3D, menu, texto que acende ----------
  const bar = document.querySelector('.scroll-progress');
  const stacks = $$('.stack');
  stacks.forEach((s) => $$('.stack__card', s).forEach((c, i) => c.style.setProperty('--i', i)));
  const hs = $$('.hscroll');
  const sr = $$('.sticky-reveal');
  const s3d = $$('[data-scroll3d]');
  const nav = document.querySelector('.nav[data-autohide]');
  let lastY = scrollY;

  const sizeH = () => hs.forEach((h) => {
    const tr = h.querySelector('.hscroll__track');
    h.style.height = (tr.scrollWidth - innerWidth + innerHeight) + 'px';
  });
  if (hs.length && !calm) { sizeH(); addEventListener('resize', sizeH); }

  const frame = () => {
    const vh = innerHeight;
    if (bar) bar.style.setProperty('--p', (scrollY / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4));
    if (!calm) {
      stacks.forEach((s) => {
        const cards = $$('.stack__card', s);
        cards.forEach((c, i) => {
          const next = cards[i + 1]; if (!next) return;
          const d = Math.max(0, Math.min(1, 1 - (next.getBoundingClientRect().top - c.getBoundingClientRect().top) / c.offsetHeight));
          c.style.transform = `scale(${1 - d * .06})`; c.style.filter = `brightness(${1 - d * .25})`;
        });
      });
      hs.forEach((h) => {
        const r = h.getBoundingClientRect(), tr = h.querySelector('.hscroll__track');
        const p = Math.max(0, Math.min(1, -r.top / (h.offsetHeight - vh)));
        tr.style.transform = `translateX(${-p * (tr.scrollWidth - innerWidth)}px)`;
      });
      s3d.forEach((el) => {
        const r = el.getBoundingClientRect(), p = Math.max(0, Math.min(1, (vh - r.top) / (vh * .9)));
        el.style.setProperty('--rx', (24 * (1 - p)).toFixed(2) + 'deg'); el.style.setProperty('--sc', (.92 + .08 * p).toFixed(3));
      });
    }
    sr.forEach((s) => {
      const steps = [...s.querySelector('.sticky-reveal__steps').children], media = [...s.querySelector('.sticky-reveal__media').children];
      let on = 0; steps.forEach((st, i) => { if (st.getBoundingClientRect().top < vh * .55) on = i; });
      steps.forEach((st, i) => st.classList.toggle('on', i === on)); media.forEach((m, i) => m.classList.toggle('on', i === on));
    });
    reveals.forEach((el) => {
      const w = el.querySelectorAll('.tr-w'), r = el.getBoundingClientRect();
      const p = calm ? 1 : Math.max(0, Math.min(1, (vh * .85 - r.top) / (r.height + vh * .35)));
      const n = Math.round(p * w.length); w.forEach((s, i) => s.classList.toggle('on', i < n));
    });
    if (nav) { const y = scrollY; nav.classList.toggle('is-hidden', y > lastY && y > 200); lastY = y; }
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { frame(); tick = false; }); } }, { passive: true });
  addEventListener('resize', frame);
  frame();
})();
