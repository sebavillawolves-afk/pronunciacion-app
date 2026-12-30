# Pronunciación en inglés — reglas del proyecto

App web instalable (PWA) de un solo archivo, publicada en GitHub Pages para usarla en iPhone desde la pantalla de inicio.

- `index.html` contiene toda la app (HTML, CSS, JavaScript y datos). No agregar frameworks, dependencias ni pasos de compilación.
- `sw.js` guarda la app en el teléfono para usarla sin internet. **Cada vez que cambie cualquier archivo, subir `VERSION` en `sw.js`** (v1 → v2…), o el teléfono seguirá mostrando la versión anterior.
- Si se agrega un archivo nuevo que la app necesite, sumarlo a la lista `FILES` de `sw.js`.
- No cargar recursos de otros dominios (fuentes, scripts, imágenes): la app debe funcionar sin conexión.
- El audio de las palabras usa la voz del sistema (Web Speech API, `en-US`). No reemplazarlo por servicios externos.
- Excepción acordada: los episodios de la pestaña Podcast son MP3 pregrabados en `audio/` (voces de Kokoro, licencia Apache 2.0). **No sumarlos a `FILES`** de `sw.js`: el usuario los descarga a pedido al caché `podcast-audio`, que se conserva al cambiar de versión.
- Los episodios están en `const EPISODES` dentro de `index.html` (frases con tiempos, traducción y palabras usadas). Si se rehace un audio, cambiar el nombre del archivo (`-v1` → `-v2`); si no, quien lo descargó seguirá oyendo el anterior. No cambiar el `id` de un episodio.
- **Señales de la fonética** (`senas`): al mostrarla, la fonética en español (`f`) se compara con el IPA (`i`) y se marca lo que en español se escribe igual: `:` vocal larga (seat "si:t"), `æ` (cat "cæt"), subrayado = vibra (`ch` de manager, `s` de roses) y `đ` (they). **En los datos se escribe la fonética simple, sin señales**: salen solas del IPA. Si `f` e `i` no calzan, no se marca nada. El acento de `f` y el de `i` deben caer en la misma sílaba.
- Después de cada cambio: commit con mensaje en español y `git push`. GitHub Pages publica solo.
- El usuario no es programador: explicar en español simple, sin jerga, y confirmar antes de borrar o renombrar el repositorio.
- Los datos están en `const DATA` dentro de `index.html`. En Inglés jurídico, `cl` indica las clases del curso (1 a 15); `concepts` son los conceptos y `cases` los casos prácticos.
- El avance del usuario (`pron_v2_learned`) y sus palabras propias (`pron_v2_custom`) y el avance del podcast (`pron_v2_podcast`) se guardan en el teléfono. No cambiar esas claves ni el nombre en inglés de una palabra, concepto o caso sin migrarlas.
- El botón **Mi avance** guarda y recupera una copia (archivo de texto, `formato: 1`). Al recuperar se suma, nunca borra. Si se agrega una clave nueva de avance, incluirla en `armarCopia`, `leerCopia` y `aplicarCopia`; las copias antiguas deben seguir funcionando.
- **Toda palabra en inglés que use la app debe tener ficha propia en el vocabulario** (podcast, ejemplos, casos y expresiones), salvo nombres propios. Una ficha por palabra: el singular cubre el plural; los irregulares ("children") llevan la suya. Los verbos van en `DATA.verbs` y su conjugación completa se arma sola en `tenseTable`; si un verbo no admite voz pasiva, sumarlo a `SIN_PASIVA`.
- Pestaña **Hablar** (escucha y repite, `webkitSpeechRecognition`). Reglas comprobadas en su iPhone el 29-12-2026; no cambiarlas sin volver a probar ahí: antes de **cada** escucha debe sonar la frase con la voz del sistema; esperar 0,4 s; crear un reconocedor nuevo; no cortarlo con `stop()` ni `abort()` salvo que quede pegado. En esa pestaña `navigator.audioSession.type` debe ser `auto`: con `playback` el micrófono no oye. Antes de escuchar se suelta el audio del podcast (`podSoltar`).
- En Hablar, el botón **Hablar** cambia la frase por un tono de medio segundo con Web Audio (`habTono`); confirmado en su iPhone el 29-12-2026. Mantener también **Escuchar y repetir**.
- La posición en Hablar se guarda en `pron_v2_hablar` (la copia de Mi avance incluye `hablar.pos`).
- Pestaña **Hoy** (pantalla inicial): repaso, sonido del día, cinco frases en Hablar y 2 minutos de podcast. Se guarda en `pron_v2_repaso`: `v` (palabra → nivel 0 a 3 y fecha en que toca), `dia` (cola de hoy), `reg` (lo hecho cada día) y `t` (tipo de las nuevas). Plazos: 1, 3, 7 y 21 días; el acierto tras los 21 días pasa la palabra a aprendidas; un error la devuelve a 1 día y la repite en la misma sesión. Hasta 20 repasos y 5 nuevas al día. La copia de Mi avance incluye `v`, `reg` y `t`.
- Las falladas en Práctica entran al repaso (`repFalla`), salvo los conceptos. **Las de Hablar no**: el usuario no quiso lista de palabras ahí.
- Alternativas de Práctica (`alternativas`, `altPasado`): la misma palabra con el acento corrido o un sonido cambiado. Si una palabra admite dos acentos o dos sonidos válidos, sumarla a `DOS_ACENTOS` o `DOS_SONIDOS`; si un verbo irregular también admite el pasado con -ed, a `REG_VALIDO`.
- Las notas "En Chile" se verificaron contra LeyChile el 22-12-2026.
