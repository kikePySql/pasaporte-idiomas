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

  /* ——— guías de idiomas (guia.json con "tipo": "idioma") ———
     build.py lo mete dentro del motor solo en esas guías. Cada bloque se registra en BLOQUES_EXTRA y el motor lo dibuja.
     Datos: m.palabras = [{ id, t, es, img, alt? }] es lo nuevo de la misión; los bloques lo citan por su id.
     El porqué de cada juego está en agentes/investigacion/idiomas/LEEME.md. */
  const LEX = {};
  G.modulos.forEach(m => (m.palabras || []).forEach(p => { LEX[p.id] = Object.assign({ m: m.id }, p); }));
  E.id = Object.assign({ c: {}, paso: {}, fines: {} }, E.id);
  const IMGS = window.GUIA_IMG || {}, ingles = /^en/i.test(VOZ.lang), espera = (f, ms) => setTimeout(f, ms);
  const escapa = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dibujo = p => (IMGS[p.img] ? el('img', { src: IMGS[p.img], alt: '', class: 'id-img' }) : el('span', { class: 'id-emoji' }, p.img || '💬'));
  const exp = (ok, html) => el('div', { class: 'exp ' + (ok ? 'ok' : 'no'), html });
  const boton = (t, fn, prim) => el('button', { class: 'btn' + (prim ? ' prim' : ''), type: 'button', onclick: fn }, t);
  const centro = (...h) => el('div', { class: 'fila centro' }, ...h);
  const altavoz = (t, voz, txt) => { let ult = 0; return boton(txt || '🔊 Oír', () => { const lento = Date.now() - ult < 4000; ult = lento ? 0 : Date.now(); di(t, null, lento, voz); }); };
  const aj = k => (typeof AJ === 'undefined' ? undefined : AJ[k]);   // ajustes de la app; en las guías HTML no existen
  const azarVoz = () => Math.floor(Math.random() * 12);
  const barraR = () => { const i = el('i'), d = el('div', { class: 'id-barra' }, i); d.pon = (a, b) => { i.style.width = Math.round(100 * a / Math.max(1, b)) + '%'; }; return d; };

  /* Comparar lo escrito: no importan mayúsculas, puntuación ni contracciones (I'd = I would). */
  const CONTR = [[/\bwon't\b/g, 'will not'], [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'],
    [/'ll\b/g, ' will'], [/'ve\b/g, ' have'], [/\b(i|you|he|she|we|they)'d\b/g, '$1 would'], [/\b(it|that|what|where|who|when|he|she|here|there|how)'s\b/g, '$1 is']];
  const limpia = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,;:!?¡¿"«»“”。、！？–-]/g, ' ').replace(/\s+/g, ' ').trim();
  const normal = s => {
    let r = limpia(s);
    if (ingles) CONTR.forEach(([a, b]) => { r = r.replace(a, b); });
    return /^(ja|zh)/i.test(VOZ.lang) ? r.replace(/\s/g, '') : r.replace(/\s+/g, ' ').trim();
  };
  const sinAp = s => limpia(s).replace(/'/g, '');   // en el celular el apóstrofo es incómodo: «im» vale por «I'm», y la respuesta muestra la forma correcta
  const aceptada = (escrito, it) => [it.t].concat(it.alt || []).some(x => normal(x) === normal(escrito) || (ingles && sinAp(x) === sinAp(escrito)));
  // marca letra por letra lo que sobró (en lo escrito) y lo que faltó (en la correcta): subsecuencia común más larga
  function diferencia(escrito, meta) {
    const a = [...String(escrito).trim().replace(/[’‘]/g, "'")], b = [...String(meta).replace(/[’‘]/g, "'")], n = a.length, k = b.length;
    const T = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(0)), ig = (x, y) => x.toLowerCase() === y.toLowerCase();
    for (let i = n - 1; i >= 0; i--) for (let j = k - 1; j >= 0; j--) T[i][j] = ig(a[i], b[j]) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    let i = 0, j = 0, ea = '', eb = '';
    while (i < n || j < k) {
      if (i < n && j < k && ig(a[i], b[j])) { ea += escapa(a[i++]); eb += escapa(b[j++]); }
      else if (j < k && (i >= n || T[i][j + 1] >= T[i + 1][j])) { const c = b[j++]; eb += /[.,!?¡¿]/.test(c) ? escapa(c) : `<mark>${c === ' ' ? '␣' : escapa(c)}</mark>`; }
      else { const c = a[i++]; ea += `<s>${c === ' ' ? '␣' : escapa(c)}</s>`; }
    }
    return { escrito: ea, meta: eb };
  }
  const campo = alEnviar => {
    const i = el('input', { type: 'text', class: 'id-campo', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', lang: VOZ.lang, placeholder: 'Escribe aquí…' });
    i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); alEnviar(); } });
    return i;
  };

  /* ——— repaso por fechas (FSRS, biblioteca ts-fsrs, licencia MIT) ———
     Cada palabra tiene dos tarjetas: |r (oírla o leerla y saber qué significa) y |p (escribirla a partir del español).
     La segunda aparece cuando la primera ya salió bien dos veces. */
  const planif = window.FSRS ? FSRS.fsrs({ request_retention: 0.9, maximum_interval: 365, enable_short_term: true, enable_fuzz: true }) : null;
  function presenta(ids) {
    (ids || []).forEach(i => { if (LEX[i] && planif && !E.id.c[i + '|r']) E.id.c[i + '|r'] = FSRS.createEmptyCard(new Date()); });
    guardaSolo(); document.dispatchEvent(new Event('guia-palabras'));   // el repaso que ya está dibujado se entera
  }
  function califica(clave, nota) {
    const c = planif.next(E.id.c[clave], new Date(), nota).card, [i, t] = clave.split('|');
    E.id.c[clave] = c;
    if (t === 'r' && nota >= 3 && c.reps >= 2 && !E.id.c[i + '|p']) E.id.c[i + '|p'] = FSRS.createEmptyCard(new Date());
    actividad(); guarda();
  }
  const vence = k => new Date(E.id.c[k].due).getTime();
  const vencidas = margen => Object.keys(E.id.c).filter(k => LEX[k.split('|')[0]] && vence(k) - Date.now() <= (margen || 0)).sort((a, b) => vence(a) - vence(b));
  function cuandoSale() {
    const f = Object.keys(E.id.c).map(vence).filter(t => t > Date.now());
    if (!f.length) return '';
    const t = Math.min(...f), min = Math.round((t - Date.now()) / 60000), dia = x => new Date(x).setHours(0, 0, 0, 0), dias = Math.round((dia(t) - dia(Date.now())) / 864e5);
    return dias <= 0 ? (min < 60 ? `en ${Math.max(1, min)} min` : 'más tarde, hoy') : dias === 1 ? 'mañana' : `en ${dias} días`;
  }
  BLOQUES_EXTRA.dia = b => {
    const w = el('div', { class: 'widget id-dia' }, ...cabWidget('documento', 'Repaso del día', b.titulo || 'Lo que tu memoria está por soltar',
      b.instr || 'Trata de recordar <b>antes</b> de mirar. La guía decide qué día vuelve a salir cada palabra.'));
    const zona = el('div'), TOPE = b.tope || aj('tope') || 20;
    let hechas = 0, jugando = false;
    const portada = () => {
      jugando = false;
      const n = vencidas().length;
      zona.innerHTML = '';
      if (!planif) zona.append(exp(false, 'Falta el programador de repasos en esta guía.'));
      else if (!Object.keys(E.id.c).length) zona.append(el('p', { class: 'id-nada' }, 'Todavía no hay palabras para repasar. Aparecen aquí cuando las conozcas en una misión.'));
      else if (!n) zona.append(el('p', { class: 'id-nada', html: `✅ Estás al día. La próxima tarjeta sale <b>${cuandoSale()}</b>.` }));
      else zona.append(el('p', { class: 'id-nada', html: `Te ${n === 1 ? 'espera' : 'esperan'} <b>${n}</b> ${n === 1 ? 'tarjeta' : 'tarjetas'}.` }), centro(boton('▶ Empezar', () => { hechas = 0; jugando = true; sigue(); }, true)));
    };
    const fin = () => {
      zona.innerHTML = '';
      zona.append(el('p', { class: 'id-nada', html: `🎉 Hiciste <b>${hechas}</b> ${hechas === 1 ? 'repaso' : 'repasos'}. ${cuandoSale() ? `La próxima tarjeta sale <b>${cuandoSale()}</b>.` : ''}` }), centro(boton('Listo', portada)));
      E.xp = (E.xp || 0) + hechas * 2; guarda();
      celebra('salto', frase(), `Repaso hecho +${hechas * 2} pts`);
    };
    const sigue = () => {
      // las recién falladas vuelven en la misma sesión (hasta 12 min adelantadas): el primer día se repite varias veces
      const cola = vencidas(hechas ? 12 * 60000 : 0);
      if (!cola.length || hechas >= TOPE) { if (hechas) fin(); else portada(); return; }
      const k = cola[0], [i, tipo] = k.split('|'), p = LEX[i], caja = el('div', { class: 'id-carta' });
      const pasa = nota => { califica(k, nota); hechas++; sigue(); };
      zona.innerHTML = ''; zona.append(caja);
      if (tipo === 'r') {
        const ver = boton('¿Qué significa? Ver', () => {
          ver.remove();
          caja.append(dibujo(p), el('div', { class: 'id-es' }, p.es), centro(boton('No la sabía', () => pasa(1)), boton('Me costó', () => pasa(2)), boton('La supe', () => pasa(3), true)));
        }, true);
        caja.append(el('div', { class: 'id-grande' }, p.t), altavoz(p.t), ver);
        espera(() => di(p.t), 250);
      } else {
        let listo = false;
        const revisa = () => {
          if (listo || !inp.value.trim()) return;
          listo = true; inp.disabled = true;
          const ok = aceptada(inp.value, p);
          sonido(ok ? 'ok' : 'mal'); di(p.t);
          bot.replaceWith(exp(ok, ok ? `✔ <b>${escapa(p.t)}</b>` : `Era <b class="id-dif">${diferencia(inp.value, p.t).meta}</b>`), boton('Seguir →', () => pasa(ok ? 3 : 1), true));
        };
        const inp = campo(revisa), bot = boton('Revisar', revisa, true);
        caja.append(dibujo(p), el('div', { class: 'id-es' }, p.es), el('small', {}, 'Escríbelo en el idioma que estudias'), inp, bot);
        inp.focus({ preventScroll: true });
      }
    };
    portada(); w.append(zona);
    const alDia = () => { if (!w.isConnected) document.removeEventListener('guia-palabras', alDia); else if (!jugando) portada(); };
    document.addEventListener('guia-palabras', alDia);
    if (b.copia !== false) w.append(copiaAvance());
    return w;
  };
  // copia de seguridad: el avance vive en el navegador y en modo incógnito se borra al cerrar
  function copiaAvance() {
    const ta = el('textarea', { class: 'id-copia', rows: '3', 'aria-label': 'Código de avance', placeholder: 'Pega aquí tu código y toca «Recuperar»' }), msg = el('small');
    const aMano = () => { msg.textContent = 'Cópialo a mano desde el recuadro.'; };
    return el('details', { class: 'id-det' }, el('summary', {}, '💾 Guardar o recuperar mi avance'),
      el('p', {}, 'El avance se guarda solo en este navegador. En modo incógnito se pierde al cerrar.'), ta,
      el('div', { class: 'fila' },
        boton('Sacar mi código', () => {
          ta.value = btoa(unescape(encodeURIComponent(JSON.stringify(E)))); ta.select();
          if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(() => { msg.textContent = 'Copiado. Pégalo en una nota.'; }, aMano); else aMano();
        }),
        boton('Recuperar', () => {
          try {
            const g = JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));
            if (!g || !g.q || !g.id) throw new Error('otro código');
            localStorage.setItem(CLAVE, JSON.stringify(g)); location.reload();
          } catch (e) { msg.textContent = 'Ese código no sirve: cópialo completo.'; }
        })), msg);
  }

  /* ——— escena viva: explorar y luego tocar lo que se oye ——— */
  BLOQUES_EXTRA.escena = b => {
    const foto = IMGS[b.img], w = el('div', { class: 'widget id-escena' }, ...cabWidget('lupa', 'Escena viva', b.titulo, null));
    const instr = el('p', { class: 'instr' }), bar = barraR(), info = el('div', { class: 'id-info', 'aria-live': 'polite' }), pie = centro();
    const lienzo = el('div', { class: foto ? 'id-lienzo' : 'id-rejilla' }, foto ? el('img', { src: foto, alt: b.alt || '' }) : null);
    const vistos = new Set();
    let modo = 'ver', cola = [], total = 0, meta = null, limpias = 0, fallo = false, bloqueo = false;
    const bots = b.puntos.map(pt => {
      const bt = el('button', { class: 'id-punto', type: 'button', 'aria-label': 'Objeto de la escena', 'data-p': pt.p, style: foto ? `left:${pt.x}%;top:${pt.y}%;width:${pt.r || 20}%` : '' }, foto ? null : dibujo(LEX[pt.p]));
      bt.addEventListener('click', () => toca(pt.p, bt)); lienzo.append(bt);
      return bt;
    });
    const muestra = (t, es) => { info.innerHTML = ''; info.append(el('b', { class: 'id-grande' }, t), el('span', { class: 'id-es' }, es)); };
    const ofrece = () => { pie.innerHTML = ''; pie.append(boton('▶ Ahora sin ayuda: toca lo que oyes', jugar, true)); };
    const ver = () => {
      modo = 'ver'; meta = null; info.innerHTML = ''; pie.innerHTML = ''; lienzo.classList.remove('jugando');
      instr.innerHTML = 'Toca cada círculo: oye la palabra y mírala.'; bar.pon(vistos.size, bots.length);
      if (vistos.size === bots.length) ofrece();
    };
    const jugar = () => {
      const sueltas = b.puntos.map(x => ({ t: LEX[x.p].t, es: LEX[x.p].es, p: x.p }));
      cola = baraja(sueltas).concat(baraja(b.pedidos && b.pedidos.length ? b.pedidos : sueltas)); total = cola.length; limpias = 0; modo = 'oir';
      bots.forEach(x => x.classList.remove('visto')); lienzo.classList.add('jugando');
      instr.innerHTML = 'Escucha y toca el objeto correcto. No hay afán: puedes oírlo otra vez.';
      pie.innerHTML = ''; pie.append(boton('🔊 Otra vez', () => meta && di(meta.t), true), boton('🐢 Lento', () => meta && di(meta.t, null, true)));
      pide();
    };
    const pide = () => { bloqueo = false; fallo = false; meta = cola[0]; info.innerHTML = '<span class="id-onda">🎧 …</span>'; bar.pon(total - cola.length, total); di(meta.t, null, false, azarVoz()); };
    const toca = (id, bt) => {
      const p = LEX[id];
      if (modo === 'ver') { di(p.t); vistos.add(id); bt.classList.add('visto'); muestra(p.t, p.es); bar.pon(vistos.size, bots.length); if (vistos.size === bots.length) ofrece(); return; }
      if (modo !== 'oir' || bloqueo) return;
      if (id === meta.p || (b.puntos.find(x => x.p === meta.p).vale || []).includes(id)) {
        bloqueo = true; bt.classList.add('bien'); sonido('ok'); vibra(15); muestra(meta.t, meta.es || p.es);
        const x = cola.shift();
        if (fallo) { cola.splice(Math.min(2, cola.length), 0, x); total++; } else limpias++;   // la fallada vuelve pronto
        espera(() => { bt.classList.remove('bien'); if (modo !== 'oir') return; if (cola.length) pide(); else fin(); }, 1300);
      } else {
        fallo = true; bt.classList.add('mal'); sonido('mal'); espera(() => bt.classList.remove('mal'), 600);
        info.innerHTML = `<span>Tocaste <b>${escapa(p.t)}</b> (${escapa(p.es)}). Escucha otra vez.</span>`;
        const esta = meta; espera(() => { if (modo === 'oir' && !bloqueo && meta === esta) di(meta.t); }, 900);
      }
    };
    const fin = () => {
      modo = 'fin'; meta = null; bar.pon(1, 1); lienzo.classList.remove('jugando'); info.innerHTML = '';
      info.append(exp(true, `A la primera: <b>${limpias}</b>. Estas palabras ya están en tu repaso.`));
      pie.innerHTML = ''; pie.append(boton('↺ Jugar otra vez', jugar), boton('Ver las palabras', ver));
      presenta(b.puntos.map(x => x.p)); completa(b, '¡Ya las reconoces de oído! +15 pts');
    };
    w.append(instr, bar, lienzo, info, pie); ver();
    return w;
  };

  /* ——— frases completas: oír, adivinar por el dibujo y destapar ——— */
  BLOQUES_EXTRA.frases = b => {
    const w = el('div', { class: 'widget id-frases' }, ...cabWidget('nota', 'Frases completas', b.titulo, b.instr || 'Óyela, mira el dibujo y adivina qué significa. Después destápala y <b>dila en voz alta</b>.')), abiertas = new Set();
    b.items.forEach(i => {
      const p = LEX[i], tapa = boton('¿Qué crees que significa?', () => {
        abiertas.add(i); tapa.replaceWith(el('span', { class: 'id-es' }, p.es));
        if (abiertas.size === b.items.length) { presenta(b.items); completa(b, '¡Frases listas! +15 pts'); }
      });
      w.append(el('div', { class: 'id-frase' }, dibujo(p), el('div', {}, el('span', { class: 'say id-grande' }, p.t), tapa)));
    });
    return w;
  };

  /* ——— radar de sonidos: pares mínimos con varias voces ——— */
  BLOQUES_EXTRA.radar = b => {
    const w = el('div', { class: 'widget id-radar' }, ...cabWidget('lupa', 'Radar de sonidos', b.titulo, b.instr || 'Primero compara las dos. Después oye una sola y decide cuál fue.'));
    const zona = el('div'), bar = barraR(), RONDAS = b.rondas || 10;
    const lado = (x, fn) => el('button', { class: 'id-lado', type: 'button', onclick: fn }, dibujo(x), el('b', {}, x.t), el('small', {}, x.es));
    const compara = () => {
      zona.innerHTML = ''; bar.pon(0, 1);
      b.pares.forEach(([x, y]) => zona.append(el('div', { class: 'id-par' }, lado(x, () => di(x.t)), lado(y, () => di(y.t)))));
      zona.append(centro(boton('▶ Probar mi oído', juega, true)));
    };
    const juega = () => {
      const r = baraja(Array.from({ length: RONDAS }, (_, i) => ({ par: b.pares[i % b.pares.length], cual: (i + Math.floor(i / b.pares.length)) % 2 })));
      let k = 0, bien = 0;
      const ronda = () => {
        if (k >= RONDAS) { fin(); return; }
        const { par, cual } = r[k], voz = azarVoz(), suena = lento => di(par[cual].t, null, lento, voz), res = el('div', { class: 'id-info', 'aria-live': 'polite' });
        let listo = false;
        const bs = par.map((x, i) => lado(x, () => {
          if (listo) return;
          listo = true;
          const ok = i === cual; if (ok) bien++;
          bs[cual].classList.add('bien'); if (!ok) bs[i].classList.add('mal'); sonido(ok ? 'ok' : 'mal');
          res.append(exp(ok, ok ? '¡Ese era!' : `Sonó <b>${escapa(par[cual].t)}</b>. Compáralas:`));
          if (!ok) res.append(centro(altavoz(par[0].t, voz, '🔊 ' + par[0].t), altavoz(par[1].t, voz, '🔊 ' + par[1].t)));
          res.append(centro(boton('Seguir →', () => { k++; ronda(); }, true)));
        }));
        zona.innerHTML = ''; bar.pon(k, RONDAS);
        zona.append(centro(boton('🔊 Otra vez', () => suena(), true), boton('🐢 Lento', () => suena(true))), el('div', { class: 'id-par' }, ...bs), res);
        espera(() => { if (!listo) suena(); }, 250);
      };
      const fin = () => {
        const rec = registraRecord(b.id, bien, false), bueno = bien / RONDAS >= 0.7;
        bar.pon(1, 1); zona.innerHTML = '';
        zona.append(exp(bueno, `Acertaste <b>${bien} de ${RONDAS}</b>.` + (bueno ? '' : ' Es normal: en español no existe esa diferencia. Con unos minutos cada día, el oído se acomoda.') + (rec && rec.nuevo ? ' ¡Récord!' : '')),
          centro(boton('Volver a comparar', compara), boton('↺ Otra ronda', juega, true)));
        completa(b, '¡Oído entrenado! +15 pts');
      };
      ronda();
    };
    if (b.ayuda) w.append(el('div', { class: 'id-ayuda', html: b.ayuda }));
    w.append(bar, zona); compara();
    return w;
  };

  /* ——— arma la frase con fichas ——— */
  BLOQUES_EXTRA.arma = b => {
    const w = el('div', { class: 'widget id-arma' }, ...cabWidget('llave', 'Arma la frase', b.titulo, b.instr || 'Toca las fichas en orden. Sobra alguna. Tócala otra vez para devolverla.')), zona = el('div'), bar = barraR();
    let k = 0;
    const ronda = () => {
      const it = b.items[k], sep = it.sep != null ? it.sep : ' ', fichas = baraja((it.fichas || it.t.split(' ')).concat(it.extra || []).map(t => ({ t }))), puestas = [];
      const linea = el('div', { class: 'id-linea', 'aria-label': 'Tu frase' }), banco = el('div', { class: 'id-banco' }), res = el('div', { 'aria-live': 'polite' }), rev = boton('Revisar', () => revisa(), true);
      let listo = false;
      const ficha = (f, fn, usada) => el('button', { class: 'id-ficha' + (usada ? ' usada' : ''), type: 'button', onclick: fn }, f.t);
      const pinta = () => {
        linea.innerHTML = ''; banco.innerHTML = '';
        puestas.forEach((f, j) => linea.append(ficha(f, () => { if (listo) return; puestas.splice(j, 1); pinta(); })));
        fichas.forEach(f => { const usada = puestas.includes(f); banco.append(ficha(f, () => { if (listo || usada) return; puestas.push(f); vibra(8); pinta(); }, usada)); });
        rev.disabled = !puestas.length;
      };
      const revisa = () => {
        if (listo) return;
        const ok = aceptada(puestas.map(f => f.t).join(sep), it);
        sonido(ok ? 'ok' : 'mal'); res.innerHTML = '';
        if (!ok) { res.append(exp(false, it.pista || 'Casi. Lee en voz alta lo que armaste y mueve una ficha.')); linea.classList.remove('tiembla'); void linea.offsetWidth; linea.classList.add('tiembla'); return; }
        listo = true; di(it.t); rev.remove(); linea.classList.add('lista');
        res.append(exp(true, `✔ <b>${escapa(it.t)}</b>${it.nota ? '<br>' + it.nota : ''}`), centro(altavoz(it.t), boton('Seguir →', () => { k++; if (k < b.items.length) ronda(); else fin(); }, true)));
      };
      bar.pon(k, b.items.length); zona.innerHTML = '';
      zona.append(el('p', { class: 'id-pide' }, it.es), linea, banco, centro(rev), res); pinta();
    };
    const fin = () => {
      bar.pon(1, 1); zona.innerHTML = '';
      zona.append(exp(true, '¡Ya armas frases completas!'), centro(boton('↺ Otra vez', () => { k = 0; ronda(); })));
      presenta(b.nuevas); completa(b);
    };
    ronda(); w.append(bar, zona);
    return w;
  };

  /* ——— dictado con marca letra por letra ——— */
  BLOQUES_EXTRA.dictado = b => {
    const w = el('div', { class: 'widget id-dictado' }, ...cabWidget('documento', 'Dictado', b.titulo, b.instr || 'Escribe lo que oyes. Mayúsculas, puntos y apóstrofos no cuentan.')), zona = el('div'), bar = barraR();
    let k = 0, bien = 0;
    const ronda = () => {
      const it = b.items[k], res = el('div', { 'aria-live': 'polite' });
      let intentos = 0, listo = false;
      const cierra = ok => {
        listo = true; inp.disabled = true; rev.remove(); if (ok && intentos === 1) bien++;
        res.append(el('div', { class: 'id-es' }, it.es), centro(boton('Seguir →', () => { k++; if (k < b.items.length) ronda(); else fin(); }, true)));
      };
      const revisa = () => {
        if (listo || !inp.value.trim()) return;
        intentos++;
        const ok = aceptada(inp.value, it), d = diferencia(inp.value, it.t);
        sonido(ok ? 'ok' : 'mal'); res.innerHTML = '';
        if (ok) { res.append(exp(true, `✔ <b>${escapa(it.t)}</b>`)); di(it.t); cierra(true); }
        else if (intentos === 1) { res.append(exp(false, `Vas así: <span class="id-dif">${d.escrito}</span>${/<s>/.test(d.escrito) ? '<br>Lo tachado sobra o está cambiado.' : '<br>Lo que hay está bien, pero falta algo.'} Oye otra vez, más lento.`)); di(it.t, null, true); }
        else { res.append(exp(false, `Era: <b class="id-dif">${d.meta}</b><br>Lo marcado es lo que te faltó.`)); di(it.t); cierra(false); }
      };
      const inp = campo(revisa), rev = boton('Revisar', revisa, true);
      bar.pon(k, b.items.length); zona.innerHTML = '';
      zona.append(centro(boton('▶ Oír', () => di(it.t), true), boton('🐢 Lento', () => di(it.t, null, true))), inp, centro(rev), res);
    };
    const fin = () => {
      bar.pon(1, 1); zona.innerHTML = '';
      zona.append(exp(true, `A la primera: <b>${bien} de ${b.items.length}</b>.`), centro(boton('↺ Repetir el dictado', () => { k = 0; bien = 0; ronda(); })));
      completa(b, '¡Dictado hecho! +15 pts');
    };
    ronda(); w.append(bar, zona);
    return w;
  };

  // la traducción va tapada: primero se intenta entender y, si hace falta, se destapa
  const quedice = (es, rotulo) => { if (aj('trad')) return el('span', { class: 'id-es' }, es); const b = el('button', { class: 'id-tr', type: 'button', onclick: () => b.replaceWith(el('span', { class: 'id-es' }, es)) }, rotulo || '¿qué dice?'); return b; };

  /* ——— dilo: hablar y ver qué se entendió ———
     Usa el reconocimiento de voz del navegador (necesita internet y permiso de micrófono). Si no se puede, queda el plan B:
     dictar con el micrófono del teclado en el mismo cuadro. No califica el acento: muestra qué palabras se entendieron. */
  const REC = window.SpeechRecognition || window.webkitSpeechRecognition;
  function entendidas(dicho, it) {   // palabras de la frase que aparecen, en orden, en lo transcrito
    const meta = it.t.split(/\s+/).filter(Boolean), tk = []; meta.forEach((w, i) => normal(w).split(' ').filter(Boolean).forEach(p => tk.push([p, i])));
    let mejor = null;
    [].concat(dicho).forEach(d => {
      const a = aceptada(d, it) ? tk.map(x => x[0]) : normal(d).split(' '), n = a.length, k = tk.length, T = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(0));
      for (let i = n - 1; i >= 0; i--) for (let j = k - 1; j >= 0; j--) T[i][j] = a[i] === tk[j][0] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
      const falta = new Set(tk.map(x => x[1])), malos = new Set(); let i = 0, j = 0;
      while (j < k) { if (i < n && a[i] === tk[j][0]) { i++; j++; } else if (i < n && T[i + 1][j] >= T[i][j + 1]) i++; else { malos.add(tk[j][1]); j++; } }
      meta.forEach((w, q) => { if (!malos.has(q)) falta.delete(q); });
      if (!mejor || falta.size < mejor.falta.size) mejor = { dicho: d, falta, meta };
    });
    return mejor;
  }
  BLOQUES_EXTRA.habla = b => {
    const w = el('div', { class: 'widget id-habla' }, ...cabWidget('nota', 'Dilo', b.titulo, b.instr || 'Oye el modelo, toca el micrófono y di la frase. Verás lo que se entendió, tal cual.')), zona = el('div'), bar = barraR();
    let k = 0, teclado = !REC || !!aj('tec'), rec = null, claras = 0;
    const para = () => { if (rec) { const r = rec; rec = null; try { r.abort(); } catch (e) {} } };
    const ronda = () => {
      const it = b.items[k], res = el('div', { 'aria-live': 'polite' }), mandos = el('div');
      let hecha = false;
      const juzga = dichos => {
        const e = entendidas(dichos, it), frase1 = e.meta.map((p, i) => `<span class="${e.falta.has(i) ? 'id-no' : 'id-si'}">${escapa(p)}</span>`).join(' '), bien = !e.falta.size;
        if (bien && !hecha) { hecha = true; claras++; }
        sonido(bien ? 'ok' : 'golpe'); res.innerHTML = '';
        res.append(el('div', { class: 'id-oido', html: `<small>Se entendió</small>«${escapa(e.dicho)}»` }), el('p', { class: 'id-eval', html: frase1 }),
          exp(bien, bien ? '¡Se entendió todo! 🎉' : e.falta.size === e.meta.length ? 'No se reconoció la frase. Óyela lento y prueba otra vez, sin afán.' : 'Lo subrayado no se entendió. Óyelo lento y di la frase otra vez.'));
      };
      const aTeclado = porque => { teclado = true; res.innerHTML = ''; pinta(); if (porque) res.append(el('p', { class: 'id-nada', html: porque })); };
      const escucha = () => {
        if (rec) { try { rec.stop(); } catch (e) {} return; }
        calla(); res.innerHTML = '';
        const r = rec = new REC(), vivo = el('div', { class: 'id-oido' }, '…'); let final = null, fallo = '';
        r.lang = VOZ.lang; r.interimResults = true; r.maxAlternatives = 4; r.continuous = false;
        r.onstart = () => { mic.classList.add('oyendo'); mic.textContent = '⏹ Te escucho…'; res.append(vivo); };
        r.onresult = ev => { const u = ev.results[ev.results.length - 1]; vivo.textContent = u[0].transcript; if (u.isFinal) final = Array.from(u, a => a.transcript); };
        r.onerror = ev => { fallo = ev.error; };
        r.onend = () => {
          if (rec !== r) return; rec = null; mic.classList.remove('oyendo'); mic.textContent = '🎙️ Hablar';
          if (final) juzga(final);
          else if (fallo === 'not-allowed' || fallo === 'service-not-allowed' || fallo === 'audio-capture') aTeclado('El navegador no dejó usar el micrófono aquí. Puedes usar el del teclado.');
          else if (fallo === 'network' || fallo === 'language-not-supported') aTeclado('El reconocimiento de voz necesita internet y ahora no respondió.');
          else { res.innerHTML = ''; res.append(exp(false, 'No alcancé a oírte. Acércate un poco y toca el micrófono otra vez.')); }
        };
        try { r.start(); } catch (e) { rec = null; aTeclado(); }
      };
      const mic = el('button', { class: 'btn prim id-mic', type: 'button', onclick: escucha }, '🎙️ Hablar');
      const pinta = () => {
        mandos.innerHTML = '';
        if (!teclado) { mandos.append(centro(mic), centro(boton('Prefiero el micrófono del teclado', () => aTeclado()))); return; }
        const inp = campo(() => { if (inp.value.trim()) juzga([inp.value]); }); inp.placeholder = 'Toca aquí y usa el 🎤 de tu teclado';
        mandos.append(el('p', { class: 'instr' }, 'Toca el cuadro, pon el teclado en el idioma que estudias y díctale la frase con su micrófono.'), inp, centro(boton('Ver qué se entendió', () => { if (inp.value.trim()) juzga([inp.value]); }, true), REC ? boton('Probar el micrófono', () => { teclado = false; res.innerHTML = ''; pinta(); }) : ''));
      };
      bar.pon(k, b.items.length); zona.innerHTML = ''; pinta();
      zona.append(el('div', { class: 'id-dilo' }, el('b', { class: 'id-grande' }, it.t), quedice(it.es)), centro(boton('🔊 Modelo', () => di(it.t)), boton('🐢 Lento', () => di(it.t, null, true))), mandos, res,
        centro(boton(k < b.items.length - 1 ? 'Siguiente frase →' : 'Terminar', () => { para(); k++; if (k < b.items.length) ronda(); else fin(); })));
    };
    const fin = () => {
      bar.pon(1, 1); zona.innerHTML = '';
      zona.append(exp(true, claras ? `Se entendieron completas <b>${claras} de ${b.items.length}</b>.` : 'Ya las dijiste en voz alta, y eso es lo que cuenta hoy.'), centro(boton('↺ Otra vez', () => { k = 0; claras = 0; ronda(); })));
      completa(b, '¡Hablaste en otro idioma! +15 pts');
    };
    ronda();
    w.append(bar, zona, el('p', { class: 'id-aviso' }, 'Opcional. Con el micrófono, el navegador manda tu voz a su servicio para transcribirla; aquí no se guarda. A veces adivina lo que quisiste decir, así que úsalo como pista y no como nota.'));
    return w;
  };

  /* ——— tablero: cosas para reconocer (números, letras, días, colores…). Se toca para oír y luego se busca lo que suena ———
     items: [{ t: lo que suena, v: lo que se ve en la ficha, es?, c?: color de muestra }], rondas? */
  BLOQUES_EXTRA.tablero = b => {
    const w = el('div', { class: 'widget id-tablero' }, ...cabWidget('lupa', 'Tablero', b.titulo, null)), instr = el('p', { class: 'instr' }), bar = barraR(), info = el('div', { class: 'id-info', 'aria-live': 'polite' }), pie = centro(), N = b.rondas || 8;
    const vistos = new Set(), MIN = Math.min(b.items.length, b.min || 10);
    let cola = null, bien = 0, fallo = false, quieto = false;
    const bots = b.items.map(x => el('button', { class: 'id-tec' + (String(x.v).length > 5 ? ' larga' : ''), type: 'button', 'aria-label': x.t, onclick: () => toca(x) }, x.c ? el('i', { style: 'background:' + x.c }) : null, x.v, x.s ? el('small', {}, x.s) : null));
    const ficha = x => bots[b.items.indexOf(x)], muestra = x => { info.innerHTML = ''; info.append(el('b', { class: 'id-grande' }, x.t), x.es ? el('span', { class: 'id-es' }, x.es) : ''); };
    const ver = () => { cola = null; info.innerHTML = ''; pie.innerHTML = ''; instr.innerHTML = b.instr || 'Toca las fichas para oírlas. No hay que aprendérselas de memoria: con reconocerlas basta.'; bar.pon(vistos.size, MIN); ofrece(); };
    const ofrece = () => { if (vistos.size >= MIN && !pie.childNodes.length) pie.append(boton('▶ Buscar lo que suena', juega, true)); };
    const juega = () => { cola = baraja(b.items).slice(0, N); bien = 0; instr.innerHTML = 'Escucha y toca la ficha correcta.'; pie.innerHTML = ''; pie.append(boton('🔊 Otra vez', () => cola.length && di(cola[0].t, null, false, b.voz), true), boton('🐢 Lento', () => cola.length && di(cola[0].t, null, true, b.voz))); pide(); };
    const pide = () => { quieto = false; fallo = false; info.innerHTML = '<span class="id-onda">🎧 …</span>'; bar.pon(N - cola.length, N); di(cola[0].t, null, false, b.voz); };
    const toca = x => {
      if (!cola) { di(x.t, null, false, b.voz); vistos.add(x); ficha(x).classList.add('visto'); muestra(x); bar.pon(Math.min(vistos.size, MIN), MIN); ofrece(); return; }
      if (quieto || !cola.length) return;
      if (x === cola[0]) {
        quieto = true; ficha(x).classList.add('bien'); sonido('ok'); muestra(x); if (!fallo) bien++; cola.shift();
        espera(() => { ficha(x).classList.remove('bien'); if (!cola) return; if (cola.length) pide(); else fin(); }, 1100);
      } else { fallo = true; ficha(x).classList.add('mal'); sonido('mal'); info.innerHTML = `<span>Tocaste <b>${escapa(x.t)}</b>. Escucha otra vez.</span>`; const esta = cola[0]; espera(() => { ficha(x).classList.remove('mal'); if (cola && cola[0] === esta && !quieto) di(esta.t, null, false, b.voz); }, 900); }
    };
    const fin = () => { bar.pon(1, 1); cola = null; info.innerHTML = ''; info.append(exp(true, `A la primera: <b>${bien} de ${N}</b>.`)); pie.innerHTML = ''; pie.append(boton('↺ Otra ronda', juega), boton('Ver el tablero', ver)); completa(b, '¡Buen oído! +15 pts'); };
    w.append(instr, bar, el('div', { class: 'id-teclas' }, bots), info, pie); ver();
    return w;
  };

  /* ——— formulario: pasar datos de una nota a un formulario en el idioma que se estudia ———
     nota: html con los datos; campos: [{ r: rótulo, es, v: respuesta, alt?: [] }] */
  BLOQUES_EXTRA.formulario = b => {
    const w = el('div', { class: 'widget id-form' }, ...cabWidget('documento', 'Formulario', b.titulo, b.instr || 'Pasa los datos de la nota al formulario.')), res = el('div', { 'aria-live': 'polite' });
    const plano = s => String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim().replace(/^(at|on|in) /, '').replace(/[\s\-().,:#'’]/g, '').replace(/(\d|eight|nine|fifteen|thirty)([ap]m|oclock)$/, '$1').replace(/^0(\d)/, '$1');   // perdona «at 7:30 p.m.», «7.30» y «on Friday»
    const filas = b.campos.map(c => { const i = el('input', { type: 'text', class: 'id-campo', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': c.r }); return { c, i, f: el('label', { class: 'id-fila' }, el('span', {}, el('b', {}, c.r), quedice(c.es)), i) }; });
    const revisa = () => {
      let mal = 0; filas.forEach(({ c, i }) => { const ok = [c.v].concat(c.alt || []).some(v => plano(v) === plano(i.value)); i.classList.toggle('bien', ok); i.classList.toggle('mal', !ok); if (!ok) mal++; });
      sonido(mal ? 'mal' : 'ok'); res.innerHTML = '';
      if (mal) { res.append(exp(false, `${mal === 1 ? 'Falta corregir 1 casilla' : `Faltan por corregir ${mal} casillas`}, marcadas en rojo. Mira bien qué pide cada una.`), centro(boton('Ver las respuestas', () => { filas.forEach(({ c, i }) => { i.value = c.v; i.classList.remove('mal'); i.classList.add('bien'); }); res.innerHTML = ''; res.append(exp(true, 'Léelas con calma. Luego puedes borrarlas y volver a intentarlo.')); completa(b); }))); }
      else { res.append(exp(true, b.cierre || '¡Formulario completo y sin errores!')); completa(b, '¡Formulario listo! +15 pts'); }
    };
    w.append(el('div', { class: 'id-nota', html: b.nota }), el('div', { class: 'id-hoja' }, b.cabeza ? el('h4', {}, b.cabeza) : null, filas.map(x => x.f)), centro(boton('Revisar', revisa, true)), res);
    return w;
  };

  /* ——— letreros: leer avisos de la calle. items: [{ v: texto del letrero, t: lo que suena, es, c: verde|rojo|azul|negro|amarillo }] ——— */
  BLOQUES_EXTRA.letreros = b => {
    const w = el('div', { class: 'widget id-letreros' }, ...cabWidget('lupa', 'Letreros', b.titulo, b.instr || 'Mira el letrero y escoge qué quiere decir.')), zona = el('div'), bar = barraR();
    let cola = [], bien = 0, total = 0;
    const empieza = () => { cola = baraja(b.items); total = cola.length; bien = 0; ronda(); };
    const ronda = () => {
      const x = cola[0], res = el('div', { 'aria-live': 'polite' }); let listo = false, limpio = true;
      const otras = baraja(b.items.filter(y => y.es !== x.es)).slice(0, 2).map(y => y.es);
      const ops = baraja([x.es, ...otras]).map(o => boton(o, e => {
        if (listo) return;
        if (o !== x.es) { limpio = false; e.currentTarget.classList.add('mal'); e.currentTarget.disabled = true; sonido('mal'); return; }
        listo = true; e.currentTarget.classList.add('bien'); sonido('ok'); di(x.t); if (limpio) bien++;
        cola.shift(); if (!limpio) { cola.push(x); total++; }
        res.append(centro(altavoz(x.t), boton('Seguir →', () => { if (cola.length) ronda(); else fin(); }, true)));
      }));
      bar.pon(total - cola.length, total); zona.innerHTML = ''; zona.append(el('div', { class: 'id-aviso-c ' + (x.c || 'verde') }, el('b', {}, x.v)), el('div', { class: 'ops' }, ops), res);
    };
    const fin = () => { bar.pon(1, 1); zona.innerHTML = ''; zona.append(exp(true, `A la primera: <b>${bien} de ${b.items.length}</b>. Ya no te pierdes por un letrero.`), el('div', { class: 'id-muro' }, b.items.map(x => el('button', { class: 'id-aviso-c chico ' + (x.c || 'verde'), type: 'button', onclick: () => di(x.t) }, el('b', {}, x.v), el('small', {}, x.es)))), centro(boton('↺ Otra vez', empieza))); completa(b, '¡Letreros leídos! +15 pts'); };
    empieza(); w.append(bar, zona);
    return w;
  };

  /* ——— prueba: preguntas con puntaje. items: { k: 'oye', t, q?, ops } | { k: 'lee', txt, q, ops } | { k: 'escribe', es, t, alt? } | { k: 'dicta', t, es }
     En ops la correcta va de primera; aquí se barajan. Se pasa con el 70 %. puede: ['ya puedo…'] */
  BLOQUES_EXTRA.prueba = b => {
    const w = el('div', { class: 'widget id-prueba' }, ...cabWidget('estrella', 'Prueba', b.titulo, b.instr || null)), zona = el('div'), bar = barraR(), N = b.items.length;
    let k = 0, bien = 0, malas = [];
    const sigue = (ok, res, x, respuesta) => { if (ok) bien++; else malas.push(x); sonido(ok ? 'ok' : 'mal'); res.append(exp(ok, ok ? '✔ Correcto' : `Era: <b>${escapa(respuesta)}</b>`), centro(x.k === 'oye' || x.k === 'dicta' ? altavoz(x.t, x.voz) : '', boton(k < N - 1 ? 'Seguir →' : 'Ver el resultado', () => { k++; if (k < N) ronda(); else fin(); }, true))); if (x.k !== 'lee' && !ok) res.append(el('p', { class: 'id-nada' }, x.t + (x.es ? ' · ' + x.es : ''))); };
    const ronda = () => {
      const x = b.items[k], res = el('div', { 'aria-live': 'polite' }); let listo = false;
      bar.pon(k, N); zona.innerHTML = ''; zona.append(el('p', { class: 'id-cuantas' }, `${k + 1} de ${N}`));
      if (x.k === 'oye' || x.k === 'dicta') zona.append(centro(boton('▶ Oír', () => di(x.t, null, false, x.voz), true), boton('🐢 Lento', () => di(x.t, null, true, x.voz))));
      if (x.k === 'lee') zona.append(el('div', { class: 'id-nota', html: x.txt }));
      zona.append(el('p', { class: 'id-pide' }, x.q || (x.k === 'oye' ? '¿Qué dijo?' : x.k === 'dicta' ? 'Escribe lo que oyes' : x.es)));
      if (x.ops) {
        const ok = x.ops[0], bs = baraja(x.ops).map(o => boton(o, () => { if (listo) return; listo = true; bs.forEach(q => { if (q.textContent === ok) q.classList.add('bien'); else if (q.textContent === o) q.classList.add('mal'); }); sigue(o === ok, res, x, ok); }));
        zona.append(el('div', { class: 'ops' }, bs));
      } else { const va = () => { if (listo || !inp.value.trim()) return; listo = true; inp.disabled = true; rev.remove(); sigue(aceptada(inp.value, x), res, x, x.t); }, inp = campo(va), rev = boton('Revisar', va, true); zona.append(inp, centro(rev)); }
      zona.append(res);
    };
    const fin = () => {
      const pasa = bien / N >= 0.7, p = Math.round(100 * bien / N); registraRecord(b.id, p, false); bar.pon(1, 1); zona.innerHTML = '';
      zona.append(el('div', { class: 'id-nota-f' + (pasa ? ' pasa' : '') }, el('b', {}, p + ' %'), el('span', {}, `${bien} de ${N}`)), exp(pasa, pasa ? b.bien || '¡Pasaste esta parte!' : 'Todavía no llegas al 70 %. Mira la teoría de las misiones y vuelve a intentarlo: no hay límite de intentos.'));
      if (malas.length) zona.append(el('details', { class: 'id-det' }, el('summary', {}, `Para repasar (${malas.length})`), el('ul', {}, malas.map(x => el('li', {}, x.k === 'lee' ? `${x.q} ${x.ops[0]}` : x.t + (x.es ? ' · ' + x.es : ''))))));
      if (pasa && b.puede) zona.append(el('ul', { class: 'id-puede' }, b.puede.map(x => el('li', {}, '✓ ' + x))));
      zona.append(centro(boton('↺ Repetir', () => { k = 0; bien = 0; malas = []; ronda(); }, !pasa)));
      if (pasa) completa(b, '¡Prueba superada! +15 pts');
    };
    zona.append(centro(boton(`▶ Empezar (${N} preguntas)`, ronda, true))); w.append(bar, zona);
    return w;
  };

  /* ——— misión: diálogo con decisiones ——— */
  BLOQUES_EXTRA.mision = b => {
    const w = el('div', { class: 'widget id-mision' }, ...cabWidget('corazon2', 'Misión', b.titulo, b.instr || 'Responde como si estuvieras ahí. <b>Di la frase en voz alta</b> antes de tocarla.'));
    const chat = el('div', { class: 'id-chat', 'aria-live': 'polite' }), ops = el('div', { class: 'id-ops' }), P = b.personaje || { n: '', e: '🙂', voz: 0 }, vozYo = b.vozYo == null ? 1 : b.vozYo;
    let turno = 0;
    const baja = () => { chat.scrollTop = chat.scrollHeight; };
    const globo = (t, es, yo) => {
      chat.append(el('div', { class: 'id-globo' + (yo ? ' yo' : '') }, yo ? null : el('small', {}, `${P.e} ${P.n}`),
        el('button', { class: 'id-linea-t', type: 'button', onclick: () => di(t, null, false, yo ? vozYo : P.voz) }, t + ' 🔊'), es && !yo ? quedice(es, '¿qué dijo?') : null)); baja();
    };
    const va = id => {
      const n = b.nodos[id], mio = ++turno;
      ops.innerHTML = ''; globo(n.t, n.es); di(n.t, null, false, P.voz);
      if (n.fin) {
        const f = E.id.fines[b.id] = E.id.fines[b.id] || {}; f[id] = 1; guarda();
        ops.append(exp(true, n.cierre), el('p', { class: 'id-nada' }, `Finales descubiertos: ${Object.keys(f).length} de ${Object.values(b.nodos).filter(x => x.fin).length}`), centro(boton('↺ Vivirla de nuevo', empieza, true)));
        completa(b, '¡Misión cumplida! +15 pts'); return;
      }
      baraja(n.ops).forEach(o => ops.append(el('div', { class: 'id-opc' }, el('button', { class: 'id-op', type: 'button', onclick: e => {
        if (mio !== turno) return;
        if (o.no) {
          const x = ops.querySelector('.exp'); if (x) x.remove();
          sonido('mal'); e.currentTarget.classList.add('mal'); e.currentTarget.disabled = true; ops.append(exp(false, o.no)); return;
        }
        const t = ++turno; globo(o.t, o.es, true); di(o.t, null, false, vozYo); vibra(12); ops.innerHTML = '';
        espera(() => { if (t === turno) va(o.a); }, 1500 + o.t.length * 35);   // deja terminar el audio antes de la respuesta
      } }, el('b', {}, o.t)), quedice(o.es))));
    };
    const empieza = () => { turno++; chat.innerHTML = ''; va(b.inicio); };
    ops.append(centro(boton('▶ Entrar', empieza, true)));
    if (IMGS[b.img]) w.append(el('img', { src: IMGS[b.img], alt: b.alt || '', class: 'id-fondo' }));
    if (b.meta) w.append(el('div', { class: 'id-meta', html: '🎯 ' + b.meta }));
    w.append(chat, ops);
    return w;
  };

  /* ——— la misión se recorre por pasos (uno por cada h2), no como una página larga ——— */
  function porPasos(hoja, m) {
    const cab = hoja.querySelector('.cabeza'), nav = hoja.querySelector('.navmod'), pasos = [];
    let act = null, i = 0;
    [...hoja.childNodes].forEach(n => {
      if (n === cab || n === nav) return;
      if (n.nodeName === 'H2' || !act) { act = el('section', { class: 'id-paso' }); pasos.push(act); hoja.insertBefore(act, nav); }
      act.append(n);
    });
    if (pasos.length < 2) return;
    const puntos = el('div', { class: 'id-puntos' }), atras = boton('← Atrás', () => pon(i - 1, true)), sig = boton('Siguiente →', () => pon(i + 1, true), true);
    const pon = (k, mueve) => {
      if (k < 0 || k >= pasos.length) return;
      i = k; calla();
      pasos.forEach((p, j) => { p.hidden = j !== i; });
      [...puntos.children].forEach((c, j) => { c.classList.toggle('ya', j < i); c.classList.toggle('act', j === i); });
      const ultimo = i === pasos.length - 1;
      atras.disabled = !i; sig.style.display = ultimo ? 'none' : ''; nav.style.display = ultimo ? '' : 'none';
      E.id.paso[m.id] = i; guardaSolo();
      if (mueve) puntos.scrollIntoView({ block: 'start' });
    };
    pasos.forEach((p, k) => puntos.append(el('button', { type: 'button', 'aria-label': `Paso ${k + 1}`, onclick: () => pon(k, true) }, String(k + 1))));
    cab.after(puntos); hoja.insertBefore(el('div', { class: 'id-mueve' }, atras, sig), nav);
    pon(Math.min(E.id.paso[m.id] || 0, pasos.length - 1));
  }
  window.GUIA_IDIOMA = { normal, aceptada, diferencia, vencidas, presenta, califica, entendidas, estado: () => E };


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
