# Fuente de Pasaporte · Idiomas

Aquí está todo lo que hace falta para construir la app. La app construida queda en la raíz del repo, que es lo que
publica GitHub Pages; esta carpeta no entra en la app instalada.

| Qué | Dónde |
|---|---|
| Armar la app | `python fuente/construir.py` (Python 3 y Node en el PATH; en el PC usa `C:\Dev\tools\node\node.exe`) |
| Biblioteca, guías, pasaporte, perfil y ajustes | `nucleo.js`, `app.css` |
| Jefes finales y pelea | `jefes.js`, `motor/pixel.js` (el mismo de la app de matemáticas) |
| Guías: qué temas junta cada una y las preguntas del jefe | `contenido/cursos/en/contenido/zz-guias.js` |
| Voces que falten | `voces_nube.py` |
| Estampillas y recuadros | `recorta_sellos.py` |
| Juegos, repaso y chequeo de idiomas | `motor/` (copia de `entorno-dev/scripts/guia-interactiva`) |
| Cursos | `contenido/cursos.json`, `contenido/portadas/`, `contenido/cursos/<código>/` (`guia.json`, `contenido/*.js`, `imagenes/`, `audio/`) |
| Paleta OKLCH y contraste | `paleta.py` |
| Pasar las ilustraciones a tamaño de app y cortar las láminas de 3 × 3 estampas | `recorta_estampas.py` |

- **Audios:** se generan con `voces.py` (Kokoro) de `entorno-dev/scripts/guia-interactiva`, apuntando a
  `contenido/cursos/<código>`.
- **Juegos compartidos:** si se cambia algo de `motor/`, copiarlo también a `entorno-dev/scripts/guia-interactiva` (y al
  revés). Para probar contra el motor de entorno-dev sin copiar: `MOTOR=<ruta>/scripts/guia-interactiva python fuente/construir.py`.
- **Publicar:** pedir permiso, construir, commit como kikeflow y subir a `main`. Avisar «cierra y abre la app».
- Las ilustraciones originales en alta (`arte/`) y la página del enlace viejo no se versionan aquí.

## Cómo va una guía

Cada guía es un lugar con sus colores (`[data-lugar=g1]` en `app.css`), varios temas y un jefe (`JEFES.g1`). Un tema es un módulo
(`m01.js`, `s01.js`…) y se ve completo en una página, con tres partes. El banco `preg` tiene al menos 15 preguntas, con la opción
correcta de primera y `por` (la explicación); salen 10, se vence con 8. El avance usa las claves de siempre: no cambiar los `id`.

## Las guías de A1

`n5-londres.js` a `n9-sidney.js` se escriben en corto: `GUIA.tema({...})` (`mz-molde.js`, con el formato arriba) arma los nueve pasos, y cada
archivo agrega su guía a `GUIA.a1`. Sus fotos y audios no se exigen al instalar: `sw.js` los baja al usarlos o de a poco (lista `LUEGO`).
Voces 3 y 4: británicas (Londres, Dublín y Sídney).

## Cómo va un tema

Modelo: `contenido/cursos/en/contenido/m04.js`. Además de `bloques`, cada tema lleva:

- `ratos`: tres (`oir`, `practicar`, `hablar`), y en `pasos` el número de cada `<h2>`, desde 0. Entre los tres cubren todos.
- `palabras`: máximo 8, cada una con `suena` (pronunciación aproximada, la sílaba fuerte en mayúsculas).
- `estampas`: una por rato. `t` es una frase con audio.
- `teoria`: `formas` (molde, explicación, ejemplo) y `ojo` (en qué fijarse).
- `postales`: dos, con `glos` y `preg` (la correcta va de primera; la app las baraja).
- Lo curioso de cada postal (un dato del lugar y el origen de una palabra) va aparte: `zx-datos-a0.js` y `nz-datos-a1.js`, por tema y número de postal. Toda postal debe tenerlo, y cada dato se comprueba antes y se anota en `FUENTES-POSTALES.md`: abundan los mitos.

Juegos nuevos en `motor/idioma.js`: `tablero` (reconocer números, letras, días…), `formulario`, `letreros` y `prueba` (se pasa con 70 %).

- **Audios:** `construir.py` los junta en un archivo por misión (`audio/<idioma>/m04.mp3`). Sueltos serían 1.300 y la instalación fallaría fácil.
- **Actualización:** `sw.js` lleva la huella de cada archivo y solo baja lo que cambió.
- **Ajustes:** valen para toda la app y se guardan en `app-idiomas-ajustes`, aparte del avance.
