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
    }; return k;
  }
  const dientes = (k, x, y, w, n, h, c) => { for (let i = 0; i < n; i++) k.poli([[x + i * w / n, y], [x + (i + 1) * w / n, y], [x + (i + 0.5) * w / n, y + h]], c || '#fff'); };

  /* ——— los cuatro jefes: cosas de Nueva York que se pusieron difíciles ——— */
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
      k.elip(41, 38 + v, 4, 2.4, '#e79ab8'); k.elip(71, 38 + v, 4, 2.4, '#e79ab8'); if (e.at > 0 || Math.floor(t * 1.4) % 4 === 0) { k.poli([[84, 50 + v], [92, 50 + v], [88, 58 + v], [94, 58 + v], [82, 72], [86, 62 + v], [80, 62 + v]], '#ffd34d'); } } }
  };

  /* lo que se lanzan: cada uno se dibuja centrado en (0, 0) */
  const TIRO = {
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
