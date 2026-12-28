# La voz de Jota

Jota habla con grabaciones guardadas en `docs/voz/`. Es una voz original, con estilo de asistente tecnológico. Necesita internet, pero no cobra por uso. Si falta una grabación, suena la voz del teléfono.

**Si cambias un texto de Jota, del glosario o de una lección**, pídele a Claude:

> Regenera las voces de Jota siguiendo `guias/voz.md`.

Pasos técnicos: instalar `piper-tts`, `numpy` y ffmpeg; bajar la voz `es_MX-ald-medium` (licencia Unlicense) de `rhasspy/piper-voices` en Hugging Face; ejecutar `node herramientas/textos-voz.js` y después `python herramientas/voz.py textos.json es_MX-ald-medium.onnx docs/voz`. Solo graba lo nuevo.

## Voces que se pueden usar

- La tuya, o la de alguien que te dio permiso por escrito.
- Voces con licencia que lo permita.
- **No** la voz de Jarvis de las películas ni una copia: es la interpretación de un actor y el personaje pertenece a Marvel. El estilo sereno y elegante sí es libre.
