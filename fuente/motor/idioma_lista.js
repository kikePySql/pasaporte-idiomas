/* Guías de idiomas: lista lo que debe sonar y revisa el contenido. Lo llaman voces.py (para generar los audios) y
   build.py --check (para los avisos). Uso: node idioma_lista.js <carpeta de contenido>  →  JSON { textos, avisos, resumen }
   textos: [{ t, voces: 'todas' | número }]. 'todas' = una toma con cada voz del banco (palabras sueltas y sonidos). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = process.argv[2];
global.window = global;
fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().forEach(f => vm.runInThisContext(fs.readFileSync(path.join(dir, f), 'utf8'), { filename: f }));
const G = global.GUIA, avisos = [], textos = new Map(), LEX = {};
const clave = t => String(t).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const sinPuntos = t => clave(t).replace(/[.,;:!?¡¿。、！？]/g, '').trim();
const plano = h => String(h).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
let actual = '';   // misión donde aparece por primera vez: la app junta los audios por misión
const suena = (t, voces) => { if (!t) return; const k = clave(t), a = textos.get(k); if (!a) textos.set(k, { t, m: actual, voces: voces === 'todas' ? 'todas' : [voces || 0] }); else if (voces === 'todas') a.voces = 'todas'; else if (a.voces !== 'todas' && !a.voces.includes(voces || 0)) a.voces.push(voces || 0); };
const lenguaLetras = /^(ja|zh|ko|th)/i.test((G.voz || {}).lang || 'en');
const trozos = t => (lenguaLetras ? [] : plano(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}' -]/gu, ' ').split(/\s+/).filter(Boolean));
const MAX = G.maxNuevas || 8, resumen = [], pares = [];

G.modulos.forEach(m => (m.palabras || []).forEach(p => {
  actual = m.id;
  if (LEX[p.id]) avisos.push(`${m.id}: la palabra «${p.id}» está repetida`);
  if (!p.t || !p.es) avisos.push(`${m.id}: a «${p.id}» le falta t o es`);
  LEX[p.id] = p; suena(p.t, 'todas');
}));
const sabidas = new Set((G.conocidas || []).flatMap(trozos));
G.modulos.forEach(m => {
  actual = m.id;
  if (m.mision) {
    const n = (m.palabras || []).length;
    resumen.push(`${m.id}: ${n} nuevas`);
    if (n > MAX) avisos.push(`${m.id}: ${n} palabras o frases nuevas (máximo ${MAX} por misión)`);
    if (!m.bloques.some(b => b && b.tipo === 'dia') && !G.modulos.some(x => x.bloques.some(b => b && b.tipo === 'dia'))) avisos.push(`${m.id}: ningún módulo trae el repaso del día (bloque dia)`);
    const tipos = new Set(m.bloques.filter(b => b && b.tipo).map(b => b.tipo));
    if (!tipos.has('prueba')) ['escena', 'radar', 'arma', 'dictado', 'mision'].forEach(t => { if (!tipos.has(t)) avisos.push(`${m.id}: la misión no trae «${t}»`); });
  }
  (m.palabras || []).forEach(p => trozos(p.t).forEach(x => sabidas.add(x)));
  (m.conocidas || []).flatMap(trozos).forEach(x => sabidas.add(x));
  const usa = (t, donde) => { const f = [...new Set(trozos(t).filter(x => !sabidas.has(x)))]; if (f.length) avisos.push(`${m.id} (${donde}): usa sin haber enseñado: ${f.join(', ')} — en «${plano(t)}»`); };
  const existe = (id, donde) => { if (!LEX[id]) avisos.push(`${m.id} (${donde}): no existe la palabra «${id}»`); };
  const sueltas = [];
  m.bloques.forEach(b => {
    if (typeof b === 'string') { sueltas.push(b); return; }
    const imagen = () => { if (b.img && !['jpg', 'png', 'webp'].some(e => fs.existsSync(path.join(dir, '..', 'imagenes', b.img + '.' + e)))) avisos.push(`${m.id} (${b.tipo}): no está la imagen imagenes/${b.img}.jpg`); };
    if (b.tipo === 'escena') { imagen(); b.puntos.forEach(x => existe(x.p, 'escena')); (b.pedidos || []).forEach(x => { existe(x.p, 'escena'); if (!b.puntos.some(q => q.p === x.p)) avisos.push(`${m.id} (escena): «${x.t}» pide un objeto que no está en la escena`); suena(x.t, 'todas'); usa(x.t, 'escena'); }); }
    else if (b.tipo === 'frases') b.items.forEach(i => existe(i, 'frases'));
    else if (b.tipo === 'radar') { b.pares.forEach(par => { pares.push(par.map(x => clave(x.t))); if (par.length !== 2) avisos.push(`${m.id} (radar): cada par lleva dos palabras`); par.forEach(x => suena(x.t, 'todas')); }); sueltas.push(b.ayuda || ''); }
    else if (b.tipo === 'tablero' || b.tipo === 'letreros') b.items.forEach(x => { suena(x.t, b.voz || 0); trozos(x.t).forEach(y => sabidas.add(y)); });
    else if (b.tipo === 'prueba') b.items.forEach(x => { if (x.k !== 'lee') { suena(x.t, x.voz || 0); usa(x.t, 'prueba'); } if (x.ops && new Set(x.ops).size !== x.ops.length) avisos.push(`${m.id} (prueba): opciones repetidas en «${x.q || x.t}»`); });
    else if (b.tipo === 'arma') b.items.forEach(it => { suena(it.t, 0); usa(it.t, 'arma'); if (it.fichas && sinPuntos(it.fichas.join(it.sep != null ? it.sep : ' ')) !== sinPuntos(it.t)) avisos.push(`${m.id} (arma): las fichas no forman «${it.t}»`); });
    else if (b.tipo === 'dictado' || b.tipo === 'habla') b.items.forEach(it => { suena(it.t, 0); usa(it.t, b.tipo); });
    else if (b.tipo === 'mision') {
      imagen(); const vistos = new Set(), P = (b.personaje || {}).voz || 0, yo = b.vozYo == null ? 1 : b.vozYo;
      const ve = id => { if (vistos.has(id)) return; vistos.add(id); const n = b.nodos[id]; if (!n) { avisos.push(`${m.id} (mision): el paso «${id}» no existe`); return; } suena(n.t, P); if (!n.es) avisos.push(`${m.id} (mision): «${n.t}» no tiene traducción`); if (!n.fin && !(n.ops || []).some(o => !o.no)) avisos.push(`${m.id} (mision): de «${id}» no se puede salir`); if (n.fin && !n.cierre) avisos.push(`${m.id} (mision): al final «${id}» le falta cierre`); (n.ops || []).forEach(o => { if (o.no) return; suena(o.t, yo); usa(o.t, 'mision'); ve(o.a); }); };
      ve(b.inicio); Object.keys(b.nodos).forEach(id => { if (!vistos.has(id)) avisos.push(`${m.id} (mision): a «${id}» no se llega nunca`); });
    } else if (b.tipo === 'vocab') (b.items || []).forEach(it => suena(it[3] || plano(it[0]), 'todas'));
    sueltas.push(JSON.stringify(b).replace(/\\"/g, '"'));
  });
  sueltas.push(JSON.stringify(m.jefe || []).replace(/\\"/g, '"'));
  // teoría y postales (lectura) de la app
  ((m.teoria || {}).formas || []).forEach(f => { suena(f.t, 0); usa(f.t, 'teoría'); });
  (m.postales || []).forEach(p => {
    if (!['jpg', 'webp', 'png'].some(e => fs.existsSync(path.join(dir, '..', 'imagenes', p.img + '.' + e)))) avisos.push(`${m.id} (postal): no está la imagen imagenes/${p.img}.jpg`);
    const g = new Set((p.glos || []).flatMap(x => trozos(x[0])).concat(trozos(`the a an it's i i'm you my your is are has in on at of by from this and friend ${(G.modulos.flatMap(x => x.postales || []).map(x => x.de).join(' '))}`), p.t.flatMap(f => trozos((f.t.match(/(?<=\w )[A-Z][a-z]+/g) || []).join(' ')))));   // palabras de apoyo y nombres propios
    p.t.forEach(f => { suena(f.t, p.voz || 0); const s = trozos(f.t).filter(x => !sabidas.has(x) && !g.has(x)); if (s.length) avisos.push(`${m.id} (postal «${p.n}»): sin enseñar ni en el glosario: ${s.join(', ')}`); });
    [p.dato, p.palabra].forEach(d => { if (!d || !d.t || !d.es || !d.mas) avisos.push(`${m.id} (postal «${p.n}»): le falta el dato del lugar o la palabra con historia`); else { suena(d.t, p.voz || 0); if (d.n) suena(d.n, p.voz || 0); } });
    g.forEach(x => sabidas.add(x));
  });
  // los <span class="say"> de cualquier texto
  sueltas.forEach(h => { for (const x of h.matchAll(/<span class="say"([^>]*)>([\s\S]*?)<\/span>/g)) { const d = /data-say="([^"]*)"/.exec(x[1]), l = /lang="/.test(x[1]); if (!l) suena(d ? d[1] : plano(x[2]), 0); } });
});
// las preguntas del jefe final de cada guía
(G.guias || []).forEach(g => { actual = 'jefe-' + g.id; const v = []; (g.preg || []).forEach(x => { if (x.t) suena(x.t, x.voz || 0); if (!x.por || !x.m || !g.temas.some(t => t.m === x.m)) v.push(x.q || x.es); if (x.ops && new Set(x.ops).size !== 3) v.push(x.q); }); if (v.length) avisos.push(`${g.id} (jefe): les falta explicación, tema u opciones: ${v.join(' · ')}`); g.temas.forEach(t => { if (!G.modulos.some(m => m.id === t.m)) avisos.push(`${g.id}: no existe el tema ${t.m}`); }); });
console.log(JSON.stringify({ textos: [...textos.entries()].map(([k, v]) => ({ k, t: v.t, voces: v.voces, m: v.m })), avisos, resumen, pares }));
