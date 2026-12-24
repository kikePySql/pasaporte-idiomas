/* Molde de los temas de A1 (n5…n9): GUIA.tema({...}) arma los nueve pasos de siempre a partir de datos cortos.
   id, t: título · c: [cierre de cada parte] · est: [img, nombre, t, es, voz] por parte · formas: [molde, explicación, t, es] · ojo
   postal: { img, n, de, voz, t: [[en, es]], glos: [[en, es]], preg: [[pregunta, correcta, otra, otra]] }
   pal: [id, t, suena, es, dibujo] (máximo 8) · con: palabras de apoyo · esc: [título, [ids], pedidos [t, es, id], imagen de 2 × 2] · fr: [título, [ids]]
   tab: [título, [[dibujo, t, es]], voz] · molde: [subtítulo, html] · oido: [título, ayuda, [[a, es, dibujo, b, es, dibujo]]]
   arma: [título, [[es, t, ficha que sobra, pista, alt]]] · dic y habla: [t, es, alt]
   mis: { t, img, alt, n, e, voz, meta, ini, nodos: { id: [t, es, [[t, es, destino] o [t, es, null, por qué no]]] o final: [t, es, 'fin', cierre] } } */
GUIA.a1 = [];
// Lo curioso de cada postal (zx-datos-a0.js y nz-datos-a1.js): se pega a la postal que ya existe, por tema y número
GUIA.curiosidades = L => Object.entries(L).forEach(([k, [t, es, mas, pal, pes, pt, ptes, pmas]]) => {
  const [m, i] = k.split('-'), p = (GUIA.modulos.find(x => x.id === m) || { postales: [] }).postales[i];
  if (!p) throw new Error('curiosidades: no existe la postal ' + k);
  p.dato = { t, es, mas }; p.palabra = { n: pal, sig: pes, t: pt, es: ptes, mas: pmas };
});
GUIA.tema = o => {
  const f = ([t, es, alt]) => Object.assign({ t, es }, alt ? { alt: [].concat(alt) } : {}), fichas = t => t.replace(/[.,!?]/g, '').split(' '), DOS = [[26, 26], [74, 26], [26, 74], [74, 74]];
  const nodos = {}; Object.entries(o.mis.nodos).forEach(([k, [t, es, ops, cierre]]) => { nodos[k] = ops === 'fin' ? { t, es, fin: k, cierre } : { t, es, ops: ops.map(([a, b, va, no]) => (va ? { t: a, es: b, a: va } : { t: a, es: b, no })) }; });
  GUIA.modulos.push({
    id: o.id, titulo: o.t, mision: true,
    ratos: [['oir', 'Oír', 6, [0, 1, 2, 3]], ['practicar', 'Practicar', 6, [4, 5, 6]], ['hablar', 'Hablar', 5, [7, 8]]].map(([id, n, min, pasos], i) => ({ id, n, min, pasos, cierre: o.c[i] })),
    estampas: o.est.map(([img, n, t, es, voz]) => ({ img, n, t, es, voz: voz || 0 })),
    teoria: { formas: o.formas.map(([a, e, t, es]) => ({ f: a, e, t, es })), ojo: o.ojo },
    postales: [Object.assign({}, o.postal, { t: o.postal.t.map(([t, es]) => ({ t, es })), preg: o.postal.preg.map(([q, ...ops]) => ({ q, ops })) })],
    palabras: o.pal.map(([id, t, suena, es, img]) => ({ id, t, suena, es, img })), conocidas: o.con || [],
    bloques: [
      '<h2>Mira y escucha</h2>', Object.assign({ tipo: 'escena', titulo: o.esc[0], puntos: o.esc[1].map((p, i) => (o.esc[3] ? { p, x: DOS[i][0], y: DOS[i][1], r: 42 } : { p })), pedidos: o.esc[2].map(([t, es, p]) => ({ t, es, p })) }, o.esc[3] ? { img: o.esc[3], alt: o.esc[0] } : {}),
      '<h2>Frases que vas a usar</h2>', { tipo: 'frases', titulo: o.fr[0], items: o.fr[1] },
      '<h2>Más palabras</h2>', { tipo: 'tablero', titulo: o.tab[0], rondas: 8, min: 8, voz: o.tab[2] || 0, items: o.tab[1].map(([v, t, es]) => ({ v, t, es })) },
      `<h2>Descubre el molde</h2>${o.molde}`,
      '<h2>Afina el oído</h2>', { tipo: 'radar', titulo: o.oido[0], rondas: 6, ayuda: `<p>${o.oido[1]}</p>`, pares: o.oido[2].map(([a, b, c, d, e, g]) => [{ t: a, es: b, img: c }, { t: d, es: e, img: g }]) },
      '<h2>Arma la frase</h2>', { tipo: 'arma', titulo: o.arma[0], items: o.arma[1].map(([es, t, sobra, pista, alt]) => Object.assign({ es, t, fichas: fichas(t), extra: [].concat(sobra) }, pista ? { pista: 'Casi. ' + pista } : {}, alt ? { alt: [].concat(alt) } : {})) },
      '<h2>Escribe lo que oyes</h2>', { tipo: 'dictado', titulo: 'Cuatro frases', items: o.dic.map(f) },
      '<h2>Ahora dilo tú</h2>', { tipo: 'habla', titulo: 'Tres frases en voz alta', items: o.habla.map(f) },
      '<h2>La conversación</h2>', { tipo: 'mision', titulo: o.mis.t, img: o.mis.img, alt: o.mis.alt, personaje: { n: o.mis.n, e: o.mis.e, voz: o.mis.voz }, vozYo: o.mis.yo || 0, meta: o.mis.meta, inicio: o.mis.ini, nodos }]
  });
};
/* el molde de «descubre»: tres ejemplos que se oyen, la pregunta, la respuesta tapada y las palabras sueltas */
GUIA.descubre = (q, ej, formula, porque, mas) => `<p>${q}</p>${ej.map(t => `<p><span class="say id-grande">${t}</span></p>`).join('')}<details><summary>Ya lo pensé, muéstrame</summary><div class="formula">${formula}</div><p>${porque}</p></details>${mas ? `<h3>Para tener a la mano</h3>${mas.map(l => `<p>${l.map(([t, es]) => `<span class="say">${t}</span> ${es}`).join(' · ')}</p>`).join('')}` : ''}`;
