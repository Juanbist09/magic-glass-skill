---
name: magic-glass
description: Estilo web de vidrio esmerilado inspirado en MagicOS 10 — glassmorphism, burbujas de texto, orbes flotantes, fondos aurora, retroiluminación (glow/backlight), presets de tema (aurora, negro y dorado, océano, claro) y animaciones suaves listas. Úsala cuando pidan una web, landing, formulario, tarjeta o gráfico "con vidrio", "estilo MagicOS/iOS", "glass", "burbujas", "glow", "negro y dorado" o "como mis otras páginas".
---

# Magic Glass

Librería CSS + reglas para que cada página salga con el mismo lenguaje visual: **vidrio con profundidad, luz detrás y movimiento suave**.

## Archivos
- `assets/magic-glass.css` — tokens, presets, componentes y animaciones (prefijo `mg-`). Cópialo junto a la página y enlázalo.
- `assets/demo/index.html` — demo de todo; ábrelo para ver cada clase en vivo.

## Cómo aplicarlo
1. Copia `assets/magic-glass.css` al proyecto (en Next.js/React: impórtalo en el CSS global).
2. `<body class="mg mg-aurora" data-mg-theme="aurora">`. Temas: `aurora` (azul/violeta/naranja), `noir-gold` (negro y dorado), `ocean`, `light`.
3. Fuentes: Inter (texto), Manrope (titulares), JetBrains Mono (etiquetas). Cárgalas de Google Fonts.
4. Construye con las clases; personaliza solo cambiando variables `--mg-*` (nunca valores sueltos).

## Clases clave
| Necesidad | Clase |
|---|---|
| Panel/tarjeta de vidrio | `.mg-card` (o `.mg-glass` sin padding) |
| Vidrio oscuro sobre foto/video | `.mg-glass-dark` + `.mg-vignette` / `.mg-fade-left` |
| Cápsula tipo Magic Capsule | `.mg-pill` + `.mg-dot`, entra con `.mg-anim-capsule` |
| Burbuja de diálogo/subtítulo | `.mg-bubble` (`.is-right` para la otra cola) |
| Orbes de vidrio decorativos | `.mg-orbs > .mg-orb` con `--s --x --y --d` |
| Glow de acento / dorado | `.mg-glow`, `.mg-glow-gold` |
| Halo detrás (backlight) | `.mg-backlight` (`.is-gold`) envolviendo el elemento |
| Borde de luz giratorio | `.mg-ring` |
| Texto degradé / dorado | `.mg-text-grad`, `.mg-text-gold` |
| Botones | `.mg-btn`, `.mg-btn-gold`, `.mg-btn-accent` |
| Formularios | `.mg-input`, `.mg-chip` (con `<input>` dentro), `.mg-badge` |
| Entrada en cascada | `.mg-stagger` en el contenedor |
| Carga | `.mg-shimmer` |

## Reglas del estilo (no negociables)
- Blur 18–26 px + `saturate(1.4–1.5)`, borde 1 px blanco translúcido, brillo interno `inset 0 1px 0`. Siempre con prefijo `-webkit-`.
- El vidrio necesita algo detrás: usa `mg-aurora`, `mg-spotlight`, orbes o una foto. Sobre fondo plano no se ve.
- Radios generosos (16–30 px, píldoras 999 px). Nada de esquinas rectas.
- Movimiento: `--mg-ease` para entradas, `--mg-spring` para pops; entradas largas (0.5–0.7 s), salidas 40–50 % más cortas. Respeta `prefers-reduced-motion` (ya incluido).
- Máximo 2 tipos de glow por pantalla; el dorado se reserva para la acción principal.
- Texto sobre vidrio claro: contraste ≥ 4.5:1 (usa `light` con `--mg-ink` oscuro).

## Para video (Remotion / HTML a video)
Las mismas clases sirven en composiciones HTML: `.mg-glass-dark` para tarjetas de nombre, `.mg-bubble` + `.mg-anim-pop` con `animation-delay` por palabra, `.mg-vignette` sobre el cuadro. En Remotion, copia los valores de los tokens a estilos inline e interpola con `spring()` en lugar de keyframes.

## Verificación antes de entregar
Abre la página en navegador (desktop 1440 px y móvil 375 px), cambia de tema si aplica y revisa: vidrio visible, texto legible, sin saltos al cargar, consola sin errores.
