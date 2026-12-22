# Pronunciación en inglés — reglas del proyecto

App web instalable (PWA) de un solo archivo, publicada en GitHub Pages para usarla en iPhone desde la pantalla de inicio.

- `index.html` contiene toda la app (HTML, CSS, JavaScript y datos). No agregar frameworks, dependencias ni pasos de compilación.
- `sw.js` guarda la app en el teléfono para usarla sin internet. **Cada vez que cambie cualquier archivo, subir `VERSION` en `sw.js`** (v1 → v2…), o el teléfono seguirá mostrando la versión anterior.
- Si se agrega un archivo nuevo que la app necesite, sumarlo a la lista `FILES` de `sw.js`.
- No cargar recursos de otros dominios (fuentes, scripts, imágenes): la app debe funcionar sin conexión.
- El audio usa la voz del sistema (Web Speech API, `en-US`). No reemplazarlo por servicios externos.
- Después de cada cambio: commit con mensaje en español y `git push`. GitHub Pages publica solo.
- El usuario no es programador: explicar en español simple, sin jerga, y confirmar antes de borrar o renombrar el repositorio.
- Los datos están en `const DATA` dentro de `index.html`. En Inglés jurídico, `cl` indica las clases del curso (1 a 15); `concepts` son los conceptos y `cases` los casos prácticos.
- El avance del usuario (`pron_v2_learned`) y sus palabras propias (`pron_v2_custom`) se guardan en el teléfono. No cambiar esas claves ni el nombre en inglés de una palabra, concepto o caso sin migrarlas.
- Las notas "En Chile" se verificaron contra LeyChile el 22-12-2026.
