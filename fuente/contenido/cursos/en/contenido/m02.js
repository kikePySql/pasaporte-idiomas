GUIA.modulos.push({
  id: 'm02', titulo: 'Presentarte', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya sabes cómo suena una presentación completa.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [3, 4, 5], cierre: 'Ya escribes tu nombre, de dónde eres y qué haces.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [6, 7], cierre: 'Conociste a alguien en inglés, de principio a fin.' }],
  estampas: [   // una por rato, en orden; t es una frase que ya tiene audio
    { img: 'estampa-tanque', n: 'La azotea', t: 'What’s your name?', es: '¿Cómo te llamas?' },
    { img: 'estampa-morral', n: 'El morral', t: 'I’m a student.', es: 'Soy estudiante.' },
    { img: 'estampa-leo', n: 'Leo', t: 'Nice to meet you, Alex!', es: '¡Mucho gusto, Alex!', voz: 1 }],
  teoria: {   // página aparte; el sonido y sus pares salen del radar de la misión
    formas: [
      { f: 'My name is <b>+ tu nombre</b>', e: 'Para decir cómo te llamas. También sirve <b>I’m + tu nombre</b>.', t: 'My name is Alex.', es: 'Me llamo Alex.' },
      { f: 'I’m from <b>+ lugar</b>', e: 'Para decir de dónde eres.', t: 'I’m from Colombia.', es: 'Soy de Colombia.' },
      { f: 'I’m a <b>+ lo que haces</b>', e: 'Antes de lo que haces va <b>a</b> (o <b>an</b> si empieza con sonido de vocal, como <b>an artist</b>), aunque en español no digamos «soy un estudiante».', t: 'I’m a student.', es: 'Soy estudiante.' },
      { f: 'What’s your name?', e: 'Para preguntar el nombre. <b>Your</b> es «tu».', t: 'What’s your name?', es: '¿Cómo te llamas?' }],
    ojo: [
      'La <b>a</b> de <b>man</b> y de <b>Alex</b> suena entre «a» y «e», con la boca bien abierta.',
      '<b>You</b> es «tú» y <b>your</b> es «tu» (de algo tuyo).',
      '<b>Good night</b> es para despedirse de noche. Para saludar, usa <b>Hi</b> o <b>Hello</b>.',
      '<b>Colombia</b> se escribe con dos <b>o</b>, y <b>Colombian</b> siempre va con mayúscula.'] },
  postales: [   // lectura: la primera sale al terminar la misión; la segunda, al leer y responder la primera. En preg, la correcta va de primera
    { img: 'postal-parque', n: 'Central Park en otoño', de: 'Leo', voz: 1,
      t: [{ t: 'Hello! I’m Leo, from the party.', es: '¡Hola! Soy Leo, el de la fiesta.' }, { t: 'This is Central Park.', es: 'Este es Central Park.' }, { t: 'My friends and I walk here.', es: 'Mis amigos y yo caminamos por aquí.' }, { t: 'The trees are red and yellow.', es: 'Los árboles están rojos y amarillos.' }, { t: 'It’s fall in New York!', es: '¡Es otoño en Nueva York!' }],
      glos: [['party', 'fiesta'], ['trees', 'árboles'], ['red', 'rojo'], ['yellow', 'amarillo'], ['fall', 'otoño'], ['walk', 'caminar'], ['here', 'aquí']],
      preg: [{ q: '¿Con quién camina Leo?', ops: ['Con sus amigos', 'Con Emma', 'Solo'] }, { q: '¿De qué color están los árboles?', ops: ['Rojos y amarillos', 'Verdes', 'Blancos'] }] },
    { img: 'postal-nieve', n: 'Central Park con nieve', de: 'Leo', voz: 1,
      t: [{ t: 'Now it’s winter in Central Park.', es: 'Ahora es invierno en Central Park.' }, { t: 'The park is white, and it’s very cold.', es: 'El parque está blanco y hace mucho frío.' }, { t: 'I’m happy with my hot coffee.', es: 'Estoy feliz con mi café caliente.' }, { t: 'Is it cold in Colombia?', es: '¿Hace frío en Colombia?' }, { t: 'See you later, my friend!', es: '¡Nos vemos!' }],
      glos: [['now', 'ahora'], ['winter', 'invierno'], ['white', 'blanco'], ['cold', 'frío'], ['hot', 'caliente'], ['happy', 'feliz'], ['very', 'muy'], ['with my coffee', 'con mi café'], ['it', 'eso (en el clima no se traduce)'], ['it’s cold', 'hace frío']],
      preg: [{ q: '¿Cómo está el parque?', ops: ['Blanco y frío', 'Rojo y amarillo', 'Verde y caliente'] }, { q: '¿Cómo se siente Leo?', ops: ['Feliz', 'Enfermo', 'Perdido'] }] }],
  palabras: [
    { id: 'man', t: 'man', suena: 'man', es: 'hombre', img: '👨' },
    { id: 'woman', t: 'woman', suena: 'WÚ-man', es: 'mujer', img: '👩' },
    { id: 'friends', t: 'friends', suena: 'frends', es: 'amigos', img: '🧑‍🤝‍🧑' },
    { id: 'student', t: 'student', suena: 'STÚ-dent', es: 'estudiante', img: '🎒' },
    { id: 'whatname', t: 'What’s your name?', suena: 'uats ior NÉIM', es: '¿Cómo te llamas?', img: '❓' },
    { id: 'myname', t: 'My name is Alex.', suena: 'mai neim is Á-leks', es: 'Me llamo Alex.', img: '🏷️' },
    { id: 'from', t: 'I’m from Colombia.', suena: 'aim from co-LÁM-bia', es: 'Soy de Colombia.', img: '🌎' },
    { id: 'nice', t: 'Nice to meet you!', suena: 'nais tu MIIT iu', es: '¡Mucho gusto!', img: '🤝' }
  ],
  conocidas: ['hello', 'hi', 'bye', 'see you later', 'too', 'Colombian', 'Leo'],   // salen en el paso 3; Leo es el personaje
  bloques: [
    '<h2>Mira quién está</h2>',
    { tipo: 'escena', titulo: 'Una azotea en Nueva York', img: 'fiesta', alt: 'Amigos en una azotea de Nueva York, de noche',
      puntos: [{ p: 'man', x: 32, y: 18, r: 28 }, { p: 'woman', x: 69, y: 18, r: 26, vale: ['student'] }, { p: 'friends', x: 23.5, y: 64, r: 34 }, { p: 'student', x: 79.5, y: 63, r: 28 }],
      pedidos: [{ t: 'A man.', es: 'Un hombre.', p: 'man' }, { t: 'A woman.', es: 'Una mujer.', p: 'woman' }, { t: 'A student.', es: 'Una estudiante.', p: 'student' }, { t: 'My friends.', es: 'Mis amigos.', p: 'friends' }] },

    '<h2>Frases para conocer gente</h2>',
    { tipo: 'frases', titulo: 'Conocer a alguien', items: ['whatname', 'myname', 'from', 'nice'] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué se repite?</p>
<p><span class="say id-grande">I’m Alex.</span></p>
<p><span class="say id-grande">I’m from Colombia.</span></p>
<p><span class="say id-grande">I’m a student.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">I’m <b>+ quién eres o de dónde</b></div>
<p><b>I’m</b> es «yo soy». Antes de lo que haces va una <b>a</b>: <b>a student</b>, «estudiante».</p>
</details>
<h3>Para saludar y despedirte</h3>
<p><span class="say">Hello</span> o <span class="say">Hi</span> hola · <span class="say">Bye</span> chao</p>
<p><span class="say">See you later</span> nos vemos</p>
<p><span class="say">Nice to meet you too!</span> igualmente (<b>too</b> es «también»)</p>
<p><span class="say">I’m Colombian.</span> soy colombiano o colombiana</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'Boca abierta o boca quieta', rondas: 6,
      ayuda: '<p><b>Cap</b>: abre bien la boca; suena entre «a» y «e». <b>Cup</b>: corta y relajada, una «a» apagada con la boca casi quieta. No tienes que memorizarlas.</p>',
      pares: [
        [{ t: 'cap', es: 'gorra', img: '🧢' }, { t: 'cup', es: 'taza', img: '☕' }],
        [{ t: 'bag', es: 'bolso', img: '👜' }, { t: 'bug', es: 'insecto', img: '🐛' }],
        [{ t: 'hat', es: 'sombrero', img: '🎩' }, { t: 'hut', es: 'cabaña', img: '🏚️' }]] },

    '<h2>Arma tu presentación</h2>',
    { tipo: 'arma', titulo: 'Arma tu presentación', items: [
      { es: 'Me llamo Alex.', t: 'My name is Alex.', fichas: ['My', 'name', 'is', 'Alex'], extra: ['your'], pista: 'Casi. <b>My</b> es «mi» y <b>your</b> es «tu».' },
      { es: 'Soy de Colombia.', t: 'I’m from Colombia.', fichas: ['I’m', 'from', 'Colombia'], extra: ['name'] },
      { es: 'Soy estudiante.', t: 'I’m a student.', fichas: ['I’m', 'a', 'student'], extra: ['my'], pista: 'Casi. Antes de lo que haces va una <b>a</b>.' },
      { es: '¿Cómo te llamas?', t: 'What’s your name?', fichas: ['What’s', 'your', 'name'], extra: ['my'], pista: 'Casi. Preguntas por <b>tu</b> nombre: <b>your</b>.' },
      { es: '¡Mucho gusto, Leo!', t: 'Nice to meet you, Leo!', fichas: ['Nice', 'to', 'meet', 'you', 'Leo'], extra: ['your'], pista: 'Casi. Aquí va <b>you</b>, sin erre.', alt: ['Leo, nice to meet you!'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'I’m a student.', es: 'Soy estudiante.' }, { t: 'What’s your name?', es: '¿Cómo te llamas?' },
      { t: 'I’m from Colombia.', es: 'Soy de Colombia.' }, { t: 'Nice to meet you!', es: '¡Mucho gusto!' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'What’s your name?', es: '¿Cómo te llamas?' }, { t: 'I’m from Colombia.', es: 'Soy de Colombia.', alt: ['I’m from Columbia'] }, { t: 'Nice to meet you!', es: '¡Mucho gusto!' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'Una azotea en Nueva York', img: 'leo', alt: 'Leo, en la azotea, con la ciudad de noche al fondo', personaje: { n: 'Leo', e: '🌃', voz: 1 }, vozYo: 0,
      meta: 'En esta historia te llamas <b>Alex</b>. Conoce a Leo. Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hi! I’m Leo. What’s your name?', es: '¡Hola! Soy Leo. ¿Cómo te llamas?', ops: [
          { t: 'Hi, Leo! My name is Alex.', es: '¡Hola, Leo! Me llamo Alex.', a: 'gusto' }, { t: 'Hello! I’m Alex.', es: '¡Hola! Soy Alex.', a: 'gusto' },
          { t: 'I’m from Colombia.', es: 'Soy de Colombia.', no: 'Eso dice de dónde eres. Leo te preguntó tu nombre (<b>your name</b>).' }] },
        gusto: { t: 'Nice to meet you, Alex!', es: '¡Mucho gusto, Alex!', ops: [
          { t: 'Nice to meet you too!', es: '¡Mucho gusto! (igualmente)', a: 'origen' },
          { t: 'Good night!', es: '¡Buenas noches!', no: '<b>Good night</b> es para despedirse, y ustedes apenas se están conociendo.' }] },
        origen: { t: 'Where are you from?', es: '¿De dónde eres?', ops: [
          { t: 'I’m from Colombia.', es: 'Soy de Colombia.', a: 'haces' }, { t: 'I’m Colombian.', es: 'Soy colombiano/a.', a: 'haces' },
          { t: 'I’m a student.', es: 'Soy estudiante.', no: 'Eso es lo que haces. <b>Where… from</b> pregunta de dónde eres.' }] },
        haces: { t: 'Cool! Are you a student?', es: '¡Qué bien! ¿Eres estudiante?', ops: [
          { t: 'Yes, I’m a student.', es: 'Sí, soy estudiante.', a: 'tambien' }, { t: 'No. And you?', es: 'No. ¿Y tú?', a: 'profe' },
          { t: 'Yes, I’m Leo.', es: 'Sí, soy Leo.', no: 'Leo es él. Tú te llamas <b>Alex</b>.' }] },
        tambien: { t: 'Me too! Come and meet my friends.', es: '¡Yo también! Ven y te presento a mis amigos.', ops: [
          { t: 'Yes! Thank you, Leo.', es: '¡Sí! Gracias, Leo.', a: 'finA' }, { t: 'No, thank you. See you later!', es: 'No, gracias. ¡Nos vemos!', a: 'finB' }] },
        profe: { t: 'I’m a teacher. Come and meet my friends.', es: 'Soy profesor. Ven y te presento a mis amigos.', ops: [
          { t: 'Yes! Thank you, Leo.', es: '¡Sí! Gracias, Leo.', a: 'finA' }, { t: 'No, thank you. See you later!', es: 'No, gracias. ¡Nos vemos!', a: 'finB' }] },
        finA: { t: 'Hey, everyone! This is Alex, from Colombia.', es: '¡Oigan todos! Les presento a Alex, de Colombia.', fin: 'amigos', cierre: '🌃 <b>Final con amigos.</b> Llegaste sin conocer a nadie y ya te están presentando.' },
        finB: { t: 'Bye, Alex! See you later!', es: '¡Chao, Alex! ¡Nos vemos!', fin: 'chao', cierre: '👋 <b>Final corto.</b> Te presentaste bien y te despediste con amabilidad.' }
      } }
  ]
});
