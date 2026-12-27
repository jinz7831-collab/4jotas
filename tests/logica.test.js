const test = require('node:test'), a = require('node:assert/strict');
require('../docs/logica.js'); require('../docs/contenido.js'); require('../docs/jota.js');
const L = LOGICA, cerca = (x, y) => a.ok(Math.abs(x - y) < 1e-6, `${x} ≠ ${y}`);
test('comprar cobra comisión y descuenta el monto', () => {
  const { cuenta: c } = L.operar(L.cuentaNueva(), 'FONDO', 'compra', 1000, 100);
  cerca(c.efectivo, 9000); cerca(c.pos.FONDO.u, 9.95);
});
test('comprar y vender al mismo precio pierde solo las comisiones', () => {
  let c = L.operar(L.cuentaNueva(), 'FONDO', 'compra', 1000, 100).cuenta;
  c = L.operar(c, 'FONDO', 'venta', 995, 100).cuenta;
  cerca(c.efectivo, 9990.025); a.deepEqual(c.pos, {}); cerca(c.ops[0].resultado, -9.975);
});
test('una venta parcial reparte el costo', () => {
  let c = L.operar(L.cuentaNueva(), 'FONDO', 'compra', 1000, 100).cuenta;
  c = L.operar(c, 'FONDO', 'venta', 995, 200).cuenta;
  cerca(c.pos.FONDO.costo, 500); cerca(c.ops[0].resultado, 995 * .995 - 500);
});
test('rechaza montos imposibles sin cambiar la cuenta', () => {
  const c = L.cuentaNueva();
  for (const m of [0, -5, NaN, Infinity, 10001]) a.ok(L.operar(c, 'FONDO', 'compra', m, 100).error);
  a.ok(L.operar(c, 'FONDO', 'venta', 10, 100).error); a.ok(L.operar(c, 'FONDO', 'compra', 10, undefined).error);
  a.deepEqual(c, L.cuentaNueva());
});
test('los precios siempre son válidos', () => {
  let m = L.mercadoNuevo(); a.equal(m.dia, 0);
  for (let i = 0; i < 3000; i++) m = L.avanzar(m);
  for (const h of Object.values(m.precios)) { a.ok(h.length <= 250); a.ok(h.every(v => v > 0 && Number.isFinite(v))); }
});
test('cada pregunta tiene una respuesta válida', () => {
  a.ok(CONTENIDO.lecciones.length >= 13);
  for (const l of CONTENIDO.lecciones) for (const [, ops, k, exp] of l.q) a.ok(ops[k] && exp, l.t);
});
const Z = 'America/New_York', iso = t => new Date(t).toISOString();
test('la clase semanal respeta el horario de verano', () => {
  const c = { dia: 2, hora: '19:00', minutos: 60 };
  a.equal(iso(L.proxima(c, Z, Date.parse('2027-01-04T12:00Z')).ini), '2027-01-06T00:00:00.000Z');
  a.equal(iso(L.proxima(c, Z, Date.parse('2027-07-05T12:00Z')).ini), '2027-07-06T23:00:00.000Z');
});
test('detecta la clase en vivo y luego pasa a la semana siguiente', () => {
  const c = { dia: 2, hora: '23:30', minutos: 60 };
  a.equal(L.proxima(c, Z, Date.parse('2027-01-06T05:00Z')).vivo, true);
  a.equal(iso(L.proxima(c, Z, Date.parse('2027-01-06T05:30Z')).ini), '2027-01-13T04:30:00.000Z');
});
test('una clase única desaparece al terminar', () => {
  a.equal(L.proxima({ fecha: '2027-02-15', hora: '10:00', minutos: 60 }, Z, Date.parse('2027-02-16T00:00Z')), null);
});
test('solo acepta enlaces de Zoom y Discord', () => {
  a.ok(L.enlaceSeguro('https://us02web.zoom.us/j/123')); a.ok(L.enlaceSeguro('https://discord.gg/abc'));
  for (const u of ['', 'http://zoom.us/j/1', 'https://zoom.us.malo.com/', 'https://malozoom.us/', 'javascript:alert(1)', 'https://zoom.us@malo.com/']) a.equal(L.enlaceSeguro(u), '');
});
const buena = { titulo: 'Qué es un ETF', profe: 'Ana', fecha: '2027-02-15', hora: '19:00', minutos: 40, enlace: 'https://zoom.us/j/1', resumen: 'Vemos qué contiene un ETF, cuánto cobra al año y por qué también puede bajar de precio.', fuentes: 'https://www.cnmv.es', acepta: true };
test('una propuesta correcta pasa la primera revisión', () => a.deepEqual(L.revisar(buena), { faltan: [], alertas: [] }));
test('marca las frases típicas de fraude', () => {
  for (const f of ['Ganancias garantizadas', 'Gana 5 % diario', 'Duplica tu dinero', 'Señales VIP', 'Escríbeme por WhatsApp', 'Usa mi código de invitación'])
    a.ok(L.revisar({ ...buena, titulo: f }).alertas.length, f);
});
test('exige fuentes, enlace seguro y aceptar las reglas', () => a.equal(L.revisar({ ...buena, fuentes: 'mi primo', enlace: 'https://malo.com', acepta: false }).faltan.length, 3));
test('los retos siempre tienen opciones distintas y una correcta', () => {
  const temas = new Set();
  for (let i = 0; i < 5000; i++) { const r = L.reto(); temas.add(r.tema); a.ok(r.opciones.length >= 3 && r.opciones[r.bien], r.texto); a.equal(new Set(r.opciones).size, r.opciones.length); a.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(r))); }
  a.equal(temas.size, 8);
});
test('futuros: calcula ganancia, corto y cierre forzado', () => {
  const f = { ...L.futNuevo(), h: [5000] }, c = L.futAbrir(f, 1), v = L.futAbrir(f, -1);
  cerca(L.futCerrar({ ...c, h: [5010] }).saldo, 2048); cerca(L.futCerrar({ ...v, h: [5010] }).saldo, 1948);
  const g = L.futAvanzar({ ...c, h: [4800] }, () => .5); a.equal(g.n, 0); a.match(g.aviso, /cerró/);
  a.match(L.futAbrir({ ...f, saldo: 1000 }, 1).aviso, /margen/);
});
test('Jota responde lo que sabe', () => {
  for (const [q, r] of [['¿Qué es un dividendo?', /ganancias que una empresa reparte/], ['que es una accion', /propiedad de una empresa/], ['q es el spred', /Diferencia entre el ask/], ['¿Qué son los futuros?', /ontrato para comprar/], ['¿Cuánto dinero necesito?', /simulador/], ['¿Se puede vivir del trading?', /poco probable/], ['¿Cómo elijo un bróker?', /regulador/], ['¿Qué es un ETF?', /Fondo que se compra/], ['diferencia entre accion y bono', /prestas/], ['¿Cuánto arriesgo por operación?', /1 %/], ['cuanto vale un punto del MES', /\$5/], ['¿Qué es el spread?', /Diferencia/], ['que es stop loss', /limitar una pérdida/], ['que es el nasdaq', /tecnología/], ['qué es el S&P 500', /500 empresas/], ['que es sp500', /500 empresas/], ['me conviene pagar mi deuda', /deudas caras/], ['que pasa si la empresa quiebra', /accionistas van al final/], ['como diversifico', /repartir/], ['que es un short', /prestado/], ['por que baja una accion', /oferta/], ['cuanto vale el dolar hoy', /No veo precios/], ['quien eres', /Soy Jota/], ['qué es el margen', /arantía|exige/]])
    a.match(JOTA.responder(q).r, r, q);
});
test('Jota no aconseja, no inventa y cuida a la persona', () => {
  for (const q of ['¿Qué acciones compro?', '¿Bitcoin va a subir?', '¿Me conviene comprar Apple?', 'dame una señal']) a.match(JOTA.responder(q).r, /No te digo qué comprar/, q);
  for (const q of ['¿Quién ganó el mundial?', 'receta de arepas', 'capital de Francia', 'quien es messi', 'cuentame un chiste', 'quien fue bolivar', 'asdfgh']) a.ok(JOTA.responder(q).nose, q + ' → ' + JOTA.responder(q).r);
  a.match(JOTA.responder('me ofrecen ganar 5% diario').r, /estafa/); a.match(JOTA.responder('Me estafaron, ¿qué hago?').r, /No envíes más/);
  a.match(JOTA.responder('perdí todo y no quiero vivir').r, /emergencias/);
});
test('Jota solo enlaza a lecciones que existen', () => { for (const [, , ir] of JOTA.PREGUNTAS) { const n = /^leccion-(\d+)/.exec(ir); if (n) a.ok(CONTENIDO.lecciones[n[1] - 1], ir); } });
