// ESTE ES EL ARCHIVO QUE EDITAS para tus clases. Guarda, vuelve a subir la carpeta y listo.
// No pongas aquí contraseñas ni claves: cualquiera que abra la app puede leer este archivo.
globalThis.AULA = {
  // Mientras diga true, la app avisa que el horario es un ejemplo. Cámbialo a false con tus datos reales.
  ejemplo: true,

  // Enlace de invitación permanente a tu servidor: 'https://discord.gg/...'
  discord: '',

  // Son cuatro: faltan dos nombres. Copia una línea y cambia el nombre.
  // Equipo que aparece en la app. Pon solo datos verdaderos y que cada persona haya aceptado publicar.
  equipo: [
    { nombre: 'Joan', texto: 'Fundador y profesor' },
    { nombre: 'Jeffy', texto: 'Fundador y profesor' }
  ],

  // Lista completa de zonas: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
  // Cada alumno ve la hora convertida a la de su país.
  zona: 'America/Mexico_City',

  // dia: 0 domingo, 1 lunes, 2 martes, 3 miércoles, 4 jueves, 5 viernes, 6 sábado (se repite cada semana)
  // Para una clase única usa  fecha: '2027-02-15'  en lugar de dia.
  // zona: opcional, si esa clase se fijó con la hora de otro país.
  // por: 'zoom' o 'discord'. enlace: el de esa clase. Si queda vacío, el botón no aparece.
  clases: [
    { titulo: 'Primeros pasos: qué es la bolsa', profe: 'Joan', dia: 2, hora: '19:00', minutos: 40, por: 'zoom', enlace: '', leccion: 1 },
    { titulo: 'Leemos un gráfico juntos', profe: 'Jeffy', dia: 4, hora: '19:00', minutos: 40, por: 'zoom', enlace: '', leccion: 11 },
    { titulo: 'Preguntas libres y juegos', profe: 'Joan y Jeffy', dia: 6, hora: '11:00', minutos: 45, por: 'discord', enlace: '', leccion: null }
  ]
};
