# Preparar Zoom y Discord

Empieza con dos usos claros: **Zoom para dar clase** y **Discord para la comunidad**. No hace falta programar nada: basta con pegar los enlaces en `docs/clases.js`.

## Zoom

1. Crea la cuenta en zoom.us. El plan gratis limita cada reunión a 40 minutos y 100 personas; comprueba los límites actuales.
2. Programa una reunión recurrente para cada clase.
3. Activa la **sala de espera**, porque el enlace será público en la app.
4. Permite compartir pantalla solo al anfitrión. Silencia a los participantes al entrar.
5. Pon a otro profesor como coanfitrión para atender el chat.
6. Copia el enlace de invitación en el campo `enlace` de esa clase.
7. Si vas a grabar, avisa antes y pide consentimiento.

El enlace de Zoom puede llevar la contraseña incluida. Quien lo tenga puede llegar a la sala de espera, así que admite con criterio y cámbialo si aparecen intrusos.

## Discord

1. Crea un servidor y activa Comunidad en sus ajustes.
2. Crea estos canales:

| Canal | Uso | Quién escribe |
|---|---|---|
| `#empieza-aqui` | Reglas y enlace a la app | Profesores |
| `#avisos` | Horario y cambios | Profesores |
| `#propuestas` | Clases que alguien quiere dar | Todos |
| `#preguntas` | Dudas de las lecciones | Todos |
| `#practica` | Resultados del simulador | Todos |
| `#alerta-estafas` | Mensajes sospechosos | Todos |
| `Aula` (escenario) | Clase con oradores | Profesores |
| `Estudio en grupo` (voz) | Practicar juntos con pantalla compartida | Todos |

3. Crea los roles Profesor, Moderador y Alumno. Da permiso de administrador a muy pocas personas y pide verificación en dos pasos a todo el equipo.
4. Activa AutoMod y sube el nivel de verificación para frenar spam.
5. Programa cada clase como **Evento**: Discord avisa a los interesados.
6. Crea una invitación que no caduque y pégala en `discord`, en `clases.js`.
7. Para una clase en Discord, usa como `enlace` la invitación o el enlace del evento.

## Publicarlo en la app

En `docs/clases.js` cambia los nombres, días, horas, `zona` y enlaces. Pon `ejemplo: false`, abre la app, prueba cada botón y vuelve a subir la carpeta.

## Seguridad: importante en una escuela de bolsa

Los estafadores se hacen pasar por profesores para escribir por privado a los alumnos. Repite en cada clase: **"Nunca te pediremos dinero ni te escribiremos por privado para invertir"**.

- Expulsa a quien ofrezca señales, cuentas administradas o enlaces de bróker con comisión.
- Discord exige una edad mínima, normalmente 13 años. Si admites menores, pide permiso a la familia y evita conversaciones privadas entre adultos y menores.
- No publiques capturas con datos de alumnos.
