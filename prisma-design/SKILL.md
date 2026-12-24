---
name: prisma-design
description: Diseño visual completo para webs y piezas gráficas con 11 estilos (cuarzo con vetas, 3D de cristales, futurista, minimalista, vidrio/Magic Glass, editorial, bento, neo-brutalismo, hecho a mano, cálido, lujo nocturno), 10 transiciones entre páginas, animaciones al bajar, luz que sigue el cursor y colores editables al instante. Úsala cuando pidan diseñar o rediseñar una web, landing, post o historia, "un estilo", "transiciones", "efecto 3D", "vetas de cuarzo", "futurista" o "minimalista". Para video con vidrio o componentes de vidrio detallados, usa sus archivos en assets/magic-glass.
---

# Prisma Design

Un diseño = **1 estilo + 4 colores + 1 transición**. Demo de referencia: `assets/demo.html` (ábrela desde su carpeta).

## Flujo
1. Elige el estilo según el negocio (tabla). Si dudas entre dos, muestra ambos.
2. Define los 4 colores de la marca en `#rrggbb`.
3. Copia al proyecto `prisma-estilos.css`, `prisma-transiciones.css`, `prisma-transiciones.js`, `prisma-efectos.js` (y `prisma-3d.js` si el estilo usa canvas).
4. Elige UNA transición y úsala en todo el sitio.
5. Verifica a 1440 px y 375 px (skill `web-qa`): contraste ≥ 4.5:1, sin desbordes, sin errores de consola.

## Estilos (`class="px px-NOMBRE"`)
| Nombre | Para qué | Cuidado |
|---|---|---|
| `cuarzo` | Mármol, cuarzo, cocinas, joyería. | Texto siempre sobre el degradado oscuro del hero |
| `3d` | Lanzamientos, intros | Un solo canvas por página |
| `futurista` | Tecnología, gaming, IA | Poco texto largo |
| `minimal` | Estudios, portafolios, arquitectura | Necesita buenas fotos o tipografía |
| `vidrio` | Apps, eventos (componentes extra en `assets/magic-glass/`) | Necesita color detrás |
| `editorial` | Marcas con opinión, revistas | Titulares cortos |
| `bento` | Productos y servicios | Sin cajas de relleno |
| `brutal` | Comida, cursos, público joven | Cansa en páginas largas |
| `mano` | Regalos, florerías, talleres | Manuscrita solo en titulares |
| `calido` | Belleza, bienestar | |
| `noir` | Eventos, graduaciones | Revisar contraste |

## Estructura
```html
<html data-px-tr="vidrio" data-px-marca="MARCA">
<head><link rel="stylesheet" href="prisma-estilos.css"><link rel="stylesheet" href="prisma-transiciones.css">
<script src="prisma-transiciones.js"></script></head>
<body style="margin:0"><div class="px px-cuarzo">
  <canvas class="px-canvas" aria-hidden="true"></canvas>   <!-- cuarzo: hijo directo de .px -->
  <header class="px-hero"><span class="px-kicker">…</span><h1 class="px-title px-viaja">…</h1><p class="px-text">…</p><a class="px-btn" href="…">…</a></header>
  <section class="px-seccion"><div class="px-grid"><article class="px-card px-aparece"><h3>…</h3><p>…</p></article></div></section>
</div>
<script src="prisma-efectos.js"></script><script src="prisma-3d.js"></script>
<script>const px=document.querySelector('.px'); Prisma.efectos(px);
Prisma3D(px.querySelector('canvas'),'veta',document.scrollingElement);</script></body></html>
```
- Para `3d`: el canvas va dentro de `.px-hero` y el modo es `'cristal'`.
- Para `futurista`: añade en el hero `<div class="px-orbita px-deco"></div><div class="px-barrido-luz px-deco"></div>`.
- Fuentes (Google Fonts): Inter, Manrope, Cormorant Garamond (cuarzo), Orbitron y Space Mono (futurista), Fraunces, Caveat, Archivo Black.
- Posts e historias: un `.px` de tamaño fijo (1080×1350 / 1080×1920) con `--px-alto` igual a su alto, y captura.

## Color: siempre editable
Regla: **todo estilo debe poder cambiar de color al instante**.
- Solo 4 variables: `--px-bg`, `--px-ink`, `--px-accent`, `--px-accent2`. Nunca colores fijos en componentes nuevos; deriva con `color-mix()`.
- Fijos de marca: `.px.px-cuarzo{--px-accent:#c8a45d}` después del CSS.
- En vivo: `Prisma.color(px,{fondo,texto,acento,acento2})` (calcula solo el texto del botón). El canvas se actualiza solo.
- Si la web lleva selector de color, usa `<input type="color">` como en la demo.

## Transiciones (`<html data-px-tr="…">`)
`fundido` (uso general) · `deslizar` (pasos en orden) · `circulo` (nace donde se toca) · `barrido` (promos) · `persianas` (con moderación) · `vidrio` (firma Magic Glass) · `zoom` (entrar al detalle) · `giro` (antes/después) · `elemento` (viaja el `.px-viaja`, uno por vista) · `cortina` (color y marca, no depende del navegador).
- Entre páginas: `<a href>` normal, con los dos archivos de transiciones en TODAS las páginas y servidas por http (no `file://`). Sin soporte del navegador, cambia sin animación.
- Dentro de una página: `Prisma.cambiar(() => {/* cambia el DOM */}, event)`.

## Magic Glass
Para el detalle del estilo de vidrio (temas, burbujas, video y Remotion) lee `references/magic-glass.md`.

## Reglas
- Movimiento con propósito: una pieza protagonista por pantalla (canvas, órbita o glitch), no todas.
- `prefers-reduced-motion` ya está respetado; no lo anules.
- El 3D y las vetas gastan batería: no pongas más de un canvas visible y prueba en celular.

## Arte del hero y contenido
- Cada estilo tiene su pieza visual: `<div class="px-arte px-deco a-NOMBRE" aria-hidden="true">` dentro de `.px-hero` (vidrio, minimal, editorial, bento, brutal, mano, calido, noir). Copia el HTML interno de `ARTE` en `assets/demo.html`. En celular pasa debajo del texto.
- `cuarzo` usa `<span class="px-piedra" style="--m:var(--px-accent)">` en las tarjetas; `brutal` una `.px-cinta`; `futurista` `.px-orbita` y `.px-barra`.
- Nunca entregues tarjetas con texto de relleno ni un hero con media pantalla vacía.

## Fluidez (ninguna página puede trabarse)
- Canvas: ya limita a 30 fps, se pausa fuera de pantalla, baja la resolución solo y en equipos muy lentos queda fijo. No quites eso.
- Nunca `backdrop-filter` encima de un canvas o fondo animado, ni `filter:blur()` grande en transiciones (máx. 12px).
- En scroll y pointermove: agrupa con `requestAnimationFrame` y escribe el estilo en el elemento que cambia, no en el contenedor de toda la página.

## Auditoría antes de entregar (obligatoria)
Sirve la web por http en 127.0.0.1 con una portada que enlace a cada `index.html`, y ejecuta las dos:
```
node scripts/auditar.mjs http://127.0.0.1:PUERTO/
node scripts/auditar.mjs http://127.0.0.1:PUERTO/ --lento
```
Revisa fps, tirones, desbordes, contraste, enlaces, formularios, errores de consola, navegación y botón atrás. Corrige lo que salga y vuelve a medir. Luego mira capturas: la auditoría no detecta fallos de diseño.
`--lento` simula CPU 4x más lenta y sin tarjeta gráfica; no reemplaza probar en un celular real.

## Sitio de varias páginas
Ejemplo completo: `assets/ejemplo-sitio/generar.py` (copia en la carpeta del proyecto junto a `comun/` con los archivos prisma) (11 rubros, 3 páginas cada uno, selector de color guardado por sitio).
