"""Genera las 11 webs locales. Cambia textos o colores aquí y ejecuta:  python generar.py"""
import html, os, json, shutil, glob

RAIZ = os.path.dirname(os.path.abspath(__file__))
# dentro de la skill, copia los archivos prisma a comun/
os.makedirs(os.path.join(RAIZ, "comun"), exist_ok=True)
for f in glob.glob(os.path.join(RAIZ, "..", "prisma-*.*")):
    shutil.copy(f, os.path.join(RAIZ, "comun"))

FUENTES = ("https://fonts.googleapis.com/css2?family=Archivo+Black&family=Caveat:wght@700&family=Cormorant+Garamond:wght@400;600"
           "&family=Fraunces:opsz,wght@9..144,400;9..144,700&family=Inter:wght@400;600&family=Manrope:wght@300;700;800"
           "&family=Orbitron:wght@700;900&family=Space+Mono:wght@400;700&display=swap")

# iconos de línea (100x100), se pintan con los colores del tema
ICONOS = {
 "cocina": "M10 40h80v12H10zM18 52v36M82 52v36M18 70h64M36 40V24h18v8M62 40a10 10 0 0 1 20 0",
 "gema": "M25 20h50l18 22-43 48L7 42zM7 42h86M25 20l12 22 13 48 13-48 12-22M37 42l13-22 13 22",
 "control": "M22 32h56c14 0 18 40 6 42-8 1-14-14-20-14H36c-6 0-12 15-20 14C4 72 8 32 22 32zM28 44v14M21 51h14M68 46h.5M76 54h.5",
 "plano": "M12 16h76v68H12zM12 48h34V16M46 48v20M46 84V76M66 16v30h22M66 58v26",
 "diente": "M30 14c10 0 12 6 20 6s10-6 20-6c14 0 18 16 13 30-4 10-6 14-8 28-1 10-4 16-8 16-7 0-5-28-17-28s-10 28-17 28c-4 0-7-6-8-16-2-14-4-18-8-28-5-14-1-30 13-30z",
 "libro": "M50 24C38 14 22 14 10 18v62c12-4 28-4 40 6 12-10 28-10 40-6V18c-12-4-28-4-40 6zM50 24v62",
 "chip": "M28 28h44v44H28zM40 40h20v20H40zM38 28V14M50 28V14M62 28V14M38 86V72M50 86V72M62 86V72M28 38H14M28 50H14M28 62H14M86 38H72M86 50H72M86 62H72",
 "burger": "M14 42c0-36 72-36 72 0zM12 54c10-8 16 8 26 0s16 8 26 0 14 6 24 0M14 66h72M16 76h68c0 12-8 12-16 12H32c-8 0-16 0-16-12z",
 "flor": "M50 40a10 10 0 1 0 .1 0M50 40c-10-34 20-34 8-2 30-20 40 10 6 12 28 18 2 38-12 8-6 34-34 20-10-8-34 8-32-24 2-16-22-24 2-40 6 6M50 62v32M50 82c-10-10-20-8-22-6 6 10 16 10 22 6",
 "loto": "M50 22c-14 16-14 36 0 52 14-16 14-36 0-52zM50 74C36 46 18 42 10 46c2 20 18 32 40 28zM50 74c14-28 32-32 40-28-2 20-18 32-40 28zM22 86h56",
 "copa": "M24 14h52c0 24-10 40-26 40S24 38 24 14zM50 54v30M32 86h36M26 28h48M82 14l8-6M84 28h10",
}

ARTE = {
 "vidrio": '<i></i><b>Con calma</b><b>Con cita</b>',
 "minimal": '<i></i><b></b><em></em>',
 "editorial": '<b>07</b><ol><li>Novela<span>04</span></li><li>Poesía<span>12</span></li><li>Ensayo<span>28</span></li></ol>',
 "bento": '<div>⌁</div><div>★</div><div>↗</div><div>Ofertas</div><div>+</div>',
 "brutal": '<i></i><b>¡NUEVO!</b>',
 "mano": '<b>para ti</b><b>con amor</b>',
 "calido": '<em></em><i></i><i></i><i></i>',
 "noir": '<i></i><i></i><i></i><b>XV</b>',
}

def S(**k): return k

SITIOS = [
 S(id="cuarzo", estilo="cuarzo", tr="barrido", rubro="Tableros de cuarzo y mármol", marca="Veta Viva", icono="cocina", kicker="Piedra natural",
   titulo="Cada veta es única", texto="Tableros de cuarzo, mármol y granito cortados a la medida de tu cocina o baño.", boton="Ver piedras",
   cat="Piedras", items=[("Cuarzo Dorado","Vetas cálidas para cocinas e islas.","S/ 690 el m²"),("Amatista Noche","Violeta profundo para barras.","S/ 880 el m²"),("Mármol Bruma","Trazos claros y amplios.","S/ 750 el m²"),("Granito Carbón","Resistente, para uso intenso.","S/ 520 el m²"),("Cuarzo Nieve","Blanco parejo y luminoso.","S/ 610 el m²"),("Ónix Miel","Translúcido, se ilumina por detrás.","S/ 1,250 el m²")],
   pasos=[("Medimos","Vamos a tu casa y tomamos las medidas."),("Cortamos","Tú eliges la plancha y la veta."),("Instalamos","Dejamos el tablero sellado y limpio.")], cierre="La piedra que nadie más tendrá"),
 S(id="joyeria", estilo="3d", tr="zoom", rubro="Joyería con cristales", marca="Facetta", icono="gema", kicker="Joyas hechas a pedido",
   titulo="Entra en el cristal", texto="Anillos y dijes con cuarzos tallados. Mueve el cursor para girar las piedras.", boton="Ver joyas",
   cat="Joyas", items=[("Dije Aurora","Cuarzo transparente en plata.","S/ 140"),("Anillo Violeta","Amatista de talla hexagonal.","S/ 210"),("Aretes Glaciar","Puntas de cristal azul.","S/ 120"),("Pulsera Racimo","Siete piedras pequeñas.","S/ 95"),("Collar Umbral","Cuarzo ahumado largo.","S/ 165"),("Set Prisma","Dije y aretes a juego.","S/ 240")],
   pasos=[("Elige la piedra","Color y talla a tu gusto."),("Diseñamos","Te enviamos un boceto."),("Recibe","En caja y con su nombre.")], cierre="Una piedra para cada historia"),
 S(id="gamer", estilo="futurista", tr="persianas", rubro="Centro gamer y esports", marca="NEXO//ARENA", icono="control", kicker="sistema en línea",
   titulo="Tu próxima partida", texto="Computadoras de alto rendimiento, torneos los sábados y salas para tu equipo.", boton="Reservar equipo",
   cat="Planes", items=[("Hora libre","1 equipo, 60 minutos.","S/ 6"),("Pack 5 horas","Úsalas cuando quieras.","S/ 25"),("Sala squad","5 equipos juntos, 2 horas.","S/ 55"),("Noche entera","De 10 pm a 6 am.","S/ 30"),("Torneo sábado","Inscripción por jugador.","S/ 10"),("Cumpleaños","Sala privada, 3 horas.","S/ 180")],
   pasos=[("Elige","Plan y horario."),("Reserva","Guardamos tu equipo."),("Juega","Llega y conecta.")], cierre="Entra a la arena"),
 S(id="arquitectura", estilo="minimal", tr="fundido", rubro="Estudio de arquitectura", marca="línea m.", icono="plano", kicker="Arquitectura e interiores",
   titulo="Menos ruido", texto="Diseñamos casas y locales con luz, orden y materiales honestos.", boton="Ver proyectos",
   cat="Proyectos", items=[("Casa Patio","Vivienda alrededor de la luz.","120 m²"),("Local Umbral","Tienda angosta que respira.","45 m²"),("Azotea Norte","Terraza para vivirla.","60 m²"),("Depa Claro","Remodelación sin muros de más.","78 m²"),("Consultorio Sol","Espera tranquila y ordenada.","55 m²"),("Taller Abierto","Trabajo y exhibición juntos.","90 m²")],
   pasos=[("Escuchar","Primero entendemos cómo vives."),("Dibujar","Planos y vistas claras."),("Construir","Acompañamos la obra.")], cierre="Lo simple permanece"),
 S(id="dental", estilo="vidrio", tr="vidrio", rubro="Clínica dental", marca="Sonrisa Clara", icono="diente", kicker="Odontología para toda la familia",
   titulo="Sonríe sin apuro", texto="Atención con cita, explicaciones claras y precios que sabes antes de empezar.", boton="Ver tratamientos",
   cat="Tratamientos", items=[("Limpieza","Profilaxis y revisión.","desde S/ 70"),("Blanqueamiento","Una sesión en consultorio.","desde S/ 280"),("Resina","Restauración del color del diente.","desde S/ 90"),("Ortodoncia","Evaluación y plan.","desde S/ 150 al mes"),("Niños","Primera visita sin miedo.","desde S/ 50"),("Urgencias","Dolor o golpe el mismo día.","desde S/ 60")],
   pasos=[("Agenda","Escoge día y hora."),("Evaluamos","Te mostramos lo que vemos."),("Tratamos","Con tu aprobación.")], cierre="Tu cita a un toque"),
 S(id="libreria", estilo="editorial", tr="deslizar", rubro="Librería y club de lectura", marca="LA PÁGINA", icono="libro", kicker="Edición 07",
   titulo="Leer, más despacio", texto="Libros escogidos a mano y un club que se reúne cada quincena.", boton="Ver libros",
   cat="Libros", items=[("La casa del faro","Novela. Elegida del mes.","S/ 49"),("Cartas al río","Poesía breve.","S/ 32"),("Ciudad sin mapa","Ensayo urbano.","S/ 55"),("El último andén","Cuentos.","S/ 38"),("Cocina y memoria","Crónica.","S/ 62"),("Pequeños cometas","Infantil ilustrado.","S/ 45")],
   pasos=[("Elige","Un libro del mes."),("Lee","Dos semanas a tu ritmo."),("Conversa","Nos juntamos a comentarlo.")], cierre="La siguiente página es tuya"),
 S(id="tecno", estilo="bento", tr="elemento", rubro="Tienda de tecnología", marca="bloques", icono="chip", kicker="Accesorios y equipos",
   titulo="Todo en su caja", texto="Audífonos, teclados y cargadores probados, con garantía y entrega a domicilio.", boton="Ver productos",
   cat="Productos", items=[("Audífonos Nube","30 horas de batería.","S/ 129"),("Teclado Tecla","Mecánico y compacto.","S/ 189"),("Cargador Dúo","Carga rápida para dos.","S/ 59"),("Mouse Pluma","Ligero y silencioso.","S/ 75"),("Parlante Cubo","Resiste salpicaduras.","S/ 99"),("Soporte Eje","Para laptop, plegable.","S/ 48")],
   pasos=[("Elige","Compara sin vueltas."),("Pide","Escríbenos tu distrito."),("Recibe","Con garantía incluida.")], cierre="Todo encaja"),
 S(id="hamburgueseria", estilo="brutal", tr="cortina", rubro="Hamburguesería", marca="¡RUIDO BURGER!", icono="burger", kicker="Sin rodeos",
   titulo="Doble y sin filtro", texto="Carne a la plancha, pan del día y salsas de la casa. Nada de poses.", boton="Ver la carta",
   cat="Carta", items=[("La Clásica","Carne, queso, lechuga y tomate.","S/ 15"),("La Doble","Dos carnes y cheddar.","S/ 21"),("La Picante","Ají de la casa y jalapeño.","S/ 19"),("La Verde","De lentejas y palta.","S/ 17"),("Papas Ruido","Con queso y tocino.","S/ 12"),("Chicha helada","Vaso grande.","S/ 6")],
   pasos=[("Elige","Sin letra chica."),("Pide","Para mesa o para llevar."),("Muerde","Así de directo.")], cierre="¿Qué esperas?"),
 S(id="floreria", estilo="mano", tr="giro", rubro="Florería y regalos", marca="el tallercito", icono="flor", kicker="Flores y regalos",
   titulo="hecho con cariño", texto="Ramos, cajas y detalles armados uno por uno, con tu mensaje escrito a mano.", boton="ver detalles",
   cat="Detalles", items=[("ramo sol","Girasoles y follaje.","S/ 45"),("caja dulce","Chocolates y rosa.","S/ 55"),("ramo rosado","Rosas y gipsófila.","S/ 70"),("taza recuerdo","Con foto y nombre.","S/ 28"),("cesta mimo","Para cumpleaños.","S/ 85"),("tarjeta viva","Con flores secas.","S/ 12")],
   pasos=[("elige","El detalle que te guste."),("escribe","Tu mensaje para la nota."),("sorprende","Lo entregamos envuelto.")], cierre="hecho uno por uno"),
 S(id="spa", estilo="calido", tr="fundido", rubro="Spa y bienestar", marca="casa calma", icono="loto", kicker="Masajes y cuidado",
   titulo="Respira aquí", texto="Un lugar tranquilo para soltar la semana. Atendemos solo con cita.", boton="Ver rituales",
   cat="Rituales", items=[("Masaje relajante","60 minutos.","S/ 90"),("Piedras tibias","75 minutos.","S/ 120"),("Facial suave","Limpieza e hidratación.","S/ 80"),("Pies ligeros","Baño y masaje.","S/ 45"),("Para dos","Cabina compartida.","S/ 170"),("Tarde entera","Masaje, facial y té.","S/ 210")],
   pasos=[("Pausa","Reserva tu hora."),("Cuidado","Cuéntanos qué necesitas."),("Calma","Quédate un rato más.")], cierre="Ya puedes soltar"),
 S(id="eventos", estilo="noir", tr="circulo", rubro="Salón de eventos", marca="AURUM", icono="copa", kicker="Quinceaños · bodas · promociones",
   titulo="Noche dorada", texto="Un salón con luces cálidas, mesas vestidas y todo coordinado para tu fiesta.", boton="Ver paquetes",
   cat="Paquetes", items=[("Brindis","Salón 4 horas, 50 invitados.","S/ 1,800"),("Gala","Salón, decoración y sonido.","S/ 3,400"),("Gran Noche","Todo más cena para 100.","S/ 7,900"),("Promoción","Para colegios, con fotógrafo.","S/ 4,200"),("Quinceañero","Entrada especial y torta.","S/ 3,900"),("Civil","Ceremonia y almuerzo.","S/ 2,600")],
   pasos=[("Visita","Conoce el salón."),("Reserva","Separa tu fecha."),("Celebra","Nosotros coordinamos.")], cierre="Te esperamos esta noche"),
]

PAGINAS = [("index.html", "Inicio"), ("catalogo.html", None), ("contacto.html", "Contacto")]

def icono(n):
    return f'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="{ICONOS[n]}"/></svg>'

def extra(s, n):
    if s["estilo"] == "cuarzo":
        return f'<span class="px-piedra" style="--m:var({["--px-accent","--px-accent2","--px-ink"][n%3]})"></span>'
    return f'<span class="w-foto w-v{n%3}">{icono(s["icono"])}</span>'

def tarjetas(s, items):
    return "".join(f'<article class="px-card px-aparece">{extra(s,n)}<h3>{t}</h3><p>{d}</p><strong class="w-precio">{p}</strong></article>'
                   for n, (t, d, p) in enumerate(items))

def hero(s, kicker, titulo, texto, boton, destino, inicio):
    e = s["estilo"]
    arte = ""
    if inicio:
        if e == "futurista":
            arte = '<div class="px-orbita px-deco"><b>24<small>EQUIPOS</small></b></div><div class="px-barrido-luz px-deco"></div>'
        elif e in ARTE:
            arte = f'<div class="px-arte px-deco a-{e}" aria-hidden="true">{ARTE[e]}</div>'
    lienzo = '<canvas class="px-canvas" data-modo="cristal" aria-hidden="true"></canvas>' if e == "3d" and inicio else ""
    return (f'<header class="px-hero{"" if inicio else " w-corto"}">{lienzo}<span class="px-kicker">{kicker}</span>'
            f'<h1 class="px-title px-viaja">{titulo}</h1><p class="px-text">{texto}</p><a class="px-btn" href="{destino}">{boton}</a>{arte}</header>')

def cuerpo(s, pag):
    e, cat = s["estilo"], s["cat"]
    if pag == "index.html":
        cinta = (f'<div class="px-cinta" aria-hidden="true"><span>{(s["titulo"]+" ✦ a la plancha ✦ ")*8}</span></div>' if e == "brutal" else "")
        pasos = "".join(f'<article class="px-card px-aparece"><span class="px-cifra">0{n}</span><h3>{t}</h3><p>{d}</p></article>'
                        for n, (t, d) in enumerate(s["pasos"], 1))
        return (hero(s, s["kicker"], s["titulo"], s["texto"], s["boton"], "catalogo.html", True) + cinta
                + f'<section class="px-seccion"><h2 class="w-h2 px-aparece">Destacados</h2><div class="px-grid">{tarjetas(s, s["items"][:3])}</div></section>'
                + f'<section class="px-seccion"><h2 class="w-h2 px-aparece">Cómo funciona</h2><div class="px-grid">{pasos}</div></section>'
                + f'<section class="px-seccion"><h2 class="w-h2 px-aparece">{s["cierre"]}</h2><p><a class="px-btn" href="contacto.html">Escríbenos</a></p></section>')
    if pag == "catalogo.html":
        return (hero(s, s["rubro"], cat, "Precios referenciales de ejemplo.", "Consultar", "contacto.html", False)
                + f'<section class="px-seccion"><div class="px-grid">{tarjetas(s, s["items"])}</div></section>')
    opciones = "".join(f"<option>{t}</option>" for t, _, _ in s["items"])
    preguntas = "".join(f'<details class="px-card"><summary>{q}</summary><p>{r}</p></details>' for q, r in [
        ("¿Necesito reservar?", "Es mejor: así separamos tu horario."),
        ("¿Cómo puedo pagar?", "Efectivo, tarjeta o billetera digital (dato de ejemplo)."),
        ("¿Cuál es el horario?", "Lunes a sábado, de 10 a. m. a 8 p. m. (dato de ejemplo).")])
    return (hero(s, "Contacto", "Hablemos", "Deja tu consulta. Es una demostración: nada se envía.", "Ir al formulario", "#formulario", False)
            + f'''<section class="px-seccion" id="formulario"><div class="px-grid w-dos">
<form class="px-card w-form"><label>Nombre<input name="nombre" required></label><label>Celular<input name="celular" inputmode="tel" required></label>
<label>Me interesa<select name="interes">{opciones}</select></label><label>Mensaje<textarea name="mensaje" rows="3"></textarea></label>
<button class="px-btn" type="submit">Enviar consulta</button><output aria-live="polite"></output></form>
<div class="w-preguntas">{preguntas}</div></div></section>''')

def pagina(s, pag):
    cat = s["cat"]
    enlaces = "".join(f'<a href="{f}"{" aria-current=page" if f==pag else ""}>{n or cat}</a>' for f, n in PAGINAS)
    e = s["estilo"]
    veta = '<canvas class="px-canvas" data-modo="veta" aria-hidden="true"></canvas>' if e == "cuarzo" else ""
    nombre = dict((f, n or cat) for f, n in PAGINAS)[pag]
    return f'''<!doctype html>
<html lang="es" data-px-tr="{s["tr"]}" data-px-marca="{html.escape(s["marca"])}" data-sitio="{s["id"]}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(s["marca"])} · {nombre}</title><link rel="icon" href="data:,">
<link href="{FUENTES}" rel="stylesheet">
<link rel="stylesheet" href="../comun/prisma-estilos.css"><link rel="stylesheet" href="../comun/prisma-transiciones.css"><link rel="stylesheet" href="../comun/sitio.css">
<script src="../comun/prisma-transiciones.js"></script>
</head>
<body>
<div class="px px-{e}"><div class="px-progreso"></div>{veta}
<nav class="px-nav" aria-label="Principal"><a href="index.html">{s["marca"]}</a><div>{enlaces}</div></nav>
<main>{cuerpo(s, pag)}</main>
<footer class="w-pie"><span>{s["marca"]} · {s["rubro"]} · negocio ficticio de demostración</span><a href="../index.html">← Ver las 11 webs</a></footer>
</div>
<script src="../comun/prisma-efectos.js"></script><script src="../comun/prisma-3d.js"></script><script src="../comun/sitio.js"></script>
</body>
</html>
'''

SITIO_CSS = """/* común a las 11 webs; todos los colores salen de las variables --px-* */
html { overflow-x:clip; }
body { margin:0; }
.px { min-height:100vh; overflow-x:clip; }
.px-nav div { display:flex; gap:1.3rem; }
.px-nav a[aria-current] { border-bottom:2px solid var(--px-accent); }
.px .px-hero.w-corto { min-height:44vh; }
@container (min-width:761px) { .px-hero:has(>.px-orbita) .px-title { max-width:56cqi; font-size:clamp(2.2rem,5.6cqi,4.6rem); } }
.w-h2 { font:700 clamp(1.7rem,4.5cqi,3rem)/1.1 var(--px-titulo); margin:0 0 1.5rem; }
.w-precio { display:block; margin-top:.8rem; font:700 1.15rem var(--px-titulo); }
.w-foto { display:grid; place-items:center; height:150px; margin:-1.4rem -1.4rem 1.1rem; overflow:hidden;
  background:linear-gradient(140deg,color-mix(in srgb,var(--px-accent) 45%,var(--px-bg)),color-mix(in srgb,var(--px-accent2) 30%,var(--px-bg))); }
.w-v1 { background:radial-gradient(circle at 75% 25%,color-mix(in srgb,var(--px-accent2) 55%,var(--px-bg)),color-mix(in srgb,var(--px-accent) 18%,var(--px-bg)) 70%); }
.w-v2 { background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--px-accent) 22%,var(--px-bg)) 0 14px,color-mix(in srgb,var(--px-accent) 32%,var(--px-bg)) 14px 28px); }
.w-foto svg { width:92px; height:92px; fill:none; stroke:var(--px-ink); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; transition:scale .4s,rotate .4s; }
.px-card:hover .w-foto svg { scale:1.14; rotate:-5deg; }
/* en bento las tarjetas tienen fondos propios: el texto del dibujo y de la tarjeta se ajusta */
.px-bento .px-card .w-foto svg { stroke:#15171c; }
.px-bento .w-foto { background:color-mix(in srgb,var(--px-accent2) 80%,#fff); }
.w-dos { align-items:start; grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr)); }
.px-grid .w-form { display:grid; gap:.8rem; background:var(--px-card); color:var(--px-ink); }
.w-form label { display:grid; gap:.25rem; font-weight:600; }
.w-form input,.w-form select,.w-form textarea { width:100%; padding:.65rem .8rem; font:inherit; color:var(--px-ink); background:var(--px-bg); border:1px solid var(--px-ink); border-radius:min(var(--px-radio),12px); }
.w-preguntas { display:grid; gap:.8rem; }
.w-preguntas .px-card { min-height:0; background:var(--px-card); color:var(--px-ink); }
.w-preguntas summary { cursor:pointer; font-weight:700; }
.w-pie { position:relative; display:flex; flex-wrap:wrap; justify-content:space-between; gap:1rem; padding:2rem 6cqi 5rem; border-top:1px solid var(--px-linea); font-size:.85rem; }
.w-pie a { color:inherit; }
.w-color { position:fixed; right:14px; bottom:14px; z-index:50; font:600 13px system-ui,sans-serif; }
.w-color summary { list-style:none; cursor:pointer; padding:.6rem 1rem; border-radius:99px; background:#111; color:#fff; border:1px solid #fff5; }
.w-color div { position:absolute; right:0; bottom:3rem; display:grid; gap:.5rem; width:170px; padding:.8rem; border-radius:14px; background:#111; color:#fff; border:1px solid #fff3; }
.w-color label { display:flex; justify-content:space-between; align-items:center; }
.w-color input { width:40px; height:26px; border:0; padding:0; background:none; }
.w-color button { cursor:pointer; padding:.35rem; border-radius:8px; border:1px solid #fff4; background:none; color:#fff; }
@container (max-width:560px) { .px-nav span:last-child { display:inline; } .px-nav div { gap:.9rem; font-size:.85rem; } }
"""

SITIO_JS = """(() => {
  const px = document.querySelector('.px'), root = document.documentElement;
  const clave = 'prisma-color-' + root.dataset.sitio;
  const V = { fondo: '--px-bg', texto: '--px-ink', acento: '--px-accent', acento2: '--px-accent2' };
  const N = { fondo: 'Fondo', texto: 'Texto', acento: 'Principal', acento2: 'Secundario' };
  const leer = () => { try { return JSON.parse(localStorage.getItem(clave)) || {}; } catch { return {}; } };

  // selector de color: se guarda por web y vale en sus tres páginas
  const panel = document.createElement('details');
  panel.className = 'w-color';
  panel.innerHTML = '<summary>Colores</summary><div>' + Object.keys(V).map(k => `<label>${N[k]}<input type="color" data-c="${k}"></label>`).join('') + '<button type="button">Originales</button></div>';
  document.body.append(panel);
  const inputs = [...panel.querySelectorAll('input')];
  const pintar = () => {
    Object.values(V).concat('--px-accent-ink').forEach(v => px.style.removeProperty(v));
    Prisma.color(px, leer());
    const css = getComputedStyle(px);
    inputs.forEach(i => i.value = css.getPropertyValue(V[i.dataset.c]).trim());
    root.style.setProperty('--px-cortina', css.getPropertyValue('--px-accent').trim());
    root.style.setProperty('--px-cortina-ink', css.getPropertyValue('--px-accent-ink').trim());
    root.style.background = css.getPropertyValue('--px-bg');
  };
  inputs.forEach(i => i.oninput = () => { try { localStorage.setItem(clave, JSON.stringify({ ...leer(), [i.dataset.c]: i.value })); } catch {} pintar(); });
  panel.querySelector('button').onclick = () => { try { localStorage.removeItem(clave); } catch {} pintar(); };
  pintar();
  addEventListener('pageshow', pintar);

  Prisma.efectos(px);
  px.querySelectorAll('canvas').forEach(c => Prisma3D(c, c.dataset.modo, document.scrollingElement));

  const form = document.querySelector('.w-form');
  if (form) form.addEventListener('submit', ev => {
    ev.preventDefault();
    form.querySelector('output').textContent = 'Listo. Es una demostración: tus datos no se enviaron a ningún lado.';
  });
})();
"""

def portada():
    cards = "".join(f'<a class="c" href="{s["id"]}/index.html"><span>{s["estilo"]}</span><h2>{html.escape(s["marca"])}</h2><p>{s["rubro"]}</p><small>Transición: {s["tr"]}</small></a>' for s in SITIOS)
    return f'''<!doctype html>
<html lang="es" data-px-tr="vidrio"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Prisma Design · 11 webs locales</title><link rel="icon" href="data:,">
<link rel="stylesheet" href="comun/prisma-transiciones.css"><script src="comun/prisma-transiciones.js"></script>
<style>body{{margin:0;padding:clamp(1.5rem,5vw,4rem);background:#0d0e12;color:#eef0f5;font:15px/1.5 system-ui,sans-serif}}
main{{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}}
.c{{color:inherit;text-decoration:none;padding:1.3rem;border:1px solid #2e313d;border-radius:18px;background:#171921;transition:translate .25s,border-color .25s}}
.c:hover,.c:focus-visible{{translate:0 -5px;border-color:#7dd3fc}}.c h2{{margin:.3rem 0}}.c p{{margin:0 0 .8rem}}.c span,.c small{{color:#9aa0b4}}</style></head>
<body><h1>11 webs, 11 estilos</h1><p>Solo en tu computadora. Negocios, precios y datos son de ejemplo.</p><main>{cards}</main></body></html>
'''

def escribir(ruta, texto):
    ruta = os.path.join(RAIZ, ruta)
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    with open(ruta, "w", encoding="utf-8") as f:
        f.write(texto)

for s in SITIOS:
    for pag, _ in PAGINAS:
        escribir(f'{s["id"]}/{pag}', pagina(s, pag))
escribir("comun/sitio.css", SITIO_CSS)
escribir("comun/sitio.js", SITIO_JS)
escribir("index.html", portada())
escribir("Abrir webs.bat", '@echo off\r\ncd /d "%~dp0"\r\necho Deja esta ventana abierta mientras revisas las webs. Cierrala para apagar.\r\n'
         'if exist "%LOCALAPPDATA%\\Google\\Chrome\\Application\\chrome.exe" (start "" "%LOCALAPPDATA%\\Google\\Chrome\\Application\\chrome.exe" http://127.0.0.1:8770/) else (start "" chrome http://127.0.0.1:8770/)\r\n'
         'python -m http.server 8770 --bind 127.0.0.1\r\n')
print(len(SITIOS), "webs generadas")
