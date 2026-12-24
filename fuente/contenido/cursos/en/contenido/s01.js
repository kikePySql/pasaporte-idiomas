GUIA.modulos.push({
  id: 's01', titulo: 'Saludar y despedirte', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya sabes qué saludo va con cada hora del día.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [3, 4, 5], cierre: 'Ya armas y escribes saludos completos.' },
    { id: 'hablar', n: 'Hablar', min: 4, pasos: [6, 7], cierre: 'Saludaste, contestaste y te despediste en inglés.' }],
  estampas: [
    { img: 'estampa-amanecer', n: 'La mañana', t: 'Good morning!', es: '¡Buenos días!' },
    { img: 'estampa-puestasol', n: 'La tarde en la avenida', t: 'Good evening!', es: '¡Buenas noches! (al llegar)', voz: 1 },
    { img: 'estampa-luces', n: 'Las luces de la noche', t: 'Good night!', es: '¡Buenas noches! (al despedirte)' }],
  teoria: {
    formas: [
      { f: 'Good <b>morning / afternoon / evening</b>', e: 'Para saludar. <b>Morning</b>, hasta el mediodía; <b>afternoon</b>, por la tarde; <b>evening</b>, cuando ya cae el sol.', t: 'Good morning!', es: '¡Buenos días!' },
      { f: 'How are you?', e: 'Para preguntar cómo está alguien. Sirve con un amigo y con alguien que no conoces.', t: 'How are you?', es: '¿Cómo estás?' },
      { f: 'I’m fine, thank you. <b>And you?</b>', e: 'La respuesta completa: contestas, agradeces y devuelves la pregunta con <b>And you?</b>', t: 'I’m fine, thank you. And you?', es: 'Estoy bien, gracias. ¿Y tú?' },
      { f: 'Good night! · See you later! · Bye!', e: 'Los tres son para despedirte. <b>Good night</b> es solo de noche.', t: 'See you later!', es: '¡Nos vemos!' }],
    ojo: [
      '<b>Good evening</b> y <b>Good night</b> son «buenas noches», pero no son lo mismo. Al llegar dices <b>Good evening</b>; al irte, <b>Good night</b>.',
      'La <b>h</b> de <b>hello</b> y <b>how</b> sí suena: es un soplo suave, como cuando empañas un vidrio.',
      '<b>How are you?</b> pregunta cómo estás, no quién eres. Se contesta con <b>I’m fine</b>, no con tu nombre.'] },
  postales: [
    { img: 'barista', n: 'Desde el café de Emma', de: 'Emma', voz: 0,
      t: [{ t: 'Good morning from New York!', es: '¡Buenos días desde Nueva York!' }, { t: 'I’m Emma, and this is my café.', es: 'Soy Emma, y este es mi café.' }, { t: 'How are you today?', es: '¿Cómo estás hoy?' }, { t: 'I’m fine, thank you!', es: '¡Yo estoy bien, gracias!' }, { t: 'See you later!', es: '¡Nos vemos!' }],
      glos: [['from', 'desde'], ['this is', 'este es'], ['my', 'mi'], ['café', 'café (el lugar)'], ['today', 'hoy']],
      preg: [{ q: '¿A qué hora del día te escribe Emma?', ops: ['Por la mañana', 'Por la tarde', 'De noche'] }, { q: '¿Cómo está Emma?', ops: ['Bien', 'Cansada', 'No lo dice'] }] }],
  palabras: [
    { id: 'gmorning', t: 'Good morning!', suena: 'gud MÓR-ning', es: '¡Buenos días!', img: 'cielo-manana' },
    { id: 'gafternoon', t: 'Good afternoon!', suena: 'gud af-ter-NÚN', es: '¡Buenas tardes!', img: 'cielo-tarde' },
    { id: 'gevening', t: 'Good evening!', suena: 'gud ÍV-ning', es: '¡Buenas noches! (al llegar)', img: 'cielo-atardecer' },
    { id: 'gnight', t: 'Good night!', suena: 'gud NÁIT', es: '¡Buenas noches! (al despedirte)', img: 'cielo-noche' },
    { id: 'howareyou', t: 'How are you?', suena: 'jau AR iu', es: '¿Cómo estás?', img: '👋' },
    { id: 'imfine', t: 'I’m fine, thank you.', suena: 'aim FÁIN, THENK iu', es: 'Estoy bien, gracias.', img: '😊' },
    { id: 'andyou', t: 'And you?', suena: 'and IÚ', es: '¿Y tú?', img: '🫵' },
    { id: 'seelater', t: 'See you later!', suena: 'sii iu LÉI-rer', es: '¡Nos vemos!', img: '🚶' }
  ],
  conocidas: ['hello', 'hi', 'bye', 'today', 'Emma', 'yes', 'no'],
  bloques: [
    '<h2>Mira el cielo y saluda</h2>',
    { tipo: 'escena', titulo: 'Un saludo para cada hora', puntos: [{ p: 'gmorning' }, { p: 'gafternoon' }, { p: 'gevening' }, { p: 'gnight' }] },

    '<h2>Lo que sigue después del hola</h2>',
    { tipo: 'frases', titulo: 'Preguntar, contestar y despedirte', items: ['howareyou', 'imfine', 'andyou', 'seelater'] },

    `<h2>Descubre el molde</h2>
<p>Oye estos saludos. ¿Qué se repite y qué cambia?</p>
<p><span class="say id-grande">Good morning!</span></p>
<p><span class="say id-grande">Good afternoon!</span></p>
<p><span class="say id-grande">Good evening!</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">Good <b>+ la parte del día</b></div>
<p><b>Good</b> es «bueno». Solo cambias la parte del día. <b>Good night</b> también usa el molde, pero es para despedirte.</p>
</details>
<h3>Los más cortos, a cualquier hora</h3>
<p><span class="say">Hello</span> o <span class="say">Hi</span> hola · <span class="say">Bye</span> chao</p>
<p><span class="say">Yes</span> sí · <span class="say">No</span> no</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'Con soplo o sin soplo', rondas: 6,
      ayuda: '<p>La <b>h</b> del inglés es un soplo suave, como cuando empañas un vidrio. <b>Hear</b> lo lleva; <b>ear</b> empieza de una con la vocal.</p>',
      pares: [
        [{ t: 'hear', es: 'oír', img: '🎧' }, { t: 'ear', es: 'oreja', img: '👂' }],
        [{ t: 'hair', es: 'pelo', img: '💇' }, { t: 'air', es: 'aire', img: '💨' }],
        [{ t: 'heat', es: 'calor', img: '🔥' }, { t: 'eat', es: 'comer', img: '🍽️' }]] },

    '<h2>Arma el saludo</h2>',
    { tipo: 'arma', titulo: 'Del español al inglés', items: [
      { es: '¡Buenos días!', t: 'Good morning!', fichas: ['Good', 'morning'], extra: ['night'], pista: 'Casi. <b>Night</b> es «noche». La mañana es <b>morning</b>.' },
      { es: '¿Cómo estás?', t: 'How are you?', fichas: ['How', 'are', 'you'], extra: ['I’m'], pista: 'Casi. Empieza con <b>How</b> (cómo) y luego <b>are you</b>.' },
      { es: 'Estoy bien, gracias.', t: 'I’m fine, thank you.', fichas: ['I’m', 'fine', 'thank', 'you'], extra: ['good'], pista: 'Casi. Primero contestas (<b>I’m fine</b>) y después agradeces.', alt: ['I’m good, thank you.'] },
      { es: 'Estoy bien. ¿Y tú?', t: 'I’m fine. And you?', fichas: ['I’m', 'fine', 'And', 'you'], extra: ['are'], pista: 'Casi. «¿Y tú?» son solo dos palabras: <b>And you?</b>' },
      { es: '¡Nos vemos!', t: 'See you later!', fichas: ['See', 'you', 'later'], extra: ['Good'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro saludos', items: [
      { t: 'Good morning!', es: '¡Buenos días!' }, { t: 'How are you?', es: '¿Cómo estás?' },
      { t: 'I’m fine, thank you.', es: 'Estoy bien, gracias.' }, { t: 'Good night!', es: '¡Buenas noches! (al despedirte)' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'Good morning! How are you?', es: '¡Buenos días! ¿Cómo estás?' }, { t: 'I’m fine, thank you. And you?', es: 'Estoy bien, gracias. ¿Y tú?' }, { t: 'See you later!', es: '¡Nos vemos!' }] },

    '<h2>La conversación</h2>',
    { tipo: 'mision', titulo: 'Tu primera mañana en Nueva York', img: 'barista', alt: 'Emma en la barra de su café, con la calle lluviosa detrás de la ventana', personaje: { n: 'Emma', e: '☕', voz: 0 }, vozYo: 1,
      meta: 'Son las 8 de la mañana y entras a un café. Saluda, conversa un momento y despídete. Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hello! Good morning!', es: '¡Hola! ¡Buenos días!', ops: [
          { t: 'Good morning!', es: '¡Buenos días!', a: 'como' }, { t: 'Hi!', es: '¡Hola!', a: 'como' },
          { t: 'Good night!', es: '¡Buenas noches!', no: 'Son las 8 de la mañana, y <b>Good night</b> es para despedirse de noche.' }] },
        como: { t: 'How are you today?', es: '¿Cómo estás hoy?', ops: [
          { t: 'I’m fine, thank you. And you?', es: 'Estoy bien, gracias. ¿Y tú?', a: 'yo' }, { t: 'I’m fine, thank you.', es: 'Estoy bien, gracias.', a: 'corto' },
          { t: 'See you later!', es: '¡Nos vemos!', no: 'Eso es para irte. Ella te preguntó cómo estás.' }] },
        yo: { t: 'I’m fine too, thank you!', es: '¡Yo también estoy bien, gracias!', ops: [
          { t: 'Bye! See you later!', es: '¡Chao! ¡Nos vemos!', a: 'finA' }, { t: 'Good evening!', es: '¡Buenas noches! (al llegar)', no: 'Es de mañana, y además <b>Good evening</b> es para saludar, no para irte.' }] },
        corto: { t: 'Good! Have a nice day!', es: '¡Qué bien! ¡Que tengas un lindo día!', ops: [
          { t: 'Thank you! Bye!', es: '¡Gracias! ¡Chao!', a: 'finB' }, { t: 'Hello!', es: '¡Hola!', no: 'Ya se saludaron. Ella te está despidiendo.' }] },
        finA: { t: 'See you later! Come back soon!', es: '¡Nos vemos! ¡Vuelve pronto!', fin: 'charla', cierre: '☀️ <b>Final con charla.</b> Devolviste la pregunta con <b>And you?</b>, y así empieza una conversación.' },
        finB: { t: 'Bye! See you!', es: '¡Chao! ¡Nos vemos!', fin: 'corto', cierre: '👋 <b>Final corto.</b> Saludaste y te despediste bien. La próxima, prueba con <b>And you?</b>' }
      } }
  ]
});
