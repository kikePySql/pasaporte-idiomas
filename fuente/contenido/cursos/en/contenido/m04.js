GUIA.modulos.push({
  id: 'm04', titulo: 'Tu número: edad y teléfono', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces los números del 0 al 20 cuando los dicen.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [4, 5, 6], cierre: 'Ya escribes tu edad y tu teléfono en inglés.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Diste tu edad y tu número, y te entendieron.' }],
  estampas: [
    { img: 'estampa-balon', n: 'El balón', t: 'It’s a ball.', es: 'Es un balón.' },
    { img: 'estampa-tenis', n: 'Los tenis', t: 'I’d like the shoes, please.', es: 'Quisiera los zapatos, por favor.' },
    { img: 'estampa-sam', n: 'Sam, el entrenador', t: 'Welcome to the gym!', es: '¡Bienvenido al gimnasio!', voz: 1 }],
  teoria: {
    formas: [
      { f: 'I’m <b>+ número</b> years old.', e: 'En inglés la edad no se «tiene»: se <b>es</b>. Por eso va <b>I’m</b> y no «I have».', t: 'I’m twenty years old.', es: 'Tengo veinte años.' },
      { f: 'How old are you?', e: 'Para preguntar la edad. Palabra por palabra sería «¿qué tan viejo eres?», pero es normal y amable.', t: 'How old are you?', es: '¿Cuántos años tienes?' },
      { f: 'My number is <b>+ cifras</b>', e: 'El teléfono se dice cifra por cifra. Al 0 le puedes decir <b>zero</b>.', t: 'My number is five, five, five.', es: 'Mi número es cinco, cinco, cinco.' }],
    ojo: [
      'De 13 a 19 la fuerza va al final: <b>fifteen</b> suena «fif-TIIN». En 30, 40 o 50 va al principio: <b>fifty</b> suena «FIF-ti».',
      'Puedes decir solo <b>I’m twenty.</b> Es corto y se entiende igual.',
      '<b>Shoes</b> termina en <b>s</b> porque son dos. A los tenis también les dicen <b>sneakers</b>.'] },
  postales: [
    { img: 'postal-cancha', n: 'Una cancha en Harlem', de: 'Sam', voz: 1,
      t: [{ t: 'Hi! I’m Sam, from the gym.', es: '¡Hola! Soy Sam, el del gimnasio.' }, { t: 'This is a basketball court in Harlem.', es: 'Esta es una cancha de baloncesto en Harlem.' }, { t: 'I play here with ten friends.', es: 'Juego aquí con diez amigos.' }, { t: 'I’m thirty-five years old, and I’m very fast!', es: 'Tengo treinta y cinco años, ¡y soy muy rápido!' }, { t: 'Can you play basketball?', es: '¿Sabes jugar baloncesto?' }],
      glos: [['basketball court', 'cancha de baloncesto'], ['play', 'jugar'], ['thirty-five', 'treinta y cinco'], ['fast', 'rápido'], ['here', 'aquí'], ['very', 'muy']],
      preg: [{ q: '¿Cuántos años tiene Sam?', ops: ['35', '25', '10'] }, { q: '¿Con cuántos amigos juega?', ops: ['Con diez', 'Con cinco', 'Con dos'] }] },
    { img: 'postal-coney', n: 'La playa de Coney Island', de: 'Sam', voz: 1,
      t: [{ t: 'Today I’m at the beach in Coney Island.', es: 'Hoy estoy en la playa de Coney Island.' }, { t: 'Look at the Ferris wheel!', es: '¡Mira la rueda de Chicago!' }, { t: 'It’s more than one hundred years old.', es: 'Tiene más de cien años.' }, { t: 'I have one ball, two bottles and no shoes.', es: 'Tengo un balón, dos botellas y estoy sin zapatos.' }, { t: 'It’s a beautiful day!', es: '¡Es un día hermoso!' }],
      glos: [['today', 'hoy'], ['beach', 'playa'], ['look at', 'mira'], ['Ferris wheel', 'rueda de Chicago'], ['more than', 'más de'], ['hundred', 'cien'], ['I have', 'tengo'], ['bottles', 'botellas'], ['day', 'día']],
      preg: [{ q: '¿Cómo es la rueda?', ops: ['Grande y con más de cien años', 'Pequeña y nueva', 'Grande y nueva'] }, { q: '¿Cuántas botellas tiene Sam?', ops: ['Dos', 'Una', 'Ninguna'] }] }],
  palabras: [
    { id: 'ball', t: 'ball', suena: 'bol', es: 'balón', img: '🏀' },
    { id: 'bike', t: 'bike', suena: 'baik', es: 'bicicleta', img: '🚲' },
    { id: 'bottle', t: 'bottle', suena: 'BÁ-rol', es: 'botella', img: '🍾' },
    { id: 'shoes', t: 'shoes', suena: 'shuus', es: 'zapatos', img: '👟' },
    { id: 'howold', t: 'How old are you?', suena: 'jau OULD ar iu', es: '¿Cuántos años tienes?', img: '🎂' },
    { id: 'imold', t: 'I’m twenty years old.', suena: 'aim TUÉN-ti yirs ould', es: 'Tengo veinte años.', img: '2️⃣0️⃣' },
    { id: 'whatphone', t: 'What’s your phone number?', suena: 'uats ior FÓUN nam-ber', es: '¿Cuál es tu número de teléfono?', img: '📞' },
    { id: 'mynumber', t: 'My number is five, five, five.', suena: 'mai NAM-ber is faiv, faiv, faiv', es: 'Mi número es cinco, cinco, cinco.', img: '🔢' }
  ],
  conocidas: ['number', 'the', 'welcome', 'gym', 'dollars', 'fifty', 'oh'],   // salen en el paso 4
  bloques: [
    '<h2>Mira el gimnasio</h2>',
    { tipo: 'escena', titulo: 'Un gimnasio de barrio', img: 'e04', alt: 'Dos repisas en un gimnasio con un balón, una bicicleta, una botella y unos tenis',
      puntos: [{ p: 'ball', x: 27, y: 28, r: 32 }, { p: 'bike', x: 72, y: 28, r: 32 }, { p: 'bottle', x: 27, y: 73, r: 30 }, { p: 'shoes', x: 72, y: 73, r: 32 }],
      pedidos: [{ t: 'It’s a ball.', es: 'Es un balón.', p: 'ball' }, { t: 'It’s a bike.', es: 'Es una bicicleta.', p: 'bike' }, { t: 'With a bottle, please.', es: 'Con una botella, por favor.', p: 'bottle' }, { t: 'My shoes!', es: '¡Mis zapatos!', p: 'shoes' }] },

    '<h2>Frases para dar tus números</h2>',
    { tipo: 'frases', titulo: 'Edad y teléfono', items: ['howold', 'imold', 'whatphone', 'mynumber'] },

    '<h2>Los números del 0 al 20</h2>',
    { tipo: 'tablero', titulo: 'Los números del 0 al 20', rondas: 10, min: 12, items: [
      { v: '0', t: 'zero' }, { v: '1', t: 'one' }, { v: '2', t: 'two' }, { v: '3', t: 'three' }, { v: '4', t: 'four' }, { v: '5', t: 'five' }, { v: '6', t: 'six' },
      { v: '7', t: 'seven' }, { v: '8', t: 'eight' }, { v: '9', t: 'nine' }, { v: '10', t: 'ten' }, { v: '11', t: 'eleven' }, { v: '12', t: 'twelve' }, { v: '13', t: 'thirteen' },
      { v: '14', t: 'fourteen' }, { v: '15', t: 'fifteen' }, { v: '16', t: 'sixteen' }, { v: '17', t: 'seventeen' }, { v: '18', t: 'eighteen' }, { v: '19', t: 'nineteen' }, { v: '20', t: 'twenty' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué cambia y qué se queda?</p>
<p><span class="say id-grande">I’m twenty years old.</span></p>
<p><span class="say id-grande">I’m eighteen years old.</span></p>
<p><span class="say id-grande">I’m fifteen years old.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">I’m <b>+ número</b> years old</div>
<p>En español «tienes» años. En inglés los <b>eres</b>: por eso va <b>I’m</b>.</p>
</details>
<h3>Palabritas útiles</h3>
<p><span class="say">number</span> número · <span class="say">the</span> el, la, los, las</p>
<p><span class="say">gym</span> gimnasio · <span class="say">dollars</span> dólares</p>
<p><span class="say">Welcome!</span> bienvenido o bienvenida</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Trece o treinta?', rondas: 6,
      ayuda: '<p><b>Thirteen</b> (13): la fuerza va al final, «-TIIN». <b>Thirty</b> (30): la fuerza va al principio. Es el par que más confunde, hasta a los gringos.</p>',
      pares: [
        [{ t: 'thirteen', es: 'trece', img: '13' }, { t: 'thirty', es: 'treinta', img: '30' }],
        [{ t: 'fourteen', es: 'catorce', img: '14' }, { t: 'forty', es: 'cuarenta', img: '40' }],
        [{ t: 'fifteen', es: 'quince', img: '15' }, { t: 'fifty', es: 'cincuenta', img: '50' }]] },

    '<h2>Arma la respuesta</h2>',
    { tipo: 'arma', titulo: 'Edad y teléfono', items: [
      { es: 'Tengo veinte años.', t: 'I’m twenty years old.', fichas: ['I’m', 'twenty', 'years', 'old'], extra: ['have'], pista: 'Casi. La edad va con <b>I’m</b>, sin «have», y termina en <b>years old</b>.', alt: ['I’m twenty.'] },
      { es: '¿Cuántos años tienes?', t: 'How old are you?', fichas: ['How', 'old', 'are', 'you'], extra: ['much'], pista: 'Casi. <b>How much</b> es para precios; aquí va <b>How old</b>.' },
      { es: '¿Cuál es tu número de teléfono?', t: 'What’s your phone number?', fichas: ['What’s', 'your', 'phone', 'number'], extra: ['my'], pista: 'Casi. <b>Phone</b> va antes de <b>number</b>, al revés que en español.' },
      { es: 'Mi número es nueve, uno, dos.', t: 'My number is nine, one, two.', fichas: ['My', 'number', 'is', 'nine', 'one', 'two'], extra: ['you'] },
      { es: 'Es una bicicleta.', t: 'It’s a bike.', fichas: ['It’s', 'a', 'bike'], extra: ['an'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'I’m twenty years old.', es: 'Tengo veinte años.', alt: ['I’m 20 years old'] }, { t: 'How old are you?', es: '¿Cuántos años tienes?' },
      { t: 'What’s your phone number?', es: '¿Cuál es tu número de teléfono?' }, { t: 'Seven, three, eight.', es: 'Siete, tres, ocho.', alt: ['7 3 8', '738'] }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'How old are you?', es: '¿Cuántos años tienes?' }, { t: 'I’m twenty years old.', es: 'Tengo veinte años.', alt: ['I’m 20 years old'] }, { t: 'What’s your phone number?', es: '¿Cuál es tu número de teléfono?' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'En el gimnasio de Sam', img: 'p04', alt: 'Sam, el entrenador, en la recepción de un gimnasio de barrio', personaje: { n: 'Sam', e: '🏀', voz: 1 }, vozYo: 0,
      meta: 'Eres <b>Alex</b>, tienes <b>20 años</b> y tu teléfono es <b>555-0123</b>. Inscríbete en el gimnasio. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Welcome to the gym! I’m Sam. What’s your name?', es: '¡Bienvenido al gimnasio! Soy Sam. ¿Cómo te llamas?', ops: [
          { t: 'Hi, Sam! My name is Alex.', es: '¡Hola, Sam! Me llamo Alex.', a: 'edad' }, { t: 'I’m Alex. Nice to meet you!', es: 'Soy Alex. ¡Mucho gusto!', a: 'edad' },
          { t: 'I’m twenty.', es: 'Tengo veinte.', no: 'Esa es tu edad. Sam te preguntó el nombre (<b>name</b>).' }] },
        edad: { t: 'Nice to meet you, Alex! How old are you?', es: '¡Mucho gusto, Alex! ¿Cuántos años tienes?', ops: [
          { t: 'I’m twenty years old.', es: 'Tengo veinte años.', a: 'tel' }, { t: 'I’m twenty.', es: 'Tengo veinte.', a: 'tel' },
          { t: 'I’m twelve years old.', es: 'Tengo doce años.', no: '<b>Twelve</b> es doce. En esta historia tienes veinte: <b>twenty</b>.' }] },
        tel: { t: 'Great. And what’s your phone number?', es: 'Muy bien. ¿Y cuál es tu número de teléfono?', ops: [
          { t: 'It’s five, five, five, zero, one, two, three.', es: 'Es cinco, cinco, cinco, cero, uno, dos, tres.', a: 'repite' }, { t: 'Sorry, can you repeat that, please?', es: 'Perdón, ¿puedes repetir eso, por favor?', a: 'tel2' },
          { t: 'It’s five, five, five, zero, one, two, six.', es: 'Es cinco, cinco, cinco, cero, uno, dos, seis.', no: 'Casi: el último es <b>3</b>, <b>three</b>. Mira tu número arriba.' }] },
        tel2: { t: 'Sure! Your phone number, please.', es: '¡Claro! Tu número de teléfono, por favor.', ops: [
          { t: 'It’s five, five, five, zero, one, two, three.', es: 'Es cinco, cinco, cinco, cero, uno, dos, tres.', a: 'repite' }, { t: 'I’m from Colombia.', es: 'Soy de Colombia.', no: 'Pidió el teléfono: <b>phone number</b>.' }] },
        repite: { t: 'Five, five, five, zero, one, two, three. Is that right?', es: 'Cinco, cinco, cinco, cero, uno, dos, tres. ¿Está bien?', ops: [
          { t: 'Yes! Thank you, Sam.', es: '¡Sí! Gracias, Sam.', a: 'precio' }, { t: 'Yes. How much is it?', es: 'Sí. ¿Cuánto cuesta?', a: 'precio' }] },
        precio: { t: 'Great! The gym is fifteen dollars a week. Would you like to start today?', es: '¡Muy bien! El gimnasio cuesta quince dólares a la semana. ¿Quieres empezar hoy?', ops: [
          { t: 'Yes, please!', es: '¡Sí, por favor!', a: 'algo' }, { t: 'Fifty dollars? No, thank you.', es: '¿Cincuenta dólares? No, gracias.', a: 'aclara' }, { t: 'No, thank you. See you later!', es: 'No, gracias. ¡Nos vemos!', a: 'finC' }] },
        aclara: { t: 'No, no! Fifteen. One, five.', es: '¡No, no! Quince. Uno, cinco.', ops: [
          { t: 'Oh, fifteen! Yes, please.', es: '¡Ah, quince! Sí, por favor.', a: 'algo' }, { t: 'No, thank you. See you later!', es: 'No, gracias. ¡Nos vemos!', a: 'finC' }] },
        algo: { t: 'Great! Basketball or bikes?', es: '¡Genial! ¿Baloncesto o bicicletas?', ops: [
          { t: 'A ball, please!', es: '¡Un balón, por favor!', a: 'finA' }, { t: 'A bike, please!', es: '¡Una bicicleta, por favor!', a: 'finB' }] },
        finA: { t: 'Here you go. Let’s play!', es: 'Aquí tienes. ¡A jugar!', fin: 'balon', cierre: '🏀 <b>Final en la cancha.</b> Te inscribiste y ya estás jugando.' },
        finB: { t: 'Bike number nine. Enjoy!', es: 'La bicicleta número nueve. ¡Que la disfrutes!', fin: 'bici', cierre: '🚲 <b>Final en bicicleta.</b> Diste tus datos sin enredarte con los números.' },
        finC: { t: 'No problem, Alex. See you later!', es: 'No hay problema, Alex. ¡Nos vemos!', fin: 'luego', cierre: '👋 <b>Final para después.</b> Hoy no entrenaste, pero diste tu edad y tu teléfono en inglés.' }
      } }
  ]
});
