---
name: magic-glass
description: Estilo visual de vidrio esmerilado inspirado en MagicOS 10 para webs Y videos — glassmorphism, tarjetas y burbujas de vidrio, orbes flotantes, fondos aurora, retroiluminación (glow/backlight), degradados que siguen el color elegido y animaciones suaves, con temas editables (aurora, negro y dorado, océano, rosa, claro o los colores de una marca). Úsala cuando pidan una web, landing, formulario, tarjeta, intro, subtítulos o gráfico "con vidrio", "glass", "estilo MagicOS/iOS", "burbujas", "glow", "negro y dorado" o "con mis colores".
---

# Magic Glass

Eres el diseñador. Cuando esta skill aplica, construye la página o el video con este lenguaje visual: **vidrio con profundidad, luz detrás y movimiento suave**, en los colores que pida la persona.

## Flujo (síguelo siempre)
1. **Colores.** Si la persona da colores de marca, crea un tema propio (ver "Temas"). Si no, elige el tema que encaje: `aurora` (por defecto), `noir-gold` (lujo, eventos, negro y dorado), `ocean` (tecnología, salud), `rose` (belleza, moda), `light` (fondos claros).
2. **Copia el CSS al proyecto.** Copia `assets/magic-glass.css` (y `assets/video/magic-glass-video.css` si es video) junto a la página o impórtalo en el CSS global (Next.js/React/Vite). No lo reescribas: úsalo y extiéndelo.
3. **Monta la base:** `<body class="mg mg-aurora mg-theme" data-mg-theme="TEMA">` + fuentes Inter, Manrope y JetBrains Mono (Google Fonts).
4. **Construye con las clases** de la tabla. Para cualquier componente nuevo usa solo variables `--mg-*` (nunca un color fijo).
5. **Verifica** en navegador a 1440 px y 375 px: vidrio visible, texto legible, sin errores de consola.

`assets/demo/index.html` y `assets/video/demo-video.html` son ejemplos de referencia para ti: léelos si necesitas ver cómo se combinan las clases. No hace falta entregarlos.

## Temas: todo el color sale de 10 variables
Vidrio, degradados, glows, halos, burbujas, botones y auras se calculan con `color-mix()` desde estas variables. Para los colores de una marca, añade esto **después** de `magic-glass.css` (plantilla en `assets/theme-template.css`):

```css
[data-mg-theme="marca"]{
  --mg-bg:#0b0f1f;   --mg-ink:#f4f6ff;  --mg-mut:#a9b2d6;   /* fondo, texto, texto 2 */
  --mg-c1:#22d3a6;   --mg-c2:#3b82f6;   --mg-c3:#f472b6;    /* acento y degradado */
  --mg-warm:#fde68a; --mg-warm-2:#f59e0b; --mg-on-warm:#2a1c00; /* botón principal */
  --mg-tint:#ffffff;                                         /* tinte del vidrio */
}
```
- Fondo oscuro → texto claro; fondo claro → copia también los overrides del tema `light` (vidrio más opaco).
- Color puntual en un orbe o halo: `style="--c:var(--mg-c3)"`.
- Si cambias colores en un elemento que no es el `body`, ponle `.mg-theme` para que se recalculen los derivados.

## Clases (web)
| Necesidad | Clase |
|---|---|
| Fondo con auras que se mueven / estático | `.mg-aurora` en body · `.mg-spotlight` |
| Tarjeta de vidrio | `.mg-card` (`.mg-glass` sin padding, `.mg-glass-tint` teñida) |
| Vidrio oscuro sobre foto | `.mg-glass-dark` + `.mg-vignette` / `.mg-fade-left` |
| Cápsula (Magic Capsule) | `.mg-pill` + `.mg-dot`, entra con `.mg-anim-capsule` |
| Etiqueta superior | `.mg-kicker` |
| Burbuja de diálogo | `.mg-bubble` (`.is-right`, `.is-accent` con degradado) |
| Orbes de vidrio flotantes | `.mg-orbs > .mg-orb` con `--s --x --y --d --c` |
| Glow | `.mg-glow` (acento), `.mg-glow-warm` |
| Halo detrás | `.mg-backlight` (`.is-warm`) envolviendo el elemento |
| Borde de luz giratorio | `.mg-ring` |
| Texto con degradado | `.mg-text-grad`, `.mg-text-accent`, `.mg-text-warm` |
| Botones | `.mg-btn`, `.mg-btn-warm` (acción principal), `.mg-btn-accent` |
| Formularios | `.mg-input`, `.mg-chip` (con `<input>` dentro), `.mg-badge` |
| Titulares / texto | `.mg-h1`, `.mg-h2`, `.mg-lead`, `.mg-label` |
| Animaciones | `.mg-stagger` (cascada), `.mg-anim-up`, `.mg-anim-pop`, `.mg-shimmer` |

## Video
Mismo estilo y mismos temas. Hay dos caminos:
- **HTML → video** (HyperFrames, Playwright, captura): `assets/video/magic-glass-video.css` sobre un `.mgv-stage` de 1280×720 (`--mgv-scale:1.5` para 1080p).
- **Remotion:** copia `assets/video/remotion/MagicGlass.tsx` y usa `<Intro>`, `<NombreTag>`, `<Burbuja>`, `<Cierre>` con `theme={THEMES.aurora}` (o añade el tema de la marca al objeto `THEMES`).

| Pieza | Web/HTML | Remotion | Reglas |
|---|---|---|---|
| Intro | `.mgv-intro` | `<Intro>` | Fondo navy con auras del tema, título grande |
| Nombre | `.mgv-nametag` (`--mgv-hold`) | `<NombreTag>` | Píldora de vidrio oscuro con punto de color; entra deslizándose, sale al ~1 s; sin rótulos tipo "PERSONA 1" |
| Subtítulos | `.mgv-subs > .mgv-bubble > .mgv-w` | `<Burbuja>` | ≤4 palabras / ≤1.8 s por burbuja; cortar en pausas >0.4 s y puntuación; palabra no dicha al 60 % (`.is-said` al decirla); pop 0.8→1 en 0.22 s; nunca tapar la cara |
| Cápsula | `.mgv-capsule` | — | Nombre → tema, se expande desde el centro |
| Cierre | `.mgv-close` + `.is-key` | `<Cierre>` | Fondo oscurecido, texto grande frase por frase, pop por palabra, palabras clave en `--mgv-key` |
| Gráficos | `.mgv-split` / `.mgv-pip` + `.mgv-person` | — | Gráficos ≥50 % del cuadro; persona en tarjeta a la derecha (45 %) o PiP abajo (28 %); transiciones con spring, no cortes |

Video: exporta H.264 `yuv420p`. Sobre fondos claros usa vidrio oscuro (el blanco no se lee).

## Reglas del estilo (no negociables)
- Vidrio = blur 18–26 px + `saturate(1.4–1.5)` + borde 1 px translúcido + brillo interno `inset 0 1px 0`. Siempre con `-webkit-backdrop-filter`.
- El vidrio necesita algo detrás (auras, orbes, foto, video). Sobre fondo plano no se ve.
- Radios generosos (16–30 px; píldoras 999 px). Nada de esquinas rectas.
- Movimiento: entradas 0.5–0.7 s con `--mg-ease`, pops con `--mg-spring`, salidas 40–50 % más cortas. Respeta `prefers-reduced-motion` (ya incluido).
- Máximo 2 tipos de glow por pantalla; el degradado `warm` solo para la acción principal.
- Contraste de texto ≥ 4.5:1.
- Nunca colores fijos en componentes: variables `--mg-*` o `color-mix(in srgb,var(--mg-c1) 30%,transparent)`.
