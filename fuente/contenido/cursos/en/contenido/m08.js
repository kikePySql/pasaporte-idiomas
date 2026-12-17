GUIA.modulos.push({
  id: 'm08', titulo: 'La hora y el plan', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 6, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces los días y las horas.' },
    { id: 'practicar', n: 'Practicar', min: 6, pasos: [4, 5, 6], cierre: 'Entiendes un mensaje con el día, la hora y el lugar.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Cuadraste un plan en inglés, con día y hora.' }],
  estampas: [
    { img: 'estampa-reloj', n: 'El reloj', t: 'What time is it?', es: '¿Qué hora es?' },
    { img: 'estampa-palomitas', n: 'Las crispetas', t: 'Are you free on Friday?', es: '¿Estás libre el viernes?' },
    { img: 'estampa-pizza', n: 'La pizza', t: 'See you at seven!', es: '¡Nos vemos a las siete!', voz: 1 }],
  teoria: {
    formas: [
      { f: 'It’s <b>+ hora</b>.', e: 'Para decir la hora se usa <b>It’s</b>, aunque en español digamos «son las».', t: 'It’s seven thirty.', es: 'Son las siete y media.' },
      { f: 'at <b>+ hora</b> · on <b>+ día</b>', e: 'Con la hora va <b>at</b>. Con el día va <b>on</b>.', t: 'On Friday at seven.', es: 'El viernes a las siete.' },
      { f: 'Are you free on <b>+ día</b>?', e: '<b>Free</b> es «libre». También es «gratis».', t: 'Are you free on Friday?', es: '¿Estás libre el viernes?' },
      { f: 'See you <b>at + hora</b>!', e: 'Para despedirte dejando clara la cita.', t: 'See you at seven!', es: '¡Nos vemos a las siete!' }],
    ojo: [
      'Las horas en punto llevan <b>o’clock</b>, pero puedes no decirlo: <b>It’s seven.</b>',
      '<b>a.m.</b> es en la mañana y <b>p.m.</b> es en la tarde o en la noche.',
      'Los días siempre van con mayúscula: <b>Monday, Friday</b>.',
      'En muchos calendarios de allá la semana empieza el <b>domingo</b>.'] },
  postales: [
    { img: 'postal-estadio', n: 'Noche de béisbol', de: 'Leo', voz: 1,
      t: [{ t: 'Hi! It’s Friday night and I’m at the stadium.', es: '¡Hola! Es viernes por la noche y estoy en el estadio.' }, { t: 'The game starts at seven.', es: 'El partido empieza a las siete.' }, { t: 'I have popcorn and a big bottle of water.', es: 'Tengo crispetas y una botella grande de agua.' }, { t: 'It’s ten o’clock now, and the game is not over!', es: 'Ya son las diez, ¡y el partido no se ha acabado!' }, { t: 'Are you free next Saturday?', es: '¿Estás libre el próximo sábado?' }],
      glos: [['stadium', 'estadio'], ['game', 'partido'], ['starts', 'empieza'], ['I have', 'tengo'], ['popcorn', 'crispetas'], ['of', 'de'], ['not over', 'no se ha acabado'], ['next', 'próximo'], ['now', 'ahora']],
      preg: [{ q: '¿A qué hora empieza el partido?', ops: ['A las siete', 'A las diez', 'A las seis'] }, { q: '¿Para qué día te invita Leo?', ops: ['El sábado', 'El viernes', 'El domingo'] }] },
    { img: 'postal-lincoln', n: 'La fuente de Lincoln Center', de: 'Leo', voz: 1,
      t: [{ t: 'This is Lincoln Center on Saturday night.', es: 'Este es Lincoln Center el sábado por la noche.' }, { t: 'You can see concerts, dance and theater here.', es: 'Aquí puedes ver conciertos, danza y teatro.' }, { t: 'The concert is at eight thirty.', es: 'El concierto es a las ocho y media.' }, { t: 'First, dinner at six!', es: '¡Primero, cena a las seis!' }, { t: 'The fountain is my favorite place.', es: 'La fuente es mi lugar favorito.' }],
      glos: [['concerts', 'conciertos'], ['dance', 'danza'], ['theater', 'teatro'], ['first', 'primero'], ['fountain', 'fuente'], ['favorite', 'favorito'], ['place', 'lugar'], ['see', 'ver']],
      preg: [{ q: '¿Qué pasa a las seis?', ops: ['La cena', 'El concierto', 'La danza'] }, { q: '¿A qué hora es el concierto?', ops: ['8:30', '8:00', '6:30'] }] }],
  palabras: [
    { id: 'movie', t: 'movie', suena: 'MÚU-vi', es: 'película', img: '🍿' },
    { id: 'dinner', t: 'dinner', suena: 'DÍ-ner', es: 'cena', img: '🍝' },
    { id: 'concert', t: 'concert', suena: 'CÁN-sert', es: 'concierto', img: '🎸' },
    { id: 'game', t: 'game', suena: 'GUÉIM', es: 'partido, juego', img: '⚾' },
    { id: 'whattime', t: 'What time is it?', suena: 'uat TAIM is it', es: '¿Qué hora es?', img: '⌚' },
    { id: 'seventhirty', t: 'It’s seven thirty.', suena: 'its SÉ-ven THER-ti', es: 'Son las siete y media.', img: '🕢' },
    { id: 'free', t: 'Are you free on Friday?', suena: 'ar iu FRII on FRAI-dei', es: '¿Estás libre el viernes?', img: '📅' },
    { id: 'seeyou', t: 'See you at seven!', suena: 'sii iu at SÉ-ven', es: '¡Nos vemos a las siete!', img: '👋' }
  ],
  conocidas: ['morning', 'afternoon', 'night', 'today', 'tomorrow', 'busy', 'on', 'at', 'free'],   // salen en el paso 4
  bloques: [
    '<h2>¿Qué plan hacemos?</h2>',
    { tipo: 'escena', titulo: 'Cuatro planes', img: 'e08', alt: 'Cuatro repisas: crispetas con boletas, un plato de pasta, una guitarra, y un guante con pelota de béisbol',
      puntos: [{ p: 'movie', x: 25, y: 27, r: 30 }, { p: 'dinner', x: 72, y: 32, r: 32 }, { p: 'concert', x: 25, y: 73, r: 36 }, { p: 'game', x: 70, y: 77, r: 34 }],
      pedidos: [{ t: 'The movie is at seven.', es: 'La película es a las siete.', p: 'movie' }, { t: 'Dinner is at six.', es: 'La cena es a las seis.', p: 'dinner' }, { t: 'The concert is on Friday.', es: 'El concierto es el viernes.', p: 'concert' }, { t: 'Where is the game?', es: '¿Dónde es el partido?', p: 'game' }] },

    '<h2>Frases para cuadrar</h2>',
    { tipo: 'frases', titulo: 'La hora y la cita', items: ['whattime', 'seventhirty', 'free', 'seeyou'] },

    '<h2>Días y horas</h2>',
    { tipo: 'tablero', titulo: 'Los días', rondas: 6, min: 7, items: [
      { v: 'lunes', t: 'Monday' }, { v: 'martes', t: 'Tuesday' }, { v: 'miércoles', t: 'Wednesday' }, { v: 'jueves', t: 'Thursday' }, { v: 'viernes', t: 'Friday' }, { v: 'sábado', t: 'Saturday' }, { v: 'domingo', t: 'Sunday' }] },
    { tipo: 'tablero', titulo: 'Las horas', rondas: 6, min: 8, instr: 'Se dice la hora y luego los minutos, sin «y»: 7:30 es «seven thirty».', items: [
      { v: '1:00', t: 'one o’clock' }, { v: '2:30', t: 'two thirty' }, { v: '3:15', t: 'three fifteen' }, { v: '4:00', t: 'four o’clock' }, { v: '5:45', t: 'five forty-five' }, { v: '6:30', t: 'six thirty' },
      { v: '7:00', t: 'seven o’clock' }, { v: '8:15', t: 'eight fifteen' }, { v: '9:30', t: 'nine thirty' }, { v: '10:00', t: 'ten o’clock' }, { v: '11:45', t: 'eleven forty-five' }, { v: '12:00', t: 'twelve o’clock' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Cuándo va «on» y cuándo va «at»?</p>
<p><span class="say id-grande">On Friday.</span></p>
<p><span class="say id-grande">At seven.</span></p>
<p><span class="say id-grande">On Friday at seven.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">on <b>+ día</b> · at <b>+ hora</b></div>
<p><b>On</b> es para el día y <b>at</b> es para la hora.</p>
</details>
<h3>Para cuadrar mejor</h3>
<p><span class="say">today</span> hoy · <span class="say">tomorrow</span> mañana, el día siguiente</p>
<p><span class="say">morning</span> la mañana · <span class="say">afternoon</span> la tarde · <span class="say">night</span> la noche</p>
<p><span class="say">free</span> libre · <span class="say">busy</span> ocupado u ocupada</p>`,

    '<h2>Lee el chat</h2>',
    { tipo: 'formulario', titulo: 'Pasa el plan a tu agenda', cabeza: 'My plan', instr: 'Lee el chat y anota el plan en inglés o con números.', cierre: '¡Anotado! Leíste un chat y sacaste lo importante.',
      nota: '<h4>Leo</h4><p>Hi, Alex! Are you free on Thursday?</p><p><b>Alex:</b> Sorry, I’m busy on Thursday. Friday?</p><p><b>Leo:</b> Friday is great! Dinner at six thirty. The movie is at eight.</p><p><b>Alex:</b> Where?</p><p><b>Leo:</b> At Emma’s café. See you!</p>',
      campos: [{ r: 'Day', es: 'Día', v: 'Friday' }, { r: 'Dinner (time)', es: 'Hora de la cena', v: '6:30', alt: ['six thirty', '18:30'] }, { r: 'Movie (time)', es: 'Hora de la película', v: '8:00', alt: ['8', 'eight', '20:00'] }, { r: 'Place', es: 'Lugar', v: 'Emma’s café', alt: ['Emmas cafe', 'cafe', 'the cafe', 'emma cafe', 'Emma’s'] }] },

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Tres o árbol?', rondas: 6,
      ayuda: '<p>En <b>three</b>, la lengua se asoma entre los dientes y sopla. En <b>tree</b>, la lengua toca detrás de los dientes.</p>',
      pares: [
        [{ t: 'three', es: 'tres', img: '3️⃣' }, { t: 'tree', es: 'árbol', img: '🌳' }],
        [{ t: 'thin', es: 'delgado', img: '🪡' }, { t: 'tin', es: 'lata', img: '🥫' }],
        [{ t: 'thank', es: 'agradecer', img: '🙏' }, { t: 'tank', es: 'tanque', img: '🛢️' }]] },

    '<h2>Arma y escribe</h2>',
    { tipo: 'arma', titulo: 'El plan', items: [
      { es: '¿Qué hora es?', t: 'What time is it?', fichas: ['What', 'time', 'is', 'it'], extra: ['much'] },
      { es: 'Son las siete y media.', t: 'It’s seven thirty.', fichas: ['It’s', 'seven', 'thirty'], extra: ['and'], pista: 'Casi. No se dice la «y»: <b>seven thirty</b>.' },
      { es: '¿Estás libre el viernes?', t: 'Are you free on Friday?', fichas: ['Are', 'you', 'free', 'on', 'Friday'], extra: ['at'], pista: 'Casi. Con los días va <b>on</b>.', alt: ['Are you free Friday?'] },
      { es: 'La película es a las ocho.', t: 'The movie is at eight.', fichas: ['The', 'movie', 'is', 'at', 'eight'], extra: ['on'], pista: 'Casi. Con las horas va <b>at</b>.' },
      { es: '¡Nos vemos mañana!', t: 'See you tomorrow!', fichas: ['See', 'you', 'tomorrow'], extra: ['on'] }] },
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'What time is it?', es: '¿Qué hora es?' }, { t: 'Are you free on Friday?', es: '¿Estás libre el viernes?' },
      { t: 'It’s seven thirty.', es: 'Son las siete y media.', alt: ['it’s 7:30', 'it’s 730', 'it’s 7 30'] }, { t: 'See you at seven!', es: '¡Nos vemos a las siete!', alt: ['see you at 7', 'see you at 7:00'] }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'What time is it?', es: '¿Qué hora es?' }, { t: 'Are you free on Friday?', es: '¿Estás libre el viernes?' }, { t: 'See you at seven!', es: '¡Nos vemos a las siete!', alt: ['see you at 7'] }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'Un plan con Leo', img: 'leo', alt: 'Leo, en la azotea, con la ciudad de noche al fondo', personaje: { n: 'Leo', e: '🌃', voz: 1 }, vozYo: 0,
      meta: 'Cuadra un plan con Leo. El <b>jueves</b> estás ocupado, y el viernes sales del trabajo a las <b>seis</b>. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hey, Alex! Are you free on Thursday?', es: '¡Hola, Alex! ¿Estás libre el jueves?', ops: [
          { t: 'Sorry, I’m busy on Thursday.', es: 'Perdón, el jueves estoy ocupado.', a: 'viernes' }, { t: 'No. Are you free on Friday?', es: 'No. ¿Estás libre el viernes?', a: 'viernes2' },
          { t: 'Yes! See you on Thursday.', es: '¡Sí! Nos vemos el jueves.', no: 'El jueves (<b>Thursday</b>) estás ocupado. Mira la nota de arriba.' }] },
        viernes: { t: 'OK! What about Friday? There’s a movie and there’s a concert.', es: '¡Bueno! ¿Y el viernes? Hay una película y hay un concierto.', ops: [
          { t: 'The movie!', es: '¡La película!', a: 'hora' }, { t: 'The concert!', es: '¡El concierto!', a: 'horaC' }, { t: 'What time is the movie?', es: '¿A qué hora es la película?', a: 'hora' }] },
        viernes2: { t: 'Yes, I’m free! There’s a movie and there’s a concert.', es: '¡Sí, estoy libre! Hay una película y hay un concierto.', ops: [
          { t: 'The movie!', es: '¡La película!', a: 'hora' }, { t: 'The concert!', es: '¡El concierto!', a: 'horaC' }] },
        hora: { t: 'The movie is at five thirty.', es: 'La película es a las cinco y media.', ops: [
          { t: 'Five thirty? Sorry, I’m busy.', es: '¿Cinco y media? Perdón, estoy ocupado.', a: 'otra' }, { t: 'Great! See you at five.', es: '¡Genial! Nos vemos a las cinco.', no: 'A esa hora sigues en el trabajo: sales a las seis.' }, { t: 'Is there a movie at eight?', es: '¿Hay una película a las ocho?', a: 'otra' }] },
        horaC: { t: 'The concert is at nine. It’s twenty dollars.', es: 'El concierto es a las nueve. Cuesta veinte dólares.', ops: [
          { t: 'At nine? Great!', es: '¿A las nueve? ¡Genial!', a: 'cenaC' }, { t: 'Twenty dollars? What time is the movie?', es: '¿Veinte dólares? ¿A qué hora es la película?', a: 'hora' }] },
        otra: { t: 'No problem! There’s a movie at eight fifteen.', es: '¡No hay problema! Hay una película a las ocho y quince.', ops: [
          { t: 'Eight fifteen is great!', es: '¡Ocho y quince está genial!', a: 'cena' }, { t: 'Eight fifty?', es: '¿Ocho y cincuenta?', a: 'aclara' }] },
        aclara: { t: 'Fifteen! One, five. Eight fifteen.', es: '¡Quince! Uno, cinco. Ocho y quince.', ops: [
          { t: 'Oh, eight fifteen. Great!', es: 'Ah, ocho y quince. ¡Genial!', a: 'cena' }] },
        cena: { t: 'Dinner first? There’s pizza next to the theater.', es: '¿Cenamos primero? Hay pizza al lado del cine.', ops: [
          { t: 'Yes! Dinner at seven?', es: '¡Sí! ¿Cena a las siete?', a: 'finA' }, { t: 'No, thank you. See you at eight!', es: 'No, gracias. ¡Nos vemos a las ocho!', a: 'finB' }, { t: 'Yes! Dinner at nine?', es: '¡Sí! ¿Cena a las nueve?', no: 'A las nueve ya están en la película. Tiene que ser antes.' }] },
        cenaC: { t: 'Dinner at seven thirty?', es: '¿Cena a las siete y media?', ops: [
          { t: 'Yes! See you at seven thirty.', es: '¡Sí! Nos vemos a las siete y media.', a: 'finC' }, { t: 'No, thank you. See you at the concert!', es: 'No, gracias. ¡Nos vemos en el concierto!', a: 'finC' }] },
        finA: { t: 'Perfect! Friday, pizza at seven. See you!', es: '¡Perfecto! Viernes, pizza a las siete. ¡Nos vemos!', fin: 'pizza', cierre: '🍕 <b>Final con pizza.</b> Cuadraste el día, la cena y la película.' },
        finB: { t: 'OK! Friday at eight. I’ll buy the popcorn!', es: '¡Bueno! El viernes a las ocho. ¡Yo compro las crispetas!', fin: 'cine', cierre: '🍿 <b>Final de cine.</b> Plan corto y claro, y las crispetas van por cuenta de Leo.' },
        finC: { t: 'OK! Friday is going to be great!', es: '¡Bueno! ¡El viernes va a estar genial!', fin: 'concierto', cierre: '🎸 <b>Final con música.</b> Escogiste el concierto y cuadraste la hora.' }
      } }
  ]
});
