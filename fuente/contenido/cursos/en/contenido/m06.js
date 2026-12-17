GUIA.modulos.push({
  id: 'm06', titulo: 'Calles, metro y letreros', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya sabes preguntar dónde queda algo y entender hacia qué lado es.' },
    { id: 'practicar', n: 'Practicar', min: 7, pasos: [3, 4, 5, 6], cierre: 'Lees los letreros de la calle y del metro.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Te perdiste, preguntaste y llegaste.' }],
  estampas: [
    { img: 'estampa-taxi', n: 'El taxi amarillo', t: 'Where is the taxi?', es: '¿Dónde está el taxi?' },
    { img: 'estampa-metro', n: 'El metro', t: 'Where is the subway?', es: '¿Dónde está el metro?' },
    { img: 'estampa-nina', n: 'Nina, del metro', t: 'Go straight and turn left.', es: 'Sigue derecho y voltea a la izquierda.', voz: 0 }],
  teoria: {
    formas: [
      { f: 'Where is <b>the + lugar</b>?', e: 'Para preguntar dónde queda algo. Empieza con <b>Excuse me</b> y suena más amable.', t: 'Where is the subway?', es: '¿Dónde está el metro?' },
      { f: 'It’s on the <b>left / right</b>.', e: '<b>Left</b> es izquierda y <b>right</b> es derecha.', t: 'It’s on the left.', es: 'Está a la izquierda.' },
      { f: 'Go straight and turn <b>left / right</b>.', e: 'Así dan las indicaciones: sin «tú», directo con la acción.', t: 'Go straight and turn left.', es: 'Sigue derecho y voltea a la izquierda.' }],
    ojo: [
      '<b>Right</b> también quiere decir «correcto»: <b>Is that right?</b> es «¿está bien?».',
      '<b>Push</b> parece «puje» y sí es empujar. <b>Pull</b> es jalar.',
      '<b>Uptown</b> es hacia el norte de Manhattan y <b>downtown</b>, hacia el sur. Míralo antes de entrar a la estación.',
      '<b>Restroom</b> es el baño en un lugar público.'] },
  postales: [
    { img: 'postal-flatiron', n: 'El edificio Flatiron', de: 'Nina', voz: 0,
      t: [{ t: 'Hi! I’m Nina, from the subway.', es: '¡Hola! Soy Nina, la del metro.' }, { t: 'This is the Flatiron Building.', es: 'Este es el edificio Flatiron.' }, { t: 'It looks like a big piece of pizza!', es: '¡Parece un pedazo grande de pizza!' }, { t: 'The subway is on the right.', es: 'El metro está a la derecha.' }, { t: 'Look at the yellow taxis in the rain!', es: '¡Mira los taxis amarillos bajo la lluvia!' }],
      glos: [['building', 'edificio'], ['looks like', 'parece'], ['piece of pizza', 'pedazo de pizza'], ['big', 'grande'], ['look at', 'mira'], ['yellow', 'amarillo'], ['taxis', 'taxis'], ['rain', 'lluvia']],
      preg: [{ q: '¿A qué se parece el edificio?', ops: ['A un pedazo de pizza', 'A un taxi', 'A un libro'] }, { q: '¿Dónde está el metro?', ops: ['A la derecha', 'A la izquierda', 'Derecho'] }] },
    { img: 'postal-highline', n: 'El parque High Line', de: 'Nina', voz: 0,
      t: [{ t: 'This is the High Line.', es: 'Este es el High Line.' }, { t: 'It’s a park above the street!', es: '¡Es un parque por encima de la calle!' }, { t: 'A long time ago, trains used it.', es: 'Hace mucho tiempo lo usaban los trenes.' }, { t: 'Now you can walk here and see flowers.', es: 'Ahora puedes caminar por aquí y ver flores.' }, { t: 'And it’s free!', es: '¡Y es gratis!' }],
      glos: [['park', 'parque'], ['above', 'por encima de'], ['a long time ago', 'hace mucho tiempo'], ['trains', 'trenes'], ['used', 'usaban'], ['now', 'ahora'], ['walk', 'caminar'], ['see', 'ver'], ['flowers', 'flores'], ['free', 'gratis']],
      preg: [{ q: '¿Dónde queda el parque?', ops: ['Por encima de la calle', 'Debajo de la calle', 'En una isla'] }, { q: '¿Qué pasaba por ahí hace mucho tiempo?', ops: ['Trenes', 'Taxis', 'Botes'] }] }],
  palabras: [
    { id: 'bus', t: 'bus', suena: 'bas', es: 'bus', img: '🚌' },
    { id: 'taxi', t: 'taxi', suena: 'TÁK-si', es: 'taxi', img: '🚕' },
    { id: 'subway', t: 'subway', suena: 'SAB-uei', es: 'metro', img: '🚇' },
    { id: 'store', t: 'store', suena: 'stor', es: 'tienda', img: '🏪' },
    { id: 'whereis', t: 'Where is the subway?', suena: 'uer is de SAB-uei', es: '¿Dónde está el metro?', img: '📍' },
    { id: 'onleft', t: 'It’s on the left.', suena: 'its on de LEFT', es: 'Está a la izquierda.', img: '⬅️' },
    { id: 'onright', t: 'It’s on the right.', suena: 'its on de RAIT', es: 'Está a la derecha.', img: '➡️' },
    { id: 'gostraight', t: 'Go straight.', suena: 'gou STREIT', es: 'Sigue derecho.', img: '⬆️' }
  ],
  conocidas: ['turn', 'next to', 'here', 'there', 'street', 'park', 'train', 'help', 'OK'],   // salen en el paso 3
  bloques: [
    '<h2>Mira la esquina</h2>',
    { tipo: 'escena', titulo: 'Una esquina de Nueva York', img: 'e06', alt: 'Una esquina con un bus, un taxi, una entrada de metro y una tienda',
      puntos: [{ p: 'bus', x: 26, y: 26, r: 38 }, { p: 'taxi', x: 74, y: 26, r: 38 }, { p: 'subway', x: 26, y: 74, r: 38 }, { p: 'store', x: 74, y: 74, r: 38 }],
      pedidos: [{ t: 'Where is the bus?', es: '¿Dónde está el bus?', p: 'bus' }, { t: 'Where is the taxi?', es: '¿Dónde está el taxi?', p: 'taxi' }, { t: 'Where is the subway?', es: '¿Dónde está el metro?', p: 'subway' }, { t: 'Where is the store?', es: '¿Dónde está la tienda?', p: 'store' }] },

    '<h2>Frases para no perderte</h2>',
    { tipo: 'frases', titulo: 'Preguntar y entender el camino', items: ['whereis', 'onleft', 'onright', 'gostraight'] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué se repite?</p>
<p><span class="say id-grande">Where is the subway?</span></p>
<p><span class="say id-grande">Where is the store?</span></p>
<p><span class="say id-grande">Where is the park?</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">Where is <b>the + lugar</b>?</div>
<p>Solo cambias el lugar. Si primero dices <b>Excuse me</b>, es más amable.</p>
</details>
<h3>Palabritas para el camino</h3>
<p><span class="say">here</span> aquí · <span class="say">there</span> allá · <span class="say">next to</span> al lado de</p>
<p><span class="say">street</span> calle · <span class="say">park</span> parque · <span class="say">train</span> tren · <span class="say">help</span> ayudar, ayuda</p>
<p><span class="say">Go straight and turn left.</span> sigue derecho y voltea a la izquierda</p>`,

    '<h2>Lee los letreros</h2>',
    { tipo: 'letreros', titulo: 'Letreros de la calle y el metro', items: [
      { v: 'EXIT', t: 'Exit', es: 'Salida', c: 'rojo' }, { v: 'ENTRANCE', t: 'Entrance', es: 'Entrada', c: 'verde' }, { v: 'PUSH', t: 'Push', es: 'Empuje', c: 'azul' }, { v: 'PULL', t: 'Pull', es: 'Jale', c: 'azul' },
      { v: 'OPEN', t: 'Open', es: 'Abierto', c: 'verde' }, { v: 'CLOSED', t: 'Closed', es: 'Cerrado', c: 'rojo' }, { v: 'RESTROOMS', t: 'Restrooms', es: 'Baños', c: 'negro' }, { v: 'TICKETS', t: 'Tickets', es: 'Tiquetes', c: 'amarillo' },
      { v: 'NO SMOKING', t: 'No smoking', es: 'No fumar', c: 'rojo' }, { v: 'UPTOWN', t: 'Uptown', es: 'Trenes hacia el norte', c: 'negro' }, { v: 'DOWNTOWN', t: 'Downtown', es: 'Trenes hacia el sur', c: 'negro' }, { v: 'STOP', t: 'Stop', es: 'Pare', c: 'rojo' }] },

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Shhh o ch?', rondas: 6,
      ayuda: '<p><b>Share</b> empieza como cuando pides silencio: «shhh». <b>Chair</b> empieza como la <b>ch</b> de «chao».</p>',
      pares: [
        [{ t: 'share', es: 'compartir', img: '🤲' }, { t: 'chair', es: 'silla', img: '🪑' }],
        [{ t: 'wash', es: 'lavar', img: '🧼' }, { t: 'watch', es: 'reloj de pulsera', img: '⌚' }],
        [{ t: 'shop', es: 'tienda, comprar', img: '🛍️' }, { t: 'chop', es: 'picar', img: '🔪' }]] },

    '<h2>Arma la frase</h2>',
    { tipo: 'arma', titulo: 'Para llegar', items: [
      { es: '¿Dónde está el metro?', t: 'Where is the subway?', fichas: ['Where', 'is', 'the', 'subway'], extra: ['what’s'], pista: 'Casi. En la pregunta, <b>is</b> va justo después de <b>Where</b>.' },
      { es: 'Está a la derecha.', t: 'It’s on the right.', fichas: ['It’s', 'on', 'the', 'right'], extra: ['left'], pista: 'Casi. <b>Left</b> es izquierda.' },
      { es: 'Sigue derecho y voltea a la izquierda.', t: 'Go straight and turn left.', fichas: ['Go', 'straight', 'and', 'turn', 'left'], extra: ['right'] },
      { es: 'Está al lado de la tienda.', t: 'It’s next to the store.', fichas: ['It’s', 'next', 'to', 'the', 'store'], extra: ['on'] },
      { es: 'Disculpa, ¿dónde está el parque?', t: 'Excuse me, where is the park?', fichas: ['Excuse', 'me', 'where', 'is', 'the', 'park'], extra: ['you'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'Where is the subway?', es: '¿Dónde está el metro?', alt: ['where’s the subway'] }, { t: 'It’s on the left.', es: 'Está a la izquierda.' },
      { t: 'Go straight.', es: 'Sigue derecho.' }, { t: 'It’s next to the store.', es: 'Está al lado de la tienda.' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'Where is the subway?', es: '¿Dónde está el metro?', alt: ['where’s the subway'] }, { t: 'It’s on the right.', es: 'Está a la derecha.' }, { t: 'Excuse me, where is the park?', es: 'Disculpa, ¿dónde está el parque?', alt: ['excuse me where’s the park'] }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'Perdido en el metro', img: 'p06', alt: 'Nina, empleada del metro, en una estación de azulejos', personaje: { n: 'Nina', e: '🚇', voz: 0 }, vozYo: 1,
      meta: 'Quieres ir a <b>Central Park</b>. Pregúntale a Nina cómo llegar y sigue lo que dice. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hi there! Are you lost?', es: '¡Hola! ¿Estás perdido?', ops: [
          { t: 'Yes! Excuse me, where is Central Park?', es: '¡Sí! Disculpa, ¿dónde está Central Park?', a: 'como' }, { t: 'Yes! Can you help me, please?', es: '¡Sí! ¿Me puedes ayudar, por favor?', a: 'donde' },
          { t: 'Nice to meet you!', es: '¡Mucho gusto!', no: 'Es amable, pero te preguntó si estás perdido (<b>lost</b>).' }] },
        donde: { t: 'Of course! Where do you want to go?', es: '¡Claro! ¿A dónde quieres ir?', ops: [
          { t: 'To Central Park, please.', es: 'A Central Park, por favor.', a: 'como' }, { t: 'I’m from Colombia.', es: 'Soy de Colombia.', no: 'Te preguntó a dónde quieres <b>ir</b>, no de dónde eres.' }] },
        como: { t: 'It’s easy. Take the uptown train.', es: 'Es fácil. Toma el tren hacia el norte.', ops: [
          { t: 'Where is the uptown train?', es: '¿Dónde está el tren hacia el norte?', a: 'lado' }, { t: 'Sorry? More slowly, please.', es: '¿Cómo? Más despacio, por favor.', a: 'como2' }, { t: 'How much is a taxi?', es: '¿Cuánto cuesta un taxi?', a: 'taxi' }] },
        como2: { t: 'The train. Uptown. It’s this way.', es: 'El tren. Hacia el norte. Es por aquí.', ops: [
          { t: 'Where is the uptown train?', es: '¿Dónde está el tren hacia el norte?', a: 'lado' }, { t: 'Uptown, thank you! Where is it?', es: 'Hacia el norte, ¡gracias! ¿Dónde está?', a: 'lado' }] },
        taxi: { t: 'A taxi is thirty dollars. The subway is three!', es: 'Un taxi cuesta treinta dólares. ¡El metro, tres!', ops: [
          { t: 'Three dollars? Where is the subway?', es: '¿Tres dólares? ¿Dónde está el metro?', a: 'lado' }, { t: 'A taxi is OK. Thank you!', es: 'Un taxi está bien. ¡Gracias!', a: 'finT' }] },
        lado: { t: 'Go straight and turn left. It’s next to the store.', es: 'Sigue derecho y voltea a la izquierda. Está al lado de la tienda.', ops: [
          { t: 'Straight and left. Thank you!', es: 'Derecho y a la izquierda. ¡Gracias!', a: 'letrero' }, { t: 'Straight and right. Thank you!', es: 'Derecho y a la derecha. ¡Gracias!', no: 'Dijo <b>left</b>: izquierda.' }, { t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?', a: 'lado2' }] },
        lado2: { t: 'Straight. Then left. Next to the store.', es: 'Derecho. Luego a la izquierda. Al lado de la tienda.', ops: [
          { t: 'Straight and left. Thank you!', es: 'Derecho y a la izquierda. ¡Gracias!', a: 'letrero' }] },
        letrero: { t: 'There are two signs: uptown and downtown. Which one is your train?', es: 'Hay dos letreros: norte y sur. ¿Cuál es tu tren?', ops: [
          { t: 'Uptown!', es: '¡El del norte!', a: 'finA' }, { t: 'Downtown!', es: '¡El del sur!', a: 'finB' }] },
        finA: { t: 'Yes! Have fun at the park!', es: '¡Sí! ¡Que disfrutes el parque!', fin: 'parque', cierre: '🌳 <b>Final en Central Park.</b> Preguntaste, leíste el letrero y llegaste.' },
        finB: { t: 'OK! Have a nice trip!', es: '¡Bueno! ¡Buen viaje!', fin: 'sur', cierre: '🗽 <b>Final equivocado y feliz.</b> <b>Downtown</b> era hacia el sur: terminaste en el puerto, viendo la Estatua de la Libertad a lo lejos. El parque queda <b>uptown</b>.' },
        finT: { t: 'OK! The taxis are on the right. Have a nice day!', es: '¡Bueno! Los taxis están a la derecha. ¡Que tengas buen día!', fin: 'taxi', cierre: '🚕 <b>Final en taxi.</b> Más caro, pero viste toda la ciudad por la ventana.' }
      } }
  ]
});
