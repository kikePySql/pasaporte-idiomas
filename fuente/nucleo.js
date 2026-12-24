/* App de inglés: una biblioteca de guías, como la app de matemáticas. construir.py mete aquí dentro los juegos (motor/idioma.js).
   Cada guía es un lugar con varios temas y un jefe final (contenido/…/zz-guias.js); cada tema es un módulo del contenido (m01.js, s01.js…).
   Todo el avance vive en este navegador, con la misma clave de la primera versión de la app. */
(function () {
  const C = window.CURSO, G = window.GUIA, $ = (s, r) => (r || document).querySelector(s), vista = $('#vista');
  const el = (tag, attrs, ...hijos) => {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    hijos.flat().forEach(h => { if (h != null) e.append(h.nodeType ? h : document.createTextNode(h)); });
    return e;
  };
  // dibujos de línea propios: heredan el color del texto, así nada se sale de la paleta (los emojis traen el suyo)
  const TRAZO = {
    ruta: '<circle cx="5" cy="18" r="2.300"/><circle cx="19" cy="6" r="2.300"/><path d="M7.500 17.200C14 16 10 8 16.500 6.600" stroke-dasharray="2.600 2.600"/>',
    album: '<rect x="4" y="3.500" width="16" height="17" rx="2.500"/><path d="M8.300 3.500v17"/><circle cx="14.300" cy="12" r="2.800"/>',
    repaso: '<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.800 3.800v4.300h-4.300"/>',
    ajustes: '<path d="M4 7h9M18.500 7H20M4 17h1.500M11 17h9"/><circle cx="15.700" cy="7" r="2.600"/><circle cx="8.300" cy="17" r="2.600"/>',
    oir: '<path d="M4.500 15v-3a7.500 7.500 0 0 1 15 0v3"/><rect x="3.500" y="13.500" width="4" height="6" rx="1.800"/><rect x="16.500" y="13.500" width="4" height="6" rx="1.800"/>',
    practicar: '<path d="M4.500 19.500l1-4L16 5l3 3L8.500 18.500z"/><path d="M13.800 7.200l3 3"/>',
    hablar: '<rect x="9" y="3.500" width="6" height="10.500" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v2.800"/>',
    libro: '<path d="M12 6.5C9.5 4.8 6.5 4.5 3.5 5v13c3-.5 6-.2 8.5 1.5 2.5-1.7 5.5-2 8.5-1.5V5c-3-.5-6-.2-8.5 1.5zM12 6.5v13"/>',
    postal: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
    atras: '<path d="M15 5l-7 7 7 7"/>', sig: '<path d="M9 5l7 7-7 7"/>', baja: '<path d="M12 4v11m-5-5l5 5 5-5M5 20h14"/>', perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    comparte: '<path d="M8.4 10.8l7.2-4M8.4 13.2l7.2 4"/><circle cx="6" cy="12" r="2.7"/><circle cx="18" cy="5.5" r="2.7"/><circle cx="18" cy="18.5" r="2.7"/>',
    ya: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', candado: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'
  };
  const AVION = 'M21 16v-2l-8-5V3.500C13 2.670 12.330 2 11.500 2S10 2.670 10 3.500V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z';   // «flight», Material Icons (Apache 2.0)
  const icono = n => el('span', { class: 'ic', 'aria-hidden': 'true', html: `<svg viewBox="0 0 24 24">${n === 'avion' ? `<path d="${AVION}" class="lleno"/>` : TRAZO[n]}</svg>` });
  // la ruta del vuelo: el avión avanza con cada rato terminado
  function vuelo(hechos, total, destino, origen) {
    const A = [26, 112], B = [314, 46], K = [150, -14], q = u => [0, 1].map(i => (1 - u) ** 2 * A[i] + 2 * u * (1 - u) * K[i] + u * u * B[i]);
    const u = total ? hechos / total : 0, [x, y] = q(u), [x2, y2] = q(Math.min(1, u + 0.01)), [x1, y1] = q(Math.max(0, u - 0.01)), g = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90;
    const tira = (a, b) => Array.from({ length: 41 }, (_, i) => q(a + (b - a) * i / 40).map(v => v.toFixed(1)).join(' ')).join('L'), est = Array.from({ length: 34 }, (_, i) => [(i * 97) % 340, (i * 53) % 78, i % 5 ? 0.7 : 1.2]);
    return `<svg viewBox="0 0 340 150" class="vuelo" role="img" aria-label="Vas en el ${Math.round(u * 100)} % del viaje a ${destino}"><g fill="var(--suave)">${est.map(([a, b, r], i) => `<circle cx="${a}" cy="${b}" r="${r > 1 ? 1.4 : 0.9}" class="tt" style="animation-delay:-${((i * 0.7) % 5).toFixed(1)}s"/>`).join('')}</g>
      <g class="nube n1"><path d="M60 52h44a9 9 0 0 0-3-17 14 14 0 0 0-26-4 11 11 0 0 0-15 21z"/></g><g class="nube n2"><path d="M210 96h34a7 7 0 0 0-2-13 11 11 0 0 0-20-3 9 9 0 0 0-12 16z"/></g>
      <path d="M-5 150C70 130 250 130 345 150" fill="none" stroke="var(--borde2)"/><path d="M${tira(u, 1)}" class="falta"/>${u ? `<path d="M${tira(0, u)}" class="hecho"/>` : ''}
      ${Array.from({ length: total / 3 - 1 }, (_, i) => q((i + 1) * 3 / total)).map(([a, b], i) => `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="2.200" fill="${(i + 1) * 3 / total <= u + 1e-9 ? 'var(--oro)' : 'var(--borde2)'}"/>`).join('')}
      <circle cx="${A[0]}" cy="${A[1]}" r="4.500" fill="var(--oro)"/><circle cx="${B[0]}" cy="${B[1]}" r="4.5" class="late"/><circle cx="${B[0]}" cy="${B[1]}" r="4.500" fill="var(--fondo)" stroke="var(--oro)" stroke-width="2"/><text x="16" y="131">${origen}</text><text x="324" y="70" text-anchor="end">${destino}</text>
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)})"><g class="flota"><path d="M-2 14L-1 44M2 14L1 44" class="estela"/><path transform="scale(1.35) translate(-11.5 -12)" d="${AVION}" fill="#fff"/><circle cx="-12.5" cy="4.5" r="1.8" fill="var(--rojo)" class="luz"/><circle cx="12.5" cy="4.5" r="1.8" fill="var(--verde)" class="luz l2"/></g></g></svg>`;
  }

  /* ——— ajustes: valen para toda la app y se guardan aparte del avance ——— */
  const AJ = { son: true, vib: true, vol: 1, vel: 1, voz: 0, letra: 1, mov: 'todas', trad: false, tec: false, tope: 20 };
  try { Object.assign(AJ, JSON.parse(localStorage.getItem('app-idiomas-ajustes') || '{}')); } catch (e) {}
  function aplica(soloVer) {
    const d = document.documentElement; d.dataset.mov = AJ.mov; d.style.setProperty('--letra', AJ.letra);
    if (!soloVer) try { localStorage.setItem('app-idiomas-ajustes', JSON.stringify(AJ)); } catch (e) {}
  }
  aplica(true);

  const enMarco = (() => { try { return window.top !== window; } catch (e) { return true; } })();   // vista previa: sin instalar ni compartir
  const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const esIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const CLAVE = 'app-idiomas-' + C.codigo + '-v1';
  const baraja = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ——— avance (vive en este navegador) ——— */
  let E = { q: {}, w: {}, rec: {}, xp: 0, ratos: {}, aj: {}, dias: {} };
  try { const g = JSON.parse(localStorage.getItem(CLAVE) || 'null'); if (g) E = Object.assign(E, g); } catch (e) {}
  if (E.aj && E.aj.son === false) { AJ.son = false; delete E.aj.son; aplica(); }   // el ajuste de antes
  const guardaSolo = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) {} };
  const guarda = guardaSolo;
  const actividad = () => { E.dias[new Date().toLocaleDateString('en-CA')] = 1; };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});   // pide que el sistema no borre el avance

  G.modulos.forEach(m => m.bloques.forEach((b, k) => { if (b && typeof b === 'object' && !b.id) b.id = `${m.id}-w${k}`; }));

  /* ——— lo que los juegos esperan del motor ——— */
  const VOZ = Object.assign({ lang: 'en-US', rate: 0.9, lento: 0.6 }, G.voz || {}), BANCO = window.GUIA_AUDIO || {}, BLOQUES_EXTRA = {};
  const FRASES = G.frases || ['¡Muy bien!'], frase = () => FRASES[Math.floor(Math.random() * FRASES.length)];
  let actx = null, pista = null, despierto = 0, dormir = 0, turno = 0, trasAudio = null;
  /* El altavoz (sobre todo con audífonos Bluetooth) se apaga cuando no suena nada y se come el comienzo del siguiente audio.
     Por eso se le manda una señal inaudible mientras se estudia, se espera a que despierte y los audios se bajan antes. */
  const DESPIERTA = 420;
  function despierta() {   // devuelve cuántos ms faltan para que el sonido salga completo
    try {
      if (!actx) {
        actx = new (window.AudioContext || window.webkitAudioContext)();
        const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 25; g.gain.value = 0.0006; o.connect(g); g.connect(actx.destination); o.start();
      }
      if (actx.state !== 'running') { despierto = 0; actx.resume(); }
    } catch (e) { return 0; }
    if (!despierto) despierto = Date.now();
    clearTimeout(dormir); dormir = setTimeout(() => { despierto = 0; if (actx) actx.suspend(); }, 30000);
    return Math.max(0, DESPIERTA - (Date.now() - despierto));
  }
  document.addEventListener('pointerdown', despierta, { passive: true });
  const MEM = {}, PAQ = window.GUIA_PAQ || {}, CAJAS = {};   // los audios vienen juntos por misión: un archivo por misión y no mil sueltos
  const caja = p => CAJAS[p] || (CAJAS[p] = fetch(`audio/${C.codigo}/${p}.mp3`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(() => { delete CAJAS[p]; return null; }));
  const baja = f => MEM[f] || (MEM[f] = caja(PAQ[f][0]).then(b => { if (!b) { delete MEM[f]; return null; } return URL.createObjectURL(new Blob([b.slice(PAQ[f][1], PAQ[f][1] + PAQ[f][2])], { type: 'audio/mpeg' })); }));
  async function prepara(m) {   // baja de una vez todo lo que suena en la misión
    const f = new Set(), ve = x => {
      if (typeof x === 'string') { Object.values(BANCO[claveAudio(x)] || {}).forEach(v => f.add(v)); for (const s of x.matchAll(/class="say[^>]*>([^<]+)</g)) ve(s[1]); }
      else if (x && typeof x === 'object') Object.values(x).forEach(ve);
    };
    ve(m); for (const x of f) await baja(x);
  }
  const vibra = ms => { if (AJ.vib && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} };
  function sonido(tipo) {
    if (!AJ.son) return;
    try {
      despierta();
      ({ ok: [660, 880], mal: [240, 200], golpe: [300], hoja: [190] }[tipo] || [523, 659, 784]).forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.26);
      });
    } catch (e) {}
  }
  const claveAudio = t => String(t).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
  function calla() { turno++; trasAudio = null; if (pista) pista.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  function di(texto, lang, lento, voz) {
    if (!texto) return false;
    calla();
    const tomas = (!lang || lang === VOZ.lang) && BANCO[claveAudio(texto)];
    if (tomas) {
      const n = Object.keys(tomas), q = voz == null ? AJ.voz : voz, v = tomas[q] || tomas[n[q % n.length]];
      const mio = turno, falta = despierta();
      if (!pista) { pista = new Audio(); pista.addEventListener('ended', () => { const f = trasAudio; trasAudio = null; if (f) f(); }); }
      Promise.all([baja(v), new Promise(k => setTimeout(k, falta))]).then(([u]) => {
        if (mio !== turno) return;   // ya se pidió otro
        if (!u) { aviso('No se pudo bajar el audio. Revisa tu internet.'); return; }
        pista.dataset.f = v; pista.src = u; pista.defaultPlaybackRate = pista.playbackRate = (lento ? 0.68 : 1) * AJ.vel; pista.volume = AJ.vol;
        const p = pista.play(); if (p && p.catch) p.catch(() => {});
      });
      return true;
    }
    if (!('speechSynthesis' in window)) return false;
    const u = new SpeechSynthesisUtterance(texto); u.lang = lang || VOZ.lang; u.rate = lento ? VOZ.lento : VOZ.rate;
    const s = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').toLowerCase().startsWith(u.lang.toLowerCase())); if (s) u.voice = s;
    speechSynthesis.speak(u); return true;
  }
  let ultimoSay = { el: null, t: 0 };
  document.addEventListener('click', ev => {
    const s = ev.target.closest && ev.target.closest('.say'); if (!s) return;
    const ahora = Date.now(), lento = ultimoSay.el === s && ahora - ultimoSay.t < 4000;
    ultimoSay = lento ? { el: null, t: 0 } : { el: s, t: ahora };
    di(s.dataset.say || s.textContent.trim(), s.getAttribute('lang'), lento);
  });
  let avisoT = 0;
  function aviso(t) { const a = $('#aviso'); a.textContent = t; a.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => { a.hidden = true; }, 2200); }
  const celebra = (tam, titulo) => { sonido('logro'); aviso(titulo); };
  const cabWidget = (sprite, tipo, titulo, instr) => [titulo ? el('h3', { class: 'tit', html: titulo }) : null, instr ? el('p', { class: 'instr', html: instr }) : null];
  function completa(b) { const nuevo = !E.w[b.id]; E.w[b.id] = Date.now(); actividad(); guarda(); if (nuevo) { sonido('logro'); vibra(20); } document.dispatchEvent(new Event('paso-hecho')); }
  function registraRecord(id, v, menor) { const ant = E.rec[id], nuevo = ant == null || (menor ? v < ant : v > ant); if (nuevo) { E.rec[id] = v; guarda(); } return { nuevo: nuevo && ant != null }; }

/*@@JUEGOS@@*/

  /* ——— guías, temas y partes ———
     Una guía (GUIA.guias) junta temas de un mismo lugar; un tema es un módulo con sus tres partes (ratos). El avance usa las mismas claves de siempre
     (E.w por juego, E.ratos por parte, E.post por postal), así que lo que alguien ya llevaba sigue contando. E.jefes guarda las peleas. */
  E.post = E.post || {}; E.dato = E.dato || {}; E.jefes = E.jefes || {};
  const GS = G.guias, mision = id => G.modulos.find(m => m.id === id), guiaDe = id => GS.find(g => g.temas.some(t => t.m === id)), dato = id => guiaDe(id).temas.find(t => t.m === id), num = id => { const g = guiaDe(id); return `${GS.indexOf(g) + 1}.${g.temas.findIndex(t => t.m === id) + 1}`; };
  const hecho = (m, r) => !!E.ratos[`${m}-${r}`], esJuego = b => b && typeof b === 'object';
  const pasosDe = m => { const p = []; m.bloques.forEach(b => { if (typeof b === 'string' && /^\s*<h2>/.test(b)) p.push([b]); else if (p.length) p[p.length - 1].push(b); }); return p; };
  const juegosDe = (m, r) => { const t = pasosDe(m); return m.ratos[r].pasos.flatMap(i => t[i]).filter(esJuego); };
  const avParte = (m, r) => { if (hecho(m.id, r)) return 1; const j = juegosDe(m, r); return j.length ? j.filter(b => E.w[b.id]).length / j.length : 0; };
  const avTema = m => m.ratos.reduce((s, x, r) => s + avParte(m, r), 0) / m.ratos.length, vencido = g => !!(E.jefes[g.id] || {}).ok;
  const avGuia = g => (g.temas.reduce((s, t) => s + avTema(mision(t.m)), 0) + (vencido(g) ? 1 : 0)) / (g.temas.length + 1);
  const aprendidas = () => new Set(Object.keys(E.id.c).map(k => k.split('|')[0])).size;
  const sigueEn = () => { const u = (E.ultimo && mision(E.ultimo)) || G.modulos.filter(m => avTema(m) > 0).pop(); if (u && avTema(u) < 1) return { m: u }; const desde = u ? G.modulos.indexOf(u) : 0, l = G.modulos.slice(desde).concat(G.modulos.slice(0, desde)), g = u && guiaDe(u.id); if (g && !vencido(g) && g.temas.every(t => avTema(mision(t.m)) >= 1)) return { g }; const m = l.find(x => avTema(x) < 1); return m ? { m } : { g: GS.find(x => !vencido(x)) || GS[0] }; };

  /* ——— premios: una estampa por parte, una o dos postales por tema, el sello dorado cuando sus palabras aguantan una semana en la memoria y la carta del jefe ——— */
  const SEMANA = 7, firme = p => { const c = E.id.c[p.id + '|r']; return !!c && c.scheduled_days >= SEMANA; }, firmes = m => m.palabras.filter(firme).length;
  const dorado = m => (m.palabras.length ? firmes(m) === m.palabras.length : G.modulos.every(x => !x.palabras.length || dorado(x)));
  const estampas = m => (m.estampas || []).map((s, r) => Object.assign({ tiene: hecho(m.id, r), falta: `${num(m.id)}, parte ${r + 1}` }, s));
  const completaM = m => m.ratos.every((x, r) => hecho(m.id, r)), leida = p => !!E.post[p.img];
  const postales = m => (m.postales || []).map((p, k, L) => Object.assign({ k, tiene: k ? leida(L[k - 1]) : completaM(m), falta: k ? 'Llega al leer la primera' : 'Llega al terminar el tema' }, p));
  const premios = m => [...estampas(m), ...postales(m), { tiene: dorado(m) }], junta = f => G.modulos.reduce((s, m) => s + premios(m).filter(f).length, 0);
  const cuenta = () => junta(x => x.tiene) + GS.filter(vencido).length, total = () => junta(() => true) + GS.length;
  const pega = s => el('img', { src: IMGS[s.img], alt: s.n, loading: 'lazy' });
  const sello = m => el('span', { class: 'oro' + (dorado(m) ? '' : ' no'), html: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" class="diente"/><circle cx="50" cy="50" r="36" class="aro"/><path transform="translate(50 50) rotate(45) scale(1.9) translate(-11.5 -12)" d="${AVION}"/></svg>` });
  const marca = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><path d="M6 50h88M50 6v88M16 24c20 12 48 12 68 0M16 76c20-12 48-12 68 0"/><ellipse cx="50" cy="50" rx="20" ry="44"/><path class="lleno" transform="translate(50 50) rotate(45) scale(2.3) translate(-11.5 -12)" d="${AVION}"/></svg>`;

  /* ——— puntos, nivel y racha: salen del avance, no se guardan aparte ——— */
  const NIV = ['Maleta lista', 'En la fila de embarque', 'Primer vuelo', 'Aterrizaje suave', 'Mapa en la mano', 'Conversación corta', 'Pie en la ciudad', 'Mesa para dos', 'Sin subtítulos', 'Voz propia', 'Sello dorado', 'Alma viajera'];
  const puntos = () => Object.keys(E.w).length * 15 + Object.keys(E.ratos).length * 20 + Object.keys(E.post).length * 10 + GS.filter(vencido).length * 150 + (E.xp || 0), piso = i => 60 * i * (i + 1);
  const nivel = p => { let i = 0; while (i < NIV.length - 1 && p >= piso(i + 1)) i++; return { n: NIV[i], i, desde: piso(i), sig: i < NIV.length - 1 ? piso(i + 1) : null }; };
  const clave = d => d.toLocaleDateString('en-CA'), mil = n => Math.round(n).toLocaleString('es-CO');
  function racha() { const d = new Date(); d.setHours(12, 0, 0, 0); const hoy = !!E.dias[clave(d)]; if (!hoy) d.setDate(d.getDate() - 1); let n = 0; while (E.dias[clave(d)]) { n++; d.setDate(d.getDate() - 1); } return { n, hoy }; }

  /* ——— piezas que se repiten ——— */
  const barra = (v, t) => el('span', { class: 'barra', role: 'progressbar', 'aria-valuenow': Math.round(v * 100), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': t || 'Avance' }, el('i', { style: `width:${Math.round(v * 100)}%` }));
  const atras = (t, href) => el('a', { class: 'atras', href }, icono('atras'), t);
  function dialogo(clase, ...h) { const d = el('dialog', { class: 'dlg ' + clase }, ...h); d.addEventListener('click', e => e.target === d && d.close()); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); return d; }
  function fiesta() {   // estrellas y aviones que caen un momento
    if (AJ.mov === 'nada') return; const f = el('div', { class: 'fiesta', 'aria-hidden': 'true' });
    for (let i = 0; i < 26; i++) f.append(el('i', { style: `left:${(i * 37) % 100}%;animation-delay:${(i % 9) * 0.09}s;--g:${(i * 71) % 360}deg;--c:var(--${['oro', 'cian', 'verde', 'rojo'][i % 4]})`, html: i % 5 ? '★' : `<svg viewBox="0 0 24 24"><path d="${AVION}"/></svg>` }));
    ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(f); setTimeout(() => f.remove(), 3200);
  }
  const ponNombre = (listo, boton) => { const i = el('input', { type: 'text', maxlength: 24, autocomplete: 'off', placeholder: 'Tu nombre', 'aria-label': 'Tu nombre', value: E.nombre || '' }); return el('form', { class: 'nom', onsubmit: e => { e.preventDefault(); E.nombre = i.value.trim(); guarda(); listo(); } }, i, el('button', { class: 'btn prim' }, boton || 'Guardar')); };
  const coma = () => (E.nombre ? ', ' + E.nombre : '');

  /* ——— portada: por dónde vas y las guías ——— */
  const NIVELES = { a0: { n: 'A0', t: 'Desde cero', lugar: 'Nueva York', d: 'Para empezar sin saber nada: saludar, pedir, preguntar y moverte. Cada guía es un lugar de la ciudad y termina con un jefe.' }, a1: { n: 'A1', t: 'Ya te defiendes', lugar: 'Cinco ciudades', d: 'Para cuando ya terminaste el A0: hablar de tu vida, de ayer y de tus planes. Cada guía es una ciudad distinta y termina con un jefe.' } };
  const nivelDe = g => ((G.a1 || []).includes(g) ? 'a1' : 'a0');
  // el vuelo va primero a Nueva York (A0) y después a Sídney, con una parada por tema
  function mapa() {
    const av = niv => { const ms = GS.filter(g => nivelDe(g) === niv).flatMap(g => g.temas.map(t => mision(t.m))); return [ms.reduce((a, m) => a + m.ratos.filter((x, k) => hecho(m.id, k)).length, 0), ms.reduce((a, m) => a + m.ratos.length, 0)]; };
    const [h0, t0] = av('a0'), [h1, t1] = av('a1');
    return t1 && (h0 >= t0 || h1 > 0) ? vuelo(h1, t1, 'Sídney', C.destino.ciudad) : vuelo(h0, t0, C.destino.ciudad, 'Casa');
  }
  const rotulo = niv => el('span', { class: 'sello-n ' + niv }, NIVELES[niv].n);
  // los dos niveles son dos tiquetes: se toca uno y salen solo sus guías. Abre en el nivel por donde va la persona
  let nivelVisto = null;
  function niveles(actual) {
    const caja = el('section', { class: 'niveles' }), pinta = () => {
      const niv = nivelVisto || nivelDe(actual), N = NIVELES[niv];
      caja.className = 'niveles ' + niv;
      caja.replaceChildren(el('h2', {}, 'Escoge tu nivel'), el('div', { class: 'tiquetes' }, Object.entries(NIVELES).map(([k, x]) => {
        const ts = GS.filter(g => nivelDe(g) === k).flatMap(g => g.temas), ya = ts.filter(t => completaM(mision(t.m))).length;
        return el('button', { class: 'tiquete ' + k, type: 'button', 'aria-pressed': String(k === niv), onclick: () => { nivelVisto = k; pinta(); caja.querySelector('.tiquete.' + k).focus({ preventScroll: true }); } },
          el('strong', {}, x.n), el('span', {}, el('b', {}, x.t), el('small', {}, x.lugar), barra(ya / ts.length, `Avance del ${x.n}`), el('small', {}, `${ya} de ${ts.length} temas`)));
      })), el('p', { class: 'nota' }, N.d),
      el('ol', { class: 'guias' }, GS.map((g, i) => (nivelDe(g) !== niv ? null : el('li', {}, el('a', { class: 'lugar', href: `#guia-${g.id}`, 'data-lugar': g.id }, el('span', { class: 'foto' }, el('img', { src: IMGS[g.img], alt: '', loading: 'lazy' }), rotulo(niv), vencido(g) ? el('span', { class: 'superada' }, icono('ya'), 'Jefe vencido') : null),
        el('span', { class: 'lt' }, el('small', {}, `Guía ${i + 1} · ${g.lugar}`), el('b', {}, g.t), el('span', {}, g.d), barra(avGuia(g), g.t), el('small', {}, `${g.temas.length} temas · ${JEFES[g.id].n} al final`))))))));
    };
    pinta(); return caja;
  }
  function inicio() {
    const s = sigueEn(), hay = puntos() > 0, r = racha(), v = vencidas().length;
    const va = s.m ? { href: `#tema-${s.m.id}`, a: hay ? 'Seguir donde ibas' : 'Empezar', b: `${num(s.m.id)} · ${s.m.titulo}` } : { href: `#jefe-${s.g.id}`, a: vencido(s.g) ? 'Pelear otra vez' : 'Enfrentar al jefe', b: `${JEFES[s.g.id].n} · ${s.g.t}` };
    return el('div', { class: 'pag' }, el('section', { class: 'portada' },
      el('div', { class: 'port-t' }, el('h1', {}, E.nombre ? `Hola${coma()}` : 'Inglés desde cero'), el('p', {}, !hay ? 'Un viaje por seis ciudades: escuchas, hablas y conoces gente. Empiezas sin saber nada.' : r.hoy ? 'Ya estudiaste hoy. Lo que hagas de más también suma.' : 'Un rato corto hoy mantiene la racha.')),
      el('div', { class: 'mapa', html: mapa() }),
      el('a', { class: 'grande', href: va.href }, el('span', {}, el('b', {}, va.a), el('small', {}, va.b)), icono('sig')),
      hay ? el('div', { class: 'cifras' }, el('div', {}, el('b', {}, String(aprendidas())), el('small', {}, 'palabras y frases')), el('a', { href: '#pasaporte' }, el('b', {}, `${cuenta()} de ${total()}`), el('small', {}, 'en tu pasaporte')), el('div', {}, el('b', {}, String(r.n)), el('small', {}, r.n === 1 ? 'día seguido' : 'días seguidos'))) : null),
      v ? el('a', { class: 'invita', href: '#repaso' }, icono('repaso'), el('span', {}, el('b', {}, v === 1 ? 'Tienes 1 palabra por repasar' : `Tienes ${v} palabras por repasar`), el('small', {}, 'Un par de minutos, para que no se te olviden.')), icono('sig')) : null,
      niveles(s.g || guiaDe(s.m.id)));
  }

  /* ——— una guía: sus temas, su jefe y su hoja ——— */
  function guia(id) {
    const g = GS.find(x => x.id === id), i = GS.indexOf(g), q = E.jefes[g.id] || {}, j = JEFES[g.id], sig = g.temas.map(t => mision(t.m)).find(m => avTema(m) < 1) || mision(g.temas[0].m), hay = g.temas.some(t => avTema(mision(t.m)) > 0);
    const cv = el('canvas', { class: 'arena', role: 'img', 'aria-label': j.n }); setTimeout(() => cv.isConnected && ARENA(cv, j), 0);
    return el('div', { class: 'pag' }, atras('Guías', '#'), el('h1', {}, g.t), el('p', { class: 'nota' }, rotulo(nivelDe(g)), ` Guía ${i + 1} · ${g.lugar}. ${g.d}`),
      el('div', { class: 'dos' }, el('div', {},
        el('a', { class: 'abre-g', href: `#tema-${sig.id}` }, el('img', { src: IMGS[g.img], alt: '' }), el('span', { class: 'gt' }, el('b', {}, hay ? 'Seguir la guía' : 'Empezar la guía'), el('small', {}, `${num(sig.id)} · ${sig.titulo}`)), icono('sig')),
        el('ol', { class: 'temas' }, g.temas.map(t => { const m = mision(t.m), v = avTema(m); return el('li', {}, el('a', { href: `#tema-${m.id}` }, el('span', { class: 'un' }, v >= 1 ? icono('ya') : num(m.id)), el('span', { class: 'ut' }, el('b', {}, m.titulo), el('small', {}, t.que), barra(v, m.titulo)))); }))),
      el('div', {}, el('section', { class: 'caja' }, cv, el('h2', {}, `Jefe final: ${j.n}`), el('p', { class: 'nota' }, `Es ${j.r}. ` + (q.ok ? 'Ya lo venciste. Si vuelves, salen otras preguntas.' : 'Son 10 preguntas, sin reloj. Con 8 buenas lo vences. Si ya sabes esto, puedes venir directo.')), q.n && !q.ok ? el('p', { class: 'nota' }, `Tu mejor intento: ${q.mejor} %.`) : null, el('a', { class: 'btn prim', href: `#jefe-${g.id}` }, q.ok ? 'Pelear otra vez' : q.n ? 'Intentar otra vez' : 'Enfrentarlo')),
        el('section', { class: 'caja' }, el('h2', {}, 'Hoja de la guía'), el('p', { class: 'nota' }, 'Todas las palabras y las frases en una página, con su audio y su ayuda de pronunciación.'), el('a', { class: 'btn', href: `#hoja-${g.id}` }, icono('libro'), 'Ver la hoja')))));
  }

  /* ——— un tema: todo en una página. Tres partes; al completar los juegos de una, sale su estampa ——— */
  const tapa = s => el('div', { class: 'premio' + (s.tiene ? ' si' : '') }, el('div', { class: 'cromo' + (s.tiene ? '' : ' no') }, pega(s)), el('div', {}, el('b', {}, s.tiene ? s.n : 'Tu estampa de esta parte'), el('small', {}, s.tiene ? 'Ya está en tu pasaporte.' : 'Completa los juegos de arriba y te la ganas.')));
  const formas = (T, k) => el('section', { class: 'paso' }, el('h2', {}, k), T.formas.map(f => el('div', { class: 'forma' }, el('div', { class: 'f', html: f.f }), el('p', { html: f.e }), el('div', { class: 'ej' }, el('span', { class: 'say' }, f.t), el('span', { class: 'id-es' }, f.es)))));
  const ojos = T => el('section', { class: 'paso' }, el('h2', {}, 'Ojo con esto'), el('ul', { class: 'ojo' }, T.ojo.map(x => el('li', { html: x }))));
  function menu(g, act) {   // los temas de la guía: tira en el celular, columna en el computador
    const n = el('div', { class: 'menu', role: 'navigation', 'aria-label': 'Temas de la guía' }, g.temas.map(t => { const m = mision(t.m), a = el('a', { href: `#tema-${m.id}`, class: avTema(m) >= 1 ? 'ya' : '' }, el('i', {}, avTema(m) >= 1 ? '✓' : num(m.id)), el('span', {}, m.titulo)); if (m.id === act) a.setAttribute('aria-current', 'page'); return a; }), el('a', { href: `#jefe-${g.id}`, class: 'mj' + (vencido(g) ? ' ya' : '') }, el('i', {}, vencido(g) ? '✓' : '★'), el('span', {}, JEFES[g.id].n)));
    if (act === 'jefe') n.lastChild.setAttribute('aria-current', 'page');
    setTimeout(() => { const a = n.querySelector('[aria-current]'); if (a) n.scrollLeft = a.offsetLeft - 40; }, 0); return n;
  }
  const tope = g => el('header', { class: 'tope' }, el('a', { class: 'cerrar', href: `#guia-${g.id}`, 'aria-label': 'Volver a la guía' }, icono('atras')), el('b', {}, g.t), el('button', { class: 'cerrar', type: 'button', 'aria-label': 'Ajustes', onclick: () => dialogo('', el('h2', {}, 'Ajustes'), controles(true), el('button', { class: 'btn', onclick: e => e.target.closest('dialog').close() }, 'Cerrar')) }, icono('ajustes')));
  function tema(id) {
    const m = mision(id), g = guiaDe(id), i = g.temas.findIndex(t => t.m === id), t = g.temas[i], todos = pasosDe(m), hoja = el('div', { class: 'hoja-t' }), cajas = {}, premio = [], T = m.teoria; let nP = 0;
    E.ultimo = id; guardaSolo(); prepara(m);
    hoja.append(el('div', { class: 'cab' }, el('img', { src: IMGS[t.art], alt: '' }), el('div', {}, el('small', {}, `Tema ${num(id)}`), el('h1', {}, m.titulo), el('p', {}, t.que))));
    if (!i && avTema(m) < 1) hoja.append(el('div', { class: 'coo' }, PX.icono('coo_feliz', 64), el('p', {}, ...(g === GS[0] ? [`Hola${coma()}. Soy Coo, y llevo el correo. `, el('b', {}, 'Toca, escucha y repite en voz alta.'), ' Cada tema tiene tres partes: cada parte te da una estampa y el tema completo, una postal.'] : [`Llegamos${coma()}. ${g.lugar}: ${g.d} `, el('b', {}, `Al final te espera ${JEFES[g.id].n}.`)]))));
    m.ratos.forEach((x, r) => {
      const sec = el('section', { class: 'parte', id: `parte-${r + 1}` }, el('div', { class: 'parte-c' }, el('span', { class: 'np' }, icono(x.id)), el('div', {}, el('b', {}, `Parte ${r + 1}: ${x.n.toLowerCase()}`), el('small', {}, `Unos ${x.min} minutos`))));
      x.pasos.forEach(k => { const c = el('section', { class: 'paso' }); todos[k].forEach(b => { if (typeof b === 'string') c.append(...el('div', { html: b }).childNodes); else { cajas[b.id] = c; c.append(BLOQUES_EXTRA[b.tipo](b, m)); } }); sec.append(c); nP++; });
      if (T && r === 0) sec.append(formas(T, id === 'm13' ? 'Lo que ya sabes decir' : 'Cómo se arma')); if (T && r === 1) sec.append(ojos(T));
      premio[r] = tapa(estampas(m)[r]); sec.append(premio[r]); hoja.append(sec);
    });
    const fin = el('section', { class: 'cierre' }); hoja.append(fin);
    const cierra = () => {
      const p = postales(m), otro = g.temas[i + 1] && mision(g.temas[i + 1].m);
      fin.replaceChildren(p.length ? el('div', {}, el('h2', {}, completaM(m) ? 'Correo para ti' : 'Al terminar el tema'), el('div', { class: 'correo' }, p.map(x => tarjeta(m, x)))) : '',
        el('a', { class: 'grande', href: otro ? `#tema-${otro.id}` : `#jefe-${g.id}` }, el('span', {}, el('b', {}, otro ? 'Siguiente tema' : `Enfrentar a ${JEFES[g.id].n}`), el('small', {}, otro ? `${num(otro.id)} · ${otro.titulo}` : 'El jefe final de esta guía')), icono('sig')));
    };
    const marca1 = () => { Object.entries(cajas).forEach(([k, c]) => c.classList.toggle('hecho', !!E.w[k])); };
    const alHacer = () => {
      if (!hoja.isConnected) { document.removeEventListener('paso-hecho', alHacer); return; } marca1();
      m.ratos.forEach((x, r) => { if (hecho(id, r) || !juegosDe(m, r).every(b => E.w[b.id])) return;
        E.ratos[`${id}-${r}`] = Date.now(); guarda(); const s = estampas(m)[r], n = tapa(s); premio[r].replaceWith(n); premio[r] = n; const ya = completaM(m); cierra(); document.querySelector('.menu').replaceWith(menu(g, id));
        setTimeout(() => { if (!hoja.isConnected) return; const c = ya && postales(m)[0], d = dialogo('gana-d', el('div', { class: 'gana' }, pega(s)), el('small', {}, ya ? 'Última estampa del tema' : 'Estampa nueva'), el('h2', {}, s.n), el('p', {}, x.cierre), c ? el('a', { class: 'btn prim', href: `#postal-${id}-0`, onclick: () => d.close() }, `Leer la postal de ${c.de}`) : null, el('button', { class: 'btn' + (c ? '' : ' prim'), onclick: () => d.close() }, 'Seguir')); sonido('logro'); vibra([20, 60, 20]); fiesta(); }, 1100); });
    };
    document.addEventListener('paso-hecho', alHacer); marca1(); cierra();
    return el('div', { class: 'guia-v' }, tope(g), menu(g, id), hoja);
  }

  /* ——— postal: un texto corto para leer ——— */
  const tarjeta = (m, p) => (p.tiene ? el('a', { class: 'tarj' + (leida(p) ? '' : ' nueva'), href: `#postal-${m.id}-${p.k}` }, pega(p), el('span', {}, p.n, el('small', {}, leida(p) ? (E.dato[p.img] ? 'Leída' : 'Leída, y ahora trae un dato') : `De ${p.de}, sin leer`))) : el('div', { class: 'tarj no' }, pega(p), el('span', {}, icono('candado'), p.falta)));
  function postal(idM, k) {
    const m = mision(idM), p = m && postales(m)[k]; if (!p || !p.tiene) { location.hash = '#pasaporte'; return el('div'); }
    const g = guiaDe(idM); prepara(p); if (leida(p) && !E.dato[p.img]) { E.dato[p.img] = 1; guarda(); }
    const lineas = p.t.map(f => { const b = quedice(f.es); return el('div', { class: 'linea' }, el('button', { class: 'frase', type: 'button', onclick: () => di(f.t, null, false, p.voz || 0) }, f.t), b); });
    const lee = q => { lineas.forEach((l, j) => l.classList.toggle('suena', j === q)); if (q >= lineas.length) return; di(p.t[q].t, null, false, p.voz || 0); trasAudio = () => setTimeout(() => { if (caja.isConnected) lee(q + 1); }, 350); };
    const zona = el('div', { class: 'preg' }); let bien = 0;
    const acaba = () => {
      const nueva = !leida(p), otra = postales(m)[k + 1]; E.post[p.img] = Date.now(); E.dato[p.img] = 1; actividad(); guarda();
      zona.append(el('p', { class: 'estampa' }, otra && nueva ? `¡La entendiste! Te llegó otra postal: ${otra.n}.` : '¡La entendiste!'), el('div', { class: 'fila centro' }, otra ? el('a', { class: 'btn prim', href: `#postal-${m.id}-${k + 1}` }, 'Leer la otra postal') : null, el('a', { class: 'btn', href: `#pasaporte-${m.id}` }, 'Verla en el pasaporte')));
      if (nueva) { sonido('logro'); fiesta(); }
    };
    p.preg.forEach(x => {   // la correcta viene de primera en los datos; aquí se barajan
      const ops = el('div', { class: 'ops' }), ok = x.ops[0]; let lista = false;
      baraja(x.ops).forEach(o => { const b = el('button', { class: 'btn', type: 'button', onclick: () => { if (lista) return; if (o === ok) { lista = true; b.classList.add('bien'); sonido('ok'); if (++bien === p.preg.length) acaba(); } else { b.classList.add('mal'); b.disabled = true; sonido('mal'); } } }, o); ops.append(b); });
      zona.append(el('p', {}, el('b', {}, x.q)), ops);
    });
    // lo curioso: quien manda la postal cuenta algo del lugar y de dónde salió una palabra (las de despedida son de todos: habla quien pone la voz)
    const quien = p.de === 'todos' ? ['Emma', 'Leo'][p.voz] : p.de, clave = quien.toLowerCase(), pegada = IMGS['estampa-' + clave], cara = pegada || IMGS['p-' + clave];
    const cuenta = (tit, d, ...antes) => el('section', { class: 'curio' }, el('h2', {}, tit), ...antes, el('div', { class: 'dice' },
      el('button', { class: 'cara' + (pegada ? '' : ' escena'), type: 'button', 'aria-label': `Oír a ${quien}`, style: `background-image:url("${cara}")`, onclick: () => di(d.t, null, false, p.voz || 0) }),
      el('div', { class: 'globo' }, el('button', { class: 'frase', type: 'button', onclick: () => di(d.t, null, false, p.voz || 0) }, d.t), el('span', { class: 'id-es' }, d.es))), el('p', { html: d.mas }));
    const w = p.palabra, curio = [cuenta(`${quien} te cuenta del lugar`, p.dato), cuenta('Una palabra con historia', w, el('button', { class: 'palabron', type: 'button', onclick: () => di(w.n, null, false, p.voz || 0) }, w.n, el('small', {}, w.sig)))];
    const caja = el('div', { class: 'hoja-t postal' }, el('div', { class: 'vista' + (dorado(m) ? ' brilla' : '') }, pega(p)),
      el('div', { class: 'carta' }, el('div', { class: 'enc' }, el('div', {}, el('small', {}, `De ${p.de}${E.nombre ? ` para ${E.nombre}` : ''}`), el('h1', {}, p.n)), el('span', { class: 'estampilla', html: marca })), ...lineas),
      el('div', { class: 'fila' }, el('button', { class: 'btn prim', type: 'button', onclick: () => lee(0) }, 'Oír toda la postal')), ...curio,
      el('details', {}, el('summary', {}, `Palabras de esta postal (${p.glos.length})`), el('dl', { class: 'glos' }, p.glos.flatMap(([a, b]) => [el('dt', {}, a), el('dd', {}, b)]))), el('h2', {}, '¿Qué entendiste?'), zona);
    return el('div', { class: 'guia-v' }, tope(g), menu(g, idM), caja);
  }

  /* ——— jefe final: 10 preguntas del banco repartidas entre los temas; con 8 buenas cae ——— */
  const N = 10, META = 8;
  function escoge(g, vistas) {   // primero las que no salieron la vez pasada, y un tema a la vez; al menos dos para escribir y tres para oír
    const orden = baraja(g.preg).sort((a, b) => vistas.includes(g.preg.indexOf(a)) - vistas.includes(g.preg.indexOf(b))), out = [], van = t => out.filter(q => q.m === t).length;
    const toma = (l, tope) => { while (out.length < tope) { const q = l.filter(x => !out.includes(x)).sort((a, b) => van(a.m) - van(b.m))[0]; if (!q) return; out.push(q); } };
    toma(orden.filter(q => q.k === 'escribe'), 2); toma(orden.filter(q => q.k === 'oye'), 6); toma(orden, N); return baraja(out);
  }
  function jefe(id) {
    const g = GS.find(x => x.id === id), j = JEFES[id], antes = E.jefes[id] || {}, qs = escoge(g, antes.vistas || []), res = [], zona = el('div', { class: 'zona' }), cv = el('canvas', { class: 'arena', role: 'img', 'aria-label': j.n }), duelo = el('div', { class: 'duelo' }); let i = 0, pelea = null, seguir = false, guardada = false, acabo = false;
    prepara(g.preg);
    const buenas = () => res.filter(r => r.ok).length, malas = () => res.length - buenas();
    const marca1 = () => duelo.replaceChildren(el('b', {}, j.n), el('span', { class: 'vida', role: 'img', 'aria-label': `Le quedan ${Math.max(0, META - buenas())} golpes` }, Array.from({ length: META }, (_, k) => el('i', { class: k < META - buenas() ? '' : 'no' }))), el('small', {}, acabo ? `${buenas()} buenas de ${res.length}` : seguir ? 'Práctica: ya no cuenta para vencerlo' : `Pregunta ${Math.min(N, res.length + 1)} de ${N} · ${malas() ? `${malas()} ${malas() === 1 ? 'fallo' : 'fallos'} de 2 permitidos` : 'puedes fallar 2'}`));
    const punto = x => (/[.!?]$/.test(x) ? '' : '.'), solu = r => { const q = r.q, ok = q.ops ? q.ops[0] : q.t; return el('div', { class: 'solu' }, r.ok ? null : el('p', {}, r.dio == null ? 'La respuesta es ' : 'Escogiste ', r.dio == null ? el('b', {}, ok) : el('s', {}, r.dio), r.dio == null ? punto(ok) : punto(r.dio) + ' La respuesta es ', r.dio == null ? null : el('b', {}, ok), r.dio == null ? null : punto(ok)), el('p', { html: q.por }), q.t ? el('div', { class: 'fila' }, el('span', { class: 'id-grande' }, q.t), altavoz(q.t, q.voz)) : null); };
    function pregunta() {
      const q = qs[i], pie = el('div', { 'aria-live': 'polite' }); let listo = false; marca1(); calla();
      const responde = (dio, ok) => {
        if (listo) return; listo = true; const r = { q, dio, ok }; res.push(r); actividad(); nose.remove(); if (inp) { inp.disabled = true; rev.remove(); } bs.forEach(b => { b.disabled = true; if (b.textContent === q.ops[0]) b.classList.add('bien'); else if (b.textContent === dio) b.classList.add('mal'); }); marca1();
        if (ok) { sonido('ok'); vibra(15); pelea.golpe(Math.max(0, META - buenas()) / META, () => sonido('golpe')); } else { sonido('mal'); pelea.ataca(); } if (q.t && q.k !== 'oye') setTimeout(() => i < qs.length && qs[i] === q && di(q.t, null, false, q.voz), 500);
        const fin = (!seguir && (buenas() >= META || malas() > N - META)) || res.length === N, sig = boton(fin ? 'Ver el resultado' : 'Siguiente', () => { if (fin) final(); else { i++; pregunta(); } }, true);
        pie.append(el('p', { class: 'dicho ' + (ok ? 'si' : 'no') }, ok ? '¡Golpe! Está bien.' : dio == null ? 'Se responde así:' : 'Esta no. Mira por qué.'), solu(r), sig); sig.focus({ preventScroll: true });
      };
      const bs = q.ops ? baraja(q.ops).map(o => boton(o, () => responde(o, o === q.ops[0]))) : [], nose = el('button', { class: 'btn nose', type: 'button', onclick: () => responde(null, false) }, 'No sé');
      const va = () => { if (inp.value.trim()) responde(inp.value.trim(), aceptada(inp.value, q)); }, inp = q.ops ? null : campo(va), rev = q.ops ? null : boton('Responder', va, true);
      zona.replaceChildren(el('section', { class: 'paso' }, el('small', { class: 'nota' }, mision(q.m).titulo), q.k === 'oye' ? el('div', { class: 'fila' }, boton('Oír', () => di(q.t, null, false, q.voz), true), boton('Más lento', () => di(q.t, null, true, q.voz))) : null, q.txt ? el('div', { class: 'id-nota', html: q.txt }) : null, el('p', { class: 'enun' }, q.k === 'escribe' ? `Escribe en inglés: «${q.es}»` : q.q), q.ops ? el('div', { class: 'ops' }, bs) : el('div', {}, inp, el('div', { class: 'fila' }, rev)), nose, pie)); scrollTo(0, 0);
      if (q.k === 'oye' && res.length) setTimeout(() => !listo && qs[i] === q && zona.isConnected && di(q.t, null, false, q.voz), 350);
    }
    function final() {
      const paso = !seguir && buenas() >= META, a = E.jefes[id] || { n: 0, mejor: 0 }, primera = paso && !a.ok; if (!guardada) a.n++; guardada = true; a.mejor = Math.max(a.mejor, Math.round(100 * buenas() / Math.max(res.length, paso ? 1 : N))); a.ok = a.ok || paso; a.vistas = res.map(r => g.preg.indexOf(r.q)); E.jefes[id] = a; guarda(); acabo = true; marca1(); calla();
      if (paso) { pelea.gana(); sonido('logro'); fiesta(); } else pelea.pierde();
      const mal = res.filter(r => !r.ok), flojo = [...new Set(mal.map(r => r.q.m))], sigG = GS[GS.indexOf(g) + 1], c = el('canvas', { class: 'carta-j' }); RETRATO(c, j);
      zona.replaceChildren(el('section', { class: 'paso final' }, el('h1', {}, paso ? `¡Lo venciste${coma()}!` : seguir ? 'Práctica terminada' : 'Todavía no'), paso ? el('div', { class: 'jefe-c' }, c, el('b', {}, j.n)) : null, el('p', {}, paso ? `Tuviste ${buenas()} buenas de ${res.length}. ${primera ? `La carta de ${j.n} ya está en tu pasaporte.` : 'Otra victoria para tu cuenta.'}` : `Tuviste ${buenas()} buenas de ${res.length}. Se vence con ${META} de ${N}, y puedes volver las veces que quieras.`),
        el('div', { class: 'fila' }, paso ? [sigG ? el('a', { class: 'btn prim', href: `#guia-${sigG.id}` }, `Seguir con ${sigG.t}`) : null, el('a', { class: 'btn', href: '#pasaporte' }, 'Ver el pasaporte')] : [flojo.length ? el('a', { class: 'btn prim', href: `#tema-${flojo[0]}` }, `Repasar «${mision(flojo[0]).titulo}»`) : null, res.length < N ? boton('Terminar las que faltan', () => { seguir = true; acabo = false; i++; pregunta(); }) : null, boton('Intentar otra vez', () => ruta())])),
        mal.length ? el('section', { class: 'paso' }, el('h2', {}, 'Lo que fallaste, explicado'), mal.map(r => el('details', {}, el('summary', {}, r.q.k === 'escribe' ? r.q.es : r.q.q), solu(r)))) : ''); scrollTo(0, 0);
    }
    const hoja = el('div', { class: 'hoja-t' }, cv, duelo, zona); setTimeout(() => { if (cv.isConnected) { pelea = ARENA(cv, j); pregunta(); } }, 0);
    return el('div', { class: 'guia-v' }, tope(g), menu(g, 'jefe'), hoja);
  }

  /* ——— hoja de la guía: palabras, moldes y sonidos de todos sus temas ——— */
  function hojaG(id) {
    const g = GS.find(x => x.id === id); return el('div', { class: 'guia-v' }, tope(g), menu(g), el('div', { class: 'hoja-t teoria' }, el('h1', {}, 'Hoja de la guía'), el('p', { class: 'nota' }, 'Toca una frase para oírla; otra vez, más lento. La sílaba en mayúsculas va más fuerte. Lo que va entre comillas es una ayuda aproximada: si suena distinto, hazle caso al audio.'),
      g.temas.map(t => { const m = mision(t.m), T = m.teoria; return el('details', { class: 'paso', open: '' }, el('summary', {}, el('h2', {}, `${num(m.id)} ${m.titulo}`)),
        m.palabras.length ? el('div', { class: 'lista-t' }, m.palabras.map(p => el('div', {}, el('span', { class: 'say' }, p.t), el('span', { class: 'id-es' }, p.es), p.suena ? el('span', { class: 'pron' }, `«${p.suena}»`) : null))) : null,
        T.formas.map(f => el('div', { class: 'forma' }, el('div', { class: 'f', html: f.f }), el('div', { class: 'ej' }, el('span', { class: 'say' }, f.t), el('span', { class: 'id-es' }, f.es)))),
        m.bloques.filter(b => b && (b.tipo === 'tablero' || b.tipo === 'letreros')).map(b => el('div', {}, el('h3', {}, b.titulo), el('div', { class: 'id-teclas' }, b.items.map(x => el('button', { class: 'id-tec' + (String(x.v).length > 5 ? ' larga' : ''), type: 'button', onclick: () => di(x.t, null, false, b.voz) }, x.c && x.c[0] === '#' ? el('i', { style: 'background:' + x.c }) : null, x.v, el('small', {}, x.es || (x.t === x.v ? '' : x.t))))))),
        el('ul', { class: 'ojo' }, T.ojo.map(x => el('li', { html: x })))); })));
  }

  /* ——— pasaporte: todo a la vista, por guía ——— */
  function pasaporte(cual) {
    const oye = el('div', { class: 'oye-e', role: 'status', hidden: '' }), dice = (a, b) => { oye.hidden = false; oye.replaceChildren(el('b', {}, a), el('span', {}, b)); clearTimeout(oye._t); oye._t = setTimeout(() => { oye.hidden = true; }, 4200); };
    const limpio = (E.nombre || 'viajero').normalize('NFD').replace(/[^A-Za-z ]/g, '').trim().toUpperCase().replace(/ +/g, '<') || 'VIAJERO', caja = el('div', { class: 'pag pasap' }, el('h1', {}, 'Tu pasaporte'),
      el('section', { class: 'libreta' }, el('div', { class: 'emblema', html: marca }), el('div', {}, el('small', {}, 'Nombre'), el('b', {}, E.nombre || 'Sin nombre todavía'), el('small', {}, 'Destino'), el('b', {}, C.destino.ciudad), el('small', {}, 'Colección'), el('b', {}, `${cuenta()} de ${total()}`)), el('code', { 'aria-hidden': 'true' }, `P<EN<<${limpio}`.padEnd(30, '<').slice(0, 30) + '\n' + `A0${C.destino.codigo}${String(cuenta()).padStart(3, '0')}`.padEnd(30, '<'))),
      el('p', { class: 'nota' }, 'Cada parte que terminas te da una estampa; cada tema, una postal; cada jefe, su carta. El sello dorado sale cuando las palabras del tema te duran una semana en la memoria.'));
    GS.forEach((g, i) => {
      const niv = nivelDe(g); if (!i || nivelDe(GS[i - 1]) !== niv) caja.append(el('h2', { class: 'corte ' + niv }, rotulo(niv), ` ${NIVELES[niv].t}`, el('small', {}, NIVELES[niv].lugar)));
      const c = el('canvas', { class: 'carta-j' }); RETRATO(c, JEFES[g.id]);
      caja.append(el('section', { class: 'papel', id: 'pas-' + g.id }, el('h2', {}, g.t, el('small', {}, g.lugar)), g.temas.map(t => { const m = mision(t.m); return el('div', { class: 'fila-p', id: 'pas-' + m.id }, el('h3', {}, `${num(m.id)} ${m.titulo}`),
        el('div', { class: 'cromos' }, estampas(m).map(s => (s.tiene ? el('button', { class: 'cromo', type: 'button', 'aria-label': s.n, onclick: () => { di(s.t, null, false, s.voz || 0); dice(s.t, s.es); } }, pega(s)) : el('div', { class: 'cromo no', title: s.falta }, pega(s)))),
          el('button', { class: 'cromo dor' + (dorado(m) ? '' : ' no'), type: 'button', 'aria-label': 'Sello dorado', onclick: () => dice(dorado(m) ? 'Sello dorado' : 'Sello dorado: todavía no', dorado(m) ? 'Estas palabras ya son tuyas.' : m.palabras.length ? `Llevas ${firmes(m)} de ${m.palabras.length} palabras firmes. Se logran con el repaso.` : 'Sale cuando tengas los demás sellos dorados.') }, sello(m))),
        el('div', { class: 'correo' }, postales(m).map(p => tarjeta(m, p)))); }),
        el('div', { class: 'jefe-c' + (vencido(g) ? '' : ' no') }, c, el('b', {}, vencido(g) ? JEFES[g.id].n : 'Falta vencer al jefe'), el('small', {}, vencido(g) ? JEFES[g.id].r : JEFES[g.id].n))));
    });
    caja.append(oye); if (cual) setTimeout(() => { const x = $('#pas-' + cual); if (x) x.scrollIntoView({ block: 'start' }); }, 60); return caja;
  }

  /* ——— perfil, repaso y ajustes ——— */
  function perfil() {
    const p = puntos(), nv = nivel(p), r = racha(), hoy = new Date(), cal = el('div', { class: 'cal', role: 'img', 'aria-label': `${Object.keys(E.dias).length} días de estudio en total` }), ini = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate(), 12);
    ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(x => cal.append(el('small', {}, x))); ini.setDate(ini.getDate() - 28 - ((ini.getDay() + 6) % 7));
    for (let i = 0; i < 35; i++) { const d = new Date(ini); d.setDate(ini.getDate() + i); cal.append(el('span', { class: (E.dias[clave(d)] ? 'si' : '') + (clave(d) === clave(hoy) ? ' hoy' : '') + (d > hoy && clave(d) !== clave(hoy) ? ' fut' : '') }, String(d.getDate()))); }
    const v = vencidas().length;
    return el('div', { class: 'pag' }, el('h1', {}, E.nombre || 'Tu perfil'), el('section', { class: 'caja nivel' }, PX.icono('coo_feliz', 80), el('div', {}, el('small', {}, `Nivel ${nv.i + 1}`), el('b', {}, nv.n), barra(nv.sig ? (p - nv.desde) / (nv.sig - nv.desde) : 1, 'Nivel'), el('small', {}, nv.sig ? `${mil(p)} puntos · faltan ${mil(nv.sig - p)} para el siguiente` : `${mil(p)} puntos`))),
      el('section', {}, el('h2', {}, 'Días de estudio'), el('p', { class: 'nota' }, r.n ? (r.n === 1 ? 'Llevas 1 día. Mañana puede ser el segundo.' : `Llevas ${r.n} días seguidos.`) : 'Termina un juego hoy y empieza la racha.'), cal),
      el('section', {}, el('h2', {}, 'Tu memoria'), el('p', { class: 'nota' }, `Has conocido ${aprendidas()} palabras y frases. ${v ? `Hay ${v} para repasar hoy.` : 'Hoy no hay nada por repasar.'}`), el('a', { class: 'btn' + (v ? ' prim' : ''), href: '#repaso' }, icono('repaso'), 'Ir al repaso')));
  }
  const repaso = () => el('div', { class: 'pag' }, atras('Guías', '#'), el('h1', {}, 'Repaso'), BLOQUES_EXTRA.dia({ id: 'repaso', titulo: '', copia: false, instr: 'Trata de recordar <b>antes</b> de mirar. Cada palabra vuelve el día que toca.' }));
  function controles(corto) {
    const pone = (k, v) => { AJ[k] = v; aplica(); }, fila = (t, d, x) => el('div', { class: 'fila-aj' }, el('div', {}, el('b', {}, t), d ? el('small', {}, d) : null), x), ejemplo = () => di('I’d like a coffee, please.');
    const llave = (k, t, d) => { const i = el('input', { type: 'checkbox', role: 'switch', class: 'llave', 'aria-label': t, onchange: () => { pone(k, i.checked); if (k === 'vib') vibra(25); if (k === 'son') sonido('ok'); } }); i.checked = !!AJ[k]; return el('label', { class: 'fila-aj' }, el('div', {}, el('b', {}, t), d ? el('small', {}, d) : null), i); };
    const escoge1 = (k, t, d, ops, oye) => { const g = el('div', { class: 'tira', role: 'radiogroup', 'aria-label': t }, ops.map(([v, r]) => el('button', { type: 'button', role: 'radio', 'aria-checked': String(AJ[k] === v), onclick: e => { pone(k, v); [...g.children].forEach(x => x.setAttribute('aria-checked', String(x === e.currentTarget))); if (oye) ejemplo(); } }, r))); return el('div', { class: 'grupo' }, el('b', {}, t), d ? el('small', {}, d) : null, g); };
    const vol = el('input', { type: 'range', min: '0', max: '100', step: '5', 'aria-label': 'Volumen de las voces', oninput: () => pone('vol', vol.value / 100), onchange: ejemplo }); vol.value = Math.round(AJ.vol * 100);
    return el('div', {}, fila('Volumen de las voces', null, vol), escoge1('vel', 'Velocidad de las voces', null, [[0.8, 'Lenta'], [1, 'Normal'], [1.12, 'Rápida']], true), llave('trad', 'Traducción a la vista', 'Sin tocar «¿qué dice?».'), escoge1('letra', 'Tamaño de la letra', null, [[1, 'Normal'], [1.12, 'Grande'], [1.25, 'Más grande']]), llave('son', 'Sonidos de acierto y error'),
      ...(corto ? [] : [escoge1('voz', 'Voz de los ejemplos', null, [[0, 'Emma'], [1, 'Leo'], [2, 'Ruth']], true), 'vibrate' in navigator ? llave('vib', 'Vibración') : '', escoge1('mov', 'Animaciones', 'Con menos, gasta menos batería.', [['todas', 'Todas'], ['pocas', 'Pocas'], ['nada', 'Ninguna']]), llave('tec', 'Hablar con el micrófono del teclado', 'Por si el botón de hablar no te funciona.'), escoge1('tope', 'Tarjetas por repaso', null, [[10, '10'], [20, '20'], [40, '40']])]));
  }
  function ajustes() {
    let seguro = false; const borra = el('button', { class: 'btn peligro', type: 'button', onclick: () => { if (!seguro) { seguro = true; borra.textContent = 'Toca otra vez para borrar todo'; setTimeout(() => { seguro = false; borra.textContent = 'Empezar de cero'; }, 5000); return; } localStorage.removeItem(CLAVE); location.hash = ''; location.reload(); } }, 'Empezar de cero');
    return el('div', { class: 'pag' }, el('h1', {}, 'Ajustes'), el('section', {}, el('h2', {}, 'Tu nombre'), el('p', { class: 'nota' }, 'Así te saludan la app y las postales.'), ponNombre(() => aviso('Guardado.'))), el('section', {}, el('h2', {}, 'Cómo suena y cómo se ve'), controles()),
      el('section', {}, el('h2', {}, 'Copia de tu avance'), el('p', { class: 'nota' }, 'Todo se guarda solo en este equipo. Si cambias de celular o borras los datos del navegador, se pierde: saca tu código de vez en cuando.'), copiaAvance()),
      instalada() || enMarco ? null : el('section', {}, el('h2', {}, 'Instalar'), el('p', { class: 'nota' }, 'Queda con su ícono, abre en su propia ventana y funciona sin internet.'), boton('Instalar la app', instala, true)),
      enMarco ? null : el('section', {}, el('h2', {}, 'Compartir'), el('p', { class: 'nota' }, 'Envía el enlace a quien quieras. Cada persona guarda su propio avance: el tuyo no se comparte.'), boton('Compartir la app', comparte, true)),
      el('section', { class: 'pie-a' }, borra, el('p', { class: 'nota' }, 'Voces: Kokoro-82M (Apache 2.0). Repaso: ts-fsrs (MIT). Ilustraciones generadas con IA.')));
  }

  /* ——— instalar y compartir ——— */
  const UA = navigator.userAgent, esAndroid = /Android/.test(UA), enOtraApp = /; wv\)|FBAN|FBAV|Instagram|Line\//.test(UA);
  const bIns = el('button', { class: 'instalar', type: 'button', hidden: '', onclick: () => instala() }, icono('baja'), 'Instalar la app'), bCom = el('button', { class: 'compartir', type: 'button', 'aria-label': 'Compartir la app', title: 'Compartir la app', hidden: '', onclick: () => comparte() }, icono('comparte')); document.body.append(bCom, bIns);
  async function pide() { const q = window.INSTALAR; window.INSTALAR = null; try { await q.prompt(); const r = await q.userChoice; if (r.outcome === 'accepted') aviso('Instalando. En un momento la ves entre tus aplicaciones.'); } catch (e) { pasosIns(); } }
  function instala() { window.INSTALAR ? pide() : pasosIns(); }
  function pasosIns() {
    const li = (...l) => el('ol', { class: 'pasos-ins' }, l.map(t => el('li', { html: t }))), chrome = `intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end`;
    const cuerpo = esIOS ? [enOtraApp ? el('p', {}, 'Primero abre esta página en Safari. Después:') : null, li('Toca <b>Compartir</b>, el cuadro con la flecha hacia arriba.', 'Escoge <b>Agregar a inicio</b>.', 'Toca <b>Agregar</b>.'), el('p', { class: 'nota' }, 'Hazlo antes de empezar: el iPhone no pasa a la app lo que ya estudiaste en Safari. Si ya empezaste, saca tu código en Ajustes y recupéralo en la app.')]
      : esAndroid && enOtraApp ? [el('p', {}, 'La abriste dentro de otra aplicación, y desde ahí no se puede instalar. Ábrela en Chrome y toca otra vez «Instalar la app».'), el('a', { class: 'btn prim', href: chrome }, 'Abrir en Chrome')]
      : [el('p', { class: 'espera', role: 'status' }, 'El navegador todavía la está preparando. Espera aquí medio minuto: si aparece el botón, tócalo. Si no, hazlo así:'), esAndroid ? li('Abre el menú del navegador, los <b>tres puntos</b>.', 'Escoge <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.', 'Toca <b>Instalar</b>.') : li('En Chrome o Edge, busca el <b>ícono de instalar</b> al final de la barra de direcciones.', 'Toca <b>Instalar</b>.'), el('p', { class: 'nota' }, 'Si ya la instalaste, búscala entre tus aplicaciones.')];
    const d = dialogo('ins', el('h2', {}, 'Instalar la app'), ...cuerpo.filter(Boolean), el('button', { class: 'btn', onclick: () => d.close() }, 'Cerrar'));
    const lista = () => { const e = $('.espera', d); if (!e) return; e.replaceWith(el('button', { class: 'btn prim', onclick: () => { d.close(); pide(); } }, 'Instalar ahora')); d.querySelectorAll('ol').forEach(x => x.remove()); }; addEventListener('instalable', lista); d.addEventListener('close', () => removeEventListener('instalable', lista));
  }
  addEventListener('appinstalled', () => { window.INSTALADA = true; verBotones(''); aviso('¡Lista! Ábrela desde su ícono.'); });
  const ENLACE = location.origin + location.pathname.replace(/index\.html$/, ''), INVITA = 'Mira esta app para aprender inglés desde cero, viajando por seis ciudades. Es gratis.';
  async function comparte() {
    if (navigator.share && (esAndroid || esIOS)) { try { await navigator.share({ title: document.title, text: INVITA, url: ENLACE }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const c = el('input', { type: 'text', class: 'id-campo', readonly: '', value: ENLACE, 'aria-label': 'Enlace de la app', onclick: () => c.select() }), copiar = el('button', { class: 'btn', onclick: async () => { try { await navigator.clipboard.writeText(ENLACE); copiar.textContent = '¡Enlace copiado!'; } catch (e) { c.focus(); c.select(); copiar.textContent = 'Cópialo del cuadro'; } } }, 'Copiar el enlace');
    const d = dialogo('ins', el('h2', {}, 'Compartir la app'), c, el('a', { class: 'btn prim', href: 'https://wa.me/?text=' + encodeURIComponent(INVITA + ' ' + ENLACE), target: '_blank', rel: 'noopener' }, 'Enviar por WhatsApp'), copiar, el('button', { class: 'btn', onclick: () => d.close() }, 'Cerrar'));
  }
  const verBotones = v => { const dentro = ['tema', 'postal', 'jefe', 'hoja'].includes(v); bIns.hidden = enMarco || instalada() || !!window.INSTALADA || !!v; bCom.hidden = enMarco || dentro; document.body.classList.toggle('con-instalar', !bIns.hidden); };

  /* ——— navegación: #guia-g1, #tema-m01, #jefe-g1, #hoja-g1, #postal-m01-0, #pasaporte, #repaso, #perfil, #ajustes ——— */
  function ruta() {
    calla(); document.querySelectorAll('dialog[open]').forEach(d => d.close()); const [v, a, b] = location.hash.slice(1).split('-'), esG = GS.some(g => g.id === a), esM = !!mision(a);
    const hay = { guia: esG, jefe: esG, hoja: esG, tema: esM, postal: esM, pasaporte: 1, repaso: 1, perfil: 1, ajustes: 1 }[v], x = hay ? { guia, jefe, hoja: hojaG, tema, postal: i => postal(i, +b), pasaporte, repaso, perfil, ajustes }[v](a) : inicio(), dentro = hay && ['tema', 'postal', 'jefe', 'hoja'].includes(v);
    const lugar = !hay ? '' : esG ? a : esM && dentro ? guiaDe(a).id : ''; document.documentElement.dataset.lugar = lugar; document.body.classList.toggle('en-guia', !!dentro); vista.replaceChildren(x);
    document.querySelectorAll('nav a').forEach(n => { const mio = { guia: '', repaso: '' }[v]; (n.dataset.ir === (hay ? (mio != null ? mio : v) : '')) ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current'); }); verBotones(hay ? v : ''); if (!(v === 'pasaporte' && a)) scrollTo(0, 0);
  }
  addEventListener('hashchange', ruta); ruta();
  if (!E.nombre && !E.hola) { const d = dialogo('hola', PX.icono('coo_feliz', 96), el('h2', {}, '¿Cómo te llamas?'), el('p', {}, 'Soy Coo, tu paloma mensajera. Así sé a nombre de quién van las postales.'), ponNombre(() => d.close(), 'Empezar'), el('button', { class: 'luego', onclick: () => d.close() }, 'Seguir sin nombre')); d.addEventListener('close', () => { E.hola = 1; guarda(); ruta(); }); $('input', d).focus(); }
  let guardaOk = true; try { localStorage.setItem('app-idiomas-prueba', '1'); localStorage.removeItem('app-idiomas-prueba'); } catch (e) { guardaOk = false; } if (!guardaOk) aviso('Este navegador no deja guardar el avance. Ábrela en una ventana normal.');
  if ('serviceWorker' in navigator && !enMarco && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
    // lo de A1 se guarda sin afán, para que la instalación no pese el doble; con ahorro de datos solo se baja lo que se abre
    if (!(navigator.connection || {}).saveData) navigator.serviceWorker.ready.then(r => setTimeout(() => r.active.postMessage('completa'), 8000)).catch(() => {});
  }
})();
