// Escribe en textos.json todo lo que Jota dice, para que voz.py lo grabe.
require('../docs/contenido.js'); require('../docs/jota.js');
require('fs').writeFileSync('textos.json', JSON.stringify(Object.fromEntries(JOTA.textosVoz().map(t => [JOTA.idVoz(t), t]))));
