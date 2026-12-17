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
