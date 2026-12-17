GUIA.modulos.push({
  id: 'm12', titulo: 'Tu día', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces lo que alguien hace de la mañana a la noche.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [4, 5, 6], cierre: 'Ya cuentas tu rutina con sus horas.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: '¡Saliste en la radio contando tu día en inglés!' }],
  estampas: [
    { img: 'estampa-despertador', n: 'El despertador', t: 'I wake up at seven.', es: 'Me despierto a las siete.' },
    { img: 'estampa-desayuno', n: 'El desayuno', t: 'I eat breakfast at eight.', es: 'Desayuno a las ocho.' },
    { img: 'estampa-ben', n: 'Ben, el de la radio', t: 'What do you do in the morning?', es: '¿Qué haces por la mañana?', voz: 1 }],
  teoria: {
    formas: [
      { f: 'I <b>+ acción</b> at <b>+ hora</b>', e: 'Para lo que haces todos los días. La hora va al final, con <b>at</b>.', t: 'I wake up at seven.', es: 'Me despierto a las siete.' },
      { f: 'in the morning · at night', e: 'Por la mañana o por la tarde va <b>in the</b>. Por la noche va <b>at night</b>.', t: 'I study at night.', es: 'Estudio por la noche.' },
      { f: 'What do you do <b>+ cuándo</b>?', e: 'Para preguntar por la rutina. El primer <b>do</b> solo ayuda a preguntar.', t: 'What do you do in the morning?', es: '¿Qué haces por la mañana?' },
      { f: 'I go to work <b>by + transporte</b>', e: '<b>By bus, by train, by bike</b>. A pie es distinto: <b>I walk</b>.', t: 'I go to work by bus.', es: 'Voy al trabajo en bus.' }],
    ojo: [
      'No hace falta el «me» de «me despierto»: es solo <b>I wake up</b>.',
      '<b>I go home</b> es «voy a casa», sin <b>to</b>.',
      '<b>Walk</b> es caminar y <b>work</b> es trabajar. Suenan parecido, pero no igual.',
      'Para lo que haces siempre: <b>every day</b>, todos los días.'] },
  postales: [
    { img: 'postal-ferry', n: 'El ferry de Staten Island', de: 'Ben', voz: 1,
      t: [{ t: 'Good morning! I’m Ben, from the radio.', es: '¡Buenos días! Soy Ben, el de la radio.' }, { t: 'I wake up at five every day.', es: 'Me despierto a las cinco todos los días.' }, { t: 'I go to work by boat! This is the Staten Island Ferry.', es: '¡Voy al trabajo en barco! Este es el ferry de Staten Island.' }, { t: 'It’s orange, and it’s free.', es: 'Es naranja, y es gratis.' }, { t: 'In the morning I drink coffee and look at the statue.', es: 'Por la mañana tomo café y miro la estatua.' }],
      glos: [['good morning', 'buenos días'], ['radio', 'radio'], ['by boat', 'en barco'], ['drink', 'tomar, beber'], ['look at', 'mirar'], ['statue', 'estatua'], ['every day', 'todos los días']],
      preg: [{ q: '¿Cómo va Ben al trabajo?', ops: ['En barco', 'En bus', 'En metro'] }, { q: '¿Cuánto cuesta el ferry?', ops: ['Nada, es gratis', 'Cinco dólares', 'Tres dólares'] }] },
    { img: 'postal-manhattanhenge', n: 'Manhattanhenge', de: 'Ben', voz: 1,
      t: [{ t: 'This is Manhattanhenge.', es: 'Esto es Manhattanhenge.' }, { t: 'A few days a year, the sun goes down in the middle of the street.', es: 'Unos pocos días al año, el sol se pone en la mitad de la calle.' }, { t: 'I finish work at six, and I walk here with my wife.', es: 'Termino de trabajar a las seis y camino hasta aquí con mi esposa.' }, { t: 'People stop and take photos.', es: 'La gente se detiene y toma fotos.' }, { t: 'At ten I go to bed, tired and happy.', es: 'A las diez me acuesto, cansado y feliz.' }],
      glos: [['a few days', 'unos pocos días'], ['year', 'año'], ['sun goes down', 'el sol se pone'], ['in the middle of', 'en la mitad de'], ['finish', 'terminar'], ['people', 'gente'], ['stop', 'detenerse'], ['take photos', 'tomar fotos']],
      preg: [{ q: '¿A qué hora termina de trabajar Ben?', ops: ['A las seis', 'A las diez', 'A las cinco'] }, { q: '¿Qué se ve en la mitad de la calle?', ops: ['El sol', 'La luna', 'Un barco'] }] }],
  palabras: [
    { id: 'wakeup', t: 'wake up', suena: 'uéik ÁP', es: 'despertarse', img: '⏰' },
    { id: 'breakfast', t: 'eat breakfast', suena: 'iit BREK-fast', es: 'desayunar', img: '🍳' },
    { id: 'work', t: 'work', suena: 'uérk', es: 'trabajar, trabajo', img: '💼' },
    { id: 'sleep', t: 'sleep', suena: 'sliip', es: 'dormir', img: '😴' },
    { id: 'whatdo', t: 'What do you do in the morning?', suena: 'uat du iu DUU in de MOR-ning', es: '¿Qué haces por la mañana?', img: '🌅' },
    { id: 'wakeseven', t: 'I wake up at seven.', suena: 'ai uéik AP at SÉ-ven', es: 'Me despierto a las siete.', img: '🕖' },
    { id: 'workbus', t: 'I go to work by bus.', suena: 'ai gou tu uerk bai BAS', es: 'Voy al trabajo en bus.', img: '🚌' },
    { id: 'bed', t: 'I go to bed at eleven.', suena: 'ai gou tu BED at i-LÉ-ven', es: 'Me acuesto a las once.', img: '🛏️' }
  ],
  conocidas: ['every day', 'home', 'evening', 'by', 'then', 'go', 'eat', 'lunch', 'English', 'café', 'song', 'be', 'ready'],   // salen en el paso 4
  bloques: [
    '<h2>Mira su día</h2>',
    { tipo: 'escena', titulo: 'De la mañana a la noche', img: 'e12', alt: 'Cuatro viñetas: se despierta, desayuna, trabaja y duerme',
      puntos: [{ p: 'wakeup', x: 26, y: 26, r: 40 }, { p: 'breakfast', x: 74, y: 26, r: 40 }, { p: 'work', x: 26, y: 74, r: 40 }, { p: 'sleep', x: 74, y: 74, r: 40 }],
      pedidos: [{ t: 'I wake up at seven.', es: 'Me despierto a las siete.', p: 'wakeup' }, { t: 'I eat breakfast at eight.', es: 'Desayuno a las ocho.', p: 'breakfast' }, { t: 'I work in the afternoon.', es: 'Trabajo por la tarde.', p: 'work' }, { t: 'I sleep at night.', es: 'Duermo por la noche.', p: 'sleep' }] },

    '<h2>Frases para contar tu día</h2>',
    { tipo: 'frases', titulo: 'Tu rutina', items: ['whatdo', 'wakeseven', 'workbus', 'bed'] },

    '<h2>Más cosas que haces</h2>',
    { tipo: 'tablero', titulo: 'Más cosas que haces', rondas: 8, min: 10, items: [
      { v: '🚿', t: 'take a shower', es: 'ducharse' }, { v: '🪥', t: 'brush my teeth', es: 'cepillarme los dientes' }, { v: '🥘', t: 'cook', es: 'cocinar' }, { v: '📚', t: 'study', es: 'estudiar' }, { v: '📖', t: 'read', es: 'leer' }, { v: '📺', t: 'watch TV', es: 'ver televisión' },
      { v: '🏋️', t: 'exercise', es: 'hacer ejercicio' }, { v: '🏠', t: 'go home', es: 'ir a casa' }, { v: '📱', t: 'call my mom', es: 'llamar a mi mamá' }, { v: '🧹', t: 'clean the house', es: 'limpiar la casa' }, { v: '🛒', t: 'buy food', es: 'comprar comida' }, { v: '🎧', t: 'listen to music', es: 'oír música' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué va al final?</p>
<p><span class="say id-grande">I wake up at seven.</span></p>
<p><span class="say id-grande">I eat breakfast at eight.</span></p>
<p><span class="say id-grande">I go to bed at eleven.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">I <b>+ acción</b> at <b>+ hora</b></div>
<p>Primero lo que haces y al final la hora. No hace falta el «me» de «me despierto».</p>
</details>
<h3>Para contarlo en orden</h3>
<p><span class="say">every day</span> todos los días · <span class="say">then</span> luego</p>
<p><span class="say">in the morning</span> por la mañana · <span class="say">in the evening</span> al caer la tarde y al empezar la noche · <span class="say">at night</span> por la noche</p>
<p><span class="say">eat lunch</span> almorzar · <span class="say">go home</span> ir a casa</p>
<p><span class="say">English</span> inglés · <span class="say">song</span> canción</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Caminar o trabajar?', rondas: 6,
      ayuda: '<p>En <b>walk</b> la boca se abre, «uók». En <b>work</b> se cierra y suena la <b>r</b>, «uérk». En <b>sleep</b> sonríes; en <b>slip</b> la boca va floja.</p>',
      pares: [
        [{ t: 'walk', es: 'caminar', img: '🚶' }, { t: 'work', es: 'trabajar', img: '💼' }],
        [{ t: 'sleep', es: 'dormir', img: '😴' }, { t: 'slip', es: 'resbalarse', img: '🍌' }],
        [{ t: 'eat', es: 'comer', img: '🍽️' }, { t: 'it', es: 'eso', img: '👉' }]] },

    '<h2>Arma la frase</h2>',
    { tipo: 'arma', titulo: 'Tu rutina', items: [
      { es: 'Me despierto a las siete.', t: 'I wake up at seven.', fichas: ['I', 'wake', 'up', 'at', 'seven'], extra: ['me'], pista: 'Casi. En inglés sobra el «me»: solo <b>I wake up</b>.' },
      { es: 'Voy al trabajo en bus.', t: 'I go to work by bus.', fichas: ['I', 'go', 'to', 'work', 'by', 'bus'], extra: ['in'], pista: 'Casi. El transporte va con <b>by</b>.' },
      { es: '¿Qué haces por la mañana?', t: 'What do you do in the morning?', fichas: ['What', 'do', 'you', 'do', 'in', 'the', 'morning'], extra: ['at'] },
      { es: 'Estudio inglés todos los días.', t: 'I study English every day.', fichas: ['I', 'study', 'English', 'every', 'day'], extra: ['is'], alt: ['Every day I study English.'] },
      { es: 'Me acuesto a las once.', t: 'I go to bed at eleven.', fichas: ['I', 'go', 'to', 'bed', 'at', 'eleven'], extra: ['on'], pista: 'Casi. Con la hora va <b>at</b>.' }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'I wake up at seven.', es: 'Me despierto a las siete.', alt: ['I wake up at 7', 'I wake up at 7:00'] }, { t: 'I go to work by bus.', es: 'Voy al trabajo en bus.' },
      { t: 'What do you do in the morning?', es: '¿Qué haces por la mañana?' }, { t: 'I go to bed at eleven.', es: 'Me acuesto a las once.', alt: ['I go to bed at 11', 'I go to bed at 11:00'] }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'I wake up at seven.', es: 'Me despierto a las siete.', alt: ['I wake up at 7'] }, { t: 'I go to work by bus.', es: 'Voy al trabajo en bus.' }, { t: 'What do you do in the morning?', es: '¿Qué haces por la mañana?' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'En la radio con Ben', img: 'p12', alt: 'Ben, locutor de radio, en un estudio pequeño con micrófono', personaje: { n: 'Ben', e: '🎙️', voz: 1 }, vozYo: 0,
      meta: 'Ben te entrevista en la radio. En esta historia <b>te despiertas a las 6</b>, <b>trabajas en un café</b> y <b>estudias de noche</b>. Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Good morning, New York! Today we have Alex. How are you feeling?', es: '¡Buenos días, Nueva York! Hoy tenemos a Alex. ¿Cómo te sientes?', ops: [
          { t: 'I’m happy to be here!', es: '¡Feliz de estar aquí!', a: 'manana' }, { t: 'I’m nervous!', es: '¡Estoy nervioso!', a: 'calma' },
          { t: 'I’m from Colombia.', es: 'Soy de Colombia.', no: 'Te preguntó cómo te sientes: <b>feeling</b>.' }] },
        calma: { t: 'Don’t worry! It’s only two million people!', es: '¡No te preocupes! ¡Solo son dos millones de personas!', ops: [
          { t: 'Oh no! OK, I’m ready.', es: '¡Ay, no! Bueno, estoy listo.', a: 'manana' }] },
        manana: { t: 'So, Alex, what do you do in the morning?', es: 'Entonces, Alex, ¿qué haces por la mañana?', ops: [
          { t: 'I wake up at six and I eat breakfast.', es: 'Me despierto a las seis y desayuno.', a: 'trabajo' }, { t: 'I wake up at six. Then I take a shower.', es: 'Me despierto a las seis. Luego me ducho.', a: 'trabajo' },
          { t: 'I go to bed at eleven.', es: 'Me acuesto a las once.', no: 'Eso es por la noche. Te preguntó por la mañana: <b>in the morning</b>.' }] },
        trabajo: { t: 'At six! That’s early. Where do you work?', es: '¡A las seis! Qué temprano. ¿Dónde trabajas?', ops: [
          { t: 'I work at a café.', es: 'Trabajo en un café.', a: 'como' }, { t: 'I walk at a café.', es: 'Camino en un café.', no: '<b>Walk</b> es caminar. Trabajar es <b>work</b>.' }, { t: 'Sorry? Can you repeat that, please?', es: '¿Cómo? ¿Puedes repetir eso, por favor?', a: 'trabajo2' }] },
        trabajo2: { t: 'Your job. Where do you work?', es: 'Tu trabajo. ¿Dónde trabajas?', ops: [
          { t: 'I work at a café.', es: 'Trabajo en un café.', a: 'como' }] },
        como: { t: 'Nice! And how do you go to work?', es: '¡Qué bien! ¿Y cómo vas al trabajo?', ops: [
          { t: 'I go by bus.', es: 'Voy en bus.', a: 'noche' }, { t: 'I go by bike.', es: 'Voy en bicicleta.', a: 'noche' }, { t: 'I walk. It’s next to my house.', es: 'Camino. Queda al lado de mi casa.', a: 'noche' }] },
        noche: { t: 'And what do you do at night?', es: '¿Y qué haces por la noche?', ops: [
          { t: 'I study English every night.', es: 'Estudio inglés todas las noches.', a: 'ingles' }, { t: 'I study, and then I go to bed.', es: 'Estudio, y luego me acuesto.', a: 'ingles' }] },
        ingles: { t: 'Your English is great! What song would you like?', es: '¡Tu inglés es genial! ¿Qué canción quieres?', ops: [
          { t: 'I like jazz. Jazz, please!', es: 'Me gusta el jazz. ¡Jazz, por favor!', a: 'finA' }, { t: 'A song for my family, please!', es: '¡Una canción para mi familia, por favor!', a: 'finB' }] },
        finA: { t: 'Jazz for Alex! Have a great day, New York!', es: '¡Jazz para Alex! ¡Que tengas un gran día, Nueva York!', fin: 'jazz', cierre: '🎷 <b>Final al aire.</b> Contaste tu día completo en la radio, en inglés.' },
        finB: { t: 'This song is for Alex’s family in Colombia!', es: '¡Esta canción es para la familia de Alex en Colombia!', fin: 'familia', cierre: '📻 <b>Final con dedicatoria.</b> Tu familia te oyó hablar en inglés desde Nueva York.' }
      } }
  ]
});
