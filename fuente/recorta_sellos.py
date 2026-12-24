"""Saca de las ilustraciones que ya existen los recuadros de los temas nuevos: «cara-» y «cielo-» para las escenas, y «estampa-» con borde de estampilla.
Uso: python fuente/recorta_sellos.py   (pide Pillow)"""
import os
from PIL import Image, ImageDraw
I = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'contenido', 'cursos', 'en', 'imagenes')
ESCENA = {'cielo-manana': ('postal-amanecer', 300, 0, 900), 'cielo-tarde': ('postal-parque', 60, 0, 660), 'cielo-atardecer': ('postal-manhattanhenge', 150, 0, 750), 'cielo-noche': ('postal-manhattan', 150, 0, 750),
          'cara-sam': ('p04', 510, 10, 860), 'cara-grace': ('p05', 520, 100, 850), 'cara-nina': ('p06', 530, 100, 860), 'cara-ben': ('p12', 460, 10, 810)}
SELLO = {'estampa-amanecer': ('postal-amanecer', 420, 0, 900), 'estampa-puestasol': ('postal-manhattanhenge', 200, 60, 700), 'estampa-luces': ('postal-manhattan', 230, 20, 710),
         'estampa-puerta': ('p13', 90, 110, 450), 'estampa-lampara': ('p05', 390, 180, 660), 'estampa-radio': ('p12', 170, 90, 520)}


def corta(de, x, y, x2, lado):
    im = Image.open(os.path.join(I, de + '.webp')).convert('RGB')
    w = min(x2 - x, im.height - y)
    return im.crop((x, y, x + w, y + w)).resize((lado, lado), Image.LANCZOS)


for n, (de, x, y, x2) in ESCENA.items():
    corta(de, x, y, x2, 360).save(os.path.join(I, n + '.webp'), quality=82)
for n, (de, x, y, x2) in SELLO.items():   # papel con el borde picado, como una estampilla de correo
    Z, L, M = 3, 330, 14
    m = Image.new('L', (L * Z, L * Z), 0); d = ImageDraw.Draw(m); a, b = M * Z, (L - M) * Z; d.rectangle((a, a, b, b), fill=255)
    k = 12; r = 8 * Z
    for i in range(k + 1):
        q = a + (b - a) * i / k
        for px, py in ((q, a), (q, b), (a, q), (b, q)):
            d.ellipse((px - r, py - r, px + r, py + r), fill=0)
    q = Image.new('RGBA', (L, L), (255, 250, 240, 0)); q.paste((255, 250, 240), (0, 0, L, L)); q.putalpha(m.resize((L, L), Image.LANCZOS))
    f = corta(de, x, y, x2, L - 2 * M - 40); q.paste(f, (M + 20, M + 20)); q.save(os.path.join(I, n + '.webp'), quality=84)
