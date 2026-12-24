# Prisma Design — skill de diseño para agentes de IA

Una **skill** para Claude Code, Codex y otros agentes: **11 estilos**, **10 transiciones**, colores editables al instante, 3D y vetas de cuarzo en WebGL, animaciones al bajar y una auditoría de fluidez.

Reemplaza a *Magic Glass*, que ahora es uno de sus estilos.

![Los 11 estilos](capturas/estilos.jpg)

## Estilos
Cuarzo · 3D de cristales · Futurista · Minimalista · Vidrio (Magic Glass) · Editorial · Bento · Neo-brutalismo · Hecho a mano · Minimal cálido · Lujo nocturno

## Transiciones
Fundido · deslizar · círculo · barrido · persianas · vidrio empañado · zoom · giro 3D · elemento que viaja · cortina de marca

## Instalación
**Windows (PowerShell)**
```powershell
git clone https://github.com/Juanbist09/prisma-design-skill.git $env:TEMP\prisma
Copy-Item -Recurse $env:TEMP\prisma\prisma-design $HOME\.claude\skills\
```
**macOS / Linux**
```bash
git clone https://github.com/Juanbist09/prisma-design-skill.git /tmp/prisma
mkdir -p ~/.claude/skills && cp -r /tmp/prisma/prisma-design ~/.claude/skills/
```
En Codex, copia la carpeta a `~/.codex/skills/`. Reinicia el agente y pide, por ejemplo:

> *"Hazme una web para mi taller con el estilo cuarzo y transición de barrido"*

## Probarlo sin agente
- Demo: abre `prisma-design/assets/demo.html` en el navegador.
- 11 webs de ejemplo (3 páginas cada una):
```bash
python prisma-design/assets/ejemplo-sitio/generar.py
python -m http.server 8770 --bind 127.0.0.1 --directory prisma-design/assets/ejemplo-sitio
```
- Auditoría (Node 22+ y Chrome; en Mac o Linux define la variable `CHROME`):
```bash
node prisma-design/scripts/auditar.mjs http://127.0.0.1:8770/
```

Los negocios y precios de ejemplo son ficticios. El estilo de vidrio se inspira en MagicOS 10; no es un producto oficial de HONOR. Licencia MIT.
