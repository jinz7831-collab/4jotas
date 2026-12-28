{
const C = CONTENIDO, L = LOGICA, V = document.getElementById('vista'), $ = id => document.getElementById(id);
const CLAVE = 'bolsa-desde-cero-v1';
const numero = n => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });   // 1.234,56
const dinero = n => '$' + numero(n);
const signo = n => (n >= 0 ? '+' : '−') + dinero(Math.abs(n));
const clase = n => n >= 0 ? 'sube' : 'baja';

/* ---------- Estado guardado en este dispositivo ---------- */
const nuevo = () => ({ hechas: {}, modo: 'ficticio', activo: { ficticio: 'FONDO', real: 'BTC-USD' }, monto: '500',
  cuentas: { ficticio: L.cuentaNueva(), real: L.cuentaNueva() }, mercado: L.mercadoNuevo(), senales: [], juegos: {}, fut: L.futNuevo() });
let E = nuevo();
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g?.mercado?.precios && g.cuentas) E = { ...E, ...g }; } catch {}
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch {} };

/* ---------- Puntos: premian aprender, nunca operar más ---------- */
const hechas = () => C.lecciones.filter((_, i) => E.hechas[i]).length;
const puntos = () => hechas() * 20 + (E.juegos.precio ? 30 : 0) + (E.juegos.estafa || 0) * 5 + (E.juegos.retos || 0) * 2;
const MEDALLAS = [['Primer paso', 'Completa una lección', () => hechas() > 0], ['Mitad del curso', 'Completa seis lecciones', () => hechas() > 5], ['Curso completo', 'Completa todas las lecciones', () => hechas() === C.lecciones.length],
  ['Precisión', 'Acierta 25 retos', () => (E.juegos.retos || 0) >= 25], ['Sano escepticismo', 'Termina la prueba del precio', () => !!E.juegos.precio], ['Buen criterio', 'Acierta los 8 mensajes', () => E.juegos.estafa === C.mensajes.length]];

const CARA = '<svg class="cara" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#23465f"/><circle cx="50" cy="50" r="43" fill="none" stroke="#f2c879" stroke-width=".8"/><path transform="translate(33.59 20)" fill="#fff" d="M32.81 0V0.58H25.12V44.59Q24.41 46.82 23.29 49.47Q22.17 52.12 20.49 54.52Q18.8 56.92 16.34 58.46Q13.88 60 10.43 60Q7.2 60 4.87 58.72Q2.53 57.43 1.26 55.4Q0 53.38 0 51.19Q0 49.41 0.71 48.15Q1.42 46.9 2.58 46.23Q3.74 45.57 5.08 45.57Q6.23 45.57 7.39 46.12Q8.55 46.67 9.34 47.81Q10.12 48.95 10.12 50.69Q10.12 52.33 9.39 53.42Q8.65 54.51 7.49 55.03Q6.32 55.55 4.97 55.52Q3.76 55.5 2.56 54.73Q1.36 53.95 0.98 52.72Q1.36 54.46 2.56 55.97Q3.77 57.47 5.64 58.39Q7.51 59.3 9.86 59.3Q12.69 59.3 14.13 57.47Q15.57 55.64 16.07 52.02Q16.57 48.39 16.57 43.05V0.58H6.57V0Z"/></svg>';

/* ---------- Aprender ---------- */
function dibujo() {
  // Cuatro casas, una por cada J: cada lección completada enciende una ventana.
  const n = C.lecciones.length, van = hechas(), CASA = [['#fbe9c6', '#7d8f6b', 128], ['#fffaf0', '#c98a4b', 100], ['#dfe8cf', '#4d6f8a', 138], ['#f6d9b8', '#6b7f8f', 112]];
  let k = 0;
  const casas = CASA.map(([muro, techo, y], i) => { const x = 20 + i * 184, total = Math.floor(n / 4) + (i < n % 4), filas = Math.ceil(total / 2), alto = Math.min(44, 150 / filas - 10);
    const ventanas = Array.from({ length: total }, (_, j) => { const luz = E.hechas[k++], vx = x + 24 + (j % 2) * 80, vy = y + 18 + Math.floor(j / 2) * (alto + 12);
      return `<rect x="${vx}" y="${vy}" width="40" height="${alto}" rx="4" fill="${luz ? '#ffc95c' : '#5d7a90'}" stroke="#fff" stroke-width="4"/><path d="M${vx + 20} ${vy}v${alto}" stroke="#fff" stroke-width="3"/>`; }).join('');
    return `<path d="M${x + 116} ${y - 52}h20v44h-20z" fill="${techo}"/><path d="M${x} ${y}h168V282H${x}z" fill="${muro}"/><path d="M${x - 10} ${y + 4}L${x + 84} ${y - 62}L${x + 178} ${y + 4}z" fill="${techo}" stroke="${techo}" stroke-width="6" stroke-linejoin="round"/>${ventanas}<path d="M${x + 67} 282v-42a17 17 0 0 1 34 0v42z" fill="${techo}"/><circle cx="${x + 94}" cy="262" r="2.500" fill="#fff"/>`; }).join('');
  return `<svg viewBox="0 0 760 292" role="img" aria-label="Cuatro casas con una ventana por lección. Llevas ${van} de ${n} encendidas."><path d="M0 282H760v10H0z" fill="#8fa57a"/>${casas}</svg>`;
}
function aprender() {
  const sig = C.lecciones.findIndex((_, i) => !E.hechas[i]);
  V.innerHTML = `<section class="banda sol"><div class="marca"><img src="logo.svg" alt=""><span>4 Jotas<small>Escuela libre de bolsa y finanzas</small></span></div><h1>Entiende el dinero. Decide con criterio.</h1>
    <p>${C.lecciones.length} lecciones breves para entender la bolsa desde cero, gratis y sin promesas.${puntos() ? ` Llevas <b>${puntos()} puntos</b>.` : ''}</p>${dibujo()}
    <p><a class="boton" href="#${sig < 0 ? 'practicar' : 'leccion-' + (sig + 1)}">${sig < 0 ? 'Terminaste. Ve a practicar' : (sig ? 'Seguir' : 'Empezar') + ': ' + C.lecciones[sig].t}</a></p></section>
  <section class="banda"><a class="pregunta" href="#jota">${CARA}<span><b>Consulta a Jota</b><br>Una respuesta clara para cada duda</span></a><h2 style="margin-top:28px">Lecciones</h2><ol class="lec">${C.lecciones.map((l, i) =>
    `<li class="${E.hechas[i] ? 'ok' : ''}"><a href="#leccion-${i + 1}"><b>${i + 1}</b><span>${l.t}</span><small>${E.hechas[i] ? 'Hecha' : l.min + ' min'}</small></a></li>`).join('')}</ol></section>`;
}
function leccion(i) {
  const l = C.lecciones[i], resp = [];
  V.innerHTML = `<section class="banda sol lectura"><a href="#aprender">Todas las lecciones</a><h1 style="margin-top:12px">${l.t}</h1><p>Lección ${i + 1} de ${C.lecciones.length}, ${l.min} minutos</p></section>
  <article class="banda lectura texto"><button id="oir" style="margin-bottom:20px">Escuchar la lección</button>${l.p.map(p => `<p style="margin-inline:auto">${p}</p>`).join('')}<div class="ej"><h3 style="margin-bottom:6px">Ejemplo</h3><p>${l.ej}</p></div>
  <h2>Comprueba lo que aprendiste</h2>${l.q.map(([t, ops], q) => `<fieldset><legend>${t}</legend>${ops.map((o, k) => `<button class="op" data-q="${q}" data-k="${k}">${o}</button>`).join('')}<p id="exp${q}" role="status"></p></fieldset>`).join('')}
  <div id="fin" role="status"></div></article>`;
  $('oir').onclick = e => sonando === e.target ? callar() : hablar([...l.p, l.ej], e.target);
  V.querySelectorAll('.op').forEach(b => b.onclick = () => {
    const q = +b.dataset.q, k = +b.dataset.k, [, , bien, exp] = l.q[q];
    resp[q] = k === bien;
    b.parentNode.querySelectorAll('.op').forEach((o, j) => { o.disabled = true; if (j === bien) o.classList.add('bien'); else if (j === k) o.classList.add('mal'); });
    $('exp' + q).textContent = (resp[q] ? 'Correcto. ' : 'No es esa. La respuesta correcta está marcada. ') + exp;
    if (resp.filter(r => r !== undefined).length < l.q.length) return;
    const ok = resp.every(Boolean);
    const yaEstaba = E.hechas[i]; if (ok) { E.hechas[i] = 1; guardar(); }
    const sig = i + 1 < C.lecciones.length ? `leccion-${i + 2}` : 'practicar';
    $('fin').innerHTML = `<h3>${ok ? 'Lección completada' + (yaEstaba ? '' : ': +20 puntos') : 'Casi. Relee la parte que falló y prueba otra vez'}</h3><p class="fila" style="margin-top:12px">${ok ? '' : '<button id="otra" class="lleno">Repetir preguntas</button>'}<a class="boton ${ok ? 'lleno' : ''}" href="#${sig}">${sig === 'practicar' ? 'Ir a practicar' : 'Siguiente lección'}</a></p>`;
    if (!ok) $('otra').onclick = () => { leccion(i); V.querySelector('fieldset').scrollIntoView(); };
  });
}

/* ---------- Practicar ---------- */
const real = { precios: {}, hora: 0, error: '' };
async function traerReales() {
  try {
    const r = await Promise.all(Object.keys(L.REALES).map(async id => {
      const x = await fetch(`https://api.exchange.coinbase.com/products/${id}/candles?granularity=86400`, { signal: AbortSignal.timeout?.(10000) });
      if (!x.ok) throw Error(x.status);
      const h = (await x.json()).slice(0, 90).reverse().map(v => Number(v[4]));   // [hora, mín, máx, apertura, cierre, volumen]
      if (h.length < 2 || !h.every(v => v > 0)) throw Error('datos');
      return [id, h];
    }));
    Object.assign(real, { precios: Object.fromEntries(r), hora: Date.now(), error: '' });
  } catch { real.error = 'No se pudieron traer los precios reales. Revisa tu conexión y vuelve a intentar. En la vista previa dentro de Claude están bloqueados.'; }
  return !real.error;
}
const serie = id => E.modo === 'real' ? real.precios[id] : E.mercado.precios[id];
const precio = id => serie(id)?.at(-1);
let mensaje = '';

function grafico(caja, h, uni = 'días') {
  const W = caja.clientWidth || 340, H = 220, max = Math.max(...h), min = Math.min(...h), m = (max - min) * .08 || 1;
  const x = i => i / (h.length - 1) * (W - 4) + 2, y = v => 26 + (max + m - v) / (max - min + 2 * m) * (H - 56);
  caja.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Precio de los últimos ${h.length} ${uni}, entre ${dinero(min)} y ${dinero(max)}">
    <path d="M0 ${y(max)}H${W}M0 ${y(min)}H${W}" stroke="var(--linea)"/><text x="0" y="${y(max) - 6}">Máximo ${dinero(max)}</text><text x="0" y="${y(min) + 17}">Mínimo ${dinero(min)}</text>
    <text x="${W}" y="${H - 1}" text-anchor="end">Últimos ${h.length} ${uni}</text>
    <polyline points="${h.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ')}" fill="none" stroke="var(--accion)" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="${x(h.length - 1)}" cy="${y(h.at(-1))}" r="4" fill="var(--accion)"/><g id="cruz" hidden><path stroke="var(--suave)"/><circle r="5" fill="var(--accion)" stroke="var(--bg)" stroke-width="2"/></g></svg><div class="tip" hidden></div>`;
  const svg = caja.firstChild, g = svg.querySelector('#cruz'), tip = caja.lastChild;
  g.style.display = 'none';
  svg.onpointermove = svg.onpointerdown = e => {
    const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(h.length - 1, Math.round((e.clientX - r.left - 2) / (r.width - 4) * (h.length - 1)))), atras = h.length - 1 - i;
    g.style.display = ''; tip.hidden = false;
    g.firstChild.setAttribute('d', `M${x(i)} 26V${H - 30}`); g.lastChild.setAttribute('cx', x(i)); g.lastChild.setAttribute('cy', y(h[i]));
    tip.textContent = `${atras ? 'Hace ' + atras + ' ' + (atras > 1 ? uni : uni.slice(0, -1)) : 'Ahora'}: ${dinero(h[i])}`;
    tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(i) - tip.offsetWidth / 2)) + 'px';
  };
  svg.onpointerleave = () => { g.style.display = 'none'; tip.hidden = true; };
}
function practicar() {
  const esReal = E.modo === 'real', lista = esReal ? L.REALES : L.FICTICIOS, id = E.activo[E.modo], c = E.cuentas[E.modo], h = serie(id), p = precio(id);
  const faltan = Object.keys(c.pos).some(k => !precio(k)), t = L.total(c, precio), g = t - L.INICIAL, pos = c.pos[id], n = E.mercado.noticia, cambio = h && (p / h.at(-2) - 1) * 100;
  V.innerHTML = `<section class="banda sol"><h1>Practica sin arriesgar</h1>
    <p>Dinero ficticio${esReal ? ', precios reales de criptomonedas' : ', empresas inventadas'}. ${faltan ? 'Valor aproximado, sin precios actuales' : 'Tu cuenta vale'}</p>
    <p class="num"><span class="grande">${dinero(t)}</span>${signo(g)} desde que empezaste con ${dinero(L.INICIAL)}</p></section>
  <section class="banda"><div class="fila modo" style="margin-bottom:18px"><button data-m="ficticio" aria-pressed="${!esReal}">Empresas inventadas</button><button data-m="real" aria-pressed="${esReal}">Cripto con precio real</button></div>
  ${esReal ? '<p class="nota">Las criptomonedas cambian mucho de precio. Aquí sirven para ver un mercado real en movimiento, no como recomendación.</p>' : `<div class="fila" style="margin-bottom:16px"><button data-d="1" class="lleno">Avanzar 1 día</button><button data-d="5">Avanzar 5 días</button><span class="nota">Día ${E.mercado.dia}</span></div>`}
  ${!esReal && n ? `<p class="aviso">${n.vieja ? 'Última noticia inventada' : 'Noticia inventada de hoy'}: ${n.txt}.</p>` : ''}
  <div class="sim"><div><div class="fila act">${Object.entries(lista).map(([k, a]) => `<button data-a="${k}" aria-pressed="${k === id}">${a.n}</button>`).join('')}</div>
    <p style="margin:16px 0 0">${lista[id].d}</p>
    ${h ? `<div class="fila num"><span class="grande">${dinero(p)}</span><span class="${clase(cambio)}">${cambio >= 0 ? 'Sube' : 'Baja'} ${numero(Math.abs(cambio))} % en el último día</span></div><div class="graf" id="graf"></div>
    <details><summary>Ver los últimos precios en tabla</summary><table class="num"><tr><th>Día</th><th>Precio</th></tr>${h.slice(-7).reverse().map((v, i) => `<tr><td>${i ? 'Hace ' + i : 'Ahora'}</td><td>${dinero(v)}</td></tr>`).join('')}</table></details>` : `<p class="aviso" style="margin-top:14px">${real.error || 'Buscando precios reales…'}</p>`}
    ${esReal ? `<div class="fila"><button id="refresca">Actualizar precio</button>${real.hora ? `<span class="nota">Coinbase, ${new Date(real.hora).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</span>` : ''}</div>` : ''}</div>
  <div><h2>Tu orden de mercado</h2><p class="nota">Dinero disponible: <b class="num">${dinero(c.efectivo)}</b><br>De ${lista[id].n} tienes: <b class="num">${pos ? (p ? dinero(pos.u * p) : 'sin precio ahora') : 'nada'}</b></p>
    <label for="monto">Cantidad en dólares ficticios</label><input type="text" id="monto" inputmode="decimal" autocomplete="off">
    <div class="fila" style="margin-block:12px"><button class="lleno" data-o="compra" ${p ? '' : 'disabled'}>Comprar</button><button data-o="venta" ${p && pos ? '' : 'disabled'}>Vender</button><button data-o="todo" ${p && pos ? '' : 'disabled'}>Vender todo</button></div>
    <p class="nota">Cada operación cobra una comisión de 0,5 %, para que veas cómo pesan los costos.</p><p id="msj" class="aviso" role="status"></p></div></div></section>
  <section class="banda"><h2>Lo que tienes</h2>${Object.keys(c.pos).length ? `<table class="num"><tr><th>Activo</th><th>Valor</th><th>Ganas o pierdes</th></tr>${Object.entries(c.pos).map(([k, q]) => { const v = precio(k) && q.u * precio(k); return `<tr><td>${lista[k].n}</td><td>${v ? dinero(v) : 'Sin precio'}</td><td class="${v ? clase(v - q.costo) : ''}">${v ? signo(v - q.costo) : '–'}</td></tr>`; }).join('')}</table>` : '<p>Todavía nada. Compra una cantidad pequeña y mira qué pasa.</p>'}
  <details style="margin-top:16px"><summary>Historial (${c.ops.length})</summary>${c.ops.length ? `<table class="num"><tr><th>Operación</th><th>Monto</th><th>Resultado</th></tr>${c.ops.map(o => `<tr><td>${o.tipo === 'compra' ? 'Compra' : 'Venta'} de ${lista[o.id].n}<br><span class="nota">${o.cuando}</span></td><td>${dinero(o.monto)}</td><td class="${o.resultado == null ? '' : clase(o.resultado)}">${o.resultado == null ? '–' : signo(o.resultado)}</td></tr>`).join('')}</table>` : '<p>Sin operaciones.</p>'}</details>
  <details><summary>Empezar de nuevo</summary><p>Borra esta cuenta de práctica y vuelve a ${dinero(L.INICIAL)}. Tus lecciones no cambian.</p><button id="reinicia">Sí, borrar esta cuenta</button></details></section>`;
  $('msj').textContent = mensaje; mensaje = '';
  $('monto').value = E.monto; $('monto').oninput = e => { E.monto = e.target.value; guardar(); };
  if (h) grafico($('graf'), h.slice(-90));
  const pinta = () => { guardar(); if (ruta() === 'practicar') practicar(); };
  V.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { E.modo = b.dataset.m; pinta(); });
  V.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { E.activo[E.modo] = b.dataset.a; pinta(); });
  V.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { let nueva; for (let i = 0; i < b.dataset.d; i++) { E.mercado = L.avanzar(E.mercado); if (E.mercado.noticia && !E.mercado.noticia.vieja) nueva = E.mercado.noticia; } if (nueva && b.dataset.d === '1') E.mercado.noticia = nueva; pinta(); });
  V.querySelectorAll('[data-o]').forEach(b => b.onclick = async () => {
    const o = b.dataset.o, modo = E.modo, act = id;
    if (modo === 'real' && Date.now() - real.hora > 60000) {
      V.querySelectorAll('[data-o]').forEach(x => x.disabled = true);
      if (!await traerReales()) { mensaje = 'La orden no se hizo. ' + real.error; return pinta(); }
      if (E.modo !== modo || E.activo[modo] !== act) return pinta();
    }
    const pr = precio(act), monto = o === 'todo' ? E.cuentas[modo].pos[act].u * pr : Number(E.monto.trim().replace(',', '.'));
    if (o !== 'todo' && !/^\d+([.,]\d{1,2})?$/.test(E.monto.trim())) mensaje = 'Escribe solo números, por ejemplo 500 o 49,90.';
    else {
      const r = L.operar(E.cuentas[modo], act, o === 'compra' ? 'compra' : 'venta', monto, pr, modo === 'real' ? new Date().toLocaleDateString('es') : 'Día ' + E.mercado.dia);
      if (r.error) mensaje = r.error;
      else { E.cuentas[modo] = r.cuenta; const u = r.cuenta.ops[0]; mensaje = `${o === 'compra' ? 'Compraste' : 'Vendiste'} ${dinero(u.monto)} de ${lista[act].n} a ${dinero(u.precio)}. Comisión: ${dinero(u.com)}.` + (u.resultado == null ? '' : ` Resultado: ${signo(u.resultado)}.`); }
    }
    pinta();
  });
  $('reinicia').onclick = () => { E.cuentas[E.modo] = L.cuentaNueva(); if (!esReal) E.mercado = L.mercadoNuevo(); mensaje = 'Cuenta nueva lista.'; pinta(); };
  if (esReal) {
    $('refresca').onclick = async e => { e.target.disabled = true; e.target.textContent = 'Actualizando…'; if (!await traerReales()) mensaje = real.error; pinta(); };
    if (!real.hora && !real.error) traerReales().then(pinta);
  }
}

/* ---------- Mercado real (widget gratuito de TradingView) ---------- */
function mercado() {
  V.innerHTML = `<section class="banda sol"><h1>El mercado de verdad</h1><p>Elige uno y mira su precio real. Según el mercado, los datos pueden llegar con retraso.</p></section>
  <section class="banda"><ul class="lec">${C.mercado.map(([s, n, d]) => `<li><button class="op" data-s="${s}"><b style="font:inherit;font-weight:700">${n}</b><br><span class="nota">${d}</span></button></li>`).join('')}</ul>
  <p id="tvmsj" class="aviso" role="status" style="margin-top:16px">El gráfico lo carga TradingView, un servicio externo, cuando tocas una opción.</p><div class="tv" id="tv"></div>
  <p class="nota" style="margin-top:12px">Son ejemplos conocidos para aprender, no recomendaciones. Desde aquí no se puede comprar ni vender con dinero real. Gráficos de <a href="https://es.tradingview.com/" rel="noopener">TradingView</a>.</p></section>
  <section class="banda"><h2>Qué mirar en un gráfico real</h2><p>Cambia el período. Una caída que asusta en un día puede no notarse en diez años, y al revés. Busca también la peor caída que ves: ¿habrías aguantado sin vender?</p><p><a href="#leccion-11">Repasar cómo leer un gráfico</a></p></section>`;
  V.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    const s = b.dataset.s, caja = document.createElement('div'), tema = getComputedStyle(document.documentElement).colorScheme.includes('dark') ? 'dark' : 'light';
    caja.className = 'tradingview-widget-container'; caja.style.height = '100%';
    caja.innerHTML = '<div class="tradingview-widget-container__widget" style="height:100%"></div>';
    const js = document.createElement('script');
    js.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js'; js.async = true;
    js.text = JSON.stringify({ autosize: true, symbol: s, interval: 'D', timezone: 'Etc/UTC', theme: tema, style: '3', locale: 'es', allow_symbol_change: false, support_host: 'https://www.tradingview.com' });
    $('tvmsj').textContent = 'Cargando gráfico…';
    js.onload = () => { if (caja.isConnected) $('tvmsj').textContent = ''; };
    js.onerror = () => {
      if (!caja.isConnected) return;
      $('tv').replaceChildren(); const a = document.createElement('a');
      a.href = 'https://es.tradingview.com/symbols/' + s.replace(':', '-') + '/'; a.textContent = 'Abrirlo en TradingView';
      $('tvmsj').replaceChildren('El gráfico no se pudo cargar aquí. En la vista previa dentro de Claude está bloqueado. ', a);
    };
    caja.append(js); $('tv').replaceChildren(caja);
  });
}

/* ---------- Glosario ---------- */
const plano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function glosario() {
  V.innerHTML = `<section class="banda sol"><h1>Palabras de bolsa, en fácil</h1><p>${C.glosario.length} términos que vas a escuchar.</p></section>
  <section class="banda"><label for="busca">Buscar una palabra</label><input type="search" id="busca" autocomplete="off"><p id="nada" role="status"></p>
  <dl>${C.glosario.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>`;
  $('busca').oninput = e => {
    const q = plano(e.target.value.trim()); let hay = 0;
    V.querySelectorAll('dl div').forEach(x => { const si = plano(x.textContent).includes(q); x.hidden = !si; hay += si; });
    $('nada').textContent = hay ? '' : 'No está esa palabra. Prueba con otra más corta.';
  };
}

/* ---------- Estafas ---------- */
function estafas() {
  V.innerHTML = `<section class="banda sol"><h1>¿Será una estafa?</h1><p>Piensa en la oferta que te hicieron y marca lo que coincida.</p></section>
  <section class="banda"><div>${C.senales.map((s, i) => `<label class="check"><input type="checkbox" id="s${i}" ${E.senales.includes(i) ? 'checked' : ''}><span>${s}</span></label>`).join('')}</div>
  <div class="aviso" id="res" role="status" style="margin-top:20px"></div></section>
  <section class="banda"><h2>Busca al bróker en la fuente oficial</h2><p>Escribe tú la dirección o entra desde aquí. No uses enlaces que te manden.</p><ul class="reg">${C.reguladores.map(([p, n, u]) => `<li>${p}<a href="${u}" rel="noopener">${n}</a></li>`).join('')}</ul></section>
  <section class="banda"><h2>Si ya enviaste dinero</h2><p>No envíes más, aunque digan que es para liberar tu dinero. Llama a tu banco al número oficial y pide frenar o reclamar el pago. Guarda capturas, números, cuentas y comprobantes. Cambia tus claves si las compartiste y denuncia ante la policía y el regulador.</p><p>Desconfía de quien prometa recuperar tu dinero a cambio de un pago: suele ser otra estafa. No es tu culpa. Le pasa a gente de todo tipo.</p></section>`;
  const pinta = () => {
    const n = E.senales.length;
    $('res').innerHTML = n ? `<h3>${n === 1 ? 'Hay 1 señal de alerta' : `Hay ${n} señales de alerta`}</h3><p style="margin:8px 0 0">No envíes dinero ni datos. Una sola señal basta para parar y verificar con el regulador. Háblalo con alguien de confianza antes de seguir.</p>`
      : '<h3>No marcaste ninguna señal</h3><p style="margin:8px 0 0">Eso no prueba que sea seguro. Comprueba igual en la página del regulador antes de poner dinero.</p>';
  };
  V.querySelectorAll('.check input').forEach((x, i) => x.onchange = () => { E.senales = E.senales.filter(s => s !== i); if (x.checked) E.senales.push(i); guardar(); pinta(); });
  pinta();
}

/* ---------- Jugar ---------- */
function jugar() {
  V.innerHTML = `<section class="banda sol"><h1>Pon a prueba tu criterio</h1><p>Tienes <b>${puntos()} puntos</b>. Se ganan aprendiendo, no operando más.</p></section>
  <section class="banda juegos"><a href="#retos"><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M60 30C48 8 12 4 12 30s36 22 48 0 48-26 48 0-36 22-48 0Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>Problemas de cálculo</h2><p>Cifras nuevas en cada intento. Llevas ${E.juegos.retos || 0} aciertos.</p></a>
  <a href="#juego-precio"><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M6 46 30 28 48 38 74 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="m84 14 22-10M84 14l22 18" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 8" stroke-linecap="round"/></svg><h2>¿Sube o baja?</h2><p>Mira el gráfico y adivina el día siguiente. Diez rondas.</p></a>
  <a href="#juego-estafa"><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M8 6h70a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H30L16 56V44H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M44 14v14M44 36v1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><h2>¿Legítimo o fraude?</h2><p>Ocho mensajes. ¿Cuáles son una trampa?</p></a></section>
  <section class="banda"><h2>Distinciones</h2><ul class="lec">${MEDALLAS.map(([t, d, f]) => `<li class="${f() ? 'ok' : ''}"><a href="${/retos/.test(d) ? '#retos' : /precio|mensajes/.test(d) ? (/precio/.test(d) ? '#juego-precio' : '#juego-estafa') : '#aprender'}"><span>${t}<br><small>${d}</small></span>${f() ? '<small>Ganada</small>' : ''}</a></li>`).join('')}</ul></section>`;
}
function juegoPrecio() {
  // Los precios son puro azar, sin tendencia: por eso nadie puede adivinarlos de forma constante.
  let ronda = 0, bien = 0, h;
  const paso = () => h.push(h.at(-1) * (1 + (Math.random() - .5) * .08));
  V.innerHTML = `<section class="banda sol lectura"><a href="#jugar">Todas las pruebas</a><h1 style="margin-top:12px">¿Sube o baja?</h1><p id="marca" role="status"></p></section>
  <section class="banda lectura"><div class="graf" id="gj"></div><p id="dice" class="aviso" role="status"></p><div class="fila" id="bot"></div></section>`;
  const boton = html => { $('bot').innerHTML = html; };
  function nueva() {
    ronda++; h = [100]; for (let i = 0; i < 30; i++) paso();
    $('marca').textContent = `Ronda ${ronda} de 10. Aciertos: ${bien}`; $('dice').textContent = '';
    grafico($('gj'), h);
    boton('<button class="lleno" id="su">Va a subir</button><button class="lleno" id="ba">Va a bajar</button>');
    $('su').onclick = () => elige(true); $('ba').onclick = () => elige(false);
  }
  function elige(sube) {
    paso(); const subio = h.at(-1) > h.at(-2), ok = subio === sube; bien += ok;
    grafico($('gj'), h);
    $('marca').textContent = `Ronda ${ronda} de 10. Aciertos: ${bien}`;
    $('dice').textContent = `${ok ? 'Acertaste' : 'Fallaste'}: el precio ${subio ? 'subió' : 'bajó'}.`;
    boton(`<button class="lleno" id="sig">${ronda < 10 ? 'Siguiente ronda' : 'Ver qué significa'}</button>`);
    $('sig').onclick = ronda < 10 ? nueva : fin; $('sig').focus();
  }
  function fin() {
    E.juegos.precio = 1; guardar();
    $('gj').replaceChildren(); $('marca').textContent = `Terminaste con ${bien} de 10`;
    $('dice').innerHTML = `<h3>El truco: era puro azar</h3><p style="margin:8px 0 0">Cada precio salió de un sorteo, así que lo normal es acertar unas 5. ${bien > 6 ? 'Acertaste muchas, pero fue suerte. Con dinero real es fácil confundirla con talento.' : 'No fallaste por no saber leer el gráfico: no había nada que leer.'} El mercado real no es un sorteo, pero a corto plazo es muy difícil de adivinar.</p>`;
    boton('<button class="lleno" id="sig">Jugar otra vez</button><a class="boton" href="#leccion-9">Lección: invertir no es hacer trading</a>');
    $('sig').onclick = juegoPrecio;
  }
  nueva();
}
function juegoEstafa() {
  const m = [...C.mensajes]; for (let i = m.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [m[i], m[j]] = [m[j], m[i]]; }
  let k = 0, bien = 0;
  V.innerHTML = `<section class="banda sol lectura"><a href="#jugar">Todas las pruebas</a><h1 style="margin-top:12px">¿Legítimo o fraude?</h1><p id="marca" role="status"></p></section>
  <section class="banda lectura"><div id="msg" role="status"></div><p id="dice" class="aviso" role="status"></p><div class="fila" id="bot"></div></section>`;
  function carta() {
    const [quien, txt, mala, exp] = m[k];
    $('marca').textContent = `Mensaje ${k + 1} de ${m.length}. Aciertos: ${bien}`; $('dice').textContent = '';
    $('msg').innerHTML = `<p class="nota" style="margin-bottom:4px">${quien}</p><p class="globo">${txt}</p>`;
    $('bot').innerHTML = '<button class="lleno" id="si">Es estafa</button><button class="lleno" id="no">Parece normal</button>';
    const elige = r => {
      const ok = r === mala; bien += ok; k++;
      $('marca').textContent = `Mensaje ${k} de ${m.length}. Aciertos: ${bien}`;
      $('dice').textContent = (ok ? 'Bien visto. ' : mala ? 'Cuidado, era una estafa. ' : 'Esta vez no era estafa. ') + exp;
      $('bot').innerHTML = `<button class="lleno" id="sig">${k < m.length ? 'Siguiente mensaje' : 'Ver resultado'}</button>`;
      $('sig').onclick = k < m.length ? carta : fin; $('sig').focus();
    };
    $('si').onclick = () => elige(true); $('no').onclick = () => elige(false);
  }
  function fin() {
    E.juegos.estafa = Math.max(E.juegos.estafa || 0, bien); guardar();
    $('marca').textContent = `Terminaste con ${bien} de ${m.length}`;
    $('msg').innerHTML = `<h2>${bien === m.length ? 'Distinción obtenida: Buen criterio' : 'Cada error aquí es dinero que no pierdes afuera'}</h2>`;
    $('dice').textContent = 'Ante la duda: no pagues, no compartas claves y busca a la empresa en la página del regulador.';
    $('bot').innerHTML = '<button class="lleno" id="sig">Jugar otra vez</button><a class="boton" href="#estafas">Revisar una oferta que recibí</a>';
    $('sig').onclick = juegoEstafa;
  }
  carta();
}

/* ---------- Clases en vivo ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
function clases() {
  const lista = AULA.clases.map(c => ({ ...c, cuando: L.proxima(c, c.zona || AULA.zona) })).filter(c => c.cuando).sort((a, b) => a.cuando.ini - b.cuando.ini), p = lista[0], disc = L.enlaceSeguro(AULA.discord);
  const fecha = t => new Date(t).toLocaleString('es', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const falta = t => { const m = Math.max(1, Math.ceil((t - Date.now()) / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? `Empieza en ${d} d ${h} h` : h ? `Empieza en ${h} h ${m % 60} min` : `Empieza en ${m} min`; };
  const utc = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
  const botones = c => { const u = L.enlaceSeguro(c.enlace), n = c.por === 'zoom' ? 'Zoom' : 'Discord';
    return `<div class="fila" style="margin-top:12px">${u ? `<a class="boton lleno" href="${esc(u)}" target="_blank" rel="noopener">Entrar por ${n}</a>` : `<span class="nota">Por ${n}. El enlace se publicará aquí.</span>`}
    <a class="boton" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?${esc(new URLSearchParams({ action: 'TEMPLATE', text: c.titulo, dates: utc(c.cuando.ini) + '/' + utc(c.cuando.fin), details: 'Clase gratuita de 4 Jotas' }))}">Añadir a Google Calendar</a>${C.lecciones[c.leccion - 1] ? `<a href="#leccion-${c.leccion}">Repasar antes la lección ${c.leccion}</a>` : ''}</div>`; };
  V.innerHTML = `<section class="banda sol"><h1>Clases en vivo</h1>${p ? `<p>${p.cuando.vivo ? 'Ahora mismo' : 'La próxima'}: ${esc(p.titulo)}, con ${esc(p.profe)}</p><p><span class="grande" id="falta">${p.cuando.vivo ? 'En vivo' : falta(p.cuando.ini)}</span></p>` : '<p>No hay clases programadas por ahora.</p>'}</section>
  <section class="banda">${AULA.ejemplo ? '<p class="aviso">Horario de ejemplo. Estas clases todavía no están confirmadas.</p>' : ''}<h2>Horario</h2><p class="nota">Las horas están en la hora de tu dispositivo.</p>
  <ul class="clases">${lista.map(c => `<li><h3>${esc(c.titulo)}</h3><p style="margin:6px 0 0">${fecha(c.cuando.ini)}, ${c.minutos} minutos<br>Con ${esc(c.profe)}</p>${botones(c)}</li>`).join('')}</ul></section>
  <section class="banda"><h2>Quiénes enseñan</h2><ul class="profes">${AULA.equipo.map(e => `<li><h3>${esc(e.nombre)}</h3><p>${esc(e.texto)}</p></li>`).join('')}<li><h3>¿Y tú?</h3><p>Si sabes del tema, puedes dar una clase gratis.</p><a class="boton lleno" style="margin-top:12px" href="#dar-clase">Proponer una clase</a></li></ul></section>
  <section class="banda"><h2>Comunidad en Discord</h2><p>Para preguntar entre clases, practicar en grupo y recibir avisos.</p>${disc ? `<a class="boton lleno" href="${esc(disc)}" target="_blank" rel="noopener">Entrar al Discord</a>` : '<p class="aviso">La invitación se publicará aquí.</p>'}</section>
  <section class="banda"><h2>Reglas para cuidarnos</h2><ul class="puntos"><li>Las clases son gratis. Nadie del equipo te pedirá dinero ni te escribirá por privado para invertir.</li><li>No se dan señales de compra o venta, ni se administra dinero de nadie.</li><li>No muestres saldos, claves ni documentos en pantalla.</li><li>Si alguien te ofrece un negocio por privado, avisa a un profesor.</li></ul></section>`;
}
setInterval(() => { if (ruta() === 'clases' && !V.contains(document.activeElement?.closest('a,button'))) { const y = scrollY; clases(); scrollTo(0, y); } }, 30000);

/* ---------- Proponer una clase ---------- */
function darClase() {
  const zona = Intl.DateTimeFormat().resolvedOptions().timeZone || AULA.zona, B = E.borrador ||= {};
  V.innerHTML = `<section class="banda sol lectura"><a href="#clases">Clases en vivo</a><h1 style="margin-top:12px">Da una clase gratis</h1><p>Cuéntanos qué quieres enseñar. El equipo la revisa antes de publicarla.</p></section>
  <section class="banda"><form id="f" novalidate>
    <label>Título<input id="titulo" maxlength="80" placeholder="Qué es un ETF, con ejemplos"></label>
    <label>Tu nombre, como quieres que aparezca<input id="profe" maxlength="60" autocomplete="name"></label>
    <div class="dos"><label>Fecha<input id="fecha" type="date"></label><label>Hora en tu país<input id="hora" type="time"></label></div>
    <div class="dos"><label>Duración en minutos<input id="minutos" type="number" inputmode="numeric" min="10" max="180"></label><label>Dónde<select id="por"><option value="zoom">Zoom</option><option value="discord">Discord</option></select></label></div>
    <label>Enlace de la clase<input id="enlace" type="url" inputmode="url" placeholder="https://"></label>
    <label>Qué vas a enseñar<textarea id="resumen" maxlength="800"></textarea></label>
    <label>Fuentes para comprobarlo<textarea id="fuentes" maxlength="800" placeholder="https://"></textarea></label>
    <label class="check"><input type="checkbox" id="acepta"><span>La clase es gratis. No prometo ganancias, no doy señales, no pido dinero ni escribo por privado a los alumnos.</span></label>
    <div><button class="lleno">Revisar mi clase</button></div></form><div id="sale" role="status" style="margin-top:24px"></div></section>
  <section class="banda"><h2>Qué pasa si alguien rompe las reglas</h2><ul class="puntos"><li>Información equivocada: se pide corregirla y la clase no se publica hasta entonces.</li><li>Burlas, spam o falta de respeto: aviso; si se repite, suspensión y después expulsión.</li><li>Estafa, pedir dinero, señales pagadas o suplantar a alguien: expulsión inmediata y denuncia si corresponde.</li></ul></section>`;
  const ids = ['titulo', 'profe', 'fecha', 'hora', 'minutos', 'por', 'enlace', 'resumen', 'fuentes'];
  ids.forEach(i => { $(i).value = B[i] ?? { minutos: '40', por: 'zoom' }[i] ?? ''; $(i).oninput = () => { B[i] = $(i).value; $('sale').replaceChildren(); guardar(); }; });
  $('f').onsubmit = ev => {
    ev.preventDefault();
    const p = Object.fromEntries(ids.map(i => [i, $(i).value.trim()])); p.minutos = +p.minutos; p.acepta = $('acepta').checked;
    const r = L.revisar(p); if (p.fecha && p.hora && !L.proxima(p, zona)) r.faltan.push('Esa fecha ya pasó.');
    if (r.faltan.length) { $('sale').innerHTML = `<div class="aviso"><h3>Falta esto</h3><ul class="puntos" style="margin-top:10px">${r.faltan.map(x => `<li>${x}</li>`).join('')}</ul></div>`; return; }
    const { titulo, profe, fecha, hora, minutos, por, enlace } = p;
    const texto = `PROPUESTA DE CLASE\n${titulo}, con ${profe}\n${fecha} ${hora} (${zona}), ${minutos} minutos, por ${por}\n\nQué enseña: ${p.resumen}\n\nFuentes: ${p.fuentes}\n\nRevisión automática: ${r.alertas.length ? 'REVISAR. ' + r.alertas.join('. ') : 'sin frases de alerta. Falta comprobar las fuentes.'}\n\nPara clases.js:\n${JSON.stringify({ titulo, profe, fecha, hora, minutos, zona, por, enlace, leccion: null })}`;
    const disc = L.enlaceSeguro(AULA.discord);
    $('sale').innerHTML = `${r.alertas.length ? `<div class="aviso"><h3>El equipo mirará esto con cuidado</h3><ul class="puntos" style="margin-top:10px">${r.alertas.map(x => `<li>${x}</li>`).join('')}</ul><p style="margin:0">Si no era tu intención, cambia el texto.</p></div>` : ''}<h3>Tu propuesta está lista, falta enviarla</h3><p>Cópiala y pégala en el canal de propuestas del Discord. Todavía no la ha recibido nadie.</p><pre id="tx"></pre><div class="fila"><button class="lleno" id="copia">Copiar propuesta</button>${disc ? `<a class="boton" href="${esc(disc)}" target="_blank" rel="noopener">Abrir Discord</a>` : '<span class="nota">El enlace de Discord se publicará pronto.</span>'}</div>`;
    $('tx').textContent = texto;
    $('copia').onclick = async e => { try { await navigator.clipboard.writeText(texto); e.target.textContent = 'Copiada'; } catch { getSelection().selectAllChildren($('tx')); e.target.textContent = 'Texto seleccionado: cópialo'; } };
  };
}

/* ---------- Problemas de cálculo ---------- */
function retos() {
  V.innerHTML = `<section class="banda sol lectura"><a href="#jugar">Todas las pruebas</a><h1 style="margin-top:12px">Problemas de cálculo</h1><p id="marca" role="status"></p></section><section class="banda lectura" id="r"></section>`;
  let seguidos = 0;
  const marca = () => { $('marca').textContent = `${E.juegos.retos || 0} aciertos en total${seguidos > 1 ? `, ${seguidos} seguidos` : ''}`; };
  const nuevo = () => {
    const x = L.reto(); marca();
    $('r').innerHTML = `<p class="nota" style="margin-bottom:4px">${x.tema}</p><h2>${x.texto}</h2>${x.opciones.map(o => `<button class="op num">${o}</button>`).join('')}<p id="dice" class="aviso" role="status" style="margin-top:12px"></p><button class="lleno" id="sig">Otro reto</button>`;
    $('sig').onclick = () => { nuevo(); $('r').querySelector('.op').focus({ preventScroll: true }); scrollTo(0, 0); };
    const b = [...$('r').querySelectorAll('.op')];
    b.forEach((o, i) => o.onclick = () => {
      const ok = i === x.bien; b.forEach((q, j) => { q.disabled = true; if (j === x.bien) q.classList.add('bien'); else if (j === i) q.classList.add('mal'); });
      if (ok) { E.juegos.retos = (E.juegos.retos || 0) + 1; seguidos++; guardar(); } else seguidos = 0;
      marca(); $('dice').textContent = (ok ? 'Correcto. ' : 'No es esa. ') + x.exp; $('sig').focus();
    });
  };
  nuevo();
}

/* ---------- Voz de Jota ---------- */
const sonido = new Audio(); let turno = 0, sonando = null;
function callar() { turno++; sonido.pause(); sonido.onended = sonido.onerror = null; try { speechSynthesis.cancel(); } catch {} if (sonando) { sonando.textContent = sonando.dataset.t; sonando = null; } }
function hablar(textos, boton) {   // se llama siempre desde un toque: el iPhone lo exige
  callar(); const mio = turno; let k = 0;
  if (boton) { sonando = boton; boton.dataset.t ||= boton.textContent; boton.textContent = 'Detener'; }
  const sigue = () => {
    if (mio !== turno) return;
    if (k >= textos.length) return callar();
    const t = textos[k++]; let ya = false;
    const respaldo = () => {   // sin grabación: voz del propio teléfono
      if (ya || mio !== turno) return; ya = true;
      try { const u = new SpeechSynthesisUtterance(t); u.lang = 'es-MX'; u.onend = u.onerror = sigue; speechSynthesis.speak(u); } catch { callar(); }
    };
    sonido.onended = sigue; sonido.onerror = respaldo;
    sonido.src = 'voz/' + JOTA.idVoz(t) + '.mp3';
    sonido.play().catch(e => { if (e.name === 'NotAllowedError') { if (mio === turno) callar(); } else if (e.name !== 'AbortError') respaldo(); });
  };
  sigue();
}

/* ---------- Jota ---------- */
const charla = [{ t: JOTA.SALUDO }];   // solo mientras la app está abierta
const NOMBRES = { mercado: 'Ver el mercado real', glosario: 'Ver el glosario', estafas: 'Revisar señales de estafa', futuros: 'Ir a Futuros', practicar: 'Ir a practicar', aprender: 'Ver las lecciones', clases: 'Ver las clases', 'dar-clase': 'Proponer una clase' };
const IDEAS = ['¿Qué es una acción?', '¿Cuánto dinero necesito?', '¿Qué es un ETF?', '¿Qué son los futuros?', '¿Cómo elijo un bróker?', '¿Se puede vivir del trading?', '¿Qué es el spread?', '¿Cuánto arriesgo por operación?'];
function jota() {
  V.innerHTML = `<section class="banda sol"><div class="fila" style="flex-wrap:nowrap;gap:18px">${CARA}<div><h1>Jota, a tu disposición</h1><p>Pregúntame lo que no entiendas. Respondo con lo que enseña la escuela y no digo qué comprar.</p></div></div></section>
  <section class="banda lectura"><div id="chat" role="log" aria-live="polite"></div><div class="fila" id="ideas"></div>
  <form id="fj" style="margin-top:18px"><label>Tu pregunta<input id="duda" maxlength="200" autocomplete="off" enterkeyhint="send"></label><div><button class="lleno">Preguntar</button></div><label class="check"><input type="checkbox" id="auto" ${E.voz ? 'checked' : ''}><span>Que Jota responda en voz alta</span></label></form></section>`;
  $('auto').onchange = e => { E.voz = e.target.checked; guardar(); if (!E.voz) callar(); };
  const pinta = () => {
    $('chat').replaceChildren(...charla.map(m => {
      const d = document.createElement('div'); d.className = m.yo ? 'yo' : 'el'; const p = document.createElement('p'); p.textContent = m.t; d.append(p);
      if (m.ir) { const a = document.createElement('a'), n = /^leccion-(\d+)$/.exec(m.ir); a.href = '#' + m.ir; a.textContent = n ? 'Lección: ' + C.lecciones[n[1] - 1].t : NOMBRES[m.ir]; d.append(a); }
      if (!m.yo) { const b = document.createElement('button'); b.type = 'button'; b.className = 'oir'; b.textContent = 'Escuchar'; b.onclick = () => sonando === b ? callar() : hablar([m.t], b); d.append(b); }
      return d;
    }));
    const libres = IDEAS.filter(i => !charla.some(m => m.t === i)).slice(0, charla.length > 1 ? 2 : 4);
    $('ideas').innerHTML = libres.map(i => `<button type="button">${i}</button>`).join('');
    $('ideas').querySelectorAll('button').forEach(b => b.onclick = () => pregunta(b.textContent));
  };
  const pregunta = t => { t = t.trim(); if (!t) return; const r = JOTA.responder(t); callar(); charla.push({ yo: 1, t }, { t: r.r, ir: r.ir }); pinta(); if (E.voz) hablar([r.r], [...$('chat').querySelectorAll('.oir')].at(-1)); const q = [...$('chat').querySelectorAll('.yo')].at(-1); scrollTo(0, q.getBoundingClientRect().top + scrollY - 80); };
  $('fj').onsubmit = e => { e.preventDefault(); pregunta($('duda').value); $('duda').value = ''; };
  pinta();
}

/* ---------- Futuros ---------- */
function futuros() {
  const F = L.FUT;
  V.innerHTML = `<section class="banda sol"><h1>Futuros, sin quemarte</h1><p>Aquí se puede perder más de lo que se deposita. Aprende con números inventados antes de pensar en dinero real.</p><p><a class="boton" href="#leccion-13">Empezar por la lección</a></p></section>
  <section class="banda sim"><div><h2>Practica con un índice inventado</h2><div id="fs"></div></div>
  <div><h2>¿Cuánto podría perder?</h2><form id="fc"><label>Contrato<select id="fcon">${C.futuros.map(([s, n]) => `<option value="${s}">${s}, ${n}</option>`).join('')}</select></label>
    <div class="dos"><label>Cuántos contratos<input id="fn" type="number" inputmode="numeric" min="1" max="100" value="1"></label><label>Puntos en contra<input id="fp" type="number" inputmode="decimal" min="0" step="any" value="20"></label></div><label>Dinero en tu cuenta<input id="fd" type="number" inputmode="decimal" min="1" value="2000"></label></form><div class="aviso" id="fr" role="status" style="margin-top:18px"></div></div></section>
  <section class="banda"><h2>Ver los contratos reales</h2><p>Los gráficos se abren en TradingView, normalmente con al menos 10 minutos de retraso. No son recomendaciones.</p><ul class="lec">${C.futuros.map(([s, n, v, t, u]) => `<li><a href="https://es.tradingview.com/symbols/${u}/" target="_blank" rel="noopener"><span>${s}<br><small>${n}</small></span><small>${dinero(v)} por punto</small></a></li>`).join('')}</ul></section>`;
  const calcula = () => {
    const [s, , v, t] = C.futuros.find(x => x[0] === $('fcon').value), n = +$('fn').value, p = +$('fp').value, d = +$('fd').value;
    if (!(n >= 1 && Number.isInteger(n) && p >= 0 && d > 0)) { $('fr').textContent = 'Completa los números para ver el resultado.'; return; }
    const x = n * p * v, k = x / d * 100;
    $('fr').innerHTML = `<span class="grande num">${dinero(x)}</span><p style="margin:8px 0 0">Es ${numero(k)} % de tu cuenta. ${k >= 100 ? 'Perderías todo y podrías quedar debiendo dinero.' : k > 2 ? 'Es mucho más que el tope de 1 % que se suele usar.' : k > 1 ? 'Pasa un poco del tope de 1 % que se suele usar.' : 'Está dentro del tope de 1 % que se suele usar.'} Cada tick de ${s} vale ${dinero(v * t)} por contrato.</p>`;
  };
  $('fc').oninput = calcula; $('fc').onsubmit = e => e.preventDefault(); calcula();
  const pinta = () => {
    const f = E.fut, a = L.futAbierto(f), t = f.saldo + a;
    $('fs').innerHTML = `<p class="nota">Tu cuenta ficticia</p><span class="grande num">${dinero(t)}</span><p class="num ${f.n ? clase(a) : ''}">${f.n ? `${f.n > 0 ? 'Compraste' : 'Vendiste en corto'} 1 contrato a ${numero(f.entrada)}. ${a >= 0 ? 'Ganas' : 'Pierdes'} ${dinero(Math.abs(a))}` : 'Sin posición abierta'}</p><div class="graf" id="gf"></div>
    <div class="fila">${f.n ? '<button data-f="cerrar" class="lleno">Cerrar posición</button>' : '<button data-f="1" class="lleno">Comprar 1</button><button data-f="-1">Vender 1 en corto</button>'}<button data-f="avanza">Avanzar</button><button data-f="nuevo">Reiniciar</button></div><p class="aviso" id="fa" role="status" style="margin-top:12px"></p>
    <p class="nota">Cada punto vale ${dinero(F.punto)}. Margen para abrir: ${dinero(F.margen)}; mínimo para seguir: ${dinero(F.mantenimiento)}. Son valores de práctica.</p>`;
    $('fa').textContent = f.aviso; grafico($('gf'), f.h, 'períodos');
    $('fs').querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const o = b.dataset.f; E.fut = o === 'nuevo' ? L.futNuevo() : o === 'avanza' ? L.futAvanzar(E.fut) : o === 'cerrar' ? L.futCerrar(E.fut, 'Posición cerrada.') : L.futAbrir(E.fut, +o); guardar(); pinta(); $('fs').querySelector(`[data-f="${o}"]`)?.focus({ preventScroll: true }); });
  };
  pinta();
}

/* ---------- Más ---------- */
function mas() {
  V.innerHTML = `<section class="banda sol"><h1>Más herramientas</h1></section><section class="banda"><ul class="lec">${[['futuros', 'Futuros', 'Simulador, calculadora de riesgo y contratos de CME'], ['mercado', 'Mercado real', 'Gráficos de empresas y fondos de verdad'], ['glosario', 'Glosario', 'Palabras de bolsa, en fácil'], ['estafas', '¿Será una estafa?', 'Revisa una oferta que te hicieron']].map(([h, t, d]) => `<li><a href="#${h}"><span>${t}<br><small>${d}</small></span></a></li>`).join('')}</ul></section>`;
}

/* ---------- Navegación ---------- */
const vistas = { retos, jota, futuros, aprender, jugar, practicar, clases, mas, mercado, glosario, estafas, 'juego-precio': juegoPrecio, 'juego-estafa': juegoEstafa, 'dar-clase': darClase };
const madre = { retos: 'jugar', futuros: 'mas', mercado: 'mas', glosario: 'mas', estafas: 'mas', 'juego-precio': 'jugar', 'juego-estafa': 'jugar', 'dar-clase': 'clases' };
const ruta = () => location.hash.slice(1) || 'aprender';
function ir(foco) {
  callar();
  const r = ruta(), l = /^leccion-(\d+)$/.exec(r), i = l && l[1] - 1, v = C.lecciones[i] ? 'aprender' : vistas[r] ? r : 'aprender';
  if (C.lecciones[i]) leccion(i); else vistas[v]();
  document.querySelectorAll('#nav a').forEach(a => a.hash === '#' + (madre[v] || v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (foco) { scrollTo(0, 0); V.focus({ preventScroll: true }); }
}
addEventListener('hashchange', () => ir(true));
let ancho = innerWidth;
addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; if ($('gf')) grafico($('gf'), E.fut.h, 'períodos'); const h = $('graf') && serie(E.activo[E.modo]); if (h) grafico($('graf'), h.slice(-90)); } });
ir(false);
if ('serviceWorker' in navigator && /^http/.test(location.protocol)) try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {}
}
