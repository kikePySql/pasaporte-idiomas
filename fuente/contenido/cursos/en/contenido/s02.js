GUIA.modulos.push({
  id: 's02', titulo: 'Soy, eres, es: hablar de la gente', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 6, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces de quién se está hablando.' },
    { id: 'practicar', n: 'Practicar', min: 6, pasos: [4, 5, 6], cierre: 'Ya afirmas, niegas y preguntas con la misma palabra.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Presentaste a otras personas en inglés.' }],
  estampas: [
    { img: 'estampa-lampara', n: 'La lámpara de la biblioteca', t: 'She’s Grace.', es: 'Ella es Grace.' },
    { img: 'estampa-radio', n: 'La cabina de Ben', t: 'He’s Ben.', es: 'Él es Ben.' },
    { img: 'estampa-puerta', n: 'El avión en la puerta', t: 'We’re from Colombia.', es: 'Somos de Colombia.', voz: 1 }],
  teoria: {
    formas: [
      { f: 'I’m · you’re · he’s · she’s', e: 'Una persona: yo soy, tú eres, él es, ella es. Estas mismas palabras también son «estoy, estás, está».', t: 'She’s Nina.', es: 'Ella es Nina.' },
      { f: 'we’re · they’re', e: 'Varias personas: nosotros somos, ellos o ellas son.', t: 'They’re my friends.', es: 'Son mis amigos.' },
      { f: '… <b>not</b> …', e: 'Para decir que no, pon <b>not</b> después: <b>I’m not</b>, <b>he’s not</b>, <b>they’re not</b>.', t: 'I’m not a student.', es: 'No soy estudiante.' },
      { f: '<b>Are</b> you…? · <b>Is</b> he…? · <b>Is</b> she…?', e: 'Para preguntar se voltea: <b>You are</b> pasa a <b>Are you?</b>, y <b>she is</b> pasa a <b>Is she?</b>', t: 'Are you a student?', es: '¿Eres estudiante?' },
      { f: 'Yes, I <b>am</b>. · No, I’m <b>not</b>.', e: 'La respuesta corta. Con el «sí» no se recorta: <b>Yes, I am</b>, nunca «Yes, I’m».', t: 'Yes, I am.', es: 'Sí, lo soy.' }],
    ojo: [
      'En inglés siempre se dice de quién hablas. «Es de Colombia» no puede ser «Is from Colombia»: es <b>He’s from Colombia</b> o <b>She’s from Colombia</b>.',
      '<b>He</b> es él y <b>she</b> es ella. Es fácil cambiarlos al hablar: piensa en la persona antes de empezar.',
      '<b>You’re</b> es «tú eres» y también «ustedes son».',
      'Las formas largas son <b>I am, you are, he is</b>. Significan lo mismo; al hablar se usan más las cortas.'] },
  postales: [
    { img: 'p05', n: 'La biblioteca de Grace', de: 'Grace', voz: 0,
      t: [{ t: 'Hello! I’m Grace.', es: '¡Hola! Soy Grace.' }, { t: 'I’m from New York.', es: 'Soy de Nueva York.' }, { t: 'This is my library. It’s very old.', es: 'Esta es mi biblioteca. Es muy vieja.' }, { t: 'Sam and Nina are my friends.', es: 'Sam y Nina son mis amigos.' }, { t: 'We’re here every day. Are you a student?', es: 'Estamos aquí todos los días. ¿Eres estudiante?' }],
      glos: [['library', 'biblioteca'], ['very old', 'muy vieja'], ['here', 'aquí'], ['every day', 'todos los días']],
      preg: [{ q: '¿De dónde es Grace?', ops: ['De Nueva York', 'De Colombia', 'No lo dice'] }, { q: '¿Quiénes son Sam y Nina?', ops: ['Amigos de Grace', 'Hermanos de Grace', 'Estudiantes'] }] }],
  palabras: [
    { id: 'hessam', t: 'He’s Sam.', suena: 'jiis SAM', es: 'Él es Sam.', img: 'cara-sam' },
    { id: 'shesgrace', t: 'She’s Grace.', suena: 'shiis GRÉIS', es: 'Ella es Grace.', img: 'cara-grace' },
    { id: 'shesnina', t: 'She’s Nina.', suena: 'shiis NÍ-na', es: 'Ella es Nina.', img: 'cara-nina' },
    { id: 'hesben', t: 'He’s Ben.', suena: 'jiis BEN', es: 'Él es Ben.', img: 'cara-ben' },
    { id: 'theyfriends', t: 'They’re my friends.', suena: 'der mai FRENDS', es: 'Son mis amigos.', img: '👥' },
    { id: 'wefrom', t: 'We’re from Colombia.', suena: 'uir from co-LÁM-bia', es: 'Somos de Colombia.', img: '🌎' },
    { id: 'areyoust', t: 'Are you a student?', suena: 'ar iu a STÚ-dent', es: '¿Eres estudiante?', img: '🎒' },
    { id: 'noimnot', t: 'No, I’m not.', suena: 'nou, aim NAT', es: 'No, no lo soy.', img: '🙅' }
  ],
  conocidas: ['am', 'is', 'are', 'you’re', 'yes', 'not', 'he', 'she', 'teacher', 'Leo', 'Emma', 'OK', 'oh'],
  bloques: [
    '<h2>¿Él o ella?</h2>',
    { tipo: 'escena', titulo: 'La gente que vas a conocer', puntos: [{ p: 'hessam' }, { p: 'shesgrace' }, { p: 'shesnina' }, { p: 'hesben' }] },

    '<h2>Frases para hablar de otros</h2>',
    { tipo: 'frases', titulo: 'Nosotros, ellos y preguntas', items: ['theyfriends', 'wefrom', 'areyoust', 'noimnot'] },

    '<h2>De quién se habla</h2>',
    { tipo: 'tablero', titulo: 'Seis maneras de decir ser y estar', rondas: 8, min: 6, voz: 0, instr: 'Toca cada ficha y óyela. Sirven para «ser» y para «estar».', items: [
      { t: 'I’m', v: 'I’m', s: 'yo soy', es: 'yo soy, yo estoy' }, { t: 'you’re', v: 'you’re', s: 'tú eres', es: 'tú eres, tú estás' }, { t: 'he’s', v: 'he’s', s: 'él es', es: 'él es, él está' },
      { t: 'she’s', v: 'she’s', s: 'ella es', es: 'ella es, ella está' }, { t: 'we’re', v: 'we’re', s: 'somos', es: 'nosotros somos, estamos' }, { t: 'they’re', v: 'they’re', s: 'ellos son', es: 'ellos son, ellas son' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué pasa con <b>are</b> y con <b>not</b>?</p>
<p><span class="say id-grande">You’re a student.</span></p>
<p><span class="say id-grande">Are you a student?</span></p>
<p><span class="say id-grande">I’m not a student.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula"><b>You are</b> a student. <br><b>Are you</b> a student?</div>
<p>Para preguntar, <b>are</b> pasa adelante. Para negar, agregas <b>not</b>: <b>I’m not</b>, <b>she’s not</b>.</p>
</details>
<h3>Respuestas cortas</h3>
<p><span class="say">Yes, I am.</span> sí, lo soy · <span class="say">No, I’m not.</span> no, no lo soy</p>
<p><span class="say">Yes, she is.</span> sí, ella sí · <span class="say">No, he’s not.</span> no, él no</p>
<p><span class="say">teacher</span> profesor o profesora</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'He o she', rondas: 6,
      ayuda: '<p><b>She</b> empieza como cuando pides silencio: «shhh». <b>He</b> empieza con un soplo. De ese sonido depende si hablas de él o de ella.</p>',
      pares: [
        [{ t: 'He’s a student.', es: 'él es estudiante', img: '👨' }, { t: 'She’s a student.', es: 'ella es estudiante', img: '👩' }],
        [{ t: 'He’s from Colombia.', es: 'él es de Colombia', img: '👨' }, { t: 'She’s from Colombia.', es: 'ella es de Colombia', img: '👩' }]] },

    '<h2>Arma la frase</h2>',
    { tipo: 'arma', titulo: 'Afirma, niega y pregunta', items: [
      { es: 'Ella es Nina.', t: 'She’s Nina.', fichas: ['She’s', 'Nina'], extra: ['He’s'], pista: 'Casi. Nina es ella: <b>she</b>.' },
      { es: 'Es de Colombia. (hablas de Sam)', t: 'He’s from Colombia.', fichas: ['He’s', 'from', 'Colombia'], extra: ['is', 'She’s'], pista: 'Casi. En inglés hay que decir de quién hablas. Sam es él: <b>he’s</b>.', alt: ['He is from Colombia.'] },
      { es: 'No soy estudiante.', t: 'I’m not a student.', fichas: ['I’m', 'not', 'a', 'student'], extra: ['no'], pista: 'Casi. Aquí el «no» se dice <b>not</b>, y va después de <b>I’m</b>.' },
      { es: '¿Eres estudiante?', t: 'Are you a student?', fichas: ['Are', 'you', 'a', 'student'], extra: ['I’m'], pista: 'Casi. Para preguntar, <b>are</b> pasa adelante de <b>you</b>.' },
      { es: 'Son mis amigos.', t: 'They’re my friends.', fichas: ['They’re', 'my', 'friends'], extra: ['We’re'], pista: 'Casi. <b>We’re</b> es «nosotros somos». Hablas de ellos: <b>they’re</b>.' }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'She’s my friend.', es: 'Ella es mi amiga.' }, { t: 'He’s from Colombia.', es: 'Él es de Colombia.' },
      { t: 'Are you a student?', es: '¿Eres estudiante?' }, { t: 'No, I’m not.', es: 'No, no lo soy.' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'She’s my friend.', es: 'Ella es mi amiga.' }, { t: 'We’re from Colombia.', es: 'Somos de Colombia.', alt: ['We’re from Columbia'] }, { t: 'Are you a student?', es: '¿Eres estudiante?' }] },

    '<h2>La conversación</h2>',
    { tipo: 'mision', titulo: '¿Quién es quién?', img: 'leo', alt: 'Leo en la azotea, con la ciudad de noche al fondo', personaje: { n: 'Leo', e: '🌃', voz: 1 }, vozYo: 0,
      meta: 'Leo te presenta a la gente de la fiesta. En esta historia te llamas <b>Alex</b> y vienes de <b>Colombia</b>. Hay <b>dos finales</b>.', inicio: 'grace',
      nodos: {
        grace: { t: 'Hi, Alex! She’s Grace, and he’s Sam.', es: '¡Hola, Alex! Ella es Grace y él es Sam.', ops: [
          { t: 'Nice to meet you! I’m Alex.', es: '¡Mucho gusto! Soy Alex.', a: 'deDonde' }, { t: 'Hi! Are you friends?', es: '¡Hola! ¿Son amigos?', a: 'amigos' },
          { t: 'Hi! She’s Alex.', es: '¡Hola! Ella es Alex.', no: 'Alex eres tú. Para hablar de ti: <b>I’m Alex</b>.' }] },
        amigos: { t: 'Yes, we are! We’re good friends.', es: '¡Sí! Somos buenos amigos.', ops: [
          { t: 'Nice to meet you! I’m Alex.', es: '¡Mucho gusto! Soy Alex.', a: 'deDonde' }] },
        deDonde: { t: 'Sam is from Chicago. Are you from Chicago too?', es: 'Sam es de Chicago. ¿Tú también eres de Chicago?', ops: [
          { t: 'No, I’m not. I’m from Colombia.', es: 'No. Soy de Colombia.', a: 'nina' },
          { t: 'Yes, I am.', es: 'Sí, lo soy.', no: 'Recuerda tu historia: vienes de <b>Colombia</b>. Di que no: <b>No, I’m not</b>.' }] },
        nina: { t: 'Look, that’s Nina. Is she a student?', es: 'Mira, esa es Nina. ¿Ella es estudiante?', ops: [
          { t: 'Yes, she is.', es: 'Sí, ella sí.', a: 'metro' }, { t: 'No, she’s not.', es: 'No, ella no.', a: 'acierto' },
          { t: 'No, he’s not.', es: 'No, él no.', no: 'Nina es ella: <b>she</b>. <b>He</b> es «él».' }] },
        metro: { t: 'No, she’s not! She works in the subway.', es: '¡No! Ella trabaja en el metro.', ops: [
          { t: 'Oh! And you? Are you a teacher?', es: '¡Ah! ¿Y tú? ¿Eres profesor?', a: 'finA' }, { t: 'OK. Good night, Leo!', es: 'Bueno. ¡Buenas noches, Leo!', a: 'finB' }] },
        acierto: { t: 'Right! She works in the subway.', es: '¡Correcto! Ella trabaja en el metro.', ops: [
          { t: 'And you? Are you a teacher?', es: '¿Y tú? ¿Eres profesor?', a: 'finA' }, { t: 'OK. Good night, Leo!', es: 'Bueno. ¡Buenas noches, Leo!', a: 'finB' }] },
        finA: { t: 'Yes, I am! And now we’re friends too.', es: '¡Sí! Y ahora también somos amigos.', fin: 'amigos', cierre: '🌃 <b>Final entre amigos.</b> Preguntaste por otros, contestaste y ya eres parte del grupo.' },
        finB: { t: 'Good night, Alex! See you later!', es: '¡Buenas noches, Alex! ¡Nos vemos!', fin: 'temprano', cierre: '🌙 <b>Final temprano.</b> Te despediste con <b>Good night</b>, como debe ser de noche.' }
      } }
  ]
});
