# Magic Glass — skill para agentes de IA

Una **skill** que enseña a tu agente de IA (Claude Code, Codex y otros) a diseñar **webs y videos** con estilo de **vidrio esmerilado inspirado en MagicOS 10**. Incluye glassmorphism, tarjetas y burbujas de vidrio, orbes flotantes, fondos aurora, glows, degradados y animaciones suaves.

Instálala una vez y pídele a tu agente cosas como:

> *"Hazme una landing para mi cafetería con estilo magic glass, en negro y dorado"*
> *"Crea un formulario de reservas con magic glass usando mis colores #22d3a6 y #3b82f6"*
> *"Ponle subtítulos en burbujas de vidrio y una intro a este video en Remotion"*

El agente usará el CSS, los temas y las reglas de la skill por su cuenta. No hace falta que edites nada a mano.

## Instalación

### Claude Code
**Windows (PowerShell)**
```powershell
git clone https://github.com/Juanbist09/magic-glass-skill.git $env:TEMP\magic-glass
Copy-Item -Recurse $env:TEMP\magic-glass\magic-glass $HOME\.claude\skills\
```
**macOS / Linux**
```bash
git clone https://github.com/Juanbist09/magic-glass-skill.git /tmp/magic-glass
mkdir -p ~/.claude/skills && cp -r /tmp/magic-glass/magic-glass ~/.claude/skills/
```
Reinicia Claude Code. Para un solo proyecto, copia la carpeta a `.claude/skills/` dentro del proyecto.

### Codex
Copia la carpeta `magic-glass` a `~/.codex/skills/` (en Windows `$HOME\.codex\skills\`) y reinicia Codex.

### Otros agentes
Copia la carpeta `magic-glass` donde tu agente lea las skills. Si tu agente no usa skills, dile: *"lee magic-glass/SKILL.md y sigue sus instrucciones"*.

## Colores editables
Todo el estilo sale de **10 colores base**. Si cambias esos colores, el vidrio, los degradados, los glows, las burbujas y los botones se recalculan solos.
- **Temas incluidos:** Aurora, Negro y dorado, Océano, Rosa y Claro.
- **Tus colores:** pásaselos al agente, que crea el tema solo. También puedes generarlo tú con el editor de `magic-glass/assets/demo/index.html` (botón **Copiar CSS**).

## Contenido
```
magic-glass/
├── SKILL.md                       instrucciones para el agente (lo principal)
└── assets/
    ├── magic-glass.css            estilos web: tokens, temas, componentes, animaciones
    ├── theme-template.css         plantilla de tema propio
    ├── demo/index.html            ejemplo web + editor de colores
    └── video/
        ├── magic-glass-video.css  intro, nombre, burbujas, cierre, layouts
        ├── demo-video.html        ejemplo de video animado
        └── remotion/MagicGlass.tsx componentes para Remotion
```

Para ver los ejemplos, abre `magic-glass/assets` con un servidor local: `python -m http.server`, y luego abre `/demo/` o `/video/demo-video.html`.

Inspirado en el lenguaje visual de MagicOS 10. No es un producto oficial ni usa recursos de HONOR. Licencia MIT.
