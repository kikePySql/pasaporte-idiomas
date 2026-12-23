/* App de idiomas. construir.py mete aquí dentro los mismos juegos de las guías (scripts/guia-interactiva/idioma.js), así
   que un arreglo en un juego sirve para la app y para las guías.
   Pantallas: #/ (escoger idioma), #/en (nivel), #/en/a0 (ruta), #/en/a0/leccion/<misión>/<rato>, /repaso y /ajustes.
   Toda la app es un viaje: cada idioma es un destino (cursos.json), con su álbum y su avance aparte; el archivo del curso se carga al entrar. */
(function () {
  const CURSOS = window.CURSOS, $ = (s, r) => (r || document).querySelector(s), vista = $('#vista');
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
    ya: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', candado: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'
  };
  const AVION = 'M21 16v-2l-8-5V3.500C13 2.670 12.330 2 11.500 2S10 2.670 10 3.500V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z';   // «flight», Material Icons (Apache 2.0)
  const icono = n => el('span', { class: 'ic', 'aria-hidden': 'true', html: `<svg viewBox="0 0 24 24">${n === 'avion' ? `<path d="${AVION}" class="lleno"/>` : TRAZO[n]}</svg>` });
  // la ruta del vuelo: el avión avanza con cada rato terminado
  function vuelo(hechos, total, destino) {
    const A = [26, 112], B = [314, 46], K = [150, -14], q = u => [0, 1].map(i => (1 - u) ** 2 * A[i] + 2 * u * (1 - u) * K[i] + u * u * B[i]);
    const u = total ? hechos / total : 0, [x, y] = q(u), [x2, y2] = q(Math.min(1, u + 0.01)), [x1, y1] = q(Math.max(0, u - 0.01)), g = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90;
    const tira = (a, b) => Array.from({ length: 41 }, (_, i) => q(a + (b - a) * i / 40).map(v => v.toFixed(1)).join(' ')).join('L'), est = Array.from({ length: 34 }, (_, i) => [(i * 97) % 340, (i * 53) % 78, i % 5 ? 0.7 : 1.2]);
    return `<svg viewBox="0 0 340 150" class="vuelo" role="img" aria-label="Vas en el ${Math.round(u * 100)} % del viaje a ${destino}"><g fill="var(--suave)">${est.map(([a, b, r], i) => `<circle cx="${a}" cy="${b}" r="${r > 1 ? 1.4 : 0.9}" class="tt" style="animation-delay:-${((i * 0.7) % 5).toFixed(1)}s"/>`).join('')}</g>
      <g class="nube n1"><path d="M60 52h44a9 9 0 0 0-3-17 14 14 0 0 0-26-4 11 11 0 0 0-15 21z"/></g><g class="nube n2"><path d="M210 96h34a7 7 0 0 0-2-13 11 11 0 0 0-20-3 9 9 0 0 0-12 16z"/></g>
      <path d="M-5 150C70 130 250 130 345 150" fill="none" stroke="var(--borde2)"/><path d="M${tira(u, 1)}" class="falta"/>${u ? `<path d="M${tira(0, u)}" class="hecho"/>` : ''}
      ${Array.from({ length: total / 3 - 1 }, (_, i) => q((i + 1) * 3 / total)).map(([a, b], i) => `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="2.200" fill="${(i + 1) * 3 / total <= u + 1e-9 ? 'var(--oro)' : 'var(--borde2)'}"/>`).join('')}
      <circle cx="${A[0]}" cy="${A[1]}" r="4.500" fill="var(--oro)"/><circle cx="${B[0]}" cy="${B[1]}" r="4.5" class="late"/><circle cx="${B[0]}" cy="${B[1]}" r="4.500" fill="var(--fondo)" stroke="var(--oro)" stroke-width="2"/><text x="16" y="131">Casa</text><text x="324" y="70" text-anchor="end">${destino}</text>
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)})"><g class="flota"><path d="M-2 14L-1 44M2 14L1 44" class="estela"/><path transform="scale(1.35) translate(-11.5 -12)" d="${AVION}" fill="#fff"/><circle cx="-12.5" cy="4.5" r="1.8" fill="var(--rojo)" class="luz"/><circle cx="12.5" cy="4.5" r="1.8" fill="var(--verde)" class="luz l2"/></g></g></svg>`;
  }

  /* ——— ajustes: valen para toda la app y se guardan aparte del avance ——— */
  const AJ = { son: true, vib: true, vol: 1, vel: 1, voz: 0, letra: 1, ancho: 'normal', cielo: 'noche', mov: 'todas', trad: false, tec: false, tope: 20 };
  try { Object.assign(AJ, JSON.parse(localStorage.getItem('app-idiomas-ajustes') || '{}')); } catch (e) {}
  function aplica(soloVer) {
    const d = document.documentElement; d.dataset.cielo = AJ.cielo; d.dataset.mov = AJ.mov; d.dataset.ancho = AJ.ancho; d.style.setProperty('--letra', AJ.letra);
    if (!soloVer) try { localStorage.setItem('app-idiomas-ajustes', JSON.stringify(AJ)); } catch (e) {}
  }
  aplica(true);

  /* ——— instalar: el navegador avisa apenas abre la página, antes de escoger curso, así que se escucha desde aquí ——— */
  let instalar = null;
  const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const esIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; pintaInstalar(); });
  window.addEventListener('appinstalled', () => { instalar = null; pintaInstalar(); });
  function comoInstalar() {
    const caja = el('div', { class: 'instalar' });
    if (instalada()) caja.append(el('p', { class: 'instr' }, 'Ya está instalada y funciona sin internet.'));
    else if (instalar) caja.append(el('button', { class: 'btn prim', type: 'button', onclick: () => { const p = instalar; instalar = null; p.prompt(); p.userChoice.then(pintaInstalar, pintaInstalar); } }, 'Instalar en el celular'));
    else caja.append(el('p', { class: 'instr' }, esIOS ? 'Para instalarla en el iPhone: ábrela en Safari, toca Compartir y luego «Agregar a inicio». Hazlo antes de empezar, porque el avance de Safari no pasa a la app instalada.' : 'Para instalarla: menú ⋮ de Chrome → «Agregar a la pantalla principal».'));
    return caja;
  }
  function pintaInstalar() { document.querySelectorAll('.instalar').forEach(x => x.replaceWith(comoInstalar())); }

  /* ——— un curso abierto ——— */
  function arranca(C, G, BASE) {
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
  const caja = p => CAJAS[p] || (CAJAS[p] = fetch(`audio/${C.codigo}/${p}.bin`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(() => { delete CAJAS[p]; return null; }));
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

  /* ——— la ruta: misiones partidas en ratos ——— */
  const mision = id => G.modulos.find(m => m.id === id), hecho = (m, r) => !!E.ratos[`${m}-${r}`];
  const pasosDe = m => { const p = []; m.bloques.forEach(b => { if (typeof b === 'string' && /^\s*<h2>/.test(b)) p.push([b]); else if (p.length) p[p.length - 1].push(b); }); return p; };
  const aprendidas = () => new Set(Object.keys(E.id.c).map(k => k.split('|')[0])).size;
  const siguienteRato = () => { for (const m of G.modulos) for (let r = 0; r < m.ratos.length; r++) if (!hecho(m.id, r)) return [m, r]; return null; };

  /* ——— álbum: una estampa por rato y un sello dorado cuando las palabras de la misión aguantan una semana en la memoria ———
     Nada se guarda aparte: sale de los ratos hechos y de las fechas del repaso, así que el avance viejo ya trae sus estampas. */
  const SEMANA = 7, firme = p => { const c = E.id.c[p.id + '|r']; return !!c && c.scheduled_days >= SEMANA; };
  const firmes = m => m.palabras.filter(firme).length, dorado = m => (m.palabras.length ? firmes(m) === m.palabras.length : G.modulos.every(x => !x.palabras.length || dorado(x)));
  const estampas = m => (m.estampas || []).map((s, r) => Object.assign({ tiene: hecho(m.id, r), falta: `Termina «${m.ratos[r].n}»` }, s));
  // postales para leer: la primera sale al terminar la misión; la segunda, al leer y responder la primera; con el sello dorado brillan
  E.post = E.post || {};
  const completaM = m => m.ratos.every((x, r) => hecho(m.id, r)), leida = p => !!E.post[p.img];
  const postales = m => (m.postales || []).map((p, k, L) => Object.assign({ k, tiene: k ? leida(L[k - 1]) : completaM(m), falta: k ? 'Lee la postal de arriba' : 'Termina la misión' }, p));
  const todo = m => estampas(m).concat(postales(m));
  const cuenta = () => G.modulos.reduce((a, m) => a + todo(m).filter(s => s.tiene).length + (dorado(m) ? 1 : 0), 0);
  const total = () => G.modulos.reduce((a, m) => a + todo(m).length + 1, 0);
  const pega = s => el('img', { src: IMGS[s.img], alt: s.n, loading: 'lazy' });
  function sello(m) { return el('span', { class: 'oro' + (dorado(m) ? '' : ' no'), html: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" class="diente"/><circle cx="50" cy="50" r="36" class="aro"/><path transform="translate(50 50) rotate(45) scale(1.900) translate(-11.500 -12)" d="${AVION}"/></svg>` }); }
  const marca = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><path d="M6 50h88M50 6v88M16 24c20 12 48 12 68 0M16 76c20-12 48-12 68 0"/><ellipse cx="50" cy="50" rx="20" ry="44"/><path class="lleno" transform="translate(50 50) rotate(45) scale(2.3) translate(-11.5 -12)" d="${AVION}"/></svg>`;
  const s0 = () => G.modulos.length === G.ruta.length && G.modulos.every(completaM);   // todo el nivel terminado
  function album(cual) {
    const n = G.modulos.length, hojas = [], donde = el('span', { class: 'nhoja' });
    const hoja = (clase, ...x) => hojas.push(el('section', { class: 'pl ' + clase }, ...x));
    hoja('tapa', el('div', { class: 'emblema', html: marca }), el('b', {}, 'PASAPORTE'), el('span', {}, `${C.nombre} · ${C.destino.ciudad}`), el('button', { class: 'abre', type: 'button', onclick: () => pon(1) }, 'Abrir'));
    const limpio = () => (E.nombre || 'viajero').normalize('NFD').replace(/[^A-Za-z ]/g, '').trim().toUpperCase().replace(/ +/g, '<') || 'VIAJERO', mrz = el('code', { class: 'mrz', 'aria-hidden': 'true' });
    const pintaM = () => { mrz.textContent = `P<${C.codigo.toUpperCase()}<<${limpio()}`.padEnd(30, '<').slice(0, 30) + '\n' + `${BASE.split('/')[2].toUpperCase()}${C.destino.codigo}${String(cuenta()).padStart(3, '0')}`.padEnd(30, '<'); };
    const nom = el('input', { class: 'nombre', type: 'text', maxlength: '24', placeholder: 'Escribe tu nombre', 'aria-label': 'Tu nombre', value: E.nombre || '', autocomplete: 'off', oninput: () => { E.nombre = nom.value.trim(); guardaSolo(); pintaM(); } }); pintaM();
    const dato = (a, b) => el('div', {}, el('i', {}, a), b);
    hoja('papel datos-p', el('h2', {}, 'Datos del viajero'), el('label', {}, el('i', {}, 'Nombre'), nom), el('div', { class: 'cuadro' }, dato('Destino', C.destino.ciudad), dato('Nivel', BASE.split('/')[2].toUpperCase()), dato('Palabras', String(aprendidas())), dato('Colección', `${cuenta()} de ${total()}`)),
      C.niveles && s0() ? el('p', { class: 'visa' }, '★ Nivel Pre-A1 completo') : null, el('p', {}, 'Cada rato te da una estampa. Al terminar una misión te llega una postal para leer, y si la lees llega otra más bonita.'), mrz);
    G.modulos.forEach((m, i) => {
      const g = el('div', { class: 'hoja' }), pista1 = estampas(m).some(s => s.tiene) ? 'Toca una estampa para oírla.' : 'Aquí van las estampas de esta misión.', deta = el('div', { class: 'deta', 'aria-live': 'polite' }, el('span', {}, pista1));
      estampas(m).forEach(s => g.append(s.tiene ? el('button', { class: 'cromo', type: 'button', 'aria-label': s.n, onclick: () => { di(s.t, null, false, s.voz || 0); deta.replaceChildren(el('b', {}, s.t), el('span', {}, s.es)); } }, pega(s)) : el('div', { class: 'cromo no' }, pega(s), el('small', {}, s.falta))));
      g.append(el('button', { class: 'cromo dor' + (dorado(m) ? '' : ' no'), type: 'button', onclick: () => deta.replaceChildren(el('span', {}, dorado(m) ? 'Sello dorado: estas palabras ya son tuyas.' : !m.palabras.length ? 'Este sello sale cuando tengas los dorados de todas las demás misiones.' : `El sello dorado sale cuando las ${m.palabras.length} palabras y frases de esta misión te duren una semana en la memoria. Llevas ${firmes(m)}.`)) }, sello(m), dorado(m) || !m.palabras.length ? null : el('small', {}, `${firmes(m)} de ${m.palabras.length} firmes`)));
      hoja('papel', el('h2', {}, el('small', {}, `Escala ${i + 1}`), m.titulo), g, deta, el('i', { class: 'fol' }, String(i * 2 + 2)));
      if (m.postales) hoja('papel' + (dorado(m) ? ' brilla' : ''), el('h2', {}, el('small', {}, `Escala ${i + 1}`), 'Postales'), ...postales(m).map(p => p.tiene
        ? el('a', { class: 'tarj' + (leida(p) ? '' : ' nueva'), href: `${BASE}/postal/${m.id}/${p.k}` }, pega(p), el('span', {}, p.n, el('small', {}, leida(p) ? '✓ Leída' : `Léela: te escribió ${p.de}`)))
        : el('div', { class: 'tarj no' }, pega(p), el('span', {}, icono('candado'), p.falta))), el('i', { class: 'fol' }, String(i * 2 + 3)));
    });
    if (G.ruta.length > n) hoja('papel fin-p', el('div', { class: 'emblema', html: marca }), el('p', {}, `Quedan ${G.ruta.length - n} escalas por abrir en este viaje. Cada una trae estampas y postales de otro lugar.`));
    const paso = (t, r, d) => el('button', { class: 'btn', type: 'button', 'aria-label': r, onclick: () => pon(i + d) }, t), atras = paso('‹', 'Hoja anterior', -1), sig = paso('›', 'Hoja siguiente', 1), libro = el('div', { class: 'libro' }, hojas);
    let i = 0, x0 = null;
    const pon = (k, quieto) => {
      if (k < 0 || k >= hojas.length) return;
      if (!quieto) { sonido('hoja'); vibra(8); }
      i = k; E.hoja = k; guardaSolo(); libro.classList.toggle('quieto', !!quieto);
      hojas.forEach((h, q) => { h.style.zIndex = hojas.length - q; h.classList.toggle('pasada', q < k); h.classList.toggle('lejos', q < k - 1 || q > k + 1); h.inert = q !== k; });
      atras.disabled = !k; sig.disabled = k === hojas.length - 1; donde.textContent = k ? `Hoja ${k} de ${hojas.length - 1}` : 'Tapa';
    };
    libro.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    libro.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) pon(i + (d < 0 ? 1 : -1)); });
    const im = G.modulos.findIndex(m => m.id === cual); pon(im >= 0 ? 2 + im * 2 : Math.min(E.hoja || 0, hojas.length - 1), true);
    return el('div', { class: 'pag pasap' }, libro, el('div', { class: 'pasa' }, atras, donde, sig));
  }

  /* ——— postal: un texto corto para leer ——— */
  function postal(idM, k) {
    const m = mision(idM), p = m && postales(m)[k]; if (!p || !p.tiene) { location.hash = BASE + '/album'; return el('div'); }
    prepara(p);
    const lineas = p.t.map(f => { const b = el('button', { class: 'id-tr', type: 'button', onclick: () => b.replaceWith(el('span', { class: 'id-es' }, f.es)) }, '¿qué dice?'); return el('div', { class: 'linea' }, el('button', { class: 'frase', type: 'button', onclick: () => di(f.t, null, false, p.voz || 0) }, f.t), b); });
    const lee = q => { lineas.forEach((l, j) => l.classList.toggle('suena', j === q)); if (q >= lineas.length) return; di(p.t[q].t, null, false, p.voz || 0); trasAudio = () => setTimeout(() => { if (caja.isConnected) lee(q + 1); }, 350); };
    const zona = el('div', { class: 'preg' }); let bien = 0;
    const acaba = () => {
      const nueva = !leida(p), otra = postales(m)[k + 1]; E.post[p.img] = Date.now(); actividad(); guarda();
      zona.append(el('p', { class: 'estampa' }, otra && nueva ? `¡La entendiste! Te llegó otra postal: ${otra.n}` : '¡La entendiste!'),
        el('div', { class: 'fila centro' }, otra ? el('a', { class: 'btn prim', href: `${BASE}/postal/${m.id}/${k + 1}` }, 'Leer la otra postal') : null, el('a', { class: 'btn', href: `${BASE}/album/${m.id}` }, 'Guardar en el pasaporte')));
      if (nueva) { sonido('logro'); fiesta(); }
    };
    p.preg.forEach(x => {   // la correcta viene de primera en los datos; aquí se barajan
      const ops = el('div', { class: 'ops' }), ok = x.ops[0]; let lista = false;
      baraja(x.ops).forEach(o => { const b = el('button', { class: 'btn', type: 'button', onclick: () => { if (lista) return; if (o === ok) { lista = true; b.classList.add('bien'); sonido('ok'); if (++bien === p.preg.length) acaba(); } else { b.classList.add('mal'); b.disabled = true; sonido('mal'); } } }, o); ops.append(b); });
      zona.append(el('p', {}, el('b', {}, x.q)), ops);
    });
    const caja = el('div', { class: 'pag postal' }, el('a', { class: 'volver', href: `${BASE}/album/${m.id}` }, '‹ Pasaporte'), el('div', { class: 'vista' + (dorado(m) ? ' brilla' : '') }, pega(p)),
      el('div', { class: 'carta' }, el('div', { class: 'enc' }, el('div', {}, el('small', {}, `De ${p.de}${E.nombre ? ` para ${E.nombre}` : ''}`), el('h1', {}, p.n)), el('span', { class: 'estampilla', html: marca })), ...lineas),
      el('div', { class: 'fila' }, el('button', { class: 'btn prim', type: 'button', onclick: () => lee(0) }, '🔊 Oír toda la postal')),
      el('details', {}, el('summary', {}, `Palabras de esta postal (${p.glos.length})`), el('dl', { class: 'glos' }, p.glos.flatMap(([a, b]) => [el('dt', {}, a), el('dd', {}, b)]))), el('h2', {}, '¿Qué entendiste?'), zona);
    return caja;
  }

  /* ——— teoría: todo lo de la misión en una página, para repasar cuando se quiera ——— */
  function teoria(idM) {
    const m = mision(idM); if (!m || !m.teoria) { location.hash = BASE; return el('div'); }
    prepara(m);
    const T = m.teoria, R = m.bloques.find(b => b && b.tipo === 'radar'), molde = m.bloques.find(b => typeof b === 'string' && b.includes('<h3>')) || '';
    return el('div', { class: 'pag teoria' }, el('a', { class: 'volver', href: BASE }, '‹ Ruta'), el('h1', {}, el('small', {}, 'Teoría'), m.titulo),
      el('h2', {}, 'Cómo se escribe y cómo suena'), el('p', { class: 'instr' }, 'La sílaba en mayúsculas va más fuerte. Lo que va entre comillas es una ayuda aproximada: si suena distinto, hazle caso al audio.'),
      el('div', { class: 'lista-t' }, m.palabras.map(p => el('div', {}, el('span', { class: 'say' }, p.t), p.suena ? el('span', { class: 'pron' }, `«${p.suena}»`) : null, el('span', { class: 'id-es' }, p.es)))),
      molde ? el('div', { class: 'utiles', html: molde.slice(molde.indexOf('<h3>')).replace(/<details>[\s\S]*?<\/details>/g, '') }) : null,
      el('h2', {}, 'Cómo se arma'), (T.formas || []).map(f => el('div', { class: 'forma' }, el('div', { class: 'f', html: f.f }), el('p', { html: f.e }), el('div', { class: 'ej' }, el('span', { class: 'say' }, f.t), el('span', { class: 'id-es' }, f.es)))),
      m.bloques.filter(b => b && (b.tipo === 'tablero' || b.tipo === 'letreros')).map(b => [el('h2', {}, b.titulo), el('div', { class: 'id-teclas' }, b.items.map(x => el('button', { class: 'id-tec' + (String(x.v).length > 5 ? ' larga' : ''), type: 'button', onclick: () => di(x.t, null, false, b.voz) }, x.c && x.c[0] === '#' ? el('i', { style: 'background:' + x.c }) : null, x.v, el('small', {}, b.tipo === 'letreros' ? x.es : x.t === x.v ? x.es || '' : x.t))))]).flat(),
      R ? [el('h2', {}, 'El sonido de esta misión'), el('div', { html: R.ayuda }), el('div', { class: 'pares' }, R.pares.map(([a, b]) => el('p', {}, el('span', { class: 'say' }, a.t), ` ${a.es} · `, el('span', { class: 'say' }, b.t), ` ${b.es}`)))] : null,
      el('h2', {}, 'Ojo con esto'), el('ul', { class: 'ojo' }, T.ojo.map(x => el('li', { html: x }))), el('a', { class: 'btn prim', href: `${BASE}/leccion/${m.id}/0` }, 'Ir a la misión'));
  }
  function fiesta() {   // estrellas y aviones que caen un momento
    const f = el('div', { class: 'fiesta', 'aria-hidden': 'true' });
    for (let i = 0; i < 26; i++) f.append(el('i', { style: `left:${(i * 37) % 100}%;animation-delay:${(i % 9) * 0.09}s;--g:${(i * 71) % 360}deg;--c:var(--${['oro', 'cian', 'verde', 'rojo'][i % 4]})`, html: i % 5 ? '★' : `<svg viewBox="0 0 24 24"><path d="${AVION}"/></svg>` }));
    document.body.append(f); setTimeout(() => f.remove(), 3200);
  }

  function inicio() {
    const n = aprendidas(), v = vencidas().length, s = siguienteRato(), caja = el('div', { class: 'pag' });
    const D = C.destino, hechos = Object.keys(E.ratos).length;
    caja.append(el('div', { class: 'miga' }, el('a', { class: 'volver', href: '#/' }, '‹ Salidas'), el('a', { class: 'ficha-curso', href: '#/' + C.codigo }, `${C.nombre} · ${BASE.split('/')[2].toUpperCase()}`)), el('div', { class: 'mapa', html: vuelo(hechos, G.ruta.length * 3, D.ciudad) }));
    caja.append(el('div', { class: 'cifras' }, el('div', {}, el('b', {}, String(n)), el('small', {}, 'en tu equipaje')), el('a', { href: BASE + '/album' }, el('b', {}, `${cuenta()}/${total()}`), el('small', {}, 'en el pasaporte')), el('a', { href: BASE + '/repaso' }, el('b', {}, String(v)), el('small', {}, 'por repasar'))));
    if (s) { const [m, r] = s, i = G.modulos.indexOf(m) + 1; caja.append(el('a', { class: 'pase', href: `${BASE}/leccion/${m.id}/${r}` }, el('div', { class: 'cuerpo-p' }, el('small', {}, r || n ? 'Tu próximo vuelo' : 'Tu primer vuelo'), el('b', {}, m.titulo), el('span', { class: 'datos' }, el('span', {}, el('i', {}, 'Escala'), String(i)), el('span', {}, el('i', {}, 'Tramo'), m.ratos[r].n), el('span', {}, el('i', {}, 'Dura'), `${m.ratos[r].min} min`))), el('div', { class: 'talon' }, icono('avion'), 'Abordar'))); }
    const lista = el('ol', { class: 'ruta' }), resto = el('ol', { class: 'ruta' }), hechas = el('ol', { class: 'ruta' }), va = s ? G.modulos.indexOf(s[0]) : G.modulos.length - 1, cerca = va + 4;   // lo que falta va plegado
    G.ruta.forEach((t, i) => {
      const m = G.modulos[i];
      (i < va - 1 ? hechas : i < cerca ? lista : resto).append(el('li', { class: m ? '' : 'pronto' }, el('span', { class: 'nro' + (m && m.ratos.every((x, r) => hecho(m.id, r)) ? ' sellado' : '') }, m && m.ratos.every((x, r) => hecho(m.id, r)) ? '✓' : String(i + 1)), el('div', {}, el('div', { class: 'fila-t' }, el('b', {}, t), m && m.teoria ? el('a', { class: 'teo', href: `${BASE}/teoria/${m.id}` }, icono('libro'), 'Teoría') : null), m ? el('div', { class: 'ratos' }, m.ratos.map((x, r) => el('a', { href: `${BASE}/leccion/${m.id}/${r}`, class: hecho(m.id, r) ? 'ya' : '' }, icono(hecho(m.id, r) ? 'ya' : x.id), x.n)), postales(m).filter(p => p.tiene && !leida(p)).map(p => el('a', { class: 'correo', href: `${BASE}/postal/${m.id}/${p.k}` }, icono('postal'), `Postal de ${p.de}`))) : el('small', {}, 'Pronto'))));
    });
    caja.append(el('h2', {}, 'Itinerario'), hechas.children.length ? el('details', { class: 'toda' }, el('summary', {}, `Ver las ${hechas.children.length} escalas anteriores`), hechas) : '', lista, resto.children.length ? el('details', { class: 'toda' }, el('summary', {}, `Ver las ${resto.children.length} que siguen`), resto) : ''); return caja;
  }

  /* ——— lección: una cosa por pantalla ——— */
  function leccion(idM, r) {
    const m = mision(idM), rato = m && m.ratos[r]; if (!rato) { location.hash = BASE; return el('div'); }
    prepara(m);
    const todos = pasosDe(m), pasos = rato.pasos.map(i => todos[i]), caja = el('div', { class: 'lec' }), barra = el('div', { class: 'tramos' }, pasos.map(() => el('i'))), cuerpo = el('div', { class: 'cuerpo' }), bot = el('button', { class: 'btn prim seguir', type: 'button' });
    let i = 0;
    const listo = () => pasos[i].every(b => typeof b === 'string' || E.w[b.id]);
    const pintaBoton = () => { const ya = listo(), hay = pasos[i].some(b => typeof b !== 'string'); bot.textContent = ya ? 'Continuar' : 'Saltar por ahora'; bot.classList.toggle('prim', ya || !hay); };
    const pon = () => {
      calla(); cuerpo.innerHTML = ''; [...barra.children].forEach((x, k) => { x.className = k < i ? 'ya' : k === i ? 'act' : ''; });
      pasos[i].forEach(b => { if (typeof b === 'string') cuerpo.append(...el('div', { html: b }).childNodes); else if (BLOQUES_EXTRA[b.tipo]) cuerpo.append(BLOQUES_EXTRA[b.tipo](b, m)); });
      pintaBoton(); window.scrollTo(0, 0);
    };
    const oye = () => { if (!caja.isConnected) document.removeEventListener('paso-hecho', oye); else if (i < pasos.length) pintaBoton(); };
    document.addEventListener('paso-hecho', oye);
    bot.addEventListener('click', () => { i++; if (i < pasos.length) pon(); else fin(); });
    const fin = () => {
      calla(); E.ratos[`${m.id}-${r}`] = Date.now(); actividad(); guarda(); sonido('logro');
      const sig = m.ratos[r + 1]; caja.innerHTML = '';
      const est = estampas(m)[r], correo = !sig && postales(m).find(p => p.tiene && !leida(p)); fiesta();
      caja.append(el('div', { class: 'pag fin' }, est ? el('div', { class: 'gana' }, pega(est)) : null, est ? el('p', { class: 'estampa' }, 'Estampa nueva en tu pasaporte') : null, el('h1', {}, frase()), el('p', {}, rato.cierre || 'Terminaste este rato.'),
        correo ? el('a', { class: 'gran', href: `${BASE}/postal/${m.id}/${correo.k}` }, el('small', {}, 'Te llegó una postal'), el('b', {}, correo.n), el('span', {}, `${correo.de} te escribió · 2 min`)) : sig ? el('a', { class: 'gran', href: `${BASE}/leccion/${m.id}/${r + 1}` }, el('small', {}, 'Si te queda tiempo'), el('b', {}, sig.n), el('span', {}, `${sig.min} min`)) : el('a', { class: 'gran', href: BASE + '/repaso' }, el('small', {}, 'Para que no se te olvide'), el('b', {}, 'Repasar ahora')),
        el('div', { class: 'fila centro' }, el('a', { class: 'btn', href: `${BASE}/album/${m.id}` }, 'Ver el pasaporte'), el('a', { class: 'btn', href: BASE }, 'Hasta aquí por hoy'))));
    };
    caja.append(el('header', { class: 'tope' }, el('a', { href: BASE, class: 'cerrar', 'aria-label': 'Salir' }, '✕'), barra), cuerpo, el('footer', { class: 'pie' }, bot)); setTimeout(pon, 0);
    return caja;
  }
  const repaso = () => el('div', { class: 'pag' }, el('h1', {}, 'Repaso'), BLOQUES_EXTRA.dia({ id: 'repaso', titulo: '', copia: false, instr: 'Trata de recordar <b>antes</b> de mirar. Cada palabra vuelve el día que toca.' }));
  function ajustes() {
    const c = copiaAvance(), pone = (k, v) => { AJ[k] = v; aplica(); };
    const fila = (t, d, ...x) => el('div', { class: 'fila-aj' }, el('div', {}, el('b', {}, t), d ? el('small', {}, d) : null), ...x);
    const llave = (k, t, d) => { const i = el('input', { type: 'checkbox', role: 'switch', class: 'llave', 'aria-label': t, onchange: () => { pone(k, i.checked); if (k === 'vib') vibra(25); if (k === 'son') sonido('ok'); } }); i.checked = !!AJ[k]; return el('label', { class: 'fila-aj' }, el('div', {}, el('b', {}, t), d ? el('small', {}, d) : null), i); };
    const escoge1 = (k, t, d, ops, oye) => { const g = el('div', { class: 'tira', role: 'radiogroup', 'aria-label': t }, ops.map(([v, r]) => el('button', { type: 'button', role: 'radio', 'aria-checked': String(AJ[k] === v), onclick: e => { pone(k, v); [...g.children].forEach(x => x.setAttribute('aria-checked', String(x === e.currentTarget))); if (oye) ejemplo(); } }, r))); return el('div', { class: 'grupo' }, el('b', {}, t), d ? el('small', {}, d) : null, g); };
    const muestra = G.modulos[0].palabras.find(p => p.t.includes(' ')) || G.modulos[0].palabras[0], ejemplo = () => di(muestra.t);
    const vol = el('input', { type: 'range', min: '0', max: '100', step: '5', 'aria-label': 'Volumen de las voces', oninput: () => pone('vol', vol.value / 100), onchange: ejemplo }); vol.value = Math.round(AJ.vol * 100);
    let seguro = false; const borra = el('button', { class: 'btn peligro', type: 'button', onclick: () => { if (!seguro) { seguro = true; borra.textContent = 'Toca otra vez para borrar todo'; setTimeout(() => { seguro = false; borra.textContent = 'Empezar de cero'; }, 5000); return; } localStorage.removeItem(CLAVE); location.hash = BASE; location.reload(); } }, 'Empezar de cero');
    return el('div', { class: 'pag ajustes' }, el('h1', {}, 'Ajustes'),
      el('h2', {}, 'Sonido'), fila('Volumen de las voces', null, vol), escoge1('vel', 'Velocidad de las voces', 'El botón 🐢 siempre va más lento que esto.', [[0.8, 'Lenta'], [1, 'Normal'], [1.12, 'Rápida']], true), escoge1('voz', 'Voz de los ejemplos', null, [[0, 'Emma'], [1, 'Leo'], [2, 'Ruth']], true), llave('son', 'Sonidos de acierto y error'), llave('vib', 'Vibración'),
      el('h2', {}, 'Cómo se ve'), escoge1('letra', 'Tamaño de la letra', null, [[0.9, 'A−'], [1, 'A'], [1.12, 'A+'], [1.25, 'A++']]), escoge1('ancho', 'Ancho', 'En una tableta o un computador se nota más.', [['normal', 'Normal'], ['amplio', 'Amplio']]), escoge1('cielo', 'Color del cielo', null, [['noche', 'Noche'], ['aurora', 'Aurora'], ['atardecer', 'Atardecer'], ['violeta', 'Violeta']]), escoge1('mov', 'Animaciones', 'Con menos, gasta menos batería.', [['todas', 'Todas'], ['pocas', 'Pocas'], ['nada', 'Ninguna']]),
      el('h2', {}, 'Estudio'), llave('trad', 'Traducción a la vista', 'Sin tocar «¿qué dice?».'), llave('tec', 'Hablar con el micrófono del teclado', 'En vez del botón 🎙️.'), escoge1('tope', 'Tarjetas por repaso', null, [[10, '10'], [20, '20'], [40, '40']]),
      el('h2', {}, 'La app'), comoInstalar(), c, borra, el('p', { class: 'instr' }, 'Borra el avance de este idioma. Antes saca tu código, por si te arrepientes.'),
      el('p', { class: 'cred', html: 'Voces: Kokoro-82M (Apache 2.0). Repaso: ts-fsrs (MIT). Ilustraciones generadas con IA.' }));
  }
  function ruta() {
    calla(); const [, , , a, b, c] = location.hash.split('/'), enLec = a === 'leccion';
    document.body.classList.toggle('en-leccion', enLec);
    vista.replaceChildren(enLec ? leccion(b, +c) : a === 'repaso' ? repaso() : a === 'album' ? album(b) : a === 'teoria' ? teoria(b) : a === 'postal' ? postal(b, +c) : a === 'ajustes' ? ajustes() : inicio());
    document.querySelectorAll('nav a').forEach(x => { x.href = BASE + (x.dataset.ir ? '/' + x.dataset.ir : ''); x.classList.toggle('act', x.dataset.ir === (a || '')); });
    const v = vencidas().length, g = $('#globo'); g.hidden = !v; g.textContent = v; window.scrollTo(0, 0);
  }
  ruta.calla = calla;
  return ruta;
  }

  /* ——— entrada: idioma y nivel ——— */
  const avanceDe = c => { try { const g = JSON.parse(localStorage.getItem('app-idiomas-' + c.codigo + '-v1') || '{}'), r = Object.keys(g.ratos || {}); return { ratos: r.length, sellos: [...new Set(r.map(x => x.split('-')[0]))].filter(m => [0, 1, 2].every(i => r.includes(`${m}-${i}`))).length }; } catch (e) { return { ratos: 0, sellos: 0 }; } };
  function escoge() {
    const p = el('div', { class: 'pag' }, el('header', { class: 'cabina' }, el('img', { src: 'img/entrada.jpg', alt: '' }), el('h1', {}, '¿A dónde viajas hoy?'), el('p', {}, 'Cada destino es un idioma, desde cero.')));
    CURSOS.forEach(c => {
      const a = avanceDe(c), hay = c.niveles.some(n => n.archivo);
      p.append(el('a', { class: 'pais', href: '#/' + c.codigo }, el('img', { src: c.portada, alt: '', loading: 'lazy' }), el('div', {}, el('small', {}, c.saludo), el('b', {}, c.nombre), el('span', { class: 'tramo' }, 'CASA', icono('avion'), c.destino.codigo), el('span', { class: 'estado' + (hay ? '' : ' no') }, !hay ? 'Próximamente' : a.ratos ? 'Continuar el viaje' : 'Embarcando'))));
    });
    if (!instalada()) p.append(comoInstalar());
    return p;
  }
  function niveles(c) {
    const p = el('div', { class: 'pag' }, el('a', { class: 'volver', href: '#/' }, '‹ Salidas'), el('div', { class: 'pais fijo' }, el('img', { src: c.portada, alt: '' }), el('div', {}, el('small', {}, c.saludo), el('b', {}, c.nombre))), el('h2', {}, 'Escoge tu nivel'));
    c.niveles.forEach(n => p.append(el(n.archivo ? 'a' : 'div', Object.assign({ class: 'nivel' + (n.archivo ? '' : ' pronto') }, n.archivo ? { href: `#/${c.codigo}/${n.id}` } : {}), el('b', { class: 'sello' }, n.n), el('div', {}, el('b', {}, n.t), el('small', {}, n.archivo ? n.d : 'Pronto')))));
    return p;
  }

  // el cielo de fondo: estrellas que titilan, una fugaz y un avión que pasa de vez en cuando
  document.body.prepend(el('div', { id: 'cielo', 'aria-hidden': 'true', html: Array.from({ length: 46 }, (_, i) => `<i style="left:${((i * 61.8) % 100).toFixed(1)}%;top:${((i * 38.2 + (i % 7) * 3) % 100).toFixed(1)}%;--t:${i % 6 ? 2 : 3}px;animation-duration:${3 + (i % 5)}s;animation-delay:-${((i * 1.3) % 7).toFixed(1)}s"></i>`).join('') + `<b></b><svg viewBox="0 0 24 24"><path d="${AVION}"/></svg>` }));

  let abierto = null, rutaCurso = null;
  const carga = src => new Promise((ok, mal) => { const s = el('script', { src }); s.onload = ok; s.onerror = mal; document.head.append(s); });
  async function navega() {
    const [, cod, niv] = location.hash.split('/'), c = CURSOS.find(x => x.codigo === cod), n = c && c.niveles.find(x => x.id === niv && x.archivo);
    if (abierto && abierto !== (n ? cod + niv : abierto)) { location.reload(); return; }   // otro curso: página limpia
    document.body.classList.toggle('en-curso', !!n);
    if (!n) { if (rutaCurso) rutaCurso.calla(); document.body.classList.remove('en-leccion'); vista.replaceChildren(c ? niveles(c) : escoge()); window.scrollTo(0, 0); return; }
    if (!abierto) {
      abierto = cod + niv;
      try { await carga(n.archivo); } catch (e) { abierto = null; vista.replaceChildren(el('div', { class: 'pag' }, el('p', {}, 'No se pudo abrir el curso. Revisa tu internet e inténtalo otra vez.'), el('a', { class: 'btn', href: '#/' }, 'Volver'))); return; }
      rutaCurso = arranca(c, window.GUIA, `#/${cod}/${niv}`);
    }
    rutaCurso();
  }
  window.addEventListener('hashchange', navega); navega();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
