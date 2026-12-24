// Prisma Design · auditoría de fluidez y errores con el Chrome instalado (sin librerías, Node 22+).
// Uso: node auditar.mjs http://127.0.0.1:8770/ [salida.json]
// Recorre la portada y todas las páginas internas, en 1280 y 390 px.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const base = new URL(process.argv[2] || 'http://127.0.0.1:8770/');
const salida = process.argv[3];
const lento = process.argv.includes('--lento'); // CPU 4x más lenta y sin tarjeta gráfica
const CHROME = process.env.CHROME || join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe');
const perfil = mkdtempSync(join(tmpdir(), 'prisma-audit-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${perfil}`, ...(lento ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-rasterization'] : ['--enable-gpu']), 'about:blank'], { stdio: 'ignore' });
const dormir = ms => new Promise(r => setTimeout(r, ms));

let destino;
for (let i = 0; i < 50 && !destino; i++) {
  await dormir(200);
  try { destino = (await (await fetch('http://127.0.0.1:9333/json')).json()).find(t => t.type === 'page'); } catch {}
}
const ws = new WebSocket(destino.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const esperas = new Map(); let errores = [];
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) { esperas.get(m.id)?.(m); esperas.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errores.push(String(m.params.args[0]?.value));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errores.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
};
const cdp = (method, params = {}) => new Promise(r => { esperas.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async expr => (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
for (const d of ['Page', 'Runtime', 'Log']) await cdp(d + '.enable');

// se ejecuta dentro de la página
const MEDIR = `(async () => {
  const fotogramas = s => new Promise(fin => {
    const t = []; let antes, ini;
    const alto = document.documentElement.scrollHeight - innerHeight;
    const paso = ahora => {
      ini ??= ahora; if (antes) t.push(ahora - antes); antes = ahora;
      const p = (ahora - ini) / s;
      scrollTo({ top: alto * Math.min(p, 1), behavior: 'instant' });
      dispatchEvent(new PointerEvent('pointermove', { clientX: 100 + 600 * p, clientY: 300 }));
      document.querySelector('.px-card')?.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 100 + 600 * p, clientY: 300 }));
      p < 1 ? requestAnimationFrame(paso) : fin(t);
    };
    requestAnimationFrame(paso);
  });
  const t = await fotogramas(2500);
  const orden = [...t].sort((a, b) => a - b);
  const d = document.documentElement;

  // contraste del texto contra el primer fondo sólido
  const rgba = c => { const n = (c.match(/[\\d.]+/g) || []).map(Number); return c.startsWith('color(') ? [n[0]*255, n[1]*255, n[2]*255, n[3] ?? 1] : [n[0], n[1], n[2], n[3] ?? 1]; };
  const lum = ([r, g, b]) => [r, g, b].map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  const fondo = el => { for (; el; el = el.parentElement) { const s = getComputedStyle(el); const c = rgba(s.backgroundColor); if (c[3] > .85) return c; if (s.backgroundImage !== 'none' && !el.classList.contains('px')) return null; } return rgba(getComputedStyle(document.body).backgroundColor); };
  const flojo = [];
  for (const el of document.querySelectorAll('h1,h2,h3,p,a,button,label,strong,summary,small,.px-kicker,.px-cifra')) {
    const s = getComputedStyle(el);
    if (!el.textContent.trim() || s.color === 'rgba(0, 0, 0, 0)' || !el.getClientRects().length) continue;
    const bg = fondo(el); if (!bg) continue;
    const a = lum(rgba(s.color)), b = lum(bg), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    const grande = parseFloat(s.fontSize) >= 24;
    if (r < (grande ? 3 : 4.5)) flojo.push(el.tagName + '.' + el.className + ' "' + el.textContent.trim().slice(0, 20) + '" ' + r.toFixed(1));
  }
  const rotos = [];
  for (const a of new Set([...document.querySelectorAll('a[href]')].map(a => a.href.split('#')[0])))
    if (a.startsWith(location.origin) && !(await fetch(a, { method: 'HEAD' })).ok) rotos.push(a);
  const sinAncla = [...document.querySelectorAll('a[href^="#"]')].filter(a => a.hash && !document.querySelector(a.hash)).map(a => a.hash);
  const sinNombre = [...document.querySelectorAll('input,select,textarea')].filter(c => !c.labels?.length && !c.getAttribute('aria-label')).length;
  return {
    fps: Math.round(1000 / (t.reduce((s, v) => s + v, 0) / t.length)),
    p95: Math.round(orden[Math.floor(orden.length * .95)]),
    tirones: t.filter(v => v > 50).length,
    desborde: d.scrollWidth > d.clientWidth + 1,
    cortados: [...document.querySelectorAll('h1,h2,h3,nav')].filter(x => x.scrollWidth > x.clientWidth + 3).map(x => x.textContent.trim().slice(0, 30)),
    h1: document.querySelectorAll('h1').length,
    contraste: [...new Set(flojo)].slice(0, 6), rotos, sinAncla, sinNombre
  };
})()`;

async function abrir(url) {
  await cdp('Page.navigate', { url });
  for (let i = 0; i < 60; i++) { await dormir(100); if (await js(`location.href===${JSON.stringify(url)} && document.readyState==='complete'`)) break; }
  await dormir(700);
}

if (lento) await cdp('Emulation.setCPUThrottlingRate', { rate: 4 });
await abrir(base.href);
const gpu = await js(`(()=>{const g=document.createElement('canvas').getContext('webgl');const e=g&&g.getExtension('WEBGL_debug_renderer_info');return e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'sin WebGL'})()`);
const sitios = await js(`[...document.querySelectorAll('a[href$="index.html"]')].map(a=>a.href)`);
const paginas = [base.href];
for (const s of sitios) { await abrir(s); for (const u of await js(`[...new Set([...document.querySelectorAll('nav a')].map(a=>a.href))]`)) if (!paginas.includes(u)) paginas.push(u); }

const informe = [];
for (const [ancho, alto] of [[1280, 800], [390, 844]]) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: 1, mobile: false });
  for (const url of paginas) {
    errores = [];
    await abrir(url);
    const r = await js(MEDIR);
    informe.push({ pagina: url.replace(base.href, '') || 'portada', ancho, ...r, errores: [...new Set(errores)] });
  }
}
await cdp('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
const navegacion = [];
const estado = () => js(`({ ruta: location.href, cortina: document.querySelectorAll('.px-cortina').length })`);
for (const s of sitios) {
  errores = []; await abrir(s);
  const fallos = [];
  const enlaces = await js(`[...document.querySelectorAll('nav a')].map(a=>a.href)`);
  for (const destinoUrl of [...enlaces.slice(2), enlaces[1], enlaces[0]]) {
    const ini = Date.now();
    await js(`[...document.querySelectorAll('nav a')].find(a=>a.href===${JSON.stringify(destinoUrl)}).click()`);
    let llego = false;
    for (let i = 0; i < 40 && !llego; i++) { await dormir(100); llego = (await estado())?.ruta === destinoUrl; }
    if (!llego) fallos.push('no llegó a ' + destinoUrl);
    else if (Date.now() - ini > 2500) fallos.push('lento: ' + destinoUrl + ' ' + (Date.now() - ini) + ' ms');
    await dormir(1100);
    if ((await estado())?.cortina) fallos.push('cortina pegada en ' + destinoUrl);
  }
  await js('history.back()'); await dormir(1500);
  if ((await estado())?.cortina) fallos.push('cortina pegada al volver atrás');
  const controles = await js(`(() => {
    const f = [];
    const c = document.querySelector('[data-c=acento]');
    if (c) { c.value = '#ff0000'; c.oninput(); if (getComputedStyle(document.querySelector('.px')).getPropertyValue('--px-accent').trim() !== '#ff0000') f.push('el color no cambia'); document.querySelector('.w-color button').click(); }
    const form = document.querySelector('.w-form');
    if (form) { form.requestSubmit(); form.querySelectorAll('input,textarea').forEach(i => i.value = 'prueba'); form.requestSubmit(); if (!form.querySelector('output').textContent) f.push('el formulario no responde'); }
    return f;
  })()`);
  fallos.push(...(controles || []), ...errores);
  if (fallos.length) navegacion.push({ sitio: s.replace(base.href, ''), fallos });
}
console.log('navegación: ' + sitios.length + ' webs probadas, con fallos: ' + navegacion.length);
for (const n of navegacion) console.log(JSON.stringify(n));

const malas = informe.filter(r => r.fps < 45 || r.tirones > 2 || r.desborde || r.cortados.length || r.contraste.length || r.rotos.length || r.sinAncla.length || r.sinNombre || r.errores.length);
if (salida) writeFileSync(salida, JSON.stringify({ gpu, informe }, null, 1));
const media = k => Math.round(informe.reduce((s, r) => s + r[k], 0) / informe.length);
console.log(`GPU: ${gpu}\n${informe.length} mediciones · fps medio ${media('fps')} · p95 medio ${media('p95')} ms · con problemas: ${malas.length}`);
for (const r of malas) console.log(JSON.stringify(r));
ws.close(); chrome.kill();
process.exit(0);
