# Magic Glass — skill de Claude Code

Estilo web de **vidrio esmerilado inspirado en MagicOS 10**: glassmorphism, burbujas, orbes flotantes, fondos aurora, glows/retroiluminación y animaciones suaves, con **4 presets de tema** (Aurora, Negro y dorado, Océano, Claro).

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

## Demo
Abre `magic-glass/assets/demo/index.html` en el navegador.

## Contenido
```
magic-glass/
├── SKILL.md              instrucciones para Claude
└── assets/
    ├── magic-glass.css   tokens, presets, componentes, animaciones
    └── demo/index.html   demo interactiva
```

Inspirado en el lenguaje visual de MagicOS 10; no es un producto oficial ni usa recursos de HONOR. Licencia MIT.
