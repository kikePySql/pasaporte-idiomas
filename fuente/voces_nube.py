"""Genera los audios que falten (voces Kokoro-82M, Apache 2.0) y los anota en indice.json.
Uso: python voces_nube.py <modelo.onnx> <voces.bin>    (pide kokoro-onnx, soundfile, node y ffmpeg)
El nombre de cada archivo sale de la voz, el texto y la velocidad, así que lo que ya existe no se repite."""
import hashlib, json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
AQUI = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.join(AQUI, 'contenido', 'cursos', 'en')
VOCES, VEL = ['af_heart', 'am_michael', 'af_bella', 'bf_emma', 'bm_george'], 0.92   # las dos últimas son británicas: Londres, Dublín y Sídney
d = json.loads(subprocess.run(['node', os.path.join(AQUI, 'motor', 'idioma_lista.js'), os.path.join(CUR, 'contenido')], capture_output=True, text=True, encoding='utf-8', check=True).stdout)
ruta = os.path.join(CUR, 'audio', 'indice.json')
ind = json.load(open(ruta, encoding='utf-8'))
k, n = Kokoro(sys.argv[1], sys.argv[2]), 0
for x in d['textos']:
    for v in ([0, 1, 2] if x['voces'] == 'todas' else x['voces']):
        t = x['t'].replace('’', "'")
        nom = hashlib.sha1(f'{VOCES[v]}|{t}|{VEL}'.encode()).hexdigest()[:12] + '.mp3'
        if ind.get(x['k'], {}).get(str(v)):
            continue
        f = os.path.join(CUR, 'audio', nom)
        a, r = k.create(t, voice=VOCES[v], speed=VEL, lang='en-gb' if VOCES[v][0] == 'b' else 'en-us')
        u = np.where(np.abs(a) > 0.01)[0]   # sin silencios largos en las puntas
        a = a[max(0, u[0] - r // 20):u[-1] + r // 8]
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            sf.write(w.name, a, r)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w.name, '-ac', '1', '-b:a', '48k', f], check=True)
        ind.setdefault(x['k'], {})[str(v)] = nom
        n += 1
        if n % 100 == 0:   # se guarda por el camino: si se corta, sigue donde iba
            json.dump(ind, open(ruta, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
            print(n, flush=True)
json.dump(ind, open(ruta, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(n, 'audios nuevos')
