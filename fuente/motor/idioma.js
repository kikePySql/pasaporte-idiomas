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
      instr.innerHTML = `Toca cada ${foto ? 'círculo' : 'dibujo'}: oye la palabra y mírala.`; bar.pon(vistos.size, bots.length);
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
