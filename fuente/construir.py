r"""Arma la app de idiomas (una web que se instala y funciona sin internet, como el himnario).

Uso:  python fuente/construir.py [carpeta del contenido]      (por defecto fuente/contenido)

Vive en el repo pasaporte-idiomas: la fuente en fuente/ y la app construida en la raíz del repo, que es lo que sirve
GitHub Pages. fuente/ no entra en la app instalada (el service worker no la guarda).

<contenido>/cursos.json es la lista de idiomas (nombre, saludo, piel, portada, niveles); las portadas están en <contenido>/portadas/.
<contenido>/cursos/<código>/ es un curso: guia.json (tipo idioma), contenido/*.js, imagenes/ y audio/ (lo deja voces.py,
el mismo de las guías). Cada misión lleva `ratos: [{ id: oir|practicar|hablar, n, min, pasos: [n.º de h2], cierre }]` y
00-config.js lleva `codigo` y `ruta` (títulos de todas las misiones; las que no existen salen como «Pronto»).
Sale en la raíz del repo (o en $SALIDA): es lo que se publica. La versión del service worker es la huella del contenido,
así que al cambiar algo los celulares se actualizan solos. Los juegos, los colores y el repaso salen de fuente/motor/,
copia de entorno-dev/scripts/guia-interactiva (o de $MOTOR, para probar contra el motor de entorno-dev sin copiar).
"""
import glob, hashlib, json, os, re, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
MOTOR = os.environ.get('MOTOR') or os.path.join(AQUI, 'motor')
NODE = os.environ.get('NODE') or next((p for p in [r'C:\Dev\tools\node\node.exe'] if os.path.exists(p)), 'node')
NOMBRE, CORTO = 'Pasaporte · Idiomas', 'Pasaporte'


def leer(*p):
    with open(os.path.join(*p), encoding='utf-8') as f:
        return f.read()


def escribir(t, *p):
    ruta = os.path.join(*p)
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    with open(ruta, 'w', encoding='utf-8', newline='\n') as f:
        f.write(t)


URL = 'https://kikepysql.github.io/pasaporte-idiomas/'
HTML = """<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>@@NOMBRE@@</title><meta name="description" content="Aprende un idioma desde cero, un rato cada día.">
<meta property="og:title" content="@@NOMBRE@@"><meta property="og:description" content="Aprende inglés desde cero, un rato cada día."><meta property="og:type" content="website">
<meta property="og:url" content="@@URL@@"><meta property="og:image" content="@@URL@@img/entrada.jpg">
<meta name="theme-color" content="#030c23"><link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="iconos/icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="iconos/icono-192.png">
<link rel="stylesheet" href="app.css"></head>
<body><main id="vista"></main>
<nav>@@NAV@@</nav>
<div id="aviso" role="status" hidden></div>
<script src="fsrs.js"></script><script src="cursos.js"></script><script src="app.js"></script></body></html>
"""
SW = """// Guarda la app completa en el celular: funciona sin internet. VERSION cambia sola con el contenido (construir.py).
// ARCHIVOS lleva la huella de cada archivo: al actualizar solo se baja lo que cambió; lo demás se copia de la versión anterior.
const VERSION = 'idiomas-@@V@@', ARCHIVOS = @@L@@;
const llave = a => new URL(a + '?h=' + ARCHIVOS[a], self.registration.scope).href;
async function instala() {
  const c = await caches.open(VERSION), cola = Object.keys(ARCHIVOS);
  const uno = async () => { while (cola.length) { const a = cola.shift(), k = llave(a); if (await c.match(k)) continue; const vieja = await caches.match(k); if (vieja) { await c.put(k, vieja); continue; }
    const r = await fetch(new Request(a, { cache: 'reload' })); if (!r.ok) throw new Error(a + ' ' + r.status); await c.put(k, r); } };
  await Promise.all([uno(), uno(), uno(), uno(), uno()]);
}
self.addEventListener('install', e => e.waitUntil(instala().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('idiomas-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const que = new URL(e.request.url).pathname.slice(new URL(self.registration.scope).pathname.length) || './';
    const r = (ARCHIVOS[que] && await c.match(llave(que), { ignoreVary: true })) || (e.request.mode === 'navigate' && await c.match(llave('index.html')));
    if (!r) return fetch(e.request);
    const rango = /bytes=(\\d+)-(\\d*)/.exec(e.request.headers.get('range') || '');   // Safari pide el audio por pedazos
    if (!rango) return r;
    const b = await r.arrayBuffer(), a = +rango[1], z = rango[2] ? +rango[2] : b.byteLength - 1;
    return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${z}/${b.byteLength}`, 'Content-Length': z - a + 1 } });
  }));
});
"""
ICONO = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0a1424"/><circle cx="256" cy="256" r="300" fill="#0f1d33"/>
<rect x="136" y="92" width="240" height="328" rx="30" fill="#1f3a5f"/><path d="M166 92h-0a30 30 0 0 0-30 30v268a30 30 0 0 0 30 30z" fill="#162c4a"/><rect x="136" y="92" width="240" height="328" rx="30" fill="none" stroke="#eebb5e" stroke-width="9"/>
<circle cx="271" cy="232" r="78" fill="none" stroke="#eebb5e" stroke-width="9"/><path transform="translate(271 232) rotate(45) scale(5.1) translate(-11.5 -12)" d="M21 16v-2l-8-5V3.5C13 2.67 12.33 2 11.5 2S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.500 1v-1.5L13 19v-5.5z" fill="#f1ebde"/>
<path d="M219 356h104M241 380h60" stroke="#eebb5e" stroke-width="10" stroke-linecap="round"/></svg>"""
NAV = [('', 'ruta', 'Ruta'), ('album', 'album', 'Pasaporte'), ('repaso', 'repaso', 'Repaso'), ('ajustes', 'ajustes', 'Ajustes')]


def curso(cur, app, cod, archivo):
    """Un curso y nivel: revisa el contenido, copia imágenes y audios y deja curso-<código>-<nivel>.js."""
    cont = os.path.join(cur, 'contenido')
    r = subprocess.run([NODE, os.path.join(MOTOR, 'idioma_lista.js'), cont], capture_output=True, text=True, encoding='utf-8')
    if r.returncode:
        sys.exit(r.stderr[-1500:])
    d, indice, imgs = json.loads(r.stdout), json.loads(leer(cur, 'audio', 'indice.json')), {}
    faltan = [x['t'] for x in d['textos'] if x['k'] not in indice]
    for a in [a for a in d['avisos'] if 'repaso del día' not in a] + ([f'sin audio: {faltan}'] if faltan else []):   # en la app el repaso es una pestaña
        print(f'  !  {cod}:', a)
    for x in ('audio', 'img'):
        os.makedirs(os.path.join(app, x, cod), exist_ok=True)
    for p in sorted(x for e in ('jpg', 'png', 'webp') for x in glob.glob(os.path.join(cur, 'imagenes', '*.' + e))):
        b = os.path.basename(p)
        shutil.copyfile(p, os.path.join(app, 'img', cod, b))
        imgs[os.path.splitext(b)[0]] = f'img/{cod}/{b}'
    paq, cajas = {}, {}   # los audios se juntan por misión: instalar mil archivos sueltos en un celular falla fácil
    for x in d['textos']:
        for n in indice.get(x['k'], {}).values():
            if n not in paq:
                b, c = open(os.path.join(cur, 'audio', n), 'rb').read(), cajas.setdefault(x['m'], bytearray())
                paq[n] = [x['m'], len(c), len(b)]
                c += b
    for m, c in cajas.items():
        open(os.path.join(app, 'audio', cod, m + '.bin'), 'wb').write(c)
    js = ''.join(leer(p) + '\n' for p in sorted(glob.glob(os.path.join(cont, '*.js'))))
    escribir(f'{js}window.GUIA_IMG={json.dumps(imgs)};\nwindow.GUIA_AUDIO={json.dumps(indice, ensure_ascii=False)};\nwindow.GUIA_PAQ={json.dumps(paq)};\n', app, archivo)
    return d['resumen']


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    proy = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(AQUI, 'contenido')
    app, lista_cursos, resumen = os.path.abspath(os.environ.get('SALIDA') or RAIZ), json.loads(leer(proy, 'cursos.json')), []
    # se vacía por partes: .git, fuente/ y lo demás del repo no se tocan
    for x in ('audio', 'img'):
        shutil.rmtree(os.path.join(app, x), ignore_errors=True)
    for v in glob.glob(os.path.join(app, 'curso*.js')):
        os.remove(v)
    os.makedirs(os.path.join(app, 'img'))
    shutil.copyfile(os.path.join(proy, 'portadas', 'entrada.jpg'), os.path.join(app, 'img', 'entrada.jpg'))
    for c in lista_cursos:
        cod = c['codigo']
        shutil.copyfile(os.path.join(proy, 'portadas', cod + '.jpg'), os.path.join(app, 'img', cod + '.jpg'))
        c['portada'] = f'img/{cod}.jpg'
        for n in c['niveles']:
            cur = os.path.join(proy, 'cursos', cod if n['id'] == 'a0' else f"{cod}-{n['id']}")
            if os.path.isdir(cur):
                n['archivo'] = f"curso-{cod}-{n['id']}.js"
                resumen += [f'{cod} {x}' for x in curso(cur, app, cod, n['archivo'])]
    escribir('window.CURSOS=' + json.dumps(lista_cursos, ensure_ascii=False) + ';\n', app, 'cursos.js')
    nucleo = leer(AQUI, 'nucleo.js')
    assert nucleo.count('/*@@JUEGOS@@*/') == 1
    escribir(nucleo.replace('/*@@JUEGOS@@*/', leer(MOTOR, 'idioma.js')), app, 'app.js')
    escribir(leer(MOTOR, 'vendor', 'ts-fsrs.umd.js'), app, 'fsrs.js')
    escribir(leer(MOTOR, 'idioma.css') + '\n' + leer(AQUI, 'app.css'), app, 'app.css')
    trazo = dict(re.findall(r"^    (\w+): '(<[^']*)'", nucleo, re.M))   # los mismos dibujos de línea de nucleo.js
    nav = ''.join(f'<a href="#/" data-ir="{ir}"><span class="ic"><svg viewBox="0 0 24 24">{trazo[d]}</svg></span>{n}{"<i id=globo hidden></i>" if ir == "repaso" else ""}</a>' for ir, d, n in NAV)
    escribir(HTML.replace('@@NOMBRE@@', NOMBRE).replace('@@URL@@', URL).replace('@@NAV@@', nav), app, 'index.html')
    escribir('', app, '.nojekyll')
    escribir(ICONO, app, 'iconos', 'icono.svg')
    escribir(json.dumps({'name': NOMBRE, 'short_name': CORTO, 'description': 'Aprende un idioma desde cero, un rato cada día.', 'lang': 'es', 'start_url': './', 'scope': './',
                         'display': 'standalone', 'background_color': '#030c23', 'theme_color': '#030c23',
                         'icons': [{'src': f'iconos/icono-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png', 'purpose': p} for n, p in ((192, 'any'), (512, 'any'), (512, 'maskable'))]}, ensure_ascii=False, indent=1), app, 'manifest.webmanifest')
    for j in sorted(x for x in os.listdir(app) if x.endswith('.js') and x != 'sw.js'):
        c = subprocess.run([NODE, '--check', os.path.join(app, j)], capture_output=True, text=True, encoding='utf-8')
        if c.returncode:
            sys.exit(f'{j} tiene un error:\n' + c.stderr[:800])
    for n in (192, 512):
        if not os.path.exists(os.path.join(app, 'iconos', f'icono-{n}.png')):
            print(f'  !  falta iconos/icono-{n}.png (se saca del SVG con una captura)')
    lista = sorted(os.path.relpath(os.path.join(b, f), app).replace(os.sep, '/') for b, s, fs in os.walk(app) if not ({'.git', 'fuente'} & set(os.path.relpath(b, app).split(os.sep))) for f in fs if f not in ('sw.js', 'README.md') and not f.startswith('.'))   # un archivo que Pages no sirva dañaría la instalación
    marcas = {f: hashlib.sha1(open(os.path.join(app, f), 'rb').read()).hexdigest()[:8] for f in lista}
    huella = hashlib.sha1(json.dumps(marcas).encode()).hexdigest()[:10]
    escribir(SW.replace('@@V@@', huella).replace('@@L@@', json.dumps({'./': marcas['index.html'], **marcas})), app, 'sw.js')
    c = subprocess.run([NODE, '--check', os.path.join(app, 'sw.js')], capture_output=True, text=True, encoding='utf-8')   # si este falla, los celulares se quedan en la versión vieja sin avisar
    if c.returncode:
        sys.exit('sw.js tiene un error:\n' + c.stderr[:800])
    print(f"OK {app} · versión {huella} · {len(lista)} archivos, {sum(os.path.getsize(os.path.join(app, f)) for f in lista)/1024:.0f} KB · {', '.join(resumen)}")


if __name__ == '__main__':
    main()
