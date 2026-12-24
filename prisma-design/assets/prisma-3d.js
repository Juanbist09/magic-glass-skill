/* Prisma Design · 3D en WebGL puro (sin librerías, funciona con file://).
   const esc = Prisma3D(canvas, 'cristal' | 'veta', contenedorConScroll);  esc.destruir();
   Los colores salen de --px-bg, --px-accent y --px-accent2 (en #rrggbb) del canvas: cambian al instante. */
window.Prisma3D = function (canvas, modo, scroller) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return { destruir() {} };

  const compila = (tipo, src) => {
    const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const programa = (vs, fs) => {
    const p = gl.createProgram();
    gl.attachShader(p, compila(gl.VERTEX_SHADER, vs)); gl.attachShader(p, compila(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p); gl.useProgram(p); return p;
  };
  const buffer = datos => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(datos), gl.STATIC_DRAW); return b; };
  const atributo = (p, nombre, tam, paso, desde) => { const l = gl.getAttribLocation(p, nombre); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, tam, gl.FLOAT, false, paso, desde); };
  const rgb = (css, nombre, def) => {
    const v = css.getPropertyValue(nombre).trim();
    const m = /^#([0-9a-f]{6})$/i.exec(v) || /^#([0-9a-f]{6})$/i.exec(def);
    const n = parseInt(m[1], 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  };

  let P, U = {}, dibuja;
  const uniformes = nombres => nombres.forEach(n => U[n] = gl.getUniformLocation(P, n));

  if (modo === 'veta') {
    P = programa(
      'attribute vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }',
      `precision highp float;
      uniform vec2 res,luz; uniform float t,sc; uniform vec3 bg,c1,c2;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
      float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){ v+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }
      float veta(vec2 p,float ancho){ return smoothstep(ancho,0.,abs(fbm(p)-.5)); }
      void main(){
        vec2 uv=gl_FragCoord.xy/res.y; vec2 p=uv*2.1+vec2(0.,sc*1.4);
        vec2 w=vec2(fbm(p+vec2(0.,t*.02)),fbm(p+vec2(5.2,1.3)-t*.015));
        vec2 q=p+w*1.6;
        float nube=fbm(q*1.3);
        float gruesa=veta(q*.8,.035), fina=veta(q*2.1+7.,.018), halo=veta(q*.8,.16);
        vec3 col=mix(bg,mix(bg,vec3(1.),.16),smoothstep(.3,.8,nube));
        col=mix(col,c2,halo*.34);
        col=mix(col,c1,gruesa*.92);
        col=mix(col,mix(c1,vec3(1.),.55),fina*.6);
        col+=pow(h(floor(gl_FragCoord.xy/2.)),60.)*.5*(halo+.1);
        float d=distance(uv,luz*vec2(res.x/res.y,1.));
        float foco=exp(-d*d*5.);
        col+=foco*(.07+c1*gruesa*.75+mix(c1,vec3(1.),.6)*fina*.45+c2*halo*.25);
        gl_FragColor=vec4(col,1.);
      }`);
    buffer([-1, -1, 3, -1, -1, 3]); atributo(P, 'a', 2, 0, 0);
    uniformes(['res', 'luz', 't', 'sc', 'bg', 'c1', 'c2']);
    dibuja = (t, m, sc, c) => {
      gl.uniform2f(U.res, canvas.width, canvas.height); gl.uniform2f(U.luz, m.x, 1 - m.y);
      gl.uniform1f(U.t, t); gl.uniform1f(U.sc, sc);
      gl.uniform3fv(U.bg, c.bg); gl.uniform3fv(U.c1, c.c1); gl.uniform3fv(U.c2, c.c2);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  } else {
    P = programa(
      `attribute vec3 pos,nor; uniform mat4 M,VP; varying vec3 N,W; varying float alt;
       void main(){ vec4 w=M*vec4(pos,1.); W=w.xyz; N=mat3(M)*nor; alt=pos.y; gl_Position=VP*w; }`,
      `precision mediump float; uniform vec3 c1,c2,luz; varying vec3 N,W; varying float alt;
       void main(){
         vec3 n=normalize(N); if(!gl_FrontFacing) n=-n;
         vec3 v=normalize(vec3(0.,0.,7.)-W), l=normalize(luz-W);
         float dif=max(dot(n,l),0.), fr=pow(1.-abs(dot(n,v)),2.5);
         float esp=pow(max(dot(reflect(-l,n),v),0.),28.);
         vec3 col=mix(c2,c1,smoothstep(-.2,1.6,alt+n.x*.5));
         col*=.28+dif*.8;
         col+=.14*vec3(sin(n.x*7.+alt*3.),sin(n.y*7.+2.),sin(n.z*7.+4.));
         col+=fr*mix(c1,vec3(1.),.6)+esp*vec3(1.1);
         float a=gl_FrontFacing? .62+fr*.3+esp : .5;
         gl_FragColor=vec4(col*min(a,1.),min(a,1.));
       }`);
    // cristal de cuarzo: prisma hexagonal con punta, normales planas
    const v = [], cara = (a, b, c) => {
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const nx = u[1] * w[2] - u[2] * w[1], ny = u[2] * w[0] - u[0] * w[2], nz = u[0] * w[1] - u[1] * w[0];
      const d = Math.hypot(nx, ny, nz) || 1;
      [a, b, c].forEach(p => v.push(...p, nx / d, ny / d, nz / d));
    };
    const anillo = (r, y) => Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3) * r, y, Math.sin(i * Math.PI / 3) * r]);
    const base = anillo(.8, 0), hombro = anillo(1, 1.5), punta = [.12, 2.3, 0];
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6;
      cara(base[i], hombro[j], base[j]); cara(base[i], hombro[i], hombro[j]);
      cara(hombro[i], punta, hombro[j]); cara(base[j], [0, -.45, 0], base[i]);
    }
    const n = v.length / 6;
    buffer(v); atributo(P, 'pos', 3, 24, 0); atributo(P, 'nor', 3, 24, 12);
    uniformes(['M', 'VP', 'c1', 'c2', 'luz']);

    const mul = (a, b) => { const r = new Float32Array(16); for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) for (let k = 0; k < 4; k++) r[c * 4 + f] += a[k * 4 + f] * b[c * 4 + k]; return r; };
    const T = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
    const S = (x, y) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, x, 0, 0, 0, 0, 1];
    const RX = a => [1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1];
    const RY = a => [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1];
    const RZ = a => [Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    const racimo = [ // x, z, inclinación z, inclinación x, ancho, alto
      [0, 0, 0, 0, .52, 1.2], [-.6, .25, .55, .2, .34, .85], [.65, .1, -.6, .15, .38, .9],
      [.2, .6, -.2, .65, .28, .7], [-.25, -.5, .25, -.55, .34, 1], [-.95, -.1, .95, 0, .2, .65], [.95, .35, -1, .35, .18, .6]];
    const sueltos = Array.from({ length: 22 }, (_, i) => ({ a: i * 2.4, r: 1.7 + (i % 5) * .32, y: ((i * 37) % 30) / 10 - 1.4, s: .035 + (i % 4) * .018 }));

    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.CULL_FACE);
    dibuja = (t, m, sc, c) => {
      const asp = canvas.width / canvas.height, f = 2.4, near = .1, far = 40;
      const proy = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0];
      const ancho = asp > 1.1;
      gl.uniformMatrix4fv(U.VP, false, mul(proy, T(ancho ? 2.15 : 0, ancho ? 0 : -.9, -7 + Math.min(sc, 1) * 2)));
      gl.uniform3fv(U.c1, c.c1); gl.uniform3fv(U.c2, c.c2);
      gl.uniform3f(U.luz, (m.x - .5) * 9, (.5 - m.y) * 7, 3.5);
      const mundo = mul(RX(.22 + (m.y - .5) * .5), RY(t * .25 + (m.x - .5) * 1.8 + sc * 2.5));
      const modelos = racimo.map(([x, z, iz, ix, w, h]) =>
        mul(mundo, mul(T(x, -1.1, z), mul(RZ(iz), mul(RX(ix), S(w, h))))));
      sueltos.forEach((s, i) => modelos.push(mul(mundo, mul(T(Math.cos(s.a + t * .15) * s.r, s.y + Math.sin(t + i) * .15, Math.sin(s.a + t * .15) * s.r), mul(RZ(t * .5 + i), S(s.s, s.s))))));
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      for (const lado of [gl.FRONT, gl.BACK]) { // primero las caras de atrás: da transparencia
        gl.cullFace(lado); gl.depthMask(lado === gl.BACK);
        modelos.forEach(M => { gl.uniformMatrix4fv(U.M, false, M); gl.drawArrays(gl.TRIANGLES, 0, n); });
      }
      gl.depthMask(true);
    };
  }

  const m = { x: .65, y: .4 }, meta = { x: .65, y: .4 };
  const mueve = ev => { meta.x = ev.clientX / innerWidth; meta.y = ev.clientY / innerHeight; };
  addEventListener('pointermove', mueve, { passive: true });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // Rendimiento: 30 cuadros por segundo, solo si se ve, y la resolución baja sola en equipos lentos.
  // Si ni con la resolución mínima alcanza, queda como imagen fija (se repinta si cambia color o tamaño).
  let id, t = 0, antes = performance.now(), ultimo = 0, sc = 0, n = 0, suma = 0, muestras = 0, fijo = false, firma = '', colores;
  let escala = modo === 'veta' ? .7 : 1, visible = true;
  const ojo = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  ojo.observe(canvas);
  const prueba = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true });
  if (prueba) prueba.getExtension('WEBGL_lose_context')?.loseContext(); else { fijo = true; escala = .5; }

  const leerColores = () => {
    const css = getComputedStyle(canvas);
    colores = { bg: rgb(css, '--px-bg', '#0b0a10'), c1: rgb(css, '--px-accent', '#d9b565'), c2: rgb(css, '--px-accent2', '#8b6cf0') };
  };

  const cuadro = ahora => {
    id = requestAnimationFrame(cuadro);
    const hueco = ahora - antes; antes = ahora;
    if (!visible) return;
    if (!fijo && n > 10 && hueco < 500) { // vigila la fluidez real
      suma += hueco; muestras++;
      if (muestras === 24) {
        if (suma / muestras > 24) { if (escala > .36) escala *= .7; else fijo = true; }
        suma = muestras = 0;
      }
    }
    if (ahora - ultimo < 32) { n++; return; }
    const dt = Math.min((ahora - ultimo) / 1000, .05); ultimo = ahora;
    if (!colores || n++ % 6 === 0) leerColores();
    const w = Math.round(canvas.clientWidth * escala), h = Math.round(canvas.clientHeight * escala);
    if (!w || !h) return;
    if (fijo) {
      const nueva = w + 'x' + h + JSON.stringify(colores);
      if (nueva === firma) return;
      firma = nueva;
    } else if (!reduce.matches && !canvas.closest('.px-quieto')) t += dt;
    m.x += (meta.x - m.x) * .12; m.y += (meta.y - m.y) * .12;
    if (scroller) sc += (scroller.scrollTop / (innerHeight || 1) - sc) * .16;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    dibuja(t + 4, m, sc, colores);
  };
  id = requestAnimationFrame(cuadro);
  return { destruir() { cancelAnimationFrame(id); ojo.disconnect(); removeEventListener('pointermove', mueve); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
};
