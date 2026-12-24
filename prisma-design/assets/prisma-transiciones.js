/* Prisma Design · cárgalo en el <head> SIN defer (debe correr antes del primer pintado).
   Entre páginas: basta con <a href>. Dentro de una página: Prisma.cambiar(() => {...}, event)
   Texto de la cortina: <html data-px-marca="TEXTO"> */
(() => {
  const Prisma = window.Prisma = window.Prisma || {};
  const root = document.documentElement;
  const tipo = () => root.dataset.pxTr || 'fundido';
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const leer = k => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const guardar = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} };
  const punto = (x, y) => { root.style.setProperty('--px-x', x); root.style.setProperty('--px-y', y); };
  const opciones = { duration: 420, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' };

  function cortina() {
    const c = document.createElement('div');
    c.className = 'px-cortina'; c.setAttribute('aria-hidden', 'true');
    c.textContent = root.dataset.pxMarca || '';
    root.append(c);
    return c;
  }
  const subir = c => c.animate([{ transform: 'translateY(101%)' }, { transform: 'translateY(0)' }], opciones).finished;
  const salir = c => c.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-101%)' }], { ...opciones, delay: 120 }).finished.then(() => c.remove());

  const xy = leer('px-xy');
  if (xy) punto(...xy.split(' '));
  if (leer('px-cortina') && !quieto()) { guardar('px-cortina', ''); salir(cortina()); }

  addEventListener('click', ev => {
    const a = ev.target.closest?.('a[href]');
    if (!a || ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    if (a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
    if (a.pathname === location.pathname && a.search === location.search) return;
    const x = ev.clientX + 'px', y = ev.clientY + 'px';
    guardar('px-xy', x + ' ' + y); punto(x, y);
    if (tipo() === 'cortina' && !quieto()) {
      ev.preventDefault();
      guardar('px-cortina', '1');
      subir(cortina()).then(() => { location.href = a.href; });
    }
  });
  addEventListener('pageshow', ev => { if (ev.persisted) document.querySelectorAll('.px-cortina').forEach(c => c.remove()); });

  let ocupado = false;
  Prisma.cambiar = async (actualizar, ev) => {
    if (ocupado) return;
    ocupado = true;
    try {
      if (quieto()) return void await actualizar();
      if (ev?.clientX) punto(ev.clientX + 'px', ev.clientY + 'px');
      if (tipo() === 'cortina') { const c = cortina(); await subir(c); await actualizar(); await salir(c); }
      else if (document.startViewTransition) await document.startViewTransition(actualizar).finished.catch(() => {});
      else await actualizar();
    } finally { ocupado = false; }
  };
})();
