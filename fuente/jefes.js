/* El jefe final de cada guía: dibujado con código, sin imágenes. El motor de la pelea (lápiz, tiros, arena) es el de la app de matemáticas (guias-e-informes, app-mates/fuente/jefes.js).
   JEFES[<guía>] = { n: nombre, r: rasgo, fondo: escena de PX, heroe: sprite, tiro: lo que lanza la persona, cae: lo que lanza el jefe, d(k, t, e) }. Hoja de 110 × 78, piso en y = 74; e = { at, go, hp, risa }.
   ARENA(lienzo, jefe) anima la pelea: golpe(resto), ataca(), gana(), pierde(), para(). */
(function () {
  const LJ = 110, HJ = 78, W = 384, H = 156, seno = Math.sin, quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lapiz(x) {
    const f = c => { x.fillStyle = c; }, k = {
      x, caja: (a, b, w, h, c, r) => { f(c); x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r || 0) : x.rect(a, b, w, h); x.fill(); },
      circ: (a, b, r, c) => { f(c); x.beginPath(); x.arc(a, b, Math.max(0, r), 0, 7); x.fill(); },
      elip: (a, b, r, s, c, g) => { f(c); x.beginPath(); x.ellipse(a, b, Math.max(0, r), Math.max(0, s), g || 0, 0, 7); x.fill(); },
      /* las esquinas suaves (menos de 40°) se redondean: así una curva hecha con pocos puntos no muestra lados */
      poli: (p, c) => { f(c); x.beginPath(); const n = p.length, m = i => [(p[i][0] + p[(i + 1) % n][0]) / 2, (p[i][1] + p[(i + 1) % n][1]) / 2]; x.moveTo(...m(n - 1));
        for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], q = p[i], b = p[(i + 1) % n], u = Math.atan2(q[1] - a[1], q[0] - a[0]), v = Math.atan2(b[1] - q[1], b[0] - q[0]), g = Math.abs(((v - u + 9.4248) % 6.2832) - 3.1416); if (g < 0.7) x.quadraticCurveTo(q[0], q[1], ...m(i)); else { x.lineTo(q[0], q[1]); x.lineTo(...m(i)); } } x.closePath(); x.fill(); },
      linea: (p, c, w) => { x.strokeStyle = c; x.lineWidth = w || 2; x.lineCap = x.lineJoin = 'round'; x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); },
      arco: (a, b, r, i, j, c, w) => { x.strokeStyle = c; x.lineWidth = w || 2; x.beginPath(); x.arc(a, b, r, i, j); x.stroke(); },
      /* ojos: miran a la persona (a la izquierda), parpadean, se cierran con el golpe y fruncen el ceño al atacar */
      ojos: (a, b, sep, r, t, e, o) => { o = Object.assign({ bl: '#fff', pu: '#1b1530', ce: '#1b1530' }, o); [-1, 1].forEach(s => { const q = a + s * sep;
        if (e.go > 0.35) return k.linea([[q - r * 0.8 * s, b - r * 0.7], [q + r * 0.5 * s, b], [q - r * 0.8 * s, b + r * 0.7]], o.ce, 2);
        const cierra = t % 3.4 < 0.13 ? 0.15 : e.risa ? 0.35 : 1; k.elip(q, b, r, r * 1.1 * cierra, o.bl); if (cierra > 0.3) k.circ(q - r * 0.3, b + r * 0.12, r * 0.5, o.pu);
        k.linea([[q - s * r * 1.05, b - r * (e.at > 0 ? 0.75 : 1.05)], [q + s * r * 1.05, b - r * (e.at > 0 ? 1.7 : 1.4)]], o.ce, 2); }); }
      , encoge: z => { x.translate(55 * (1 - z), 75 * (1 - z)); x.scale(z, z); }   // más pequeño, con los pies en el piso: para los que llevan sombrero o saltan
    }; return k;
  }
  const dientes = (k, x, y, w, n, h, c) => { for (let i = 0; i < n; i++) k.poli([[x + i * w / n, y], [x + (i + 1) * w / n, y], [x + (i + 0.5) * w / n, y + h]], c || '#fff'); };

  /* ——— los cuatro jefes de A0: cosas de Nueva York que se pusieron difíciles ——— */
  const JEFES = {
    g1: { n: 'Don Bocina', r: 'el taxi que habla rapidísimo', fondo: 'cuadra', heroe: 'coo', tiro: 'carta', cae: 'pito', d(k, t, e) {
      const b = Math.abs(seno(t * 7)) * (e.go > 0 ? 0 : 1.6), y = b - e.at * 5, r = e.hp < 0.35, c = r ? '#e8853a' : '#f7bd2b', o = r ? '#a8501c' : '#b87a10', m = 5 + e.at * 7 + (e.risa ? 4 : 0) + Math.abs(seno(t * 11)) * 2;
      [-1, 1].forEach(s => { const mx = 57 + s * (47 - e.at * 3), my = 40 - seno(t * 3 + s) * 3 - e.at * 14; k.linea([[57 + s * 34, 50 + y], [57 + s * 44, 52 + y], [mx, my]], '#2a2230', 4.5); k.circ(mx, my, 5.5, '#fff'); k.linea([[mx - 3, my - 3], [mx - 4, my - 8]], '#fff', 3); k.linea([[mx + 1, my - 4], [mx + 2, my - 9]], '#fff', 3); });
      k.caja(26, 62, 15, 13, '#1d1922', 4); k.caja(73, 62, 15, 13, '#1d1922', 4); k.caja(43, 1 + y, 28, 9, '#1d1922', 2); k.caja(45, 2.5 + y, 24, 6, Math.floor(t * 3) % 2 || e.at ? '#fff3b0' : '#f2c14e', 1); ['T', 'A', 'X', 'I'].forEach((l, i) => { k.x.fillStyle = '#1d1922'; k.x.font = '800 5.5px system-ui,sans-serif'; k.x.fillText(l, 47.5 + i * 5.3, 7.6 + y); });
      k.poli([[33, 36 + y], [39, 12 + y], [75, 12 + y], [81, 36 + y]], o); k.poli([[36, 36 + y], [42, 14 + y], [72, 14 + y], [78, 36 + y]], c); k.poli([[38, 34 + y], [44, 16 + y], [70, 16 + y], [76, 34 + y]], '#26384f'); k.poli([[40, 33 + y], [45, 18 + y], [52, 18 + y], [46, 33 + y]], '#4b6a8c');
      k.ojos(57, 25 + y, 11, 6.5, t, e); k.caja(22, 34 + y, 70, 34, o, 8); k.caja(24, 35 + y, 66, 30, c, 7); k.caja(24, 35 + y, 66, 5, '#ffdf7a', 4); for (let i = 0; i < 12; i++) k.caja(25 + i * 5.4, 41 + y + (i % 2) * 2.4, 5.4, 2.4, '#1d1922');
      [-1, 1].forEach(s => { k.circ(57 + s * 25, 53 + y, 6.4, '#fff7d8'); k.circ(57 + s * 25, 53 + y, 4, e.at > 0 ? '#ff7a5a' : '#ffe08a'); }); k.caja(41, 49 + y, 32, m + 3, '#1d1922', 4); k.caja(44, 50.5 + y, 26, 2.6, '#e9edf2', 1); if (m > 6) k.elip(57, 51 + y + m, 8, 2.4, '#ff7a86'); k.caja(20, 64 + y, 74, 5, '#c9d0da', 2);
      if (e.hp < 0.6) { k.linea([[70, 17 + y], [65, 23 + y], [70, 28 + y]], '#eaf4ff', 1.2); k.linea([[28, 45 + y], [33, 50 + y], [30, 57 + y]], o, 1.6); } if (r) [0, 1, 2].forEach(i => { const q = (t * 0.8 + i * 0.33) % 1; k.circ(57 + seno(t * 2 + i) * 6, 12 - q * 12 + y, 3 + q * 3, `rgba(230,230,240,${0.7 * (1 - q)})`); }); } },

    g2: { n: 'Torno Tragón', r: 'el torniquete que se come los tiquetes', fondo: 'ciudad', heroe: 'coo', tiro: 'carta', cae: 'tiquete', d(k, t, e) {
      const g = t * 0.9 + e.go * 5 + e.at * 3, m = 5 + e.at * 8 + (e.risa ? 4 : 0), r = e.hp < 0.35, c = r ? '#9a6a72' : '#8fa3ba', s1 = r ? '#6b434b' : '#5b6f88';
      k.caja(28, 68, 58, 7, '#2a3444', 2); k.caja(35, 10, 44, 60, '#34435a', 6); k.caja(37, 11, 40, 56, s1, 5); k.caja(37, 11, 30, 56, c, 5); k.caja(40, 14, 5, 48, '#c9d6e4', 2);
      [0, 1, 2].forEach(i => { const a = g + i * 2.094, x = 82 + Math.cos(a) * 21, y = 46 + seno(a) * 21; k.linea([[82, 46], [x, y]], '#34435a', 7); k.linea([[82, 46], [x, y]], '#dfe7f0', 3.4); k.circ(x, y, 3.4, '#f5c02e'); }); k.circ(82, 46, 7, '#34435a'); k.circ(82, 46, 4.4, '#f5c02e');
      k.caja(40, 3, 34, 11, '#1b2432', 3); k.circ(47, 8.500, 3.4, e.hp < 0.6 || e.at ? '#ff5a5a' : '#5b2730'); k.circ(57, 8.500, 3.4, Math.floor(t * 2) % 2 ? '#ffd36e' : '#5e4a24'); k.circ(67, 8.500, 3.4, e.go ? '#7bf29a' : '#24523a');
      k.ojos(55, 27, 9, 6.4, t, e); k.caja(41, 40, 28, m + 4, '#1b2432', 3); [0, 1, 2, 3].forEach(i => { k.poli([[43 + i * 6.200, 41], [48.500 + i * 6.200, 41], [45.700 + i * 6.200, 45]], '#f1f5fa'); }); const q = (t * 0.5) % 1; if (!e.go) { k.caja(49, 43 + m - q * 5, 12, 11, '#f5c02e', 1); k.caja(49, 46 + m - q * 5, 12, 2, '#1b1530'); }
      k.caja(28, 30 + seno(t * 2) * 2 - e.at * 12, 8, 24, '#34435a', 4); k.circ(32, 56 + seno(t * 2) * 2 - e.at * 26, 5, '#dfe7f0'); if (e.hp < 0.6) k.linea([[70, 16], [66, 22], [71, 28], [67, 33]], '#34435a', 1.6); } },

    g3: { n: 'Cucú Fiestero', r: 'el reloj que enreda todas las horas', fondo: 'festival', heroe: 'coo', tiro: 'carta', cae: 'nota', d(k, t, e) {
      const v = seno(t * 3) * 2, r = e.hp < 0.35, c = r ? '#b04a4a' : '#a5643a', o = '#5a3018', p = seno(t * 3) * 0.45, al = Math.max(0, seno(t * 1.1)) * 8 + e.at * 14;
      [-1, 1].forEach(s => { const x = 57 + s * 9 + seno(p) * 14; k.linea([[57 + s * 9, 60], [x, 72]], '#d8b25a', 1.8); k.elip(x, 73, 3.4, 4.600, '#7a4a28'); }); k.poli([[16, 30], [57, 0], [98, 30], [92, 35], [57, 9], [22, 35]], o); k.poli([[25, 32], [57, 8], [89, 32], [86, 64], [28, 64]], c); k.poli([[25, 32], [57, 8], [57, 64], [28, 64]], r ? '#c86060' : '#bd7a4a');
      [[20, 31], [30, 23], [84, 23], [94, 31]].forEach(([a, b], i) => k.elip(a, b, 6, 3.4, i % 2 ? '#6fbf6a' : '#4f9a56', i < 2 ? -0.6 : 0.6)); k.circ(57, 41, 22, o); k.circ(57, 41, 19.500, '#fff3d6'); for (let i = 0; i < 12; i++) k.circ(57 + seno(i * 0.5236) * 16.500, 41 - Math.cos(i * 0.5236) * 16.500, i % 3 ? 0.9 : 1.8, '#5a3018');
      const h = t * (e.at ? 9 : 1.6) + e.go * 6; k.linea([[57, 45], [57 + seno(h) * 14, 45 - Math.cos(h) * 11]], '#c23a55', 2.4); k.linea([[57, 45], [57 + seno(h * 0.4) * 9, 45 - Math.cos(h * 0.4) * 8]], '#2a1a30', 2.8); k.ojos(57, 36, 8, 5.500, t, e); k.elip(57, 52, 7, 2.4 + e.at * 4 + (e.risa ? 2 : 0), '#7a2436');
      k.caja(50, 12, 14, 12, '#2a1a30', 3); k.linea([[57, 19], [57 - al, 17 + v * 0.3]], '#8b93a8', 2.600); k.circ(56 - al, 16 + v * 0.3, 5.500, '#ffd34d'); k.poli([[51 - al, 15 + v * 0.3], [44 - al, 17 + v * 0.3], [51 - al, 19 + v * 0.3]], '#ff8a33'); k.circ(54.500 - al, 14.500 + v * 0.3, 1.2, '#1b1530'); k.poli([[52 - al, 11], [60 - al, 11], [56 - al, 3]], '#e0528a'); k.circ(56 - al, 3, 1.8, '#fff');
      if (e.hp < 0.6) k.linea([[69, 28], [64, 35], [70, 41]], '#8a6a4a', 1.4); } },

    g4: { n: 'Nubarrón', r: 'la nube que daña todos los planes', fondo: 'claro', heroe: 'coo', tiro: 'carta', cae: 'gotaza', d(k, t, e) {
      const v = seno(t * 1.8) * 3, r = e.hp < 0.35, o = r ? '#8a5a86' : '#46587a', c = r ? '#c79ac2' : '#7d93b8', l = r ? '#ecd0e8' : '#aebfdb', b = [[30, 34, 15], [44, 23, 17], [63, 19, 19], [80, 29, 15], [88, 38, 11], [57, 38, 22], [38, 40, 14], [76, 41, 14]], h = i => seno(t * 2 + i) * 0.9 + e.at * 1.5;
      for (let i = 0; i < 7; i++) { const q = (t * 1.3 + i * 0.29) % 1, x = 30 + i * 9; k.linea([[x - q * 3, 55 + q * 14], [x - 1.4 - q * 3, 59 + q * 14]], '#7cc4e8', 2.2); } k.elip(57, 74, 30 + seno(t * 3) * 2, 2.600, '#8fd0f0');
      b.forEach(([x, y, q], i) => k.circ(x, y + v, q + h(i) + 1.4, o)); b.forEach(([x, y, q], i) => k.circ(x, y + v - 1, q + h(i) - 1, c)); [[42, 18, 10], [62, 12, 12], [28, 29, 8]].forEach(([x, y, q], i) => k.circ(x, y + v, q + h(i) * 0.6, l));
      [-1, 1].forEach(s => { const z = 57 + s * (45 - e.at * 4), y = 42 + v - e.at * 18 + seno(t * 3 + s) * 3; k.circ(z, y, 7, o); k.circ(z, y - 0.5, 5.4, l); }); k.ojos(56, 28 + v, 11, 7.4, t, e, { ce: '#2b3650' }); k.elip(56, 43 + v, 9, 3.4 + e.at * 5 + (e.risa ? 3 : 0), '#2b3650'); if (e.at < 0.3 && !e.risa) k.elip(56, 46.500 + v, 9, 3.4, c); else k.elip(56, 45 + v + e.at * 3, 5, 2, '#ff8fa3');
      k.elip(41, 38 + v, 4, 2.4, '#e79ab8'); k.elip(71, 38 + v, 4, 2.4, '#e79ab8'); if (e.at > 0 || Math.floor(t * 1.4) % 4 === 0) { k.poli([[84, 50 + v], [92, 50 + v], [88, 58 + v], [94, 58 + v], [82, 72], [86, 62 + v], [80, 62 + v]], '#ffd34d'); } } },

    /* ——— los cinco del nivel A1: Londres, San Francisco, Toronto, Dublín y Sídney ——— */
    g5: { n: 'Sir Hervor', r: 'la tetera que nunca encuentra nada', fondo: 'teLluvia', heroe: 'coo', tiro: 'carta', cae: 'terron', d(k, t, e) {
      k.encoge(0.86);
      const v = Math.abs(seno(t * 5)) * (e.go > 0 ? 0 : 1.5), r = e.hp < 0.35, o = r ? '#8c2f3a' : '#2f4f8f', c = r ? '#d9656a' : '#f4efe4', s = r ? '#b8474f' : '#d9d0bf', f = r ? '#ffd0b0' : '#3f6fc4', y = -v - e.at * 3, tapa = Math.abs(seno(t * 9)) * (r ? 4 : 1.6) + e.at * 7;
      [0, 1, 2].forEach(i => { const q = (t * (0.6 + e.at) + i * 0.33) % 1; k.circ(9 - q * 5 + seno(t * 3 + i) * 2, 24 - q * 20 + y, 3 + q * 4, `rgba(240,240,250,${0.7 * (1 - q)})`); });
      k.arco(89, 44 + y, 14, -1.7, 1.7, o, 7); k.arco(89, 44 + y, 14, -1.7, 1.7, f, 3.4);
      k.poli([[33, 60 + y], [21, 44 + y], [15, 28 + y], [5, 26 + y], [9, 21 + y], [22, 22 + y], [29, 36 + y], [40, 42 + y]], o); k.poli([[34, 56 + y], [24, 43 + y], [18, 28 + y], [12, 25 + y], [20, 25 + y], [27, 38 + y], [38, 44 + y]], c);
      k.elip(58, 72, 22, 3.5, o); k.elip(58, 47 + y, 34, 25, o); k.elip(58, 46.5 + y, 31.5, 22.8, s); k.elip(56, 45 + y, 29, 20.500, c); k.elip(41, 33 + y, 6, 3, '#fff', -0.6);
      [[34, 56], [82, 56], [44, 63], [72, 63], [58, 66]].forEach(([a, b], i) => { [0, 1, 2, 3, 4].forEach(j => k.circ(a + seno(j * 1.257) * 2.6, b + y + Math.cos(j * 1.257) * 2.6, 1.7, f)); k.circ(a, b + y, 1.5, '#ffd36e'); });
      k.elip(58, 25 + y - tapa, 20, 5.5, o); k.elip(58, 23.5 + y - tapa, 18, 4.500, s); k.poli([[43, 22 + y - tapa], [48, 14 + y - tapa], [68, 14 + y - tapa], [73, 22 + y - tapa]], c); k.caja(46, 9 + y - tapa, 24, 4, '#1d1b2a', 1); k.caja(50, -1 + y - tapa, 16, 11, '#1d1b2a', 1.5); k.caja(50, 6 + y - tapa, 16, 2.6, '#c8364a');
      k.ojos(55, 40 + y, 10, 6.6, t, e); k.circ(65, 40 + y, 0.1, o); k.arco(65, 40 + y, 8.600, 0, 6.3, '#d8a73a', 1.600); k.linea([[72, 45 + y], [76, 54 + y]], '#d8a73a', 1.2);
      const m = 2.4 + e.at * 5 + (e.risa ? 3 : 0); k.elip(54, 55 + y + m * 0.4, 7, m, '#5a1f30'); k.poli([[54, 50 + y], [44, 47 + y], [38, 51 + y], [45, 53 + y]], '#6b4a34'); k.poli([[54, 50 + y], [64, 47 + y], [70, 51 + y], [63, 53 + y]], '#6b4a34');
      if (e.hp < 0.6) k.linea([[78, 32 + y], [73, 38 + y], [79, 43 + y], [75, 49 + y]], o, 1.5); } },

    g6: { n: 'Capitán Bigotes', r: 'el león marino dueño del muelle', fondo: 'puerto', heroe: 'coo', tiro: 'carta', cae: 'pez', d(k, t, e) {
      k.encoge(0.9);
      const v = seno(t * 2.2) * 2, r = e.hp < 0.35, o = r ? '#5a2430' : '#3b2a2a', c = r ? '#b0606a' : '#8a6350', l = r ? '#d99a9a' : '#b98d72', x = -e.at * 6, y = v - e.at * 5;
      k.caja(14, 68, 88, 7, '#6b4a30', 2); for (let i = 0; i < 6; i++) k.caja(16 + i * 14.500, 69, 12.500, 2, '#9a6f49', 1);
      k.poli([[78, 60], [100, 54 + seno(t * 4) * 4], [107, 45 + seno(t * 4) * 5], [104, 60], [109, 68], [96, 66], [80, 70]], o); k.poli([[80, 62], [99, 57 + seno(t * 4) * 4], [104, 50 + seno(t * 4) * 5], [102, 61], [104, 65], [94, 64]], c);
      k.poli([[36, 70], [32, 46], [40 + x, 24 + y], [66 + x, 20 + y], [84, 42], [92, 60], [88, 70]], o); k.poli([[38, 68], [35, 46], [43 + x, 26 + y], [64 + x, 23 + y], [81, 43], [88, 60], [85, 68]], c); k.elip(50, 56, 13, 13, l);
      const a = seno(t * 5) * 3 + e.at * 16; k.poli([[68, 50], [84, 60 - a], [90, 70 - a * 1.4], [78, 70 - a], [64, 60]], o); k.poli([[69, 52], [82, 61 - a], [86, 68 - a * 1.4], [77, 67 - a], [66, 59]], l); k.poli([[36, 52], [22, 62 - a * 0.6], [16, 70 - a], [30, 71 - a * 0.4], [42, 62]], o); k.poli([[36, 55], [24, 63 - a * 0.6], [20, 68 - a], [30, 68 - a * 0.4], [40, 61]], l);
      k.circ(50 + x, 27 + y, 21, o); k.circ(50 + x, 27 + y, 19, c); const m = 3 + e.at * 6 + (e.risa ? 3 : 0); k.elip(43 + x, 40 + y + m * 0.4, 7, m, '#4a1626'); k.poli([[38 + x, 38 + y], [41 + x, 38 + y], [39.5 + x, 43 + y]], '#fff'); k.poli([[45 + x, 38 + y], [48 + x, 38 + y], [46.5 + x, 43 + y]], '#fff');
      k.circ(37 + x, 34 + y, 7.5, l); k.circ(48 + x, 34 + y, 7.5, l); k.elip(42 + x, 29 + y, 5, 3.4, '#1d1520'); k.circ(40.500 + x, 28 + y, 1.1, '#fff');
      [[33, 33], [33, 36], [52, 33], [52, 36]].forEach(([p, q], i) => k.linea([[p + x, q + y], [p + x + (i < 2 ? -14 : 14), q + y + (i % 2 ? 4 : -2) + seno(t * 6 + i) * 1.4]], '#fff4e0', 1.2)); k.ojos(45 + x, 20 + y, 9, 5.400, t, e);
      k.elip(51 + x, 9 + y, 20, 4, '#14243f'); k.poli([[34 + x, 8 + y], [31 + x, -1 + y], [52 + x, -4 + y], [71 + x, -1 + y], [68 + x, 8 + y]], '#f2f4f8'); k.caja(34 + x, 5 + y, 34, 4, '#1f3a68', 1); k.circ(51 + x, 2 + y, 3, '#ffd34d'); if (e.hp < 0.6) { k.linea([[60 + x, 24 + y], [68 + x, 30 + y]], '#ffe0d0', 3); k.linea([[67 + x, 24 + y], [61 + x, 30 + y]], '#ffe0d0', 3); } } },

    g7: { n: 'Don Antifaz', r: 'el mapache que vacía el mercado', fondo: 'polar', heroe: 'coo', tiro: 'carta', cae: 'arce', d(k, t, e) {
      k.encoge(0.92);
      const v = seno(t * 2.6) * 1.6, r = e.hp < 0.35, o = r ? '#4a2c44' : '#2c3140', c = r ? '#a4788f' : '#8a93a6', l = '#e8ebf2', y = v - e.at * 6, w = seno(t * 3) * 5;
      [0, 1, 2, 3, 4, 5].forEach(i => k.circ(84 + i * 3.4 + w * i * 0.12, 64 - i * 7.500, 9 - i * 0.7, o)); [0, 1, 2, 3, 4, 5].forEach(i => k.circ(84 + i * 3.4 + w * i * 0.12, 64 - i * 7.500, 7.4 - i * 0.7, i % 2 ? o : c));
      k.elip(57, 60, 28, 16, o); k.elip(57, 60, 25.500, 14, c); k.elip(55, 63, 16, 10, l); k.elip(40, 73, 9, 3.400, o); k.elip(72, 73, 9, 3.400, o);
      k.poli([[33, 48], [81, 48], [79, 56], [57, 60], [35, 56]], '#c8364a'); k.poli([[66, 54], [76, 52], [80, 70], [70, 71]], '#a52a3d'); [38, 48, 58, 68].forEach(q => k.caja(q, 49, 3, 7, '#f2d06b'));
      [-1, 1].forEach(s => { k.poli([[55 + s * 12, 14 + y], [55 + s * 27, -1 + y], [55 + s * 28, 20 + y]], o); k.poli([[55 + s * 16, 13 + y], [55 + s * 25, 4 + y], [55 + s * 25, 17 + y]], '#e8a0b0'); });
      k.elip(55, 30 + y, 32, 23, o); k.elip(55, 30 + y, 29.500, 20.500, c); k.poli([[27, 33 + y], [40, 21 + y], [55, 27 + y], [70, 21 + y], [83, 33 + y], [70, 41 + y], [55, 35 + y], [40, 41 + y]], o); k.poli([[32, 21 + y], [44, 15 + y], [52, 23 + y], [40, 20 + y]], l); k.poli([[78, 21 + y], [66, 15 + y], [58, 23 + y], [70, 20 + y]], l); k.poli([[52, 10 + y], [58, 10 + y], [57, 26 + y], [53, 26 + y]], o);
      k.elip(53, 41 + y, 12, 8, l); k.elip(51, 37 + y, 4.400, 3, '#1b1526'); const m = 2 + e.at * 6 + (e.risa ? 3 : 0); k.elip(52, 44 + y + m * 0.3, 5.500, m, '#5a1a2c'); k.poli([[48, 43 + y], [51, 43 + y], [49.5, 46.500 + y]], '#fff'); k.ojos(55, 30 + y, 13, 6, t, e, { ce: '#0f1220' });
      const a = e.at * 18 + seno(t * 4) * 2; k.linea([[34, 56], [20, 52 - a]], o, 9); k.linea([[34, 56], [20, 52 - a]], c, 5.500); k.circ(18, 51 - a, 6, o); k.linea([[78, 56], [90, 50 - seno(t * 4) * 2]], o, 9); k.poli([[82, 46], [100, 46], [97, 58], [85, 58]], '#8a5a2b'); k.poli([[84, 48], [98, 48], [96, 51], [85, 51]], '#c98d4e'); k.circ(88, 44, 4.500, '#e04848'); k.circ(95, 44, 4.500, '#ffb13d'); k.circ(91.500, 40, 4.500, '#7cc06a'); k.circ(86, 55, 4.600, o);
      if (e.hp < 0.6) { k.linea([[74, 14 + y], [80, 20 + y]], '#ffe6d8', 3); k.linea([[80, 14 + y], [74, 20 + y]], '#ffe6d8', 3); } } },

    g8: { n: 'Arpa Embrujada', r: 'la que revuelve todo lo que pasó', fondo: 'castillo', heroe: 'coo', tiro: 'carta', cae: 'nota', d(k, t, e) {
      k.encoge(0.95);
      const v = seno(t * 2) * 2.5, r = e.hp < 0.35, o = r ? '#6a1f2a' : '#6b4310', c = r ? '#d9604a' : '#e0a63a', l = r ? '#ffb08a' : '#ffdf8a', y = v - e.at * 5, vib = (e.at * 3 + e.go * 4 + 0.7);
      k.elip(58, 74, 26, 3, 'rgba(120,255,170,.35)'); k.poli([[34, 72], [40, 63 + y], [84, 63 + y], [90, 72], [88, 75], [36, 75]], o); k.poli([[38, 71], [43, 65 + y], [82, 65 + y], [86, 71]], c);
      k.poli([[78, 66 + y], [90, 12 + y], [98, 14 + y], [90, 66 + y]], o); k.poli([[81, 64 + y], [91, 15 + y], [95, 16 + y], [87, 64 + y]], c);
      k.poli([[20, 16 + y], [24, 6 + y], [36, 3 + y], [52, 12 + y], [70, 14 + y], [84, 2 + y], [98, 4 + y], [99, 16 + y], [86, 15 + y], [70, 25 + y], [50, 23 + y], [34, 14 + y], [28, 18 + y]], o); k.poli([[23, 14 + y], [26, 8 + y], [36, 6 + y], [52, 15 + y], [70, 17 + y], [85, 5 + y], [95, 7 + y], [96, 13 + y], [85, 12 + y], [70, 22 + y], [51, 20 + y], [35, 11 + y], [27, 15 + y]], l);
      for (let i = 0; i < 6; i++) { const a = 49 + i * 7, b = 22 + (i > 3 ? -(i - 3) * 4 : 0) + y; k.linea([[a, b], [a + seno(t * 40 + i) * vib, (b + 64) / 2 + y / 2], [a + 2, 64 + y]], i % 2 ? '#eafff0' : '#9ff5c0', 1.1); }
      k.poli([[22, 16 + y], [38, 14 + y], [47, 34 + y], [46, 52 + y], [54, 66 + y], [36, 67 + y], [30, 52 + y], [24, 38 + y]], o); k.poli([[25, 18 + y], [36, 17 + y], [44, 35 + y], [43, 53 + y], [49, 64 + y], [38, 64 + y], [33, 51 + y], [27, 37 + y]], c);
      k.elip(36, 32 + y, 17, 16, o); k.elip(36, 32 + y, 14.600, 13.800, l); k.ojos(35, 28 + y, 7, 5, t, e); const m = 2.4 + e.at * 5 + (e.risa ? 3 : 0); k.elip(34, 39 + y, 6.500, m, '#5a1230'); k.elip(25, 35 + y, 2.600, 1.600, '#f08a7a'); k.elip(46, 35 + y, 2.600, 1.600, '#f08a7a');
      [[-2, -2], [2, -2], [0, -5]].forEach(([a, b]) => k.circ(88 + a * 1.5, 38 + b * 1.2 + y, 3, '#3fae62')); k.linea([[88, 38 + y], [88, 43 + y]], '#3fae62', 1.6); [[-3, -1], [3, -1], [0, -5]].forEach(([a, b]) => k.circ(62 + a, 70 + b * 0.8, 2.400, '#3fae62'));
      [-1, 1].forEach(s => { const q = 40 + seno(t * 3 + s) * 3 - e.at * 14; k.circ(s < 0 ? 12 - e.at * 4 : 104, q + y, 5.500, '#eafff0'); [-3, 0, 3].forEach(j => k.linea([[(s < 0 ? 12 - e.at * 4 : 104) + j, q - 3 + y], [(s < 0 ? 12 - e.at * 4 : 104) + j * 1.4, q - 9 + y]], '#eafff0', 2.400)); });
      if (e.hp < 0.6) { k.linea([[30, 50 + y], [35, 54 + y], [33, 60 + y]], o, 1.500); k.linea([[70, 22 + y], [74, 34 + y], [68, 40 + y]], '#eafff0', 1.200); } } },

    g9: { n: 'Rocky Salto', r: 'el canguro que boxea con tus planes', fondo: 'palmas', heroe: 'coo', tiro: 'carta', cae: 'bumeran', d(k, t, e) {
      k.encoge(0.86);
      const j = Math.abs(seno(t * 4)) * (e.go > 0 ? 0 : 4) + e.at * 4, y = -j, r = e.hp < 0.35, o = r ? '#6a2a22' : '#6e3d1f', c = r ? '#d06a50' : '#c47c42', l = r ? '#ffd0b8' : '#f3d3a4', p = e.at * 24, w = seno(t * 8) * 2;
      k.poli([[68, 56 + y], [88, 62], [106, 72], [108, 75], [84, 74], [62, 68 + y]], o); k.poli([[70, 59 + y], [87, 65], [103, 73], [84, 72], [66, 66 + y]], c);
      [[46, 0], [66, 1]].forEach(([a, i]) => { k.elip(a + 4, 62 + y, 12, 9, o, 0.4); k.elip(a + 4, 62 + y, 9.600, 6.800, c, 0.4); k.elip(a - 5, 73 + y * 0.5, 14, 3.600, o); k.elip(a - 5, 72.500 + y * 0.5, 11.500, 2.200, c); });
      k.elip(58, 48 + y, 19, 20, o); k.elip(58, 48 + y, 16.500, 17.600, c); k.elip(54, 51 + y, 11, 14, l); k.caja(39, 57 + y, 37, 7, '#c8364a', 3); k.caja(50, 55.500 + y, 11, 10, '#ffd34d', 2); k.circ(55.500, 60.500 + y, 3, '#c8902a');
      k.linea([[70, 40 + y], [82, 44 + y + w]], o, 9); k.linea([[70, 40 + y], [82, 44 + y + w]], c, 5.600); k.circ(86, 40 + y + w, 9.500, '#8f1f30'); k.circ(86, 40 + y + w, 7.600, '#e0405a'); k.circ(83, 37 + y + w, 2.200, '#ff9db0');
      [[44, -8, 0], [62, 6, 1]].forEach(([a, s]) => { k.poli([[a - 1, 14 + y], [a + s - 5, -6 + y], [a + s + 4, -7 + y], [a + 10, 13 + y]], o); k.poli([[a + 2, 12 + y], [a + s - 2, -3 + y], [a + s + 2, -3 + y], [a + 7, 12 + y]], '#f0a89a'); });
      k.elip(54, 23 + y, 16.500, 14, o); k.elip(54, 23 + y, 14, 11.800, c); k.elip(41, 28 + y, 12, 8.500, o); k.elip(41, 28 + y, 10, 6.600, l); k.elip(32, 25 + y, 4, 3, '#1b1526'); const m = 1.6 + e.at * 5 + (e.risa ? 2.4 : 0); k.elip(40, 32 + y + m * 0.3, 5.500, m, '#5a1a2c'); k.ojos(52, 20 + y, 7, 4.800, t, e); k.caja(39, 11 + y, 31, 4, '#2f8fc0', 2); k.poli([[68, 11 + y], [78, 8 + y + w], [79, 15 + y + w], [69, 15 + y]], '#2f8fc0');
      k.linea([[46, 41 + y], [28 - p * 0.5, 46 + y - w - p * 0.3]], o, 9); k.linea([[46, 41 + y], [28 - p * 0.5, 46 + y - w - p * 0.3]], c, 5.600); const gx = 23 - p * 0.55, gy = 44 + y - w - p * 0.3; k.circ(gx, gy, 10.500, '#8f1f30'); k.circ(gx, gy, 8.600, '#e0405a'); k.circ(gx - 3, gy - 3, 2.400, '#ff9db0'); k.caja(gx + 5, gy - 4, 4, 9, '#fff', 1);
      if (e.hp < 0.6) { k.linea([[60, 26 + y], [66, 31 + y]], '#fff0e0', 3); k.linea([[66, 26 + y], [60, 31 + y]], '#fff0e0', 3); } } }
  };

  /* lo que se lanzan: cada uno se dibuja centrado en (0, 0) */
  const TIRO = {
    terron: (k, g) => { const p = (a, b) => [Math.cos(g) * a - seno(g) * b, seno(g) * a + Math.cos(g) * b]; k.poli([p(-7, -7), p(7, -7), p(7, 7), p(-7, 7)], '#c9cfe0'); k.poli([p(-5.5, -5.5), p(5.5, -5.5), p(5.5, 5.5), p(-5.5, 5.5)], '#fff'); k.circ(...p(-2, -2), 1, '#c9cfe0'); k.circ(...p(2.5, 1.5), 1, '#c9cfe0'); },
    arce: (k, g) => { const p = (a, b) => [Math.cos(g * 0.7) * a - seno(g * 0.7) * b, seno(g * 0.7) * a + Math.cos(g * 0.7) * b]; k.linea([p(0, 3), p(0, 11)], '#8e3229', 1.8); k.poli([[0, -11], [3, -5], [7, -7], [6, -2], [11, -1], [7, 3], [8, 6], [0, 5], [-8, 6], [-7, 3], [-11, -1], [-6, -2], [-7, -7], [-3, -5]].map(q => p(...q)), '#e8503a'); },
    bumeran: (k, g) => { const p = (a, b) => [Math.cos(g * 2) * a - seno(g * 2) * b, seno(g * 2) * a + Math.cos(g * 2) * b]; k.linea([p(-9, 6), p(0, -5), p(9, 6)], '#6e3d1f', 7); k.linea([p(-9, 6), p(0, -5), p(9, 6)], '#e0a050', 4.4); k.circ(...p(-6, 2.5), 1.3, '#c8364a'); k.circ(...p(6, 2.5), 1.3, '#c8364a'); },
    carta: (k, g) => { const p = (a, b) => [Math.cos(seno(g) * 0.4) * a - seno(seno(g) * 0.4) * b, seno(seno(g) * 0.4) * a + Math.cos(seno(g) * 0.4) * b]; k.poli([p(-10, -7), p(10, -7), p(10, 7), p(-10, 7)], '#fffaf0'); k.linea([p(-9, -6), p(0, 2), p(9, -6)], '#c9574a', 1.6); k.circ(...p(6, 3), 2, '#eebb5e'); },
    pito: k => { [4, 8, 12].forEach((r, i) => k.arco(6, 0, r, 2.3, 4, ['#ffd36e', '#ff9a5e', '#ff5a7a'][i], 2.6)); },
    tiquete: (k, g) => { const c = Math.cos(g), s = seno(g); k.linea([[-8 * c, -8 * s], [8 * c, 8 * s]], '#f5c02e', 10); k.linea([[-7 * c, -7 * s], [7 * c, 7 * s]], '#1b1530', 2); },
    nota: (k, g) => { k.elip(-3, 5, 4.5, 3.5, '#1b1530', -0.4); k.elip(-3, 5, 3.2, 2.4, '#ffd36e', -0.4); k.linea([[0, 4], [0, -8], [6, -5]], '#ffd36e', 2.4); }, rayo: k => { k.poli([[-9, 1], [1, -8], [0, -2], [9, -3], [-1, 8], [0, 2]], '#ff5a7a'); k.poli([[-5, 1], [0, -4], [0, 0], [5, -1], [0, 4], [0, 1]], '#ffd0da'); },
    estrella: (k, g) => { const p = []; for (let i = 0; i < 10; i++) { const a = g + i * 0.628, r = i % 2 ? 3.6 : 8; p.push([seno(a) * r, Math.cos(a) * r]); } k.poli(p, '#ffe08a'); k.circ(0, 0, 2.4, '#fff'); }, gota: k => { k.circ(0, 1, 6, '#3c9a68'); k.circ(-1, 0, 4.4, '#8ff0ac'); k.circ(-2, -2, 1.5, '#fff'); },
    moneda: (k, g) => { const w = Math.abs(Math.cos(g * 2)) * 7 + 1; k.elip(0, 0, w + 1, 8, '#a86f12'); k.elip(0, 0, w, 7, '#ffd36e'); k.caja(-w * 0.2, -4, w * 0.4, 8, '#c8902a'); }, pesa: k => { k.caja(-7, -4, 14, 11, '#3d4252', 2); k.caja(-5, -2, 10, 3, '#8b8f9c', 1); k.arco(0, -5, 3.5, 3.1, 6.3, '#3d4252', 2.4); },
    bellota: (k, g) => { k.elip(0, 2, 5.5, 7, '#8a5a2b'); k.elip(-1.5, 1, 2, 4, '#c98d4e'); k.elip(0, -4, 6.5, 3.4, '#5f4023'); k.linea([[0, -7], [1, -10]], '#5f4023', 2); }, letrero: k => { k.caja(-1.5, -2, 3, 12, '#5f4023'); k.poli([[-9, -9], [6, -9], [10, -4], [6, 1], [-9, 1]], '#c98d4e'); k.linea([[4, -7], [-3, -4], [4, -1]], '#3b2614', 2); },
    casco: k => { k.elip(0, 1, 8, 7, '#f2b632'); k.caja(-11, 2, 22, 4, '#d99a1c', 2); k.caja(-2, -6, 4, 9, '#ffe08a', 1); }, ladrillo: (k, g) => { const p = (a, b) => [Math.cos(g) * a - seno(g) * b, seno(g) * a + Math.cos(g) * b]; k.poli([p(-9, -5), p(9, -5), p(9, 5), p(-9, 5)], '#b5523b'); k.poli([p(-7, -3), p(7, -3), p(7, -1), p(-7, -1)], '#e08a6a'); },
    tuerca: (k, g) => { const p = []; for (let i = 0; i < 6; i++) p.push([Math.cos(g + i * 1.047) * 8, seno(g + i * 1.047) * 8]); k.poli(p, '#9db4c8'); k.circ(0, 0, 3.6, '#29384a'); }, gotaza: k => { k.circ(0, 2, 6.5, '#2f86b8'); k.poli([[-5.4, -1], [0, -11], [5.4, -1]], '#2f86b8'); k.circ(-2, 1, 2, '#d8f1ff'); }, espora: (k, g) => { for (let i = 0; i < 7; i++) k.linea([[0, 0], [Math.cos(g + i * 0.9) * 9, seno(g + i * 0.9) * 9]], '#427a3a', 2); k.circ(0, 0, 5.4, '#7cc06a'); k.circ(-1.5, -1.5, 1.6, '#e6ffd8'); },
    pez: k => { k.elip(1, 0, 8, 4.6, '#ff9d5c'); k.poli([[-5, 0], [-12, -5], [-12, 5]], '#e0703a'); k.circ(5, -1, 1.3, '#1b1530'); }, burbuja: k => { k.circ(0, 0, 8, 'rgba(120,200,245,.55)'); k.arco(0, 0, 8, 0, 6.3, '#eaf7ff', 1.6); k.circ(-3, -3, 1.8, '#fff'); },
    petalo: (k, g) => { for (let i = 0; i < 5; i++) k.elip(Math.cos(g + i * 1.257) * 4.4, seno(g + i * 1.257) * 4.4, 4.4, 3, '#ffb3cd', g + i * 1.257); k.circ(0, 0, 2.2, '#ffe08a'); }, fuego: k => { k.poli([[-7, 4], [-5, -5], [-1, -2], [1, -11], [7, -1], [7, 5], [0, 9]], '#7a4fd0'); k.poli([[-3, 4], [-1, -1], [2, -5], [4, 3], [0, 7]], '#d6b0ff'); },
    corazonp: k => { k.circ(-3.4, -2, 4.4, '#ff6f91'); k.circ(3.4, -2, 4.4, '#ff6f91'); k.poli([[-7.4, 0], [7.4, 0], [0, 9]], '#ff6f91'); k.circ(-3.6, -3, 1.4, '#ffe1e8'); }, perla: k => { k.circ(0, 0, 6.5, '#3b2220'); k.circ(-2, -2, 2, '#a07a70'); },
    flecha: (k, g) => { const c = Math.cos(-0.15), q = seno(-0.15); k.linea([[-10 * c, -10 * q], [6 * c, 6 * q]], '#ffc53d', 3); k.poli([[12, -1.8], [4, -7], [5, 5]], '#ff6f5e'); }, pluma: (k, g) => { k.elip(0, 0, 10, 3.6, '#ff7a6b', g * 0.5); k.linea([[-9 * Math.cos(g * 0.5), -9 * seno(g * 0.5)], [9 * Math.cos(g * 0.5), 9 * seno(g * 0.5)]], '#8e3229', 1.4); },
    hoja: (k, g) => { k.elip(0, 0, 9, 4.6, '#6fbf8a', g * 0.4); k.linea([[-8 * Math.cos(g * 0.4), -8 * seno(g * 0.4)], [8 * Math.cos(g * 0.4), 8 * seno(g * 0.4)]], '#2f6b46', 1.4); }, sombra: k => { k.circ(0, 0, 8, '#26344a'); k.poli([[-8, 0], [-5, 12], [-1, 6], [3, 12], [8, 0]], '#26344a'); k.circ(-3, -1, 1.7, '#ffe3a0'); k.circ(3, -1, 1.7, '#ffe3a0'); },
    bit: k => { k.caja(-8, -8, 7, 16, '#5ec8c8', 2); k.caja(-6, -5, 3, 10, '#0f1620', 1); k.caja(2, -8, 4, 16, '#8fd4a8', 1); }, alerta: k => { k.poli([[0, -10], [10, 8], [-10, 8]], '#f2c46b'); k.caja(-1.3, -4, 2.6, 6, '#3a1c14'); k.caja(-1.3, 4, 2.6, 2.4, '#3a1c14'); },
    rombo: (k, g) => { const p = i => [Math.cos(g + i * 1.571) * (i % 2 ? 6 : 10), seno(g + i * 1.571) * (i % 2 ? 6 : 10)]; k.poli([0, 1, 2, 3].map(p), '#c9a8ff'); k.circ(0, 0, 2.6, '#fff'); }, tiza: (k, g) => { const c = Math.cos(g), q = seno(g); k.linea([[-8 * c, -8 * q], [8 * c, 8 * q]], '#fff8e0', 5); k.linea([[5 * c, 5 * q], [8 * c, 8 * q]], '#f29bb0', 5); },
    numero: k => { k.caja(-7, -8, 14, 16, '#23303c', 2); k.linea([[-3, -4], [3, -4], [3, 0], [-3, 0], [-3, 4], [3, 4]], '#f2d06b', 2); }, meteoro: (k, g) => { k.poli([[-2, -7], [14, -9], [7, 0], [14, 7], [-2, 7]], '#ff9a5e'); k.circ(-1, 0, 7.5, '#7a6a8e'); k.circ(-3, -2, 2, '#51456a'); k.circ(1, 3, 1.6, '#51456a'); },
    huevo: k => { k.elip(0, 0, 6.6, 8.6, '#f4ead0'); k.circ(-2, -2, 1.8, '#7fbf8a'); k.circ(2, 3, 2, '#7fbf8a'); k.circ(3, -3, 1.2, '#7fbf8a'); },
    angulo: (k, g) => { k.linea([[8, 6], [-8, 6], [4, -8]], '#ff9db6', 3); k.arco(-8, 6, 8, -0.85, 0, '#ffe08a', 2); }
  };

  /* la hoja del jefe: se dibuja al tamaño real de la pantalla (z puntos por unidad), con un contorno oscuro y parejo. Nada se estira: por eso se ve nítido en grande */
  const lamina = () => { const c = document.createElement('canvas'); return { c, x: c.getContext('2d') }; }, hoja = lamina(), silueta = lamina(), final = lamina(), hk = lapiz(hoja.x);
  function retrato(j, t, e, z) {
    const w = Math.round(LJ * z), h = Math.round(HJ * z); [hoja, silueta, final].forEach(l => { if (l.c.width !== w || l.c.height !== h) { l.c.width = w; l.c.height = h; } l.x.setTransform(1, 0, 0, 1, 0, 0); l.x.globalCompositeOperation = 'source-over'; l.x.clearRect(0, 0, w, h); });
    hoja.x.setTransform(z, 0, 0, z, 0, 0); hoja.x.save(); j.d(hk, t, e); hoja.x.restore(); if (e.go > 0.75) { hoja.x.globalCompositeOperation = 'source-atop'; hoja.x.fillStyle = '#fff'; hoja.x.fillRect(0, 0, LJ, HJ); }
    silueta.x.drawImage(hoja.c, 0, 0); silueta.x.globalCompositeOperation = 'source-in'; silueta.x.fillStyle = '#161020'; silueta.x.fillRect(0, 0, w, h);
    for (let i = 0; i < 12; i++) final.x.drawImage(silueta.c, Math.cos(i * 0.5236) * z * 0.9, seno(i * 0.5236) * z * 0.9); final.x.drawImage(hoja.c, 0, 0); return final.c;
  }
  /* suaviza un dibujo de pixeles: cada pasada lo duplica y redondea las esquinas en escalera (método EPX) sin emborronar los colores */
  function doble(o, w, h) {
    const r = new Uint32Array(w * h * 4), W2 = w * 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, p = o[i], a = y ? o[i - w] : p, b = x < w - 1 ? o[i + 1] : p, c = x ? o[i - 1] : p, d = y < h - 1 ? o[i + w] : p, k = y * 2 * W2 + x * 2;
      r[k] = c === a && c !== d && a !== b ? a : p; r[k + 1] = a === b && a !== c && b !== d ? b : p; r[k + W2] = d === c && d !== b && c !== a ? c : p; r[k + W2 + 1] = b === d && b !== a && d !== c ? d : p; }
    return r;
  }
  function suave(im, sx, sy, w, h, veces, l) {
    const c = lamina(); c.c.width = w; c.c.height = h; c.x.drawImage(im, sx, sy, w, h, 0, 0, w, h); let o = new Uint32Array(c.x.getImageData(0, 0, w, h).data.buffer);
    for (let i = 0; i < veces; i++) { o = doble(o, w, h); w *= 2; h *= 2; } l = l || lamina(); if (l.c.width !== w || l.c.height !== h) { l.c.width = w; l.c.height = h; } l.x.putImageData(new ImageData(new Uint8ClampedArray(o.buffer), w, h), 0, 0); return l;
  }
  const HEROES = {}, heroe = n => { const im = PX.img(n); if (!im.width) return im; return (HEROES[n] = HEROES[n] || suave(im, 0, 0, im.width, im.height, 3)).c; };

  let FONDO = null, fx = null;   // el telón: la escena de PX, de 192 × 52
  function ARENA(cv, j) {
    if (!FONDO) { FONDO = document.createElement('canvas'); FONDO.width = PX.W; FONDO.height = PX.H; fx = FONDO.getContext('2d'); fx.imageSmoothingEnabled = false; }
    cv.width = W; cv.height = H; let Q = 1, turno = 0, telon = null; const x = cv.getContext('2d'), k = lapiz(x), PISO = 146, JX = 158, JY = PISO - HJ * 2 + 8, HX = 34, HY = PISO - 48;
    const e = { at: 0, go: 0, hp: 1, risa: false }, tiros = [], chispas = [], letras = [], confeti = []; let vivo = true, muere = 0, cae = 0, gano = false, salta = 0, tiembla = 0, ult = 0, reloj = 0, hp = 1, dolor = 0;
    const lanza = (de, a, n, tipo, al) => { for (let i = 0; i < n; i++) tiros.push({ de, a, tipo, u: -i * 0.28, al: i === n - 1 ? al : null, alto: 26 + (i % 2) * 16 }); };
    const revienta = (px, py, n, cs) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 30 + Math.random() * 90; chispas.push({ x: px, y: py, vx: Math.cos(a) * v, vy: seno(a) * v - 40, v: 1, c: cs[i % cs.length], r: 1.5 + Math.random() * 2.5 }); } };
    function cuadro(ms) {
      if (!vivo || !cv.isConnected) { vivo = false; return; } const dt = Math.min(0.05, (ms - ult) / 1000 || 0); ult = ms; if (!document.hidden) { reloj += dt; pinta(dt, ms); } requestAnimationFrame(cuadro);
    }
    function pinta(dt, ms) {
      const t = reloj; e.go = Math.max(0, e.go - dt * 1.9); e.at = Math.max(0, e.at - dt * 1.3); tiembla = Math.max(0, tiembla - dt * 2.4); salta = Math.max(0, salta - dt * 1.6); dolor = Math.max(0, dolor - dt * 1.5); e.hp += (hp - e.hp) * Math.min(1, dt * 4); if (cae) muere = Math.min(1, muere + dt * 0.55);
      const q0 = Math.max(1, Math.min(4, (cv.clientWidth || W) * (window.devicePixelRatio || 1) / W)); if (Math.abs(q0 - Q) > 0.01 || cv.width !== Math.round(W * Q)) { Q = q0; cv.width = Math.round(W * Q); cv.height = Math.round(H * Q); }
      x.setTransform(Q, 0, 0, Q, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; if (tiembla && !quieto()) x.translate((Math.random() - 0.5) * 9 * tiembla, (Math.random() - 0.5) * 6 * tiembla);
      if (!telon || turno++ % 4 === 0) { PX.fondo(fx, j.fondo, ms); telon = suave(FONDO, 32, 0, 128, 52, 2, telon); } x.drawImage(telon.c, 0, 0, W, H); const v = x.createLinearGradient(0, H * 0.35, 0, H); v.addColorStop(0, 'rgba(12,8,24,0)'); v.addColorStop(1, 'rgba(12,8,24,.28)'); x.fillStyle = v; x.fillRect(-9, 0, W + 18, H);
      /* el jefe */
      const sube = quieto() ? 0 : seno(t * 1.8) * 3, emp = e.go * 14 - e.at * 16;
      if (muere < 1) { x.globalAlpha = 0.35 * (1 - muere); k.elip(JX + 112 + emp, PISO, 66 - sube * 2, 7, '#000'); x.globalAlpha = 1; const im = retrato(j, quieto() ? 1 : t, e, 2 * Q), corta = HJ * muere; if (corta < HJ - 0.5) x.drawImage(im, 0, 0, im.width, im.height * (1 - muere), JX + emp + (cae ? Math.round(seno(t * 60) * 4) : 0), JY + sube + corta * 2, LJ * 2, (HJ - corta) * 2); if (cae && Math.random() < 0.6) revienta(JX + 50 + Math.random() * 120, JY + 30 + corta * 2 + Math.random() * 60, 6, ['#fff', '#ffd36e', '#ff8f7a']); }
      /* la persona */
      const sp = j.heroe, baila = gano || salta > 0, p = Math.floor(t * 4) % 4, nom = dolor > 0.4 ? sp : baila ? sp + (p % 2 ? '_baila1' : '_baila2') : t % 3.1 < 0.14 ? sp + '_parpadea' : sp, im = heroe(PX.sprites[nom] ? nom : sp), al = (baila ? Math.abs(seno(t * 9)) * 12 : quieto() ? 0 : Math.abs(seno(t * 3)) * 3), hx0 = HX - Math.round(dolor * 14);
      x.globalAlpha = 0.35; k.elip(HX + 24, PISO, 22, 4, '#000'); x.globalAlpha = dolor > 0 && Math.floor(t * 16) % 2 ? 0.35 : 1; x.drawImage(im, hx0, HY - al, 48, 48); x.globalAlpha = 1;
      /* tiros */
      for (let i = tiros.length - 1; i >= 0; i--) { const q = tiros[i]; q.u += dt * 1.9; if (q.u < 0) continue; if (q.u >= 1) { tiros.splice(i, 1); if (q.al) q.al(); else revienta(q.a[0], q.a[1], 5, ['#fff', '#ffd36e']); continue; }
        const X = q.de[0] + (q.a[0] - q.de[0]) * q.u, Y = q.de[1] + (q.a[1] - q.de[1]) * q.u - seno(q.u * Math.PI) * q.alto; chispas.push({ x: X, y: Y, vx: 0, vy: 10, v: 0.5, c: '#ffffff', r: 1.6 }); x.save(); x.translate(X, Y); x.scale(1.5, 1.5); TIRO[q.tipo](k, t * 7); x.restore(); }
      for (let i = chispas.length - 1; i >= 0; i--) { const q = chispas[i]; q.v -= dt * 1.7; if (q.v <= 0) { chispas.splice(i, 1); continue; } q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 140 * dt; x.globalAlpha = Math.min(1, q.v * 1.6); k.circ(q.x, q.y, q.r, q.c); } x.globalAlpha = 1;
      if (gano) { if (confeti.length < 60) confeti.push({ x: Math.random() * W, y: -6, v: 40 + Math.random() * 50, c: ['#ffd36e', '#ff9db6', '#8fdcf0', '#8fe3bd', '#d6b0ff'][confeti.length % 5], f: Math.random() * 6 }); confeti.forEach(q => { q.y += q.v * dt; if (q.y > H) q.y = -6; x.fillStyle = q.c; x.fillRect(q.x + seno(t * 3 + q.f) * 8, q.y, 5, Math.abs(seno(t * 5 + q.f)) * 5 + 1); }); }
      for (let i = letras.length - 1; i >= 0; i--) { const q = letras[i]; q.v -= dt * 0.8; if (q.v <= 0) { letras.splice(i, 1); continue; } x.globalAlpha = Math.min(1, q.v * 2); x.font = `800 ${q.t}px system-ui,sans-serif`; x.textAlign = 'center'; x.lineWidth = 5; x.strokeStyle = '#160f20'; x.strokeText(q.s, q.x, q.y - (1 - q.v) * 26); x.fillStyle = q.c; x.fillText(q.s, q.x, q.y - (1 - q.v) * 26); } x.globalAlpha = 1;
    }
    const mano = [HX + 46, HY + 22], pecho = [JX + 104, JY + 84], boca = [JX + 62, JY + 74];
    requestAnimationFrame(cuadro);
    return {
      golpe(resto, listo) { hp = resto; salta = 0.8; lanza(mano, pecho, 3, j.tiro, () => { e.go = 1; tiembla = 0.5; revienta(pecho[0], pecho[1], 26, ['#fff', '#ffd36e', '#ff8f7a', '#8fdcf0']); letras.push({ s: '¡Golpe!', x: pecho[0], y: 48, v: 1.3, c: '#ffe08a', t: 24 }); listo && listo(); }); },
      ataca(listo) { e.at = 1; setTimeout(() => lanza(boca, [HX + 24, HY + 20], 2, j.cae, () => { dolor = 1; tiembla = 0.8; revienta(HX + 24, HY + 20, 16, ['#ff5a7a', '#fff']); letras.push({ s: '¡Ay!', x: HX + 34, y: HY - 6, v: 1.2, c: '#ffb3c8', t: 20 }); listo && listo(); }), 260); },
      gana() { hp = 0; e.go = 1; cae = 1; gano = true; tiembla = 1; letras.push({ s: '¡Victoria!', x: W / 2, y: 72, v: 2.4, c: '#ffe08a', t: 38 }); }, pierde() { e.risa = true; }, sigue(resto) { hp = resto; }, para() { vivo = false; }
    };
  }
  /* la carta del jefe vencido, para el pasaporte: el mismo dibujo, quieto */
  function RETRATO(cv, j) { cv.width = LJ * 3; cv.height = HJ * 3; cv.getContext('2d').drawImage(retrato(j, 0.9, { at: 0, go: 0, hp: 1, risa: false }, 3), 0, 0); }
  window.JEFES = JEFES; window.ARENA = ARENA; window.RETRATO = RETRATO;
})();
