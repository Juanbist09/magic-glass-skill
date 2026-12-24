/* Prisma Design · color al instante, aparición al bajar, luz del cursor.
   Prisma.color(el, {fondo,texto,acento,acento2})   // #rrggbb; las que falten no cambian
   const fx = Prisma.efectos(el, scroller);  fx.destruir();   // scroller = elemento con scroll, o nada */
(() => {
  const Prisma = window.Prisma = window.Prisma || {};
  const VARS = { fondo: '--px-bg', texto: '--px-ink', acento: '--px-accent', acento2: '--px-accent2' };

  // texto negro o blanco sobre el acento, el que tenga más contraste
  const sobre = hex => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
    return .2126 * r + .7152 * g + .0722 * b > .179 ? '#000000' : '#ffffff';
  };
  Prisma.color = (el, colores) => {
    for (const [k, v] of Object.entries(colores)) if (VARS[k] && /^#[0-9a-f]{6}$/i.test(v)) {
      el.style.setProperty(VARS[k], v);
      if (k === 'acento') el.style.setProperty('--px-accent-ink', sobre(v));
    }
  };

  Prisma.efectos = (el, scroller) => {
    const luz = document.createElement('div');
    luz.className = 'px-luz'; luz.setAttribute('aria-hidden', 'true');
    el.prepend(luz);

    const ver = new IntersectionObserver(entradas => entradas.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty('--px-d', i * .12 + 's');
      e.target.classList.add('px-visto'); ver.unobserve(e.target);
      e.target.querySelectorAll('[data-cuenta]').forEach(n => {
        const meta = +n.dataset.cuenta, ini = performance.now();
        const paso = t => { const p = Math.min((t - ini) / 1200, 1); n.textContent = Math.round(meta * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(paso); };
        requestAnimationFrame(paso);
      });
    }), { root: scroller || null, threshold: .2 });
    el.querySelectorAll('.px-aparece').forEach(x => ver.observe(x));

    let pendiente = null, cola = 0;
    const pintaCursor = () => {
      cola = 0;
      const { x: px, y: py, objetivo } = pendiente;
      const r = el.getBoundingClientRect();
      luz.style.translate = `${px - r.left}px ${py - r.top}px`;
      const card = objetivo.closest?.('.px-card');
      if (!card) return;
      const c = card.getBoundingClientRect(), x = (px - c.left) / c.width, y = (py - c.top) / c.height;
      card.style.setProperty('--cx', x * 100 + '%'); card.style.setProperty('--cy', y * 100 + '%');
      if (el.classList.contains('px-3d')) { card.style.setProperty('--rx', (.5 - y) * 12 + 'deg'); card.style.setProperty('--ry', (x - .5) * 12 + 'deg'); }
    };
    const mueve = ev => {
      if (ev.pointerType === 'touch') return;
      pendiente = { x: ev.clientX, y: ev.clientY, objetivo: ev.target };
      cola = cola || requestAnimationFrame(pintaCursor);
    };
    const sale = ev => { const card = ev.target.closest?.('.px-card'); if (card && !card.contains(ev.relatedTarget)) { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); } };
    el.addEventListener('pointermove', mueve, { passive: true }); el.addEventListener('pointerout', sale);

    const fuente = scroller || window;
    const siguen = el.querySelectorAll('.px-progreso,.px-arte');
    let colaScroll = 0;
    const pintaScroll = () => {
      colaScroll = 0;
      const s = scroller || document.documentElement;
      const p = s.scrollTop / Math.max(s.scrollHeight - s.clientHeight, 1);
      siguen.forEach(x => x.style.setProperty('--px-p', p));
    };
    const baja = () => { colaScroll = colaScroll || requestAnimationFrame(pintaScroll); };
    fuente.addEventListener('scroll', baja, { passive: true }); pintaScroll();

    return { destruir() { ver.disconnect(); el.removeEventListener('pointermove', mueve); el.removeEventListener('pointerout', sale); fuente.removeEventListener('scroll', baja); luz.remove(); } };
  };
})();
