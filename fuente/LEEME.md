# Fuente de Pasaporte · Idiomas

Aquí está todo lo que hace falta para construir la app. La app construida queda en la raíz del repo, que es lo que
publica GitHub Pages; esta carpeta no entra en la app instalada.

| Qué | Dónde |
|---|---|
| Armar la app | `python fuente/construir.py` (Python 3 y Node en el PATH; en el PC usa `C:\Dev\tools\node\node.exe`) |
| Núcleo y estilos de la app | `nucleo.js`, `app.css` |
| Juegos, repaso y chequeo de idiomas | `motor/` (copia de `entorno-dev/scripts/guia-interactiva`) |
| Cursos | `contenido/cursos.json`, `contenido/portadas/`, `contenido/cursos/<código>/` (`guia.json`, `contenido/*.js`, `imagenes/`, `audio/`) |
| Paleta OKLCH y contraste | `paleta.py` |
| Cortar una lámina de 3 × 3 estampas | `recorta_estampas.py` |

- **Audios:** se generan con `voces.py` (Kokoro) de `entorno-dev/scripts/guia-interactiva`, apuntando a
  `contenido/cursos/<código>`.
- **Juegos compartidos:** si se cambia algo de `motor/`, copiarlo también a `entorno-dev/scripts/guia-interactiva` (y al
  revés). Para probar contra el motor de entorno-dev sin copiar: `MOTOR=<ruta>/scripts/guia-interactiva python fuente/construir.py`.
- **Publicar:** pedir permiso, construir, commit como kikeflow y subir a `main`. Avisar «cierra y abre la app».
- Las ilustraciones originales en alta (`arte/`) y la página del enlace viejo no se versionan aquí.

## Cómo va una misión

Modelo: `contenido/cursos/en/contenido/m04.js`. Además de `bloques`, cada misión lleva:

- `ratos`: tres (`oir`, `practicar`, `hablar`), y en `pasos` el número de cada `<h2>`, desde 0. Entre los tres cubren todos.
- `palabras`: máximo 8, cada una con `suena` (pronunciación aproximada, la sílaba fuerte en mayúsculas).
- `estampas`: una por rato. `t` es una frase con audio.
- `teoria`: `formas` (molde, explicación, ejemplo) y `ojo` (en qué fijarse).
- `postales`: dos, con `glos` y `preg` (la correcta va de primera; la app las baraja).

Juegos nuevos en `motor/idioma.js`: `tablero` (reconocer números, letras, días…), `formulario`, `letreros` y `prueba` (se pasa con 70 %).

- **Audios:** `construir.py` los junta en un archivo por misión (`audio/<idioma>/m04.bin`). Sueltos serían 1.300 y la instalación fallaría fácil.
- **Actualización:** `sw.js` lleva la huella de cada archivo y solo baja lo que cambió.
- **Ajustes:** valen para toda la app y se guardan en `app-idiomas-ajustes`, aparte del avance.
