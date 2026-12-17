GUIA.modulos.push({
  id: 'm09', titulo: 'La invitación', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 6, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces los meses y las fechas.' },
    { id: 'practicar', n: 'Practicar', min: 6, pasos: [4, 5, 6], cierre: 'Leíste una invitación y sacaste los datos.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Aceptaste una invitación y felicitaste a Emma.' }],
  estampas: [
    { img: 'estampa-pastel', n: 'La torta', t: 'Happy birthday!', es: '¡Feliz cumpleaños!' },
    { img: 'estampa-regalo', n: 'El regalo', t: 'This gift is for you.', es: 'Este regalo es para ti.' },
    { img: 'estampa-globos', n: 'Los globos', t: 'Can you come to my party?', es: '¿Puedes venir a mi fiesta?', voz: 0 }],
  teoria: {
    formas: [
      { f: 'When is <b>your birthday</b>?', e: '<b>When</b> es «cuándo».', t: 'When is your birthday?', es: '¿Cuándo es tu cumpleaños?' },
      { f: 'My birthday is <b>in + mes</b> / <b>on + fecha</b>', e: 'Con el mes solo va <b>in</b>. Con el día exacto va <b>on</b>.', t: 'My birthday is in May.', es: 'Mi cumpleaños es en mayo.' },
      { f: 'Can you come to <b>+ plan</b>?', e: 'Así se invita. Respondes <b>Yes, I can</b> o <b>Sorry, I can’t</b>.', t: 'Can you come to my party?', es: '¿Puedes venir a mi fiesta?' }],
    ojo: [
      'En Estados Unidos va primero el <b>mes</b>: 5/10 es 10 de mayo, no 5 de octubre.',
      'Los días de la fecha son como «primero, segundo, tercero»: <b>May 10</b> se lee «May tenth».',
      '<b>Can</b> y <b>can’t</b> se parecen. En <b>can’t</b> la <b>a</b> suena más fuerte y el final se corta.',
      'Los meses también van con mayúscula.'] },
  postales: [
    { img: 'postal-cerezos', n: 'Los cerezos de Brooklyn', de: 'Emma', voz: 0,
      t: [{ t: 'Hi! It’s April, and it’s spring in Brooklyn.', es: '¡Hola! Es abril, y es primavera en Brooklyn.' }, { t: 'The trees are pink and white.', es: 'Los árboles están rosados y blancos.' }, { t: 'My birthday is on May tenth.', es: 'Mi cumpleaños es el diez de mayo.' }, { t: 'Every year I come here with my friends.', es: 'Cada año vengo aquí con mis amigos.' }, { t: 'Can you come with us?', es: '¿Puedes venir con nosotros?' }],
      glos: [['spring', 'primavera'], ['trees', 'árboles'], ['every year', 'cada año'], ['I come', 'vengo'], ['us', 'nosotros']],
      preg: [{ q: '¿De qué color están los árboles?', ops: ['Rosados y blancos', 'Rojos y amarillos', 'Verdes'] }, { q: '¿Cuándo es el cumpleaños de Emma?', ops: ['El 10 de mayo', 'En abril', 'El 5 de octubre'] }] },
    { img: 'postal-fuegos', n: 'Fuegos artificiales', de: 'Emma', voz: 0,
      t: [{ t: 'Today is July fourth, Independence Day.', es: 'Hoy es cuatro de julio, Día de la Independencia.' }, { t: 'At nine thirty you can see the fireworks.', es: 'A las nueve y media se ven los fuegos artificiales.' }, { t: 'They are red, white and blue.', es: 'Son rojos, blancos y azules.' }, { t: 'We eat cake and cookies by the river.', es: 'Comemos torta y galletas junto al río.' }, { t: 'When is Independence Day in Colombia?', es: '¿Cuándo es el Día de la Independencia en Colombia?' }],
      glos: [['today', 'hoy'], ['fourth', 'cuarto, día 4'], ['Independence Day', 'Día de la Independencia'], ['fireworks', 'fuegos artificiales'], ['they are', 'son'], ['we eat', 'comemos'], ['river', 'río'], ['cookies', 'galletas']],
      preg: [{ q: '¿Qué día es?', ops: ['4 de julio', '7 de abril', '20 de julio'] }, { q: '¿A qué hora son los fuegos artificiales?', ops: ['9:30', '9:15', '8:30'] }] }],
  palabras: [
    { id: 'cake', t: 'cake', suena: 'quéik', es: 'torta, ponqué', img: '🎂' },
    { id: 'balloon', t: 'balloon', suena: 'ba-LÚUN', es: 'globo', img: '🎈' },
    { id: 'gift', t: 'gift', suena: 'guift', es: 'regalo', img: '🎁' },
    { id: 'candle', t: 'candle', suena: 'CÁN-dol', es: 'vela', img: '🕯️' },
    { id: 'whenbday', t: 'When is your birthday?', suena: 'uen is ior BERTH-dei', es: '¿Cuándo es tu cumpleaños?', img: '🗓️' },
    { id: 'bdaymay', t: 'My birthday is in May.', suena: 'mai BERTH-dei is in MÉI', es: 'Mi cumpleaños es en mayo.', img: '🌸' },
    { id: 'cancome', t: 'Can you come to my party?', suena: 'can iu CAM tu mai PAR-ti', es: '¿Puedes venir a mi fiesta?', img: '🥳' },
    { id: 'happybday', t: 'Happy birthday!', suena: 'JÁ-pi BERTH-dei', es: '¡Feliz cumpleaños!', img: '🎉' }
  ],
  conocidas: ['in', 'for', 'month', 'can’t', 'I can', 'birthday'],   // salen en el paso 4
  bloques: [
    '<h2>Mira la mesa</h2>',
    { tipo: 'escena', titulo: 'El cumpleaños de Emma', img: 'e09', alt: 'Una mesa de cumpleaños con una torta, globos, un regalo y una vela',
      puntos: [{ p: 'cake', x: 30, y: 49, r: 34 }, { p: 'balloon', x: 76, y: 21, r: 36 }, { p: 'gift', x: 26, y: 79, r: 30 }, { p: 'candle', x: 65, y: 83, r: 24 }],
      pedidos: [{ t: 'I’d like a cake, please.', es: 'Quisiera una torta, por favor.', p: 'cake' }, { t: 'A red balloon.', es: 'Un globo rojo.', p: 'balloon' }, { t: 'This is my gift.', es: 'Este es mi regalo.', p: 'gift' }, { t: 'It’s a candle.', es: 'Es una vela.', p: 'candle' }] },

    '<h2>Frases de cumpleaños</h2>',
    { tipo: 'frases', titulo: 'Invitar y felicitar', items: ['whenbday', 'bdaymay', 'cancome', 'happybday'] },

    '<h2>Meses y fechas</h2>',
    { tipo: 'tablero', titulo: 'Los meses', rondas: 8, min: 12, items: [
      { v: 'enero', t: 'January' }, { v: 'febrero', t: 'February' }, { v: 'marzo', t: 'March' }, { v: 'abril', t: 'April' }, { v: 'mayo', t: 'May' }, { v: 'junio', t: 'June' },
      { v: 'julio', t: 'July' }, { v: 'agosto', t: 'August' }, { v: 'septiembre', t: 'September' }, { v: 'octubre', t: 'October' }, { v: 'noviembre', t: 'November' }, { v: 'diciembre', t: 'December' }] },
    { tipo: 'tablero', titulo: 'El día de la fecha', rondas: 6, min: 8, instr: 'En las fechas el número cambia un poco. Casi todos terminan en un soplido: «th».', items: [
      { v: '1', t: 'first' }, { v: '2', t: 'second' }, { v: '3', t: 'third' }, { v: '4', t: 'fourth' }, { v: '5', t: 'fifth' }, { v: '10', t: 'tenth' }, { v: '12', t: 'twelfth' }, { v: '15', t: 'fifteenth' }, { v: '20', t: 'twentieth' }, { v: '31', t: 'thirty-first' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Cuándo va «in» y cuándo va «on»?</p>
<p><span class="say id-grande">My birthday is in May.</span></p>
<p><span class="say id-grande">My birthday is on May tenth.</span></p>
<p><span class="say id-grande">The party is on Saturday.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">in <b>+ mes</b> · on <b>+ día exacto</b></div>
<p>Con el mes solo va <b>in</b>. Si ya hay un día, va <b>on</b>.</p>
</details>
<h3>Para responder</h3>
<p><span class="say">Yes, I can!</span> ¡sí puedo! · <span class="say">Sorry, I can’t.</span> perdón, no puedo</p>
<p><span class="say">for</span> para, por · <span class="say">birthday</span> cumpleaños · <span class="say">month</span> mes</p>`,

    '<h2>Lee la invitación</h2>',
    { tipo: 'formulario', titulo: 'Saca los datos', cabeza: 'The party', instr: 'Lee la invitación y completa los datos.', cierre: '¡Eso! Entendiste una invitación completa en inglés.',
      nota: '<h4>🎈 It’s a party!</h4><p>Emma is <b>27</b> years old!</p><p><b>When:</b> Saturday, May 10, at 7:30 p.m.</p><p><b>Where:</b> 45 Bridge Street, Brooklyn</p><p>Please bring a friend. No gifts, please!</p><p><b>Emma’s phone number:</b> 555-0187</p>',
      campos: [{ r: 'Whose birthday?', es: '¿De quién es el cumpleaños?', v: 'Emma', alt: ['Emma’s'] }, { r: 'Month', es: 'Mes', v: 'May' }, { r: 'Day of the week', es: 'Día de la semana', v: 'Saturday' }, { r: 'Time', es: 'Hora', v: '7:30', alt: ['seven thirty', '19:30'] }, { r: 'Address', es: 'Dirección', v: '45 Bridge Street', alt: ['45 Bridge Street, Brooklyn', '45 bridge st', '45 bridge st brooklyn'] }, { r: 'Phone number', es: 'Teléfono', v: '555-0187' }] },

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿«e» o «a» abierta?', rondas: 6,
      ayuda: '<p><b>Pen</b> suena como una «e» normal. En <b>pan</b> abres más la boca, entre «a» y «e».</p>',
      pares: [
        [{ t: 'pen', es: 'esfero', img: '🖊️' }, { t: 'pan', es: 'sartén', img: '🍳' }],
        [{ t: 'bed', es: 'cama', img: '🛏️' }, { t: 'bad', es: 'malo', img: '👎' }],
        [{ t: 'men', es: 'hombres', img: '👬' }, { t: 'man', es: 'hombre', img: '👨' }]] },

    '<h2>Arma y escribe</h2>',
    { tipo: 'arma', titulo: 'De cumpleaños', items: [
      { es: '¿Cuándo es tu cumpleaños?', t: 'When is your birthday?', fichas: ['When', 'is', 'your', 'birthday'], extra: ['Where'], pista: 'Casi. <b>Where</b> es dónde; cuándo es <b>When</b>.' },
      { es: 'Mi cumpleaños es en mayo.', t: 'My birthday is in May.', fichas: ['My', 'birthday', 'is', 'in', 'May'], extra: ['at'], pista: 'Casi. Con el mes solo va <b>in</b>.' },
      { es: '¿Puedes venir a mi fiesta?', t: 'Can you come to my party?', fichas: ['Can', 'you', 'come', 'to', 'my', 'party'], extra: ['your'] },
      { es: 'Este regalo es para ti.', t: 'This gift is for you.', fichas: ['This', 'gift', 'is', 'for', 'you'], extra: ['your'], pista: 'Casi. «Para ti» es <b>for you</b>, sin erre.' },
      { es: 'La fiesta es el sábado.', t: 'The party is on Saturday.', fichas: ['The', 'party', 'is', 'on', 'Saturday'], extra: ['in'], pista: 'Casi. Con los días va <b>on</b>.', alt: ['The party is Saturday.'] }] },
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'Happy birthday!', es: '¡Feliz cumpleaños!' }, { t: 'When is your birthday?', es: '¿Cuándo es tu cumpleaños?' },
      { t: 'Can you come to my party?', es: '¿Puedes venir a mi fiesta?' }, { t: 'This gift is for you.', es: 'Este regalo es para ti.' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'When is your birthday?', es: '¿Cuándo es tu cumpleaños?' }, { t: 'My birthday is in May.', es: 'Mi cumpleaños es en mayo.' }, { t: 'Happy birthday!', es: '¡Feliz cumpleaños!' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'La invitación de Emma', img: 'barista', alt: 'Emma, la barista, en su café de Nueva York', personaje: { n: 'Emma', e: '🎂', voz: 0 }, vozYo: 1,
      meta: 'Emma te tiene una sorpresa. Si vas a la fiesta, solo puedes <b>desde las siete</b>, y tu cumpleaños es el <b>12 de octubre</b>. Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Alex! A coffee for you. And a question: when is your birthday?', es: '¡Alex! Un café para ti. Y una pregunta: ¿cuándo es tu cumpleaños?', ops: [
          { t: 'It’s in October.', es: 'Es en octubre.', a: 'fecha' }, { t: 'My birthday is on October twelfth.', es: 'Mi cumpleaños es el doce de octubre.', a: 'mio' },
          { t: 'I’m twenty years old.', es: 'Tengo veinte años.', no: 'Esa es tu edad. <b>When</b> pregunta cuándo.' }] },
        fecha: { t: 'October! What day?', es: '¡Octubre! ¿Qué día?', ops: [
          { t: 'October twelfth.', es: 'El doce de octubre.', a: 'mio' }, { t: 'On Saturday.', es: 'El sábado.', no: 'Te pide el número del día, no el día de la semana.' }] },
        mio: { t: 'Nice! My birthday is on Saturday. Can you come to my party?', es: '¡Qué bien! Mi cumpleaños es el sábado. ¿Puedes venir a mi fiesta?', ops: [
          { t: 'Yes, I can! What time?', es: '¡Sí puedo! ¿A qué hora?', a: 'hora' }, { t: 'Great! What time is the party?', es: '¡Genial! ¿A qué hora es la fiesta?', a: 'hora' }, { t: 'Sorry, I can’t.', es: 'Perdón, no puedo.', a: 'triste' }] },
        triste: { t: 'Oh no! The cake is at eight. Can you come at eight?', es: '¡Ay, no! La torta es a las ocho. ¿Puedes venir a las ocho?', ops: [
          { t: 'At eight? I can come!', es: '¿A las ocho? ¡Sí puedo ir!', a: 'donde' }, { t: 'Sorry, I can’t. Happy birthday, Emma!', es: 'Perdón, no puedo. ¡Feliz cumpleaños, Emma!', a: 'finB' }] },
        hora: { t: 'At six. Is that OK?', es: 'A las seis. ¿Está bien?', ops: [
          { t: 'Sorry, I’m busy at six. At seven?', es: 'Perdón, a las seis estoy ocupado. ¿A las siete?', a: 'hora2' }, { t: 'Yes! See you at six.', es: '¡Sí! Nos vemos a las seis.', no: 'Estás libre <b>desde las siete</b>. Proponle otra hora.' }] },
        hora2: { t: 'No problem! The cake is at eight.', es: '¡No hay problema! La torta es a las ocho.', ops: [
          { t: 'Great! Where is the party?', es: '¡Genial! ¿Dónde es la fiesta?', a: 'donde' }] },
        donde: { t: 'At my house. 45 Bridge Street. It’s next to the park.', es: 'En mi casa. Bridge Street número 45. Queda al lado del parque.', ops: [
          { t: '45 Bridge Street. Thank you!', es: 'Bridge Street número 45. ¡Gracias!', a: 'trae' }, { t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?', a: 'donde2' }, { t: '54 Bridge Street. Thank you!', es: 'Bridge Street número 54. ¡Gracias!', no: 'Al revés: <b>forty-five</b>, 45.' }] },
        donde2: { t: 'Sure! Forty-five, Bridge Street.', es: '¡Claro! Cuarenta y cinco, Bridge Street.', ops: [
          { t: '45 Bridge Street. Thank you!', es: 'Bridge Street número 45. ¡Gracias!', a: 'trae' }] },
        trae: { t: 'Bring a friend! See you on Saturday!', es: '¡Trae a un amigo! ¡Nos vemos el sábado!', ops: [
          { t: 'See you! And happy birthday, Emma!', es: '¡Nos vemos! ¡Y feliz cumpleaños, Emma!', a: 'finA' }, { t: 'I have a gift for you!', es: '¡Tengo un regalo para ti!', a: 'finA' }] },
        finA: { t: 'Thank you, Alex! You are a great friend!', es: '¡Gracias, Alex! ¡Eres un gran amigo!', fin: 'fiesta', cierre: '🎂 <b>Final de fiesta.</b> Ya tienes el día, la hora y la dirección, y lo cuadraste todo tú.' },
        finB: { t: 'Thank you, Alex! I’ll keep some cake for you.', es: '¡Gracias, Alex! Te guardo un pedazo de torta.', fin: 'pastel', cierre: '🍰 <b>Final con torta guardada.</b> No puedes ir, pero la felicitaste y quedaste muy bien.' }
      } }
  ]
});
