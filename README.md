# Magic Glass — skill de Claude Code

Estilo web de **vidrio esmerilado inspirado en MagicOS 10**: glassmorphism, burbujas, orbes flotantes, fondos aurora, glows/retroiluminación y animaciones suaves, con **5 temas** (Aurora, Negro y dorado, Océano, Rosa, Claro) y **colores 100 % editables**.

Funciona como skill de [Claude Code](https://claude.com/claude-code) y también como un simple archivo CSS que puedes usar en cualquier web.

## Instalación (Claude Code)

**macOS / Linux**
```bash
git clone https://github.com/Juanbist09/magic-glass-skill.git /tmp/magic-glass
mkdir -p ~/.claude/skills && cp -r /tmp/magic-glass/magic-glass ~/.claude/skills/
```

**Windows (PowerShell)**
```powershell
git clone https://github.com/Juanbist09/magic-glass-skill.git $env:TEMP\magic-glass
Copy-Item -Recurse $env:TEMP\magic-glass\magic-glass $HOME\.claude\skills\
```

Reinicia Claude Code y pide, por ejemplo: *"hazme una landing con estilo magic glass, tema negro y dorado"*.
Para usarla solo en un proyecto, copia la carpeta a `.claude/skills/` dentro del proyecto.

## Uso sin Claude (solo CSS)
```html
<link rel="stylesheet" href="magic-glass.css">
<body class="mg mg-aurora" data-mg-theme="noir-gold">
  <div class="mg-card mg-glow">Hola</div>
</body>
```

## Tus propios colores
Todo el estilo sale de **10 colores base**; vidrio, degradados, glows, burbujas y botones se recalculan solos.

1. Abre la demo (`magic-glass/assets/demo/index.html`, mejor con un servidor local: `python -m http.server` dentro de `assets/`).
2. En **"Crea tu tema"** elige los colores y pulsa **Copiar CSS**.
3. Pégalo en un archivo cargado después de `magic-glass.css` y usa `data-mg-theme="mi-marca"`.

O edita a mano `magic-glass/assets/theme-template.css`.

## Contenido
```
magic-glass/
├── SKILL.md              instrucciones para Claude
└── assets/
    ├── magic-glass.css   tokens, temas, componentes, animaciones
    ├── theme-template.css plantilla de tema propio
    └── demo/index.html   demo + editor de colores
```

Inspirado en el lenguaje visual de MagicOS 10; no es un producto oficial ni usa recursos de HONOR. Licencia MIT.
