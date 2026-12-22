---
name: magic-glass
description: Estilo web de vidrio esmerilado inspirado en MagicOS 10 — glassmorphism, burbujas de texto, orbes flotantes, fondos aurora, retroiluminación (glow/backlight), presets de tema (aurora, negro y dorado, océano, claro) y animaciones suaves listas. Úsala cuando pidan una web, landing, formulario, tarjeta o gráfico "con vidrio", "estilo MagicOS/iOS", "glass", "burbujas", "glow", "negro y dorado" o "como mis otras páginas".
---

# Magic Glass

Librería CSS + reglas para que cada página salga con el mismo lenguaje visual: **vidrio con profundidad, luz detrás y movimiento suave**.

## Archivos
- `assets/magic-glass.css` — tokens, presets, componentes y animaciones (prefijo `mg-`). Cópialo junto a la página y enlázalo.
- `assets/theme-template.css` — plantilla para crear un tema propio (10 colores).
- `assets/demo/index.html` — demo de todo + **editor de colores** que genera el CSS del tema.

## Cómo aplicarlo
1. Copia `assets/magic-glass.css` al proyecto (en Next.js/React: impórtalo en el CSS global).
2. `<body class="mg mg-aurora" data-mg-theme="aurora">`. Temas: `aurora` (azul/violeta/naranja), `noir-gold` (negro y dorado), `ocean`, `rose`, `light`.
3. Fuentes: Inter (texto), Manrope (titulares), JetBrains Mono (etiquetas). Cárgalas de Google Fonts.
4. Construye con las clases. **Para los colores de una marca**, crea un tema con `theme-template.css`: solo hay 10 colores base y todo lo demás se calcula desde ellos con `color-mix()`:

| Variable | Qué colorea |
|---|---|
| `--mg-bg` / `--mg-ink` / `--mg-mut` | fondo, texto, texto secundario |
| `--mg-c1` | acento: glow, puntos, borde giratorio, halo, etiquetas |
| `--mg-c2`, `--mg-c3` | segundo y tercer tono de los degradados y auras |
| `--mg-warm` → `--mg-warm-2` | degradado del botón/acción principal, chips activos, badges |
| `--mg-on-warm` | texto encima de ese degradado |
| `--mg-tint` | tinte del vidrio y brillos |

Reglas: nunca escribas colores fijos en componentes nuevos; usa estas variables o `color-mix(in srgb,var(--mg-c1) 30%,transparent)`. Para un color puntual en un orbe o halo usa `--c` (`style="--c:var(--mg-c3)"`). Si cambias colores en un elemento que no es `body[data-mg-theme]`, añádele la clase `.mg-theme` para que los derivados se recalculen.

## Clases clave
| Necesidad | Clase |
|---|---|
| Panel/tarjeta de vidrio | `.mg-card` (o `.mg-glass` sin padding) |
| Vidrio oscuro sobre foto/video | `.mg-glass-dark` + `.mg-vignette` / `.mg-fade-left` |
| Cápsula tipo Magic Capsule | `.mg-pill` + `.mg-dot`, entra con `.mg-anim-capsule` |
| Burbuja de diálogo/subtítulo | `.mg-bubble` (`.is-right` para la otra cola) |
| Orbes de vidrio decorativos | `.mg-orbs > .mg-orb` con `--s --x --y --d` |
| Vidrio tintado con el acento | `.mg-glass-tint` (junto a `.mg-card`) |
| Burbuja con degradado | `.mg-bubble.is-accent` |
| Glow de acento / cálido | `.mg-glow`, `.mg-glow-warm` (alias `-gold`) |
| Halo detrás (backlight) | `.mg-backlight` (`.is-gold`) envolviendo el elemento |
| Borde de luz giratorio | `.mg-ring` |
| Texto degradé | `.mg-text-grad`, `.mg-text-accent`, `.mg-text-warm` |
| Botones | `.mg-btn`, `.mg-btn-warm` (alias `-gold`), `.mg-btn-accent` |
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
