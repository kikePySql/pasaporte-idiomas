"""Pasa las ilustraciones de Flow a los tamaños de la app y corta las láminas de estampas.
Uso: python recorta_estampas.py <carpeta con los .jpg>    (pide numpy, scipy y pillow)
p-*: 900 de ancho · postal-*: 900 × 600 · e-*: 900 × 900 · laminas-N: 3 × 3 pegatinas sobre fondo liso, que quedan con el fondo transparente."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
DE, A = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), 'contenido', 'cursos', 'en', 'imagenes')
LAMINAS = {   # en orden: por filas, de izquierda a derecha
    1: 'tetera llaves buzon gatogris libro caja cabina busrojo flores', 2: 'taza paraguas corona tranvia celular gaviota surf guitarra bici',
    3: 'gafas gorra leonmarino cangrejo carpa secuoya arce panqueques mapache', 4: 'poutine campana cubiertos canasta queso miel botiquin termometro gorrolana',
    5: 'trebol puertaverde lluvia violin oveja faro arpa castillo zorro', 6: 'libroviejo reloj-bolsillo botella canguro bloqueador aletas tarjeta llavehotel boomerang',
    7: 'koala loro concha cometa telefono globo'}
HUECOS = {'llaves', 'taza', 'gafas', 'canasta', 'tetera', 'llavehotel', 'arpa', 'bici', 'aletas', 'violin', 'telefono', 'faro'}   # el fondo que queda encerrado por la pegatina también se quita


def lamina(n, nombres):
    im = Image.open(os.path.join(DE, f'laminas-{n}.jpg')).convert('RGB'); a = np.asarray(im).astype(float); h, w = a.shape[:2]
    m = np.ones((h, w), bool); m[h // 12:-h // 12, w // 12:-w // 12] = False   # el fondo se mide en el borde, sin contar un posible marco blanco
    o = a[m & (a.max(2) < 120)]; bg = np.median(o, 0); d = np.abs(a - bg).max(2); claro = d > 38
    b = 0
    while claro[b].mean() > 0.6 or claro[-1 - b].mean() > 0.6 or claro[:, b].mean() > 0.6 or claro[:, -1 - b].mean() > 0.6: b += 1
    if b:
        b += 3; claro[:b] = claro[-b:] = False; claro[:, :b] = claro[:, -b:] = False
    lab, _ = nd.label(~claro); fuera = np.isin(lab, np.unique(np.r_[lab[b], lab[-1 - b], lab[:, b], lab[:, -1 - b]])); fuera |= ~claro & (nd.distance_transform_edt(~claro) > 60)
    lab, k = nd.label(~fuera); t = nd.sum(~fuera, lab, range(1, k + 1)); g = sorted(range(1, k + 1), key=lambda i: -t[i - 1])[:len(nombres)]
    c = {i: nd.center_of_mass(lab == i) for i in g}; filas = len(nombres) // 3; y = sorted(g, key=lambda i: c[i][0]); orden = [i for f in range(filas) for i in sorted(y[f * 3:f * 3 + 3], key=lambda i: c[i][1])]
    print(n, 'marco' if b else '', 'mayor', int(max(t)), 'menor', int(t[g[-1] - 1]), 'siguiente', int(sorted(t)[-len(nombres) - 1]) if k > len(nombres) else 0)
    for nom, i in zip(nombres, orden):
        q = lab == i
        if nom in HUECOS:
            z, nz = nd.label((d < 22) & q); q &= ~np.isin(z, [j + 1 for j, s in enumerate(nd.sum(q, z, range(1, nz + 1))) if s > 60])
        ys, xs = np.where(q); caja = (max(0, xs.min() - 2), max(0, ys.min() - 2), xs.max() + 3, ys.max() + 3)
        al = Image.fromarray((nd.binary_erosion(q) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)).crop(caja)
        r = im.crop(caja).convert('RGBA'); r.putalpha(al); L = max(r.size) + 6; f = Image.new('RGBA', (L, L), (241, 235, 222, 0)); f.paste(r, ((L - r.width) // 2, (L - r.height) // 2))
        f.resize((330, 330), Image.LANCZOS).save(os.path.join(A, f'estampa-{nom}.webp'), quality=84)


for f in sorted(os.listdir(DE)):
    n, x = os.path.splitext(f)
    if x.lower() not in ('.jpg', '.jpeg', '.png'): continue
    if n.startswith('laminas-'): lamina(int(n[8:]), LAMINAS[int(n[8:])].split()); continue
    i = Image.open(os.path.join(DE, f)).convert('RGB'); i.thumbnail((900, 900), Image.LANCZOS); i.save(os.path.join(A, n + '.webp'), quality=80, method=6)
