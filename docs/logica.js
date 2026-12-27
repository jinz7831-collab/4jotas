// Reglas del simulador, sin interfaz. Se prueban con: node --test tests/
globalThis.LOGICA = (() => {
  const COMISION = 0.005, INICIAL = 10000;
  // deriva y vol son diarias. Todas las empresas son inventadas.
  const FICTICIOS = {
    FONDO: { n: 'Fondo Canasta', d: 'Fondo con muchas empresas', p: 100, deriva: .0003, vol: .008 },
    PANES: { n: 'Panes del Sur', d: 'Alimentos, negocio estable', p: 42, deriva: .0002, vol: .012 },
    SOLAR: { n: 'Solar Andina', d: 'Energía, cambia bastante', p: 65, deriva: .0003, vol: .022 },
    ROBOT: { n: 'Robotix', d: 'Tecnología nueva, muy inestable', p: 18, deriva: .0002, vol: .04 }
  };
  const REALES = {
    'BTC-USD': { n: 'Bitcoin', d: 'Criptomoneda, precio real' },
    'ETH-USD': { n: 'Ethereum', d: 'Criptomoneda, precio real' }
  };
  const NOTICIAS = [
    ['presentó ganancias mejores de lo esperado', .07], ['anunció un contrato importante', .05],
    ['vendió menos de lo esperado', -.08], ['recibió una demanda', -.06]
  ];
  const cuentaNueva = () => ({ efectivo: INICIAL, pos: {}, ops: [] });
  const normal = az => Math.sqrt(-2 * Math.log(1 - az())) * Math.cos(2 * Math.PI * az());

  function avanzar(m, az = Math.random) {
    const precios = {}; let noticia = null;
    const ids = Object.keys(FICTICIOS);
    if (az() < .12) {
      const id = ids[1 + Math.floor(az() * (ids.length - 1))], [txt, golpe] = NOTICIAS[Math.floor(az() * NOTICIAS.length)];
      noticia = { id, txt: `${FICTICIOS[id].n} ${txt}`, golpe };
    }
    for (const id of ids) {
      const { deriva, vol } = FICTICIOS[id], h = m.precios[id];
      let r = deriva + vol * normal(az);
      if (noticia?.id === id) r += noticia.golpe;
      precios[id] = [...h, Math.max(.01, h[h.length - 1] * (1 + Math.max(-.6, r)))].slice(-250);
    }
    return { dia: m.dia + 1, precios, noticia: noticia || m.noticia && { ...m.noticia, vieja: true } };
  }
  function mercadoNuevo(az = Math.random) {
    let m = { dia: -60, precios: Object.fromEntries(Object.entries(FICTICIOS).map(([k, v]) => [k, [v.p]])), noticia: null };
    while (m.dia < 0) m = avanzar(m, az);
    return { ...m, noticia: null };
  }
  // monto: dinero total que sale (compra) o valor bruto que se vende (venta).
  function operar(c, id, tipo, monto, precio, cuando) {
    if (!(monto > 0) || !Number.isFinite(monto)) return { error: 'Escribe una cantidad mayor que cero.' };
    if (!(precio > 0) || !Number.isFinite(precio)) return { error: 'No hay un precio disponible ahora.' };
    const p = c.pos[id] || { u: 0, costo: 0 }, pos = { ...c.pos };
    let efectivo, u, com, resultado = null;
    if (tipo === 'compra') {
      if (monto > c.efectivo + 1e-6) return { error: 'No tienes suficiente dinero ficticio.' };
      monto = Math.min(monto, c.efectivo);
      com = monto * COMISION; u = (monto - com) / precio;
      pos[id] = { u: p.u + u, costo: p.costo + monto };
      efectivo = c.efectivo - monto;
    } else {
      const valor = p.u * precio;
      if (!p.u) return { error: 'Todavía no tienes este activo.' };
      if (monto > valor + .005) return { error: 'Quieres vender más de lo que tienes.' };
      const todo = monto >= valor - .005;
      if (todo) monto = valor;
      u = todo ? p.u : monto / precio; com = monto * COMISION;
      const costo = p.costo * u / p.u;
      resultado = monto - com - costo;
      if (todo) delete pos[id]; else pos[id] = { u: p.u - u, costo: p.costo - costo };
      efectivo = c.efectivo + monto - com;
    }
    return { cuenta: { efectivo, pos, ops: [{ id, tipo, monto, com, precio, resultado, cuando }, ...c.ops].slice(0, 100) } };
  }
  const total = (c, precioDe) => Object.entries(c.pos).reduce((s, [id, p]) => s + p.u * (precioDe(id) ?? p.costo / p.u), c.efectivo);
  /* ----- Clases ----- */
  const partes = (ms, zona) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zona, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(ms).map(p => [p.type, +p.value]));
  // Convierte una hora local de una zona en un instante, teniendo en cuenta el horario de verano.
  function instante(a, m, d, h, min, zona) {
    const local = Date.UTC(a, m - 1, d, h, min); let t = local;
    for (let i = 0; i < 2; i++) { const p = partes(t, zona); t += local - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second); }
    return t;
  }
  // Próxima vez que ocurre la clase (o la que está en curso). null si ya pasó.
  function proxima(c, zona, ahora = Date.now()) {
    const [h, min] = c.hora.split(':').map(Number), dura = c.minutos * 60000;
    const sale = ini => ini + dura > ahora ? { ini, fin: ini + dura, vivo: ini <= ahora } : null;
    if (c.fecha) { const [a, m, d] = c.fecha.split('-').map(Number); return sale(instante(a, m, d, h, min, zona)); }
    const p = partes(ahora, zona);
    for (let i = -1; i <= 8; i++) {
      const f = new Date(Date.UTC(p.year, p.month - 1, p.day + i));
      if (f.getUTCDay() !== c.dia) continue;
      const r = sale(instante(f.getUTCFullYear(), f.getUTCMonth() + 1, f.getUTCDate(), h, min, zona));
      if (r) return r;
    }
    return null;
  }
  // Solo deja pasar enlaces de Zoom y Discord por https.
  function enlaceSeguro(u) {
    try { const x = new URL(u); return x.protocol === 'https:' && !x.username && /(^|\.)(zoom\.us|discord\.gg|discord\.com)$/.test(x.hostname) ? x.href : ''; } catch { return ''; }
  }
  // Primera revisión de una clase propuesta. Detecta frases típicas de fraude; NO comprueba si algo es verdad.
  // La decisión de publicar siempre es de una persona.
  const ALERTAS = [
    [/garanti[zc]|asegurad[ao]s?\b|100 ?% segur|sin riesgo|cero riesgo|riesgo cero/, 'Habla de garantías o de no tener riesgo'],
    [/(gana|genera|rendimiento|rentabilidad|obten)[^.]{0,30}\d+ ?%[^.]{0,20}(dia|semana|mes|diari|mensual)/, 'Menciona ganancias por día, semana o mes'],
    [/(duplica|triplica|multiplica)[a-z]* (tu|su|el) (dinero|inversion|capital)|hazte rico|libertad financiera/, 'Sugiere dinero rápido'],
    [/senales? (vip|de (compra|venta|trading))|copy ?trading|cuentas? administrada|yo (te )?invierto por ti/, 'Ofrece señales o administrar dinero'],
    [/por privado|al privado|whatsapp|telegram|mensaje directo/, 'Lleva a los alumnos a un chat privado'],
    [/referid|codigo de invitacion|abre (tu|una) cuenta (en|con)|deposit|transfiere|\bpago\b|\bprecio del curso|mentoria/, 'Puede pedir dinero, registros o referidos']
  ];
  function revisar(p) {
    const faltan = [], fuentes = (p.fuentes || '').match(/https:\/\/[^\s]+/g) || [];
    if ((p.titulo || '').trim().length < 5) faltan.push('Escribe un título claro.');
    if (!(p.profe || '').trim()) faltan.push('Escribe el nombre de quien da la clase.');
    if (!/^\d{4}-\d\d-\d\d$/.test(p.fecha || '') || !/^\d\d:\d\d$/.test(p.hora || '')) faltan.push('Elige fecha y hora.');
    if (!(p.minutos >= 10 && p.minutos <= 180)) faltan.push('La duración debe estar entre 10 y 180 minutos.');
    if (!enlaceSeguro(p.enlace)) faltan.push('Pon un enlace de Zoom o Discord que empiece con https://');
    if ((p.resumen || '').trim().length < 60) faltan.push('Cuenta qué vas a enseñar, con al menos 60 letras.');
    if (!fuentes.length) faltan.push('Agrega al menos una fuente con enlace https, para poder comprobar la información.');
    if (!p.acepta) faltan.push('Acepta las reglas.');
    const t = [p.titulo, p.resumen, p.profe].join('. ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return { faltan, alertas: ALERTAS.filter(([r]) => r.test(t)).map(a => a[1]) };
  }
  /* ----- Futuros de práctica: índice inventado, 1 contrato vale $5 por punto ----- */
  const FUT = { inicial: 2000, punto: 5, margen: 1500, mantenimiento: 1200, comision: 1 };   // valores inventados, parecidos a un micro
  const futNuevo = (az = Math.random) => { const h = [5000]; while (h.length < 40) h.push(h.at(-1) * (1 + .003 * normal(az))); return { saldo: FUT.inicial, n: 0, entrada: 0, h, aviso: '' }; };
  const futAbierto = f => f.n * (f.h.at(-1) - f.entrada) * FUT.punto;
  function futCerrar(f, aviso = '') { return f.n ? { ...f, saldo: f.saldo + futAbierto(f) - Math.abs(f.n) * FUT.comision, n: 0, entrada: 0, aviso } : f; }
  function futAbrir(f, n) {   // n > 0 compra, n < 0 vende en corto
    if (f.n) return { ...f, aviso: 'Primero cierra la posición que tienes.' };
    if (f.saldo - Math.abs(n) * FUT.comision < Math.abs(n) * FUT.margen) return { ...f, aviso: 'No tienes margen suficiente para abrir.' };
    return { ...f, n, entrada: f.h.at(-1), saldo: f.saldo - Math.abs(n) * FUT.comision, aviso: '' };
  }
  function futAvanzar(f, az = Math.random) {
    const golpe = az() < .04 ? (az() < .5 ? -1 : 1) * (.02 + .03 * az()) : 0;
    const g = { ...f, h: [...f.h, f.h.at(-1) * (1 + golpe + .004 * normal(az))].slice(-90), aviso: golpe ? 'El precio dio un salto brusco por una noticia inventada.' : '' };
    return g.n && g.saldo + futAbierto(g) < Math.abs(g.n) * FUT.mantenimiento ? futCerrar(g, (g.aviso ? g.aviso + ' ' : '') + 'Tu cuenta cayó bajo el margen mínimo y el bróker cerró tu posición.') : g;
  }
  /* ----- Retos sin fin: cada uno se calcula en el momento, con números nuevos ----- */
  function reto(az = Math.random) {
    const ent = (a, b, paso = 1) => a + paso * Math.floor(az() * (Math.floor((b - a) / paso) + 1)), de = l => l[Math.floor(az() * l.length)];
    const $ = n => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('de-DE', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }), pc = n => n.toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' %';
    const tipos = [
      () => { const p = ent(20, 200, 10), n = ent(2, 20), s = ent(2, 15), sube = az() < .5, t = n * s; return ['Resultado de una operación', `Compras ${n} acciones a ${$(p)} y las vendes a ${$(sube ? p + s : p - s)}. Sin contar costos, ¿cuánto ${sube ? 'ganas' : 'pierdes'}?`, $(t), [$(s), $(t + n), $(n * p)], `${n} acciones por ${$(s)} de diferencia son ${$(t)}.`]; },
      () => { const c = de([10, 20, 25, 50, 60, 75, 80]), r = c / (100 - c) * 100; return ['Recuperarse', `Tu cuenta cae ${pc(c)}. ¿Cuánto tiene que subir para volver al inicio?`, pc(r), [pc(c), pc(c / 2), pc(r + 40)], `De $100 quedan ${$(100 - c)}. Para volver a $100 hacen falta ${$(c)} más, que son ${pc(r)} de ${$(100 - c)}.`]; },
      () => { const c = ent(200, 5000, 100), k = de([1, 2]), r = c * k / 100; return ['Riesgo por operación', `Tu cuenta tiene ${$(c)} y tu tope es ${k} % por operación. ¿Cuánto puedes perder como máximo?`, $(r), [$(r * 10), $(r / 10), $(r * 5)], `${k} % de ${$(c)} es ${$(r)}.`]; },
      () => { const [s, v] = de([['MES', 5], ['ES', 50], ['MNQ', 2], ['NQ', 20]]), n = ent(1, 3), x = ent(5, 60, 5), t = n * x * v; return ['Futuros', `Compras ${n} ${n > 1 ? 'contratos' : 'contrato'} ${s}. Cada punto vale ${$(v)} y el índice baja ${x} puntos. ¿Cuánto pierdes?`, $(t), [$(t * 10), $(t / 5), $(t + n * v * 5)], `${n} × ${x} puntos × ${$(v)} = ${$(t)}. Las comisiones van aparte.`]; },
      () => { const g = ent(3, 12), i = ent(1, 9), r = ((1 + g / 100) / (1 + i / 100) - 1) * 100; return ['Inflación', `Tu inversión gana ${g} % en un año y los precios suben ${i} %. ¿Qué pasó con tu poder de compra?`, r > .05 ? 'Mejoró' : r < -.05 ? 'Empeoró' : 'Quedó igual', ['Mejoró', 'Empeoró', 'Quedó igual'], `Compara los dos: ${g} % contra ${i} %. ${r > .05 ? 'Ganaste más de lo que subieron los precios.' : r < -.05 ? 'Los precios subieron más que tu dinero.' : 'Se compensan.'}`]; },
      () => { const a = ent(2, 10), m = ent(500, 5000, 500), t = m * a / 100; return ['Comisiones', `Cada compra o venta te cuesta 0,5 %. Compras ${$(m)} y vendes al mismo precio, ${a} veces. ¿Cuánto pagas, aproximadamente?`, $(t), [$(t / 2), $(0), $(t * 5)], `Cada ida y vuelta cuesta cerca de 1 % de ${$(m)}, o sea ${$(m / 100)}. Por ${a} veces, ${$(t)}.`]; },
      () => { const x = de([2, 5, 10, 20]), m = ent(100, 1000, 100), b = ent(1, 4), t = m * x * b / 100; return ['Apalancamiento', `Pones ${$(m)} con apalancamiento ${x} a 1. El precio baja ${b} %. ¿Cuánto pierdes?`, $(t), [$(m * b / 100), $(t * 2), $(m + t)], `Mueves ${$(m * x)}, y ${b} % de eso es ${$(t)}: un ${pc(t / m * 100)} de lo que pusiste.`]; },
      () => { const b = ent(10, 90), s = de([.05, .1, .2, .25]), n = ent(10, 100, 10), t = +(n * s).toFixed(2); return ['Spread', `El bid está a ${$(b)} y el ask a ${$(+(b + s).toFixed(2))}. Compras ${n} acciones y las vendes al instante. ¿Cuánto pierdes?`, $(t), [$(0), $(+(t * 2).toFixed(2)), $(b)], `Compras al ask y vendes al bid: ${$(s)} por acción, por ${n}, son ${$(t)}.`]; }
    ];
    const [tema, texto, bien, malas, exp] = de(tipos)(), op = [...new Set([bien, ...malas])];
    for (let i = op.length - 1; i > 0; i--) { const j = Math.floor(az() * (i + 1)); [op[i], op[j]] = [op[j], op[i]]; }
    return { tema, texto, opciones: op, bien: op.indexOf(bien), exp };
  }
  return { FUT, futNuevo, futAbierto, futCerrar, futAbrir, futAvanzar, reto, revisar, proxima, enlaceSeguro, COMISION, INICIAL, FICTICIOS, REALES, cuentaNueva, mercadoNuevo, avanzar, operar, total };
})();
