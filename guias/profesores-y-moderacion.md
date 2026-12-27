# Profesores invitados y moderación

## Cómo funciona hoy

1. La persona toca **Clases, Proponer una clase** y llena el formulario.
2. La app exige fuentes y un enlace de Zoom o Discord, y marca frases típicas de fraude.
3. La persona copia la propuesta y la pega en `#propuestas` de Discord.
4. Joan o Jeffy la revisan. Pueden pedir a Claude una comprobación con el prompt "Revisar una clase propuesta".
5. Si está bien, copian la última línea en `clases` dentro de `docs/clases.js` y vuelven a subir la app.

La revisión automática **no sabe si algo es verdad**, y Claude también puede equivocarse. Por eso siempre aprueba una persona. En la primera clase de alguien nuevo, que esté presente Joan, Jeffy o un moderador.

## Antes de aceptar a un profesor

- Videollamada corta para conocerle.
- Si dice tener un título o licencia, compruébalo en la fuente oficial. Si no se puede, no se publica.
- Busca su nombre junto a "estafa" y en las listas de advertencias del regulador.

## Sanciones

| Falta | Qué se hace |
|---|---|
| Error sin mala intención | Corregir y avisar a los alumnos |
| Burlas, spam, insultos | Aviso; segunda vez, 7 días fuera; tercera, expulsión |
| Pedir dinero, señales pagadas, referidos, suplantación, acoso | Expulsión inmediata, guardar pruebas y denunciar si corresponde |

Quien sea sancionado puede pedir que otra persona del equipo revise su caso. No se cobran multas en dinero: la escuela no tiene autoridad para imponerlas y podría traer problemas legales.

## Cuentas bloqueadas y VPN: segunda etapa

La app de hoy no tiene cuentas ni servidor, así que solo se puede expulsar en Discord y Zoom. Para que los profesores publiquen solos y la app bloquee cuentas hace falta un servicio como Supabase:

- registro con correo verificado y roles de alumno, profesor y administrador;
- clases en estado pendiente, aprobada o rechazada, con permisos aplicados en el servidor;
- registro de avisos y bloqueos;
- revisión con Claude desde el servidor, que tiene un costo por uso.

**Sobre las VPN:** se pueden detectar muchas, no todas, y bloquearlas también deja fuera a gente honesta que las usa por seguridad. Conviene pedir verificación extra para *publicar* desde una VPN y dejar que cualquiera *aprenda*. Lo más eficaz es que nada se publique sin aprobación.
