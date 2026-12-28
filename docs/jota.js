// Jota: el asistente de la escuela. Funciona sin internet, sin servidor y sin costo por uso.
// No inventa: busca la respuesta en lecciones, glosario y en PREGUNTAS. Si no la encuentra, lo dice.
// Para enseñarle algo nuevo agrega una línea a PREGUNTAS: [formas de preguntarlo, respuesta, sección opcional]
globalThis.JOTA = (() => {
  const PREGUNTAS = [
    ['cómo empiezo por dónde empezar soy nuevo principiante no sé nada', 'Empieza por la lección 1 y sigue el orden. Son cortas. Después juega, y al final usa el simulador con dinero ficticio. No necesitas poner dinero real para aprender.', 'leccion-1'],
    ['cuánto dinero necesito para empezar a invertir poco dinero mínimo', 'Para aprender, nada: el simulador usa dinero ficticio. Para invertir, muchos brókers permiten cantidades pequeñas, pero primero cubre tus gastos, las deudas caras y un fondo de emergencia. Mira también las comisiones: en cantidades pequeñas pesan mucho.', 'leccion-4'],
    ['puedo vivir del trading hacerme rico ganar dinero rápido sueldo', 'Es muy poco probable. Los estudios encuentran que la mayoría de quienes hacen day trading pierde dinero. Aprende para tomar mejores decisiones, no contando con eso como sueldo.', 'leccion-9'],
    ['puedo perder todo mi dinero perder más de lo que puse', 'Sí. Una acción puede llegar a valer cero. Con apalancamiento o futuros puedes perder incluso más de lo que depositaste. Por eso se empieza sin apalancamiento y con dinero que no necesites.', 'leccion-10'],
    ['diferencia entre invertir y trading especular', 'Invertir es comprar pensando en años. Hacer trading es comprar y vender en días, horas o minutos. El trading exige más tiempo, genera más costos y la mayoría pierde.', 'leccion-9'],
    ['diferencia entre acción y bono', 'Con una acción eres dueño de una parte de la empresa: puedes ganar o perder mucho. Con un bono le prestas dinero a un gobierno o empresa a cambio de intereses. El bono suele variar menos, pero también puede no pagarse.', 'leccion-2'],
    ['diferencia entre acción y etf fondo', 'Una acción es una parte de una sola empresa. Un ETF reúne muchas inversiones en una sola compra, así que dependes menos de una empresa. Los dos pueden bajar.', 'leccion-6'],
    ['diferencia orden de mercado y límite', 'La orden de mercado se ejecuta ya, al mejor precio disponible. La orden límite fija tu precio, pero puede no ejecutarse nunca.', 'leccion-8'],
    ['cómo elegir elijo escoger bróker seguro confiable regulado', 'No recomiendo marcas, pero sí cómo comprobarlo: búscalo tú en la página oficial del regulador de tu país, compara todos los costos y prueba retirar una cantidad pequeña. No uses enlaces que te manden.', 'estafas'],
    ['qué son los futuros contrato de futuros cme globex', 'Un futuro es un contrato para comprar o vender algo a un precio acordado, con una fecha de vencimiento. Solo dejas una garantía, llamada margen, así que mueve mucho más dinero del que pones. Se puede perder más de lo depositado.', 'leccion-13'],
    ['qué es es mes nq mnq mini micro e-mini cuánto vale el punto tick', 'Son futuros sobre índices. ES sigue al S&P 500 y cada punto vale $50; su versión micro, MES, vale $5. NQ sigue al Nasdaq 100 y cada punto vale $20; MNQ, $2.', 'futuros'],
    ['qué es el margen garantía futuros', 'Es el dinero que el bróker te exige tener para abrir una posición. No es el precio ni lo máximo que puedes perder. Si tu cuenta baja demasiado, te pedirán más dinero o cerrarán tu posición.', 'leccion-13'],
    ['por qué hay retraso en precios datos en tiempo real', 'Los datos en vivo pertenecen a las bolsas y se pagan. Por eso muchas páginas gratuitas muestran los precios con retraso. Para aprender no importa, pero nunca operes de verdad con un precio retrasado.', 'futuros'],
    ['bitcoin criptomonedas ethereum cripto es seguro', 'Las criptomonedas son activos digitales con precios que cambian mucho. Suelen tener menos protección legal y aparecen en muchas estafas. Puedes ver cómo se mueven con dinero ficticio en Practicar.', 'practicar'],
    ['impuestos tengo que pagar impuestos por ganancias', 'En la mayoría de los países sí, pero las reglas cambian mucho de uno a otro. Guarda un registro de todas tus operaciones y consulta la página de la autoridad fiscal o a un contador de tu país.', 'leccion-12'],
    ['a qué hora abre la bolsa horario cierra', 'La bolsa de Nueva York abre normalmente de lunes a viernes, de 9:30 a 16:00 hora de Nueva York, salvo feriados. Cada bolsa tiene su propio horario.', 'leccion-1'],
    ['cómo leer velas gráfico verde roja mecha', 'Cada vela resume un período: el cuerpo va de la apertura al cierre, y las mechas marcan el máximo y el mínimo. Verde suele significar que cerró más arriba, y roja, más abajo.', 'leccion-11'],
    ['cuánto arriesgar por operación tamaño de posición gestión de riesgo', 'Decídelo antes de entrar. Una referencia muy usada es no arriesgar más del 1 % de la cuenta en una operación. Con $500 serían $5.', 'leccion-10'],
    ['qué hago si el precio baja mi acción bajó vender pánico', 'Primero, no decidas con prisa. Revisa tu plan: para qué compraste, cuándo necesitas el dinero y si cambió algo importante. Escribir el plan antes de invertir sirve justo para este momento.', 'leccion-12'],
    ['soy menor de edad puedo invertir años', 'Puedes aprender y practicar aquí sin dinero real. Para abrir una cuenta casi siempre hay que ser mayor de edad o hacerlo con un adulto responsable. Habla con tu familia.', 'practicar'],
    ['quién eres jota cómo te llamas eres una inteligencia artificial', 'Soy Jota, el asistente de 4 Jotas. Respondo con lo que enseña la escuela, sin conectarme a internet. No sé noticias ni precios de hoy, y no digo qué comprar.', 'aprender'],
    ['cómo doy una clase quiero ser profesor enseñar', 'Entra en Clases y toca «Proponer una clase». El equipo la revisa antes de publicarla.', 'dar-clase'],
    ['cuesta algo es gratis cuánto cuesta la escuela', 'La escuela es gratis. Si alguien te pide dinero en nombre de 4 Jotas, es una estafa: avisa a un profesor.', 'estafas']
    ,['conviene pagar deuda deudas tarjeta antes de invertir', 'Casi siempre conviene pagar primero las deudas caras, como la tarjeta de crédito: dejas de pagar ese interés de forma segura. Ninguna inversión seria te garantiza ganar más que eso.', 'leccion-4'],
    ['si la empresa quiebra quiebre bancarrota acciones', 'Si una empresa quiebra, primero cobran las personas y entidades a las que debe dinero. Los accionistas van al final y suelen perderlo todo. Por eso conviene no poner todo en una sola empresa.', 'leccion-2'],
    ['diversifico diversificar diversificación repartir dinero', 'Diversificar es repartir tu dinero entre varias empresas, sectores y países. Un fondo o ETF amplio lo hace en una sola compra. Reduce el daño si una empresa falla, pero no evita las caídas generales.', 'leccion-5'],
    ['nasdaq bolsa', 'Nasdaq es una bolsa de Estados Unidos con muchas empresas de tecnología. El Nasdaq 100 es un índice que sigue a unas 100 empresas grandes, no financieras, que cotizan allí.', 'mercado'],
    ['sp 500 sp500 índice', 'El S&P 500 es un índice que sigue a unas 500 empresas grandes de Estados Unidos. Se usa mucho para ver cómo va ese mercado. No se compra directamente: hay fondos y ETF que lo copian.', 'leccion-6'],
    ['scalping', 'Es un tipo de trading con operaciones de segundos o minutos, que busca ganancias muy pequeñas muchas veces. Los costos pesan mucho y es muy difícil para principiantes.', 'leccion-9'],
    ['short corto vender en corto posición corta', 'Vender en corto es vender algo prestado esperando recomprarlo más barato. Si el precio sube, pierdes, y esa pérdida no tiene tope. No es para principiantes.', 'glosario'],
    ['por qué sube baja una acción el precio se mueve cambia', 'Por la oferta y la demanda: si más gente quiere vender que comprar, tiende a bajar, y al revés. Influyen los resultados, las tasas de interés, las noticias y, sobre todo, lo que la gente espera del futuro.', 'leccion-3']
  ];
  // Situaciones que se atienden antes de buscar.
  const ESPECIALES = [
    [/suicid|quitarme la vida|matarme|no quiero vivir|morirme/, 'Siento mucho que estés pasando por esto. El dinero se puede resolver con tiempo, y tu vida importa más. Llama ahora al número de emergencias de tu país, o busca a alguien de confianza y dile que no quieres estar a solas. Si estás en peligro en este momento, no esperes.', ''],
    [/me estafaron|me robaron|no me dejan retirar|no puedo retirar|ya (envie|mande|deposite|transferi)/, 'Lo siento, y no es tu culpa. No envíes más dinero, aunque digan que es para liberarlo. Llama a tu banco al número oficial, guarda capturas y comprobantes, y denuncia. Desconfía de quien prometa recuperarlo a cambio de un pago.', 'estafas'],
    [/perdi (todo|mucho|mis ahorros)|prestamo para (invertir|operar)|recuperar lo (que )?perdi|no puedo parar/, 'Para un momento: no operes hoy. Intentar recuperar rápido lo perdido suele aumentar la pérdida, y pedir un préstamo para hacerlo la agrava. Cuéntaselo a alguien de confianza. Si sientes que no puedes parar, busca en tu país ayuda para el juego compulsivo: el trading puede engancharte igual.', 'leccion-4'],
    [/garantiz|ganancia segura|duplica|(gan|rind|pag)\w*[^.]{0,25}\d+ ?%[^.]{0,20}(dia|diari|seman|mes|mensual)/, 'Eso suena a estafa. Nadie puede garantizar ganancias. No envíes dinero ni datos, y revisa la oferta con la lista de señales.', 'estafas'],
    [/(que|cual|cuales) (accion|acciones|cripto|criptomoneda|etf|empresa|futuro)?s? ?(compro|comprar|vendo|vender|me conviene|me recomiendas|recomiendas)|deberia (comprar|vender|invertir en)|me conviene (comprar|vender)|(va|van) a (subir|bajar)|dame (una )?senal/, 'No te digo qué comprar ni si algo va a subir: nadie lo sabe con seguridad, y yo no conozco tu situación. Sí puedo ayudarte a pensarlo. Antes de comprar algo, responde: ¿qué es y cómo gana dinero?, ¿cuánto cuesta?, ¿cuánto podría caer?, ¿cuándo necesitas ese dinero?', 'leccion-12']
  ];
  ESPECIALES.push([/(precio|cotiza|vale|dolar|noticia|mercado|bolsa).* (hoy|ahora|actual)\b/, 'No veo precios ni noticias de hoy, porque respondo sin internet. En «Mercado real» puedes abrir gráficos actuales, a veces con retraso.', 'mercado']);
  const FRASES = {};
  FRASES.VACIO = 'Escribe una pregunta, por ejemplo: ¿qué es un dividendo?';
  FRASES.HOLA = '¡Hola! Soy Jota. Pregúntame cualquier cosa sobre bolsa o trading, con tus palabras.';
  FRASES.NADA = '¡De nada! ¿Qué más quieres entender?';
  FRASES.NOSE = 'Eso todavía no lo sé, y prefiero decírtelo antes que inventar. Prueba con otras palabras o pregúntalo en una clase.';
  const SALUDO = /^(hola|buenas|buenos dias|buenas (tardes|noches)|hey|que tal|como estas)( jota)?$/, GRACIAS = /^(muchas )?gracias( jota)?$/;
  const VACIAS = new Set('que cual cuales es son un una unos unas el la los las de del en y o a al con por para como cuando donde me mi tu te se lo le su sus si no hay ser esta este esto eso mas muy ya qe q significa explica explicame dime quiero saber sobre puedo hacer tiene tengo jota hola cuanto cuanta vale quien alguien pasa funciona hace tener algo'.split(' '));
  const plano = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9%$. ]/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim();
  const raiz = w => w.length > 5 && w.endsWith('es') && !/[aeiou]es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w;
  const palabras = s => plano(s).split(' ').filter(w => w.length > 1 && !VACIAS.has(w)).map(raiz);
  // ¿Se diferencian en una sola letra (cambiada, sobrante, faltante o intercambiada)?
  function parecida(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    const x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  }
  let fichas, peso;
  function preparar() {
    fichas = [
      ...PREGUNTAS.map(([t, r, ir]) => ({ claves: t, extra: r, r, ir, valor: 1.1 })),
      ...CONTENIDO.glosario.map(([t, d]) => ({ claves: t, extra: d, r: `${t}: ${d}`, ir: 'glosario', valor: 1.25 })),
      ...CONTENIDO.lecciones.map((l, i) => ({ claves: l.t, extra: l.p.join(' ') + ' ' + l.ej, l, ir: 'leccion-' + (i + 1), valor: 1 }))
    ].map(f => ({ ...f, c: new Set(palabras(f.claves)), e: new Set(palabras(f.extra)) }));
    const veces = {}; for (const f of fichas) for (const w of new Set([...f.c, ...f.e])) veces[w] = (veces[w] || 0) + 1;
    peso = Object.fromEntries(Object.entries(veces).map(([w, n]) => [w, Math.log(1 + fichas.length / n)]));
  }
  function responder(texto) {
    const t = plano(texto);
    if (!t) return { r: FRASES.VACIO, ir: '' };
    for (const [re, r, ir] of ESPECIALES) if (re.test(t)) return { r, ir, especial: true };
    if (SALUDO.test(t)) return { r: FRASES.HOLA, ir: '' };
    if (GRACIAS.test(t)) return { r: FRASES.NADA, ir: '' };
    if (!fichas) preparar();
    const q = [...new Set(palabras(texto))].map(w => peso[w] || w.length < 5 ? w : Object.keys(peso).find(v => v.length > 3 && parecida(w, v)) || w);
    const total = q.reduce((s, w) => s + (peso[w] || 4), 0);
    let mejor = null;
    for (const f of fichas) {
      let p = 0, enClave = 0;
      for (const w of q) if (f.c.has(w)) { p += peso[w]; enClave++; } else if (f.e.has(w)) p += peso[w] * .4;
      if (!enClave && !f.l) continue;
      const cubre = p / total;   // qué parte de la pregunta entiende esta ficha
      if (cubre < .34) continue;
      p = cubre * f.valor + enClave / f.c.size * .35;
      if (!mejor || p > mejor.p) mejor = { p, f };
    }
    if (!q.length || !mejor || mejor.p < .42) return { r: FRASES.NOSE, ir: 'clases', nose: true };
    const { f } = mejor; let r = f.r;
    if (f.l) {   // de una lección, el párrafo que más se acerca
      const nota = p => { const s = new Set(palabras(p)); return q.reduce((n, w) => n + (s.has(w) ? peso[w] : 0), 0); };
      r = [...f.l.p].sort((a, b) => nota(b) - nota(a))[0];
    }
    return { r, ir: f.ir };
  }
  // Voz: cada texto tiene su grabación en docs/voz/, con un nombre calculado a partir del propio texto.
  // Si cambias un texto, vuelve a generar las voces (guias/voz.md). Mientras tanto suena la voz del teléfono.
  const idVoz = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
  const textosVoz = () => [...new Set([...Object.values(FRASES), ...ESPECIALES.map(e => e[1]), ...PREGUNTAS.map(p => p[1]), ...CONTENIDO.glosario.map(([t, d]) => `${t}: ${d}`), ...CONTENIDO.lecciones.flatMap(l => [...l.p, l.ej])])];
  return { responder, PREGUNTAS, idVoz, textosVoz };
})();
