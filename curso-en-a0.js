window.GUIA = {
  codigo: 'en', titulo: 'Inglés desde cero', voz: { lang: 'en-US', rate: 0.9, lento: 0.6 },
  frases: ['You got it!', 'Nice and easy!', 'Great job!', 'Keep going!', 'Perfect!'],
  ruta: ['Tu primer café', 'Presentarte', '¿Cómo? ¿Qué es esto?', 'Tu número: edad y teléfono', 'Tus datos y un formulario', 'Calles, metro y letreros', 'De compras', 'La hora y el plan', 'La invitación', 'Tu gente', 'Cómo te sientes y qué te gusta', 'Tu día', '★ Prueba final: un día en la ciudad'],
  modulos: [], simulacro: []
};

GUIA.modulos.push({
  id: 'm01', num: '1', titulo: 'Tu primer café', corto: 'Tu primer café', grupo: 'Misiones', mision: true, cuaderno: false,
  sub: 'Al terminar vas a pedir algo, decir si lo quieres con leche, preguntar cuánto cuesta y dar las gracias.',
  etiquetas: [['Misión 1', 'alto'], ['8 cosas nuevas']],
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya reconoces cinco cosas del mostrador y tres frases que sirven en cualquier café.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [3, 4, 5], cierre: 'Armaste y escribiste pedidos completos. Eso es lo que más cuesta.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [6, 7], cierre: 'Pediste, pagaste y diste las gracias en inglés. Misión cumplida.' }],
  estampas: [   // una por rato, en orden; t es una frase que ya tiene audio
    { img: 'estampa-cafe', n: 'La taza de café', t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.' },
    { img: 'estampa-galleta', n: 'La galleta', t: 'I’d like a cookie, please.', es: 'Quisiera una galleta, por favor.' },
    { img: 'estampa-emma', n: 'Emma, la barista', t: 'Hi! What can I get you?', es: '¡Hola! ¿Qué te sirvo?' }],
  teoria: {   // página aparte; el sonido y sus pares salen del radar de la misión
    formas: [
      { f: 'I’d like <b>a + cosa</b>, please.', e: 'Para pedir. <b>I’d like</b> es «quisiera»; solo cambias la cosa.', t: 'I’d like a tea, please.', es: 'Quisiera un té, por favor.' },
      { f: '<b>a + cosa</b> with <b>cosa</b>', e: 'Para decir con qué lo quieres. <b>Milk</b> va sin <b>a</b> porque la leche no se cuenta por unidades.', t: 'A coffee with milk, please.', es: 'Un café con leche, por favor.' },
      { f: 'How much is it?', e: 'Para el precio. En la pregunta, <b>is</b> va antes de <b>it</b>.', t: 'How much is it?', es: '¿Cuánto cuesta?' }],
    ojo: [
      '<b>I like</b> es «me gusta». <b>I’d like</b> es «quisiera»: esa <b>d</b> suave cambia todo.',
      'En <b>thank you</b>, la <b>th</b> se hace con la lengua entre los dientes, como si soplaras.',
      'En <b>water</b>, en Estados Unidos la <b>t</b> suena como la <b>r</b> suave de «cara».'] },
  postales: [   // lectura: la primera sale al terminar la misión; la segunda, al leer y responder la primera. En preg, la correcta va de primera
    { img: 'postal-puente', n: 'El puente de Brooklyn', de: 'Emma', voz: 0,
      t: [{ t: 'Hi! I’m Emma.', es: '¡Hola! Soy Emma.' }, { t: 'This is the Brooklyn Bridge.', es: 'Este es el puente de Brooklyn.' }, { t: 'It’s big, and it’s very old.', es: 'Es grande y muy viejo.' }, { t: 'I walk here with my coffee.', es: 'Camino por aquí con mi café.' }, { t: 'It’s a beautiful place!', es: '¡Es un lugar hermoso!' }],
      glos: [['hi', 'hola'], ['I’m', 'soy'], ['this is', 'este es'], ['my', 'mi'], ['bridge', 'puente'], ['very', 'muy'], ['here', 'aquí'], ['place', 'lugar'], ['big', 'grande'], ['old', 'viejo'], ['walk', 'caminar'], ['beautiful', 'hermoso']],
      preg: [{ q: '¿Cómo es el puente?', ops: ['Grande y muy viejo', 'Pequeño y nuevo', 'Grande y nuevo'] }, { q: '¿Qué lleva Emma cuando camina?', ops: ['Un café', 'Una galleta', 'Un agua'] }] },
    { img: 'postal-manhattan', n: 'Manhattan de noche', de: 'Emma', voz: 0,
      t: [{ t: 'This is Manhattan at night.', es: 'Esto es Manhattan de noche.' }, { t: 'Look at the lights!', es: '¡Mira las luces!' }, { t: 'The tall building is the Empire State Building.', es: 'El edificio alto es el Empire State.' }, { t: 'It has 102 floors.', es: 'Tiene 102 pisos.' }, { t: 'I’d like a cookie and this view, please!', es: '¡Quisiera una galleta y esta vista, por favor!' }],
      glos: [['at night', 'de noche'], ['it has', 'tiene'], ['look', 'mirar'], ['lights', 'luces'], ['tall', 'alto'], ['building', 'edificio'], ['floors', 'pisos'], ['view', 'vista']],
      preg: [{ q: '¿Qué es lo que tiene 102 pisos?', ops: ['El Empire State', 'El puente de Brooklyn', 'El café de Emma'] }, { q: '¿Qué quisiera Emma, además de la vista?', ops: ['Una galleta', 'Un té', 'Un agua'] }] }],
  palabras: [
    { id: 'coffee', t: 'coffee', suena: 'CÓ-fi', es: 'café', img: '☕' },
    { id: 'tea', t: 'tea', suena: 'tii', es: 'té', img: '🍵' },
    { id: 'water', t: 'water', suena: 'UÁ-rer', es: 'agua', img: '💧' },
    { id: 'milk', t: 'milk', suena: 'milk', es: 'leche', img: '🥛' },
    { id: 'cookie', t: 'cookie', suena: 'CÚ-ki', es: 'galleta', img: '🍪' },
    { id: 'idlike', t: 'I’d like a coffee, please.', suena: 'aid laik a CÓ-fi, pliis', es: 'Quisiera un café, por favor.', img: '🙋' },
    { id: 'howmuch', t: 'How much is it?', suena: 'jau MACH is it', es: '¿Cuánto cuesta?', img: '💵' },
    { id: 'thanks', t: 'Thank you!', suena: 'THENK iu', es: '¡Gracias!', img: '😊' }
  ],
  conocidas: ['a', 'with', 'and', 'yes', 'no'],   // se presentan en el paso 3
  bloques: [
    '<h2>Mira el mostrador</h2>',
    { tipo: 'escena', titulo: '¿Qué hay para pedir?', img: 'cafe', alt: 'Repisas de madera con bebidas, comida y un taxi de juguete, sobre ladrillo',
      puntos: [{ p: 'coffee', x: 19, y: 36.5, r: 22 }, { p: 'tea', x: 42, y: 37.5, r: 21 }, { p: 'water', x: 63.3, y: 35.5, r: 18.5 }, { p: 'milk', x: 82.8, y: 33, r: 21 }, { p: 'cookie', x: 36.7, y: 76.7, r: 21 }],
      pedidos: [
        { t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.', p: 'coffee' }, { t: 'I’d like a tea, please.', es: 'Quisiera un té, por favor.', p: 'tea' },
        { t: 'I’d like a water, please.', es: 'Quisiera un agua, por favor.', p: 'water' }, { t: 'I’d like a cookie, please.', es: 'Quisiera una galleta, por favor.', p: 'cookie' },
        { t: 'With milk, please.', es: 'Con leche, por favor.', p: 'milk' }] },

    '<h2>Tres frases que resuelven</h2>',
    { tipo: 'frases', titulo: 'Pedir, preguntar y agradecer', items: ['idlike', 'howmuch', 'thanks'] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué se repite y qué cambia?</p>
<p><span class="say id-grande">I’d like a coffee, please.</span></p>
<p><span class="say id-grande">I’d like a tea, please.</span></p>
<p><span class="say id-grande">I’d like a cookie, please.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">I’d like <b>a + lo que quieres</b>, please.</div>
<p><b>I’d like</b> es «quisiera». Solo cambias la cosa. La <b>a</b> sirve para «un» y para «una».</p>
</details>
<h3>Palabritas útiles</h3>
<p><span class="say">with</span> con · <span class="say">and</span> y · <span class="say">yes</span> sí · <span class="say">no</span> no</p>
<details><summary>Ojo con dos trampas</summary><p><b>I like</b> es «me gusta»; <b>I’d like</b> es «quisiera», con una <b>d</b> suave al final de la I.</p><p>Se pregunta <b>How much is it?</b>, con <b>is</b> antes de <b>it</b>.</p></details>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Sonrisa o boca floja?', rondas: 6,
      ayuda: '<p><b>Sheep</b>: boca en <b>sonrisa</b>. <b>Ship</b>: boca <b>floja</b>, entre la i y la e. No tienes que memorizarlas.</p>',
      pares: [
        [{ t: 'sheep', es: 'oveja', img: '🐑' }, { t: 'ship', es: 'barco', img: '🚢' }],
        [{ t: 'leap', es: 'saltar', img: '🤸' }, { t: 'lip', es: 'labio', img: '👄' }],
        [{ t: 'seat', es: 'asiento', img: '💺' }, { t: 'sit', es: 'sentarse', img: '🧘' }]] },

    '<h2>Arma el pedido</h2>',
    { tipo: 'arma', titulo: 'Del español al mostrador', items: [
      { es: 'Un té, por favor.', t: 'A tea, please.', fichas: ['A', 'tea', 'please'], extra: ['is'] },
      { es: 'Quisiera un agua, por favor.', t: 'I’d like a water, please.', fichas: ['I’d', 'like', 'a', 'water', 'please'], extra: ['with'] },
      { es: 'Un café con leche, por favor.', t: 'A coffee with milk, please.', fichas: ['A', 'coffee', 'with', 'milk', 'please'], extra: ['a'], pista: 'Casi. <b>A coffee</b> es «un café», pero la leche va <i>dentro</i> del café: no pides «una leche». Por eso <b>with milk</b> va sin <b>a</b>.' },
      { es: '¿Cuánto cuesta?', t: 'How much is it?', fichas: ['How', 'much', 'is', 'it'], extra: ['a'], pista: 'Casi. En la pregunta, <b>is</b> va antes de <b>it</b>.' },
      { es: 'Quisiera un café y una galleta.', t: 'I’d like a coffee and a cookie.', fichas: ['I’d', 'like', 'a', 'coffee', 'and', 'a', 'cookie'], extra: ['with'], alt: ['I’d like a cookie and a coffee.'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases del mostrador', items: [
      { t: 'Thank you!', es: '¡Gracias!' }, { t: 'A tea, please.', es: 'Un té, por favor.' },
      { t: 'How much is it?', es: '¿Cuánto cuesta?' }, { t: 'I’d like a cookie, please.', es: 'Quisiera una galleta, por favor.' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'A tea, please.', es: 'Un té, por favor.', alt: ['a t please', 'a tee please'] },
      { t: 'How much is it?', es: '¿Cuánto cuesta?' },
      { t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'En el café de Emma', img: 'barista', alt: 'Emma, la barista, en su café de Nueva York; por la ventana se ve la calle con lluvia y un taxi', personaje: { n: 'Emma', e: '☕', voz: 0 }, vozYo: 1,
      meta: 'Pide algo, paga y despídete con amabilidad. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hi! What can I get you?', es: '¡Hola! ¿Qué te sirvo?', ops: [
          { t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.', a: 'leche' },
          { t: 'I’d like a tea, please.', es: 'Quisiera un té, por favor.', a: 'leche' },
          { t: 'Thank you!', es: '¡Gracias!', no: 'Todavía no te ha dado nada. Te preguntó qué quieres: usa <b>I’d like…</b>' }] },
        leche: { t: 'Would you like milk?', es: '¿Quieres leche?', ops: [
          { t: 'Yes, please.', es: 'Sí, por favor.', a: 'algo' }, { t: 'No, thank you.', es: 'No, gracias.', a: 'algo' },
          { t: 'A cookie, please.', es: 'Una galleta, por favor.', no: 'Ella habla de la leche (<b>milk</b>). Contéstale sí o no.' }] },
        algo: { t: 'Anything else?', es: '¿Algo más?', ops: [
          { t: 'A cookie, please.', es: 'Una galleta, por favor.', a: 'pagoG' }, { t: 'A water, please.', es: 'Un agua, por favor.', a: 'pagoA' },
          { t: 'No, thank you. How much is it?', es: 'No, gracias. ¿Cuánto cuesta?', a: 'pago' },
          { t: 'I like, please.', es: 'Me gusta, por favor.', no: '<b>I like</b> es «me gusta». Y falta decir qué cosa quieres.' }] },
        pagoG: { t: 'Sure! That’s five dollars.', es: '¡Claro! Son cinco dólares.', ops: [
          { t: 'Thank you!', es: '(Le pagas) ¡Gracias!', a: 'finG' },
          { t: 'How much is it?', es: '¿Cuánto cuesta?', no: 'Ya te lo dijo: <b>five dollars</b>, cinco dólares.' }] },
        pagoA: { t: 'Sure! That’s four dollars.', es: '¡Claro! Son cuatro dólares.', ops: [
          { t: 'Thank you!', es: '(Le pagas) ¡Gracias!', a: 'finA' },
          { t: 'I’d like, please.', es: 'Quisiera, por favor.', no: 'Esa frase queda coja, y ella ya te dijo el precio: <b>four dollars</b>.' }] },
        pago: { t: 'It’s three dollars.', es: 'Son tres dólares.', ops: [
          { t: 'Thank you!', es: '(Le pagas) ¡Gracias!', a: 'finS' },
          { t: 'Yes, with milk.', es: 'Sí, con leche.', no: 'De la leche ya hablaron. Ahora te dijo el precio: <b>three dollars</b>.' }] },
        finG: { t: 'Here you go. Enjoy!', es: 'Aquí tienes. ¡Que lo disfrutes!', fin: 'dulce', cierre: '🍪 <b>Final dulce.</b> Pediste, te entendieron y saliste con galleta.' },
        finA: { t: 'Here you go. Have a nice day!', es: 'Aquí tienes. ¡Que tengas un buen día!', fin: 'completo', cierre: '💧 <b>Final fresco.</b> Bebida caliente y agua fría: cubriste los dos frentes.' },
        finS: { t: 'Thank you! Have a great day!', es: '¡Gracias a ti! ¡Que te vaya muy bien!', fin: 'directo', cierre: '☕ <b>Final directo.</b> Pediste, pagaste y te fuiste con tu bebida.' }
      } }
  ]
});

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

GUIA.modulos.push({
  id: 'm03', titulo: '¿Cómo? ¿Qué es esto?', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya tienes las frases que te salvan cuando no entiendes.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [3, 4, 5], cierre: 'Ya puedes preguntar qué es algo y pedir que te lo repitan.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [6, 7], cierre: 'No entendiste a la primera, preguntaste y lo resolviste. Así se aprende.' }],
  estampas: [   // una por rato, en orden; t es una frase que ya tiene audio
    { img: 'estampa-camara', n: 'La cámara', t: 'It’s a camera.', es: 'Es una cámara.' },
    { img: 'estampa-sombrilla', n: 'La sombrilla', t: 'It’s an umbrella.', es: 'Es una sombrilla.' },
    { img: 'estampa-ruth', n: 'Ruth, la dueña de la tienda', t: 'Hello! Can I help you?', es: '¡Hola! ¿Te puedo ayudar?', voz: 2 }],
  teoria: {   // página aparte; el sonido y sus pares salen del radar de la misión
    formas: [
      { f: 'What’s this?', e: 'Para preguntar por algo que tienes cerca.', t: 'What’s this?', es: '¿Qué es esto?' },
      { f: 'It’s <b>a / an + cosa</b>', e: 'Para decir qué es. Usa <b>an</b> si la palabra empieza con sonido de vocal.', t: 'It’s an umbrella.', es: 'Es una sombrilla.' },
      { f: 'I don’t <b>+ acción</b>', e: 'Para decir que no: <b>don’t</b> va antes de la acción.', t: 'I don’t understand.', es: 'No entiendo.' },
      { f: 'Can you <b>+ acción</b>, please?', e: 'Para pedir un favor con amabilidad.', t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?' }],
    ojo: [
      'Para decir qué es una cosa o un lugar, usa <b>It’s</b>. <b>I’m</b> es solo para decir «yo soy».',
      'La <b>a</b> de <b>bag</b>, <b>camera</b> y <b>understand</b> suena entre «a» y «e».',
      '<b>Excuse me</b> es para llamar a alguien. <b>Sorry?</b> es «¿cómo?», cuando no oíste.',
      '<b>Can you repeat that?</b> lleva <b>that</b>. Sin esa palabra queda a medias.'] },
  postales: [   // lectura: la primera sale al terminar la misión; la segunda, al leer y responder la primera. En preg, la correcta va de primera
    { img: 'postal-estacion', n: 'La estación Grand Central', de: 'Ruth', voz: 2,
      t: [{ t: 'Hello! I’m Ruth, from the store.', es: '¡Hola! Soy Ruth, la de la tienda.' }, { t: 'What’s this? It’s Grand Central.', es: '¿Qué es esto? Es Grand Central.' }, { t: 'It’s a big train station.', es: 'Es una estación de tren grande.' }, { t: 'Look up! You can see gold stars.', es: '¡Mira arriba! Puedes ver estrellas doradas.' }, { t: 'The clock is very old, and it still works!', es: 'El reloj es muy viejo, ¡y todavía funciona!' }],
      glos: [['store', 'tienda'], ['train station', 'estación de tren'], ['look up', 'mira arriba'], ['gold stars', 'estrellas doradas'], ['clock', 'reloj'], ['still works', 'todavía funciona']],
      preg: [{ q: '¿Qué lugar es?', ops: ['Una estación de tren', 'Una tienda', 'Un café'] }, { q: '¿Qué se ve al mirar arriba?', ops: ['Estrellas doradas', 'Un reloj', 'Los árboles'] }] },
    { img: 'postal-estatua', n: 'La Estatua de la Libertad', de: 'Ruth', voz: 2,
      t: [{ t: 'This is the Statue of Liberty.', es: 'Esta es la Estatua de la Libertad.' }, { t: 'It’s a gift from France.', es: 'Es un regalo de Francia.' }, { t: 'It’s on a small island.', es: 'Está en una isla pequeña.' }, { t: 'You get there by boat.', es: 'Se llega en bote.' }, { t: 'Take your camera and your umbrella!', es: '¡Lleva tu cámara y tu sombrilla!' }],
      glos: [['gift', 'regalo'], ['small', 'pequeño'], ['island', 'isla'], ['get there', 'llegar'], ['by boat', 'en bote'], ['take', 'llevar']],
      preg: [{ q: '¿De qué país fue el regalo?', ops: ['De Francia', 'De Italia', 'De Colombia'] }, { q: '¿Cómo se llega?', ops: ['En bote', 'En tren', 'A pie por el puente'] }] }],
  palabras: [
    { id: 'phone', t: 'phone', suena: 'foun', es: 'teléfono', img: '📱' },
    { id: 'bag', t: 'bag', suena: 'bag', es: 'bolso', img: '👜' },
    { id: 'umbrella', t: 'umbrella', suena: 'am-BRÉ-la', es: 'sombrilla', img: '☂️' },
    { id: 'book', t: 'book', suena: 'buk', es: 'libro', img: '📕' },
    { id: 'camera', t: 'camera', suena: 'CÁM-ra', es: 'cámara', img: '📷' },
    { id: 'whatsthis', t: 'What’s this?', suena: 'uats DIS', es: '¿Qué es esto?', img: '👉' },
    { id: 'repeat', t: 'Can you repeat that, please?', suena: 'can iu ri-PIIT dat, pliis', es: '¿Puedes repetir eso, por favor?', img: '🔁' },
    { id: 'dontund', t: 'I don’t understand.', suena: 'ai dount an-der-STÁND', es: 'No entiendo.', img: '😕' }
  ],
  conocidas: ['sorry', 'excuse me', 'more slowly', 'this', 'it’s', 'an'],   // salen en el paso 3
  bloques: [
    '<h2>Mira la tienda</h2>',
    { tipo: 'escena', titulo: 'Una tienda de cosas usadas', img: 'mesa', alt: 'Dos repisas con objetos usados, en una tienda de Nueva York',
      puntos: [{ p: 'phone', x: 39, y: 33.7, r: 25 }, { p: 'bag', x: 62.6, y: 35.5, r: 28 }, { p: 'umbrella', x: 86.3, y: 28, r: 25 }, { p: 'book', x: 18.2, y: 71.5, r: 25 }, { p: 'camera', x: 82.6, y: 75.5, r: 23 }],
      pedidos: [{ t: 'It’s a phone.', es: 'Es un teléfono.', p: 'phone' }, { t: 'It’s a bag.', es: 'Es un bolso.', p: 'bag' }, { t: 'It’s an umbrella.', es: 'Es una sombrilla.', p: 'umbrella' }, { t: 'It’s a book.', es: 'Es un libro.', p: 'book' }, { t: 'It’s a camera.', es: 'Es una cámara.', p: 'camera' }] },

    '<h2>Frases salvavidas</h2>',
    { tipo: 'frases', titulo: 'Cuando no entiendes', items: ['whatsthis', 'repeat', 'dontund'] },

    `<h2>Descubre el molde</h2>
<p>Oye la pregunta y las respuestas. ¿Qué cambia en la última?</p>
<p><span class="say id-grande">What’s this?</span></p>
<p><span class="say id-grande">It’s a book.</span></p>
<p><span class="say id-grande">It’s an umbrella.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">It’s <b>a</b> / <b>an + cosa</b></div>
<p><b>It’s</b> es «es». La <b>a</b> se vuelve <b>an</b> cuando la palabra empieza con sonido de vocal: <b>an umbrella</b>.</p>
</details>
<h3>Para pedir ayuda con amabilidad</h3>
<p><span class="say">Excuse me</span> disculpa, para llamar a alguien</p>
<p><span class="say">Sorry</span> perdón; en pregunta, <span class="say">Sorry?</span>, es «¿cómo?»</p>
<p><span class="say">More slowly, please.</span> más despacio, por favor</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'Labios juntos o dientes al labio', rondas: 6,
      ayuda: '<p><b>Boat</b>: labios juntos. <b>Vote</b>: los dientes de arriba tocan el labio de abajo y vibra. No tienes que memorizarlas.</p>',
      pares: [
        [{ t: 'boat', es: 'bote', img: '🚤' }, { t: 'vote', es: 'voto', img: '🗳️' }],
        [{ t: 'berry', es: 'fruto rojo', img: '🍓' }, { t: 'very', es: 'muy', img: '💯' }],
        [{ t: 'ban', es: 'prohibir', img: '🚫' }, { t: 'van', es: 'camioneta', img: '🚐' }]] },

    '<h2>Arma la frase</h2>',
    { tipo: 'arma', titulo: 'Arma la frase', items: [
      { es: 'Es un libro.', t: 'It’s a book.', fichas: ['It’s', 'a', 'book'], extra: ['an'], pista: 'Casi. <b>Book</b> no empieza con sonido de vocal: lleva <b>a</b>.' },
      { es: 'Es una sombrilla.', t: 'It’s an umbrella.', fichas: ['It’s', 'an', 'umbrella'], extra: ['a'], pista: 'Casi. <b>Umbrella</b> empieza con sonido de vocal: lleva <b>an</b>.' },
      { es: 'Disculpa, ¿qué es esto?', t: 'Excuse me, what’s this?', fichas: ['Excuse', 'me', 'what’s', 'this'], extra: ['you'] },
      { es: 'No entiendo.', t: 'I don’t understand.', fichas: ['I', 'don’t', 'understand'], extra: ['no'], pista: 'Casi. Aquí el «no» se dice <b>don’t</b>.' },
      { es: '¿Puedes repetir eso, por favor?', t: 'Can you repeat that, please?', fichas: ['Can', 'you', 'repeat', 'that', 'please'], extra: ['I'], alt: ['Can you please repeat that?', 'Please can you repeat that?'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'What’s this?', es: '¿Qué es esto?' }, { t: 'It’s a camera.', es: 'Es una cámara.' },
      { t: 'I don’t understand.', es: 'No entiendo.' }, { t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'What’s this?', es: '¿Qué es esto?' }, { t: 'I don’t understand.', es: 'No entiendo.' }, { t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'La tienda de Ruth', img: 'tendera', alt: 'Ruth, la dueña de la tienda, detrás del mostrador', personaje: { n: 'Ruth', e: '🕰️', voz: 2 }, vozYo: 1,
      meta: 'Averigua qué son las cosas, aunque Ruth hable de corrido. <b>No tienes que entenderle todo.</b> Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hello! Can I help you?', es: '¡Hola! ¿Te puedo ayudar?', ops: [
          { t: 'Hello! What’s this?', es: '¡Hola! ¿Qué es esto?', a: 'rapido' }, { t: 'Yes, please. What’s this?', es: 'Sí, por favor. ¿Qué es esto?', a: 'rapido' },
          { t: 'I’m a book.', es: 'Soy un libro.', no: '<b>I’m</b> es «yo soy». Para las cosas se usa <b>It’s</b>.' }] },
        rapido: { t: 'Oh, that’s an umbrella my grandfather brought from Italy a long time ago.', es: 'Ah, esa es una sombrilla que mi abuelo trajo de Italia hace mucho tiempo.', ops: [
          { t: 'Sorry, I don’t understand.', es: 'Disculpa, no entiendo.', a: 'lento' }, { t: 'Sorry? Can you repeat that, please?', es: '¿Cómo? ¿Puedes repetir eso, por favor?', a: 'lento' },
          { t: 'I’m an umbrella.', es: 'Soy una sombrilla.', no: 'Eso dice que la sombrilla eres tú. Si no le entendiste, dile que no entiendes o pídele que repita.' }] },
        lento: { t: 'Of course. It’s an umbrella.', es: 'Claro. Es una sombrilla.', ops: [
          { t: 'An umbrella! Thank you.', es: '¡Una sombrilla! Gracias.', a: 'otra' }, { t: 'More slowly, please.', es: 'Más despacio, por favor.', a: 'mas' }] },
        mas: { t: 'Umbrella. For the rain!', es: 'Sombrilla. ¡Para la lluvia!', ops: [
          { t: 'An umbrella! Thank you.', es: '¡Una sombrilla! Gracias.', a: 'otra' },
          { t: 'It’s a book.', es: 'Es un libro.', no: 'Es para la lluvia (<b>rain</b>): una sombrilla, <b>an umbrella</b>.' }] },
        otra: { t: 'And this is a camera. It still works! Would you like it?', es: 'Y esto es una cámara. ¡Todavía funciona! ¿La quieres?', ops: [
          { t: 'A camera! How much is it?', es: '¡Una cámara! ¿Cuánto cuesta?', a: 'precio' }, { t: 'No, thank you. Bye!', es: 'No, gracias. ¡Chao!', a: 'finB' }] },
        precio: { t: 'It’s twenty dollars.', es: 'Son veinte dólares.', ops: [
          { t: 'Sorry? Can you repeat that, please?', es: '¿Cómo? ¿Puedes repetir eso, por favor?', a: 'precio2' }, { t: 'I’d like this camera, please!', es: '¡Quisiera esta cámara, por favor!', a: 'finA' }] },
        precio2: { t: 'Twenty. Two, zero. Would you like it?', es: 'Veinte. Dos, cero. ¿La quieres?', ops: [
          { t: 'Yes, please! Thank you.', es: '¡Sí, por favor! Gracias.', a: 'finA' }, { t: 'No, thank you. Bye!', es: 'No, gracias. ¡Chao!', a: 'finB' }] },
        finA: { t: 'Here you go. Enjoy your camera!', es: 'Aquí tienes. ¡Disfruta tu cámara!', fin: 'camara', cierre: '📷 <b>Final con foto.</b> Preguntaste hasta entender, y saliste con cámara.' },
        finB: { t: 'No problem. Have a good night!', es: 'No hay problema. ¡Que tengas buena noche!', fin: 'noche', cierre: '🌙 <b>Final tranquilo.</b> No compraste nada, pero aprendiste qué era todo.' }
      } }
  ]
});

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

GUIA.modulos.push({
  id: 'm05', titulo: 'Tus datos y un formulario', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces las letras cuando alguien deletrea.' },
    { id: 'practicar', n: 'Practicar', min: 7, pasos: [4, 5, 6, 7], cierre: 'Llenaste un formulario en inglés. Eso ya es inglés de la vida real.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [8, 9], cierre: 'Deletreaste tu apellido y diste tu dirección. Ya tienes carné.' }],
  estampas: [
    { img: 'estampa-boligrafo', n: 'El esfero', t: 'A pen, please.', es: 'Un esfero, por favor.' },
    { img: 'estampa-leon', n: 'El león de la biblioteca', t: 'My address is 20 Park Street.', es: 'Mi dirección es Park Street número 20.' },
    { img: 'estampa-grace', n: 'Grace, la bibliotecaria', t: 'How do you spell that?', es: '¿Cómo se deletrea eso?', voz: 2 }],
  teoria: {
    formas: [
      { f: 'How do you spell that?', e: '<b>Spell</b> es deletrear. Te lo van a preguntar mucho, porque los nombres en español les suenan raros.', t: 'How do you spell that?', es: '¿Cómo se deletrea eso?' },
      { f: 'It’s <b>+ letra por letra</b>', e: 'Di cada letra con calma y haz una pausa entre una y otra.', t: 'It’s R, U, I, Z.', es: 'Es R, U, I, Z.' },
      { f: 'My address is <b>número + calle</b>', e: 'El número va <b>antes</b> de la calle, al revés que en Colombia.', t: 'My address is 20 Park Street.', es: 'Mi dirección es Park Street número 20.' }],
    ojo: [
      'La <b>E</b> suena «ii» y la <b>I</b> suena «ai». Es el enredo más común al deletrear.',
      'La <b>G</b> suena «yii» y la <b>J</b> suena «yéi».',
      'En un correo, <b>@</b> se dice <b>at</b> y el punto se dice <b>dot</b>.',
      'La <b>Z</b> suena «zii», con un zumbido como de abeja. Sin el zumbido se oye la <b>C</b>.',
      '<b>First name</b> es tu nombre y <b>last name</b> es tu apellido.'] },
  postales: [
    { img: 'postal-biblioteca', n: 'La Biblioteca Pública', de: 'Grace', voz: 2,
      t: [{ t: 'Hello! I’m Grace, from the library.', es: '¡Hola! Soy Grace, la de la biblioteca.' }, { t: 'This is the New York Public Library.', es: 'Esta es la Biblioteca Pública de Nueva York.' }, { t: 'Look at the two lions!', es: '¡Mira los dos leones!' }, { t: 'Their names are Patience and Fortitude.', es: 'Se llaman Paciencia y Fortaleza.' }, { t: 'The library is free for you and your friends.', es: 'La biblioteca es gratis para ti y tus amigos.' }],
      glos: [['library', 'biblioteca'], ['look', 'mirar'], ['lions', 'leones'], ['their names', 'sus nombres'], ['free', 'gratis'], ['for', 'para']],
      preg: [{ q: '¿Cuántos leones hay?', ops: ['Dos', 'Uno', 'Tres'] }, { q: '¿Cuánto cuesta entrar?', ops: ['Nada, es gratis', 'Dos dólares', 'Veinte dólares'] }] },
    { img: 'postal-lectura', n: 'La sala de lectura', de: 'Grace', voz: 2,
      t: [{ t: 'This is the big reading room.', es: 'Esta es la gran sala de lectura.' }, { t: 'You can see clouds on the ceiling.', es: 'Puedes ver nubes en el techo.' }, { t: 'It’s very quiet here.', es: 'Aquí hay mucho silencio.' }, { t: 'Bring a book, a pen and your card.', es: 'Trae un libro, un esfero y tu carné.' }, { t: 'No coffee, please!', es: '¡Sin café, por favor!' }],
      glos: [['reading room', 'sala de lectura'], ['see', 'ver'], ['clouds', 'nubes'], ['ceiling', 'techo'], ['quiet', 'silencioso'], ['bring', 'traer']],
      preg: [{ q: '¿Qué se ve en el techo?', ops: ['Nubes', 'Estrellas', 'Leones'] }, { q: '¿Qué no se puede llevar?', ops: ['Café', 'Un libro', 'Un esfero'] }] }],
  palabras: [
    { id: 'pen', t: 'pen', suena: 'pen', es: 'esfero, bolígrafo', img: '🖊️' },
    { id: 'card', t: 'card', suena: 'card', es: 'tarjeta, carné', img: '💳' },
    { id: 'form', t: 'form', suena: 'form', es: 'formulario', img: '📝' },
    { id: 'map', t: 'map', suena: 'map', es: 'mapa', img: '🗺️' },
    { id: 'spell', t: 'How do you spell that?', suena: 'jau du iu SPEL dat', es: '¿Cómo se deletrea eso?', img: '🔤' },
    { id: 'itsruiz', t: 'It’s R, U, I, Z.', suena: 'its ar, iu, ai, ZII', es: 'Es R, U, I, Z.', img: '🗣️' },
    { id: 'whataddress', t: 'What’s your address?', suena: 'uats ior Á-dres', es: '¿Cuál es tu dirección?', img: '🏠' },
    { id: 'myaddress', t: 'My address is 20 Park Street.', suena: 'mai Á-dres is TUÉN-ti park striit', es: 'Mi dirección es Park Street número 20.', img: '📍' }
  ],
  conocidas: ['first name', 'last name', 'email', 'dot', 'city', 'country', 'at', 'library', 'Ruiz', 'go'],   // salen en el paso 4
  bloques: [
    '<h2>Mira el escritorio</h2>',
    { tipo: 'escena', titulo: 'El escritorio de la biblioteca', img: 'e05', alt: 'Un escritorio de madera con un esfero, una tarjeta, un formulario y un mapa',
      puntos: [{ p: 'pen', x: 26, y: 22, r: 26 }, { p: 'card', x: 66, y: 28, r: 38 }, { p: 'form', x: 27, y: 68, r: 32 }, { p: 'map', x: 68, y: 71, r: 38 }],
      pedidos: [{ t: 'A pen, please.', es: 'Un esfero, por favor.', p: 'pen' }, { t: 'It’s a card.', es: 'Es una tarjeta.', p: 'card' }, { t: 'This is the form.', es: 'Este es el formulario.', p: 'form' }, { t: 'I’d like a map, please.', es: 'Quisiera un mapa, por favor.', p: 'map' }] },

    '<h2>Frases para dar tus datos</h2>',
    { tipo: 'frases', titulo: 'Deletrear y dar la dirección', items: ['spell', 'itsruiz', 'whataddress', 'myaddress'] },

    '<h2>El alfabeto</h2>',
    { tipo: 'tablero', titulo: 'El alfabeto', rondas: 10, min: 14, instr: 'Toca las letras para oír cómo se llaman. Fíjate sobre todo en A, E, I, G y J.', items: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(x => ({ v: x, t: x + '.' })) },

    `<h2>Descubre el molde</h2>
<p>Oye la pregunta y la respuesta. ¿Dónde va el número?</p>
<p><span class="say id-grande">What’s your address?</span></p>
<p><span class="say id-grande">My address is 20 Park Street.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">My address is <b>número + calle</b></div>
<p>Primero el número y después la calle: <b>20 Park Street</b>.</p>
</details>
<h3>Lo que dice un formulario</h3>
<p><span class="say">first name</span> nombre · <span class="say">last name</span> apellido</p>
<p><span class="say">city</span> ciudad · <span class="say">country</span> país</p>
<p><span class="say">email</span> correo · <span class="say">at</span> arroba · <span class="say">dot</span> punto</p>
<p><span class="say">library</span> biblioteca, donde prestan libros</p>`,

    '<h2>Llena el formulario</h2>',
    { tipo: 'formulario', titulo: 'El carné de la biblioteca', cabeza: 'Library card', cierre: '¡Listo! Con estos datos ya te pueden hacer el carné.',
      nota: '<h4>Tus datos en esta historia</h4><p>Te llamas <b>Alex Ruiz</b> y tienes <b>20</b> años.</p><p>Vives en Nueva York, en la calle Park Street, número <b>20</b>.</p><p>Vienes de <b>Colombia</b>. Teléfono: <b>555-0123</b>.</p><p>Correo: <b>alex@mail.com</b></p>',
      campos: [{ r: 'First name', es: 'Nombre', v: 'Alex' }, { r: 'Last name', es: 'Apellido', v: 'Ruiz' }, { r: 'Age', es: 'Edad', v: '20', alt: ['twenty', '20 years old', 'twenty years old', '20 years'] }, { r: 'Address', es: 'Dirección', v: '20 Park Street', alt: ['20 Park St', 'twenty Park Street'] }, { r: 'City', es: 'Ciudad', v: 'New York', alt: ['New York City', 'NYC', 'Nueva York'] }, { r: 'Country of origin', es: 'País de origen', v: 'Colombia' }, { r: 'Phone number', es: 'Número de teléfono', v: '555-0123' }, { r: 'Email', es: 'Correo', v: 'alex@mail.com' }] },

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'Letras que se confunden', rondas: 6,
      ayuda: '<p>La <b>E</b> suena «ii» y la <b>I</b> suena «ai». La <b>G</b> termina en «ii» y la <b>J</b> en «éi». Para la <b>V</b>, los dientes tocan el labio.</p>',
      pares: [
        [{ t: 'E.', es: 'la letra E', img: 'E' }, { t: 'I.', es: 'la letra I', img: 'I' }],
        [{ t: 'G.', es: 'la letra G', img: 'G' }, { t: 'J.', es: 'la letra J', img: 'J' }],
        [{ t: 'B.', es: 'la letra B', img: 'B' }, { t: 'V.', es: 'la letra V', img: 'V' }]] },

    '<h2>Arma la frase</h2>',
    { tipo: 'arma', titulo: 'Tus datos, en orden', items: [
      { es: '¿Cómo se deletrea eso?', t: 'How do you spell that?', fichas: ['How', 'do', 'you', 'spell', 'that'], extra: ['old'] },
      { es: '¿Cuál es tu dirección?', t: 'What’s your address?', fichas: ['What’s', 'your', 'address'], extra: ['you'], pista: 'Casi. Es «tu» dirección: <b>your</b>.' },
      { es: 'Mi dirección es Park Street número 20.', t: 'My address is 20 Park Street.', fichas: ['My', 'address', 'is', '20', 'Park', 'Street'], extra: ['number'], pista: 'Casi. El número va antes de la calle, y no hace falta decir <b>number</b>.' },
      { es: 'Quisiera un esfero, por favor.', t: 'I’d like a pen, please.', fichas: ['I’d', 'like', 'a', 'pen', 'please'], extra: ['an'] },
      { es: '¿Cuál es tu apellido?', t: 'What’s your last name?', fichas: ['What’s', 'your', 'last', 'name'], extra: ['first'], pista: 'Casi. <b>First name</b> es el nombre; el apellido es <b>last name</b>.' }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'What’s your address?', es: '¿Cuál es tu dirección?' }, { t: 'How do you spell that?', es: '¿Cómo se deletrea eso?' },
      { t: 'It’s R, U, I, Z.', es: 'Es R, U, I, Z.', alt: ['ruiz', 'it’s ruiz', 'r u i z'] }, { t: 'What’s your last name?', es: '¿Cuál es tu apellido?' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'How do you spell that?', es: '¿Cómo se deletrea eso?' }, { t: 'What’s your address?', es: '¿Cuál es tu dirección?' }, { t: 'My address is 20 Park Street.', es: 'Mi dirección es Park Street número 20.', alt: ['my address is twenty park street'] }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'En la biblioteca con Grace', img: 'p05', alt: 'Grace, la bibliotecaria, tras el mostrador de una gran biblioteca', personaje: { n: 'Grace', e: '📚', voz: 2 }, vozYo: 1,
      meta: 'Eres <b>Alex Ruiz</b> y vives en <b>20 Park Street</b>. Saca tu carné de la biblioteca. Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Good afternoon! Can I help you?', es: '¡Buenas tardes! ¿Te puedo ayudar?', ops: [
          { t: 'Yes, please. I’d like a library card.', es: 'Sí, por favor. Quisiera un carné de la biblioteca.', a: 'nombre' }, { t: 'Hello! A card, please.', es: '¡Hola! Un carné, por favor.', a: 'nombre' },
          { t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.', no: 'Estás en una biblioteca. Aquí se pide un carné: <b>a card</b>.' }] },
        nombre: { t: 'Of course. What’s your last name?', es: 'Claro. ¿Cuál es tu apellido?', ops: [
          { t: 'It’s Ruiz.', es: 'Es Ruiz.', a: 'letras' }, { t: 'My last name is Ruiz.', es: 'Mi apellido es Ruiz.', a: 'letras' },
          { t: 'It’s Alex.', es: 'Es Alex.', no: '<b>Alex</b> es tu nombre, <b>first name</b>. Te pidió el apellido, <b>last name</b>.' }] },
        letras: { t: 'How do you spell that?', es: '¿Cómo se deletrea eso?', ops: [
          { t: 'It’s R, U, I, Z.', es: 'Es R, U, I, Z.', a: 'confirma' }, { t: 'It’s R, U, E, Z.', es: 'Es R, U, E, Z.', no: 'Ojo: dijiste <b>E</b> («ii»). La <b>I</b> en inglés suena «ai».' }, { t: 'Sorry? Can you repeat that, please?', es: '¿Cómo? ¿Puedes repetir eso, por favor?', a: 'letras2' }] },
        letras2: { t: 'Sure. Your last name, letter by letter.', es: 'Claro. Tu apellido, letra por letra.', ops: [
          { t: 'R, U, I, Z.', es: 'R, U, I, Z.', a: 'confirma' }, { t: 'Yes, please.', es: 'Sí, por favor.', no: 'Está esperando las letras de tu apellido.' }] },
        confirma: { t: 'R, U, I, Z. Thank you! And what’s your address?', es: 'R, U, I, Z. ¡Gracias! ¿Y cuál es tu dirección?', ops: [
          { t: 'My address is 20 Park Street.', es: 'Mi dirección es Park Street número 20.', a: 'forma' }, { t: 'It’s 20 Park Street.', es: 'Es Park Street número 20.', a: 'forma' },
          { t: 'I’m 20 years old.', es: 'Tengo 20 años.', no: 'Esa es tu edad. Te preguntó la dirección: <b>address</b>.' }] },
        forma: { t: 'Perfect. Please sign the form.', es: 'Perfecto. Por favor, firma el formulario.', ops: [
          { t: 'Can I have a pen, please?', es: '¿Me das un esfero, por favor?', a: 'firma' }, { t: 'Sorry, what’s this?', es: 'Perdón, ¿qué es esto?', a: 'explica' }] },
        explica: { t: 'It’s the form for your card. Your name goes here.', es: 'Es el formulario para tu carné. Tu nombre va aquí.', ops: [
          { t: 'Thank you! Can I have a pen, please?', es: '¡Gracias! ¿Me das un esfero, por favor?', a: 'firma' }] },
        firma: { t: 'Of course. Here’s a pen. What’s your first name?', es: 'Claro. Aquí tienes un esfero. ¿Cuál es tu nombre?', ops: [
          { t: 'It’s Alex. Here you go.', es: 'Es Alex. Aquí tiene.', a: 'lista' }, { t: 'It’s Ruiz.', es: 'Es Ruiz.', no: 'Ese ya se lo diste. <b>First name</b> es el nombre: Alex.' }] },
        lista: { t: 'Thank you, Alex. Here is your card! Would you like a map of the library?', es: 'Gracias, Alex. ¡Aquí está tu carné! ¿Quieres un mapa de la biblioteca?', ops: [
          { t: 'Yes, please! Thank you, Grace.', es: '¡Sí, por favor! Gracias, Grace.', a: 'finA' }, { t: 'No, thank you. Have a nice day!', es: 'No, gracias. ¡Que tengas buen día!', a: 'finB' }] },
        finA: { t: 'The big reading room is here. Enjoy!', es: 'La gran sala de lectura está aquí. ¡Que la disfrutes!', fin: 'mapa', cierre: '🗺️ <b>Final con mapa.</b> Tienes carné, mapa y toda la biblioteca para ti.' },
        finB: { t: 'You too, Alex. Welcome to the library!', es: 'Igualmente, Alex. ¡Bienvenido a la biblioteca!', fin: 'carne', cierre: '📚 <b>Final con carné.</b> Diste todos tus datos y saliste con la tarjeta.' }
      } }
  ]
});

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

GUIA.modulos.push({
  id: 'm07', titulo: 'De compras', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 6, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces los colores y los precios hasta cien.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [4, 5, 6], cierre: 'Ya pides una prenda con su color y su talla.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Escogiste, preguntaste el precio y compraste.' }],
  estampas: [
    { img: 'estampa-chaqueta', n: 'La chaqueta', t: 'How much is this jacket?', es: '¿Cuánto cuesta esta chaqueta?' },
    { img: 'estampa-sombrero', n: 'El sombrero', t: 'I’d like a blue hat, please.', es: 'Quisiera un sombrero azul, por favor.' },
    { img: 'estampa-tony', n: 'Tony, el de la tienda de ropa', t: 'What size do you need?', es: '¿Qué talla necesitas?', voz: 1 }],
  teoria: {
    formas: [
      { f: 'How much is this <b>+ cosa</b>?', e: 'Para preguntar el precio de algo que estás señalando.', t: 'How much is this jacket?', es: '¿Cuánto cuesta esta chaqueta?' },
      { f: 'Do you have it in <b>+ color o talla</b>?', e: 'Para pedir lo mismo en otro color o en otra talla.', t: 'Do you have it in blue?', es: '¿La tienes en azul?' },
      { f: 'a <b>color + cosa</b>', e: 'El color va <b>antes</b> de la cosa, al revés que en español.', t: 'I’d like a blue hat, please.', es: 'Quisiera un sombrero azul, por favor.' },
      { f: 'I’ll take it.', e: 'Es «me lo llevo». Con esto cierras la compra.', t: 'I’ll take it!', es: '¡Me la llevo!' }],
    ojo: [
      '<b>Pants</b> es un pantalón, pero en inglés siempre va en plural.',
      'Las tallas son <b>S</b> (small), <b>M</b> (medium), <b>L</b> (large) y <b>XL</b> (extra large).',
      'El precio de la etiqueta casi nunca trae el impuesto: en la caja sale un poco más caro. En la ciudad de Nueva York, la ropa de menos de 110 dólares no paga ese impuesto.',
      'Los precios se dicen cortos: <b>$25.50</b> es «twenty-five fifty».'] },
  postales: [
    { img: 'postal-soho', n: 'Las calles de SoHo', de: 'Tony', voz: 1,
      t: [{ t: 'Hello, my friend! I’m Tony, from the clothing store.', es: '¡Hola, amigo! Soy Tony, el de la tienda de ropa.' }, { t: 'This is SoHo. My store is on this street.', es: 'Esto es SoHo. Mi tienda queda en esta calle.' }, { t: 'The buildings are very old, and the stores are new.', es: 'Los edificios son muy viejos, y las tiendas son nuevas.' }, { t: 'You can buy a black jacket for ninety dollars.', es: 'Puedes comprar una chaqueta negra por noventa dólares.' }, { t: 'For you, seventy!', es: '¡Para ti, setenta!' }],
      glos: [['clothing', 'ropa'], ['SoHo', 'un barrio de Manhattan'], ['buildings', 'edificios'], ['stores', 'tiendas'], ['are', 'son'], ['new', 'nuevo'], ['buy', 'comprar'], ['for', 'por, para']],
      preg: [{ q: '¿Cómo son los edificios de SoHo?', ops: ['Muy viejos', 'Nuevos', 'Azules'] }, { q: '¿En cuánto te deja Tony la chaqueta?', ops: ['70 dólares', '90 dólares', '17 dólares'] }] },
    { img: 'postal-navidad', n: 'El árbol del Rockefeller Center', de: 'Tony', voz: 1,
      t: [{ t: 'Merry Christmas from Rockefeller Center!', es: '¡Feliz Navidad desde el Rockefeller Center!' }, { t: 'The tree is very tall and it has many lights.', es: 'El árbol es muy alto y tiene muchas luces.' }, { t: 'You can see red, blue and green lights.', es: 'Puedes ver luces rojas, azules y verdes.' }, { t: 'People skate next to the tree.', es: 'La gente patina al lado del árbol.' }, { t: 'It’s cold! Take a jacket and a hat.', es: '¡Hace frío! Lleva chaqueta y gorro.' }],
      glos: [['Merry Christmas', 'Feliz Navidad'], ['tree', 'árbol'], ['tall', 'alto'], ['it has', 'tiene'], ['many', 'muchos'], ['lights', 'luces'], ['people', 'gente'], ['skate', 'patinar'], ['cold', 'frío'], ['take', 'llevar']],
      preg: [{ q: '¿Qué hace la gente al lado del árbol?', ops: ['Patina', 'Compra', 'Lee'] }, { q: '¿Qué te aconseja llevar Tony?', ops: ['Chaqueta y gorro', 'Una cámara', 'Una sombrilla'] }] }],
  palabras: [
    { id: 'tshirt', t: 'T-shirt', suena: 'TII-shert', es: 'camiseta', img: '👕' },
    { id: 'jacket', t: 'jacket', suena: 'YÁ-ket', es: 'chaqueta', img: '🧥' },
    { id: 'hat2', t: 'hat', suena: 'jat', es: 'sombrero, gorro', img: '👒' },
    { id: 'pants', t: 'pants', suena: 'pants', es: 'pantalón', img: '👖' },
    { id: 'muchjacket', t: 'How much is this jacket?', suena: 'jau MACH is dis YÁ-ket', es: '¿Cuánto cuesta esta chaqueta?', img: '🏷️' },
    { id: 'inblue', t: 'Do you have it in blue?', suena: 'du iu jav it in BLUU', es: '¿La tienes en azul?', img: '🔵' },
    { id: 'medium', t: 'I’m a medium.', suena: 'aim a MII-diam', es: 'Soy talla M.', img: '📏' },
    { id: 'takeit', t: 'I’ll take it!', suena: 'ail TÉIK it', es: '¡Me lo llevo!', img: '🛍️' }
  ],
  conocidas: ['small', 'large', 'size', 'need', 'cash', 'blue', 'great'],   // salen en el paso 4
  bloques: [
    '<h2>Mira la tienda de ropa</h2>',
    { tipo: 'escena', titulo: 'La tienda de Tony', img: 'e07', alt: 'Una pared con una camiseta, una chaqueta, un sombrero y un pantalón',
      puntos: [{ p: 'tshirt', x: 28, y: 33, r: 36 }, { p: 'jacket', x: 73, y: 32, r: 36 }, { p: 'hat2', x: 28, y: 73, r: 28 }, { p: 'pants', x: 73, y: 75, r: 38 }],
      pedidos: [{ t: 'How much is the T-shirt?', es: '¿Cuánto cuesta la camiseta?', p: 'tshirt' }, { t: 'How much is this jacket?', es: '¿Cuánto cuesta esta chaqueta?', p: 'jacket' }, { t: 'I’d like a hat, please.', es: 'Quisiera un sombrero, por favor.', p: 'hat2' }, { t: 'Where are the pants?', es: '¿Dónde están los pantalones?', p: 'pants' }] },

    '<h2>Frases para comprar</h2>',
    { tipo: 'frases', titulo: 'Precio, color y talla', items: ['muchjacket', 'inblue', 'medium', 'takeit'] },

    '<h2>Colores y precios</h2>',
    { tipo: 'tablero', titulo: 'Los colores', rondas: 6, min: 8, items: [
      { v: 'red', t: 'red', es: 'rojo', c: '#d8413a' }, { v: 'blue', t: 'blue', es: 'azul', c: '#2f6fd6' }, { v: 'green', t: 'green', es: 'verde', c: '#2f9a5c' }, { v: 'yellow', t: 'yellow', es: 'amarillo', c: '#f2cf3a' }, { v: 'black', t: 'black', es: 'negro', c: '#101114' }, { v: 'white', t: 'white', es: 'blanco', c: '#ffffff' },
      { v: 'brown', t: 'brown', es: 'café', c: '#7b4a2a' }, { v: 'pink', t: 'pink', es: 'rosado', c: '#f29ab8' }, { v: 'orange', t: 'orange', es: 'naranja', c: '#f08a2c' }, { v: 'gray', t: 'gray', es: 'gris', c: '#8d949e' }] },
    { tipo: 'tablero', titulo: 'De diez en diez', rondas: 6, min: 6, instr: 'Ahora los precios. La fuerza va al principio: «THER-ti», «FOR-ti».', items: [
      { v: '$20', t: 'twenty' }, { v: '$30', t: 'thirty' }, { v: '$40', t: 'forty' }, { v: '$50', t: 'fifty' }, { v: '$60', t: 'sixty' }, { v: '$70', t: 'seventy' }, { v: '$80', t: 'eighty' }, { v: '$90', t: 'ninety' }, { v: '$100', t: 'one hundred' }, { v: '$25', t: 'twenty-five' }, { v: '$45', t: 'forty-five' }, { v: '$99', t: 'ninety-nine' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Dónde va el color?</p>
<p><span class="say id-grande">A blue hat.</span></p>
<p><span class="say id-grande">A red T-shirt.</span></p>
<p><span class="say id-grande">A black jacket.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">a <b>color + cosa</b></div>
<p>El color va antes: no es «a hat blue», sino <b>a blue hat</b>.</p>
</details>
<h3>Las tallas y la caja</h3>
<p><span class="say">small</span> pequeña · <span class="say">medium</span> mediana · <span class="say">large</span> grande</p>
<p><span class="say">size</span> talla · <span class="say">need</span> necesitar · <span class="say">cash</span> efectivo</p>
<p><span class="say">Great!</span> ¡genial!, ¡muy bien!</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'El final también suena', rondas: 6,
      ayuda: '<p>En español nos comemos los finales. En inglés cambian la palabra: <b>car</b> es carro y <b>card</b> es tarjeta.</p>',
      pares: [
        [{ t: 'car', es: 'carro', img: '🚗' }, { t: 'card', es: 'tarjeta', img: '💳' }],
        [{ t: 'pay', es: 'pagar', img: '💵' }, { t: 'paid', es: 'pagado', img: '🧾' }],
        [{ t: 'bus', es: 'bus', img: '🚌' }, { t: 'but', es: 'pero', img: '🤔' }]] },

    '<h2>Arma la compra</h2>',
    { tipo: 'arma', titulo: 'Del español al mostrador', items: [
      { es: '¿Cuánto cuesta esta chaqueta?', t: 'How much is this jacket?', fichas: ['How', 'much', 'is', 'this', 'jacket'], extra: ['old'] },
      { es: 'Quisiera un sombrero azul, por favor.', t: 'I’d like a blue hat, please.', fichas: ['I’d', 'like', 'a', 'blue', 'hat', 'please'], extra: ['an'], pista: 'Casi. El color va antes de la cosa: <b>blue hat</b>.' },
      { es: '¿La tienes en negro?', t: 'Do you have it in black?', fichas: ['Do', 'you', 'have', 'it', 'in', 'black'], extra: ['is'] },
      { es: 'Soy talla M.', t: 'I’m a medium.', fichas: ['I’m', 'a', 'medium'], extra: ['have'], alt: ['I’m medium.'] },
      { es: '¡Me la llevo!', t: 'I’ll take it!', fichas: ['I’ll', 'take', 'it'], extra: ['I’m'], pista: 'Casi. Es <b>I’ll</b>, lo que vas a hacer ya.' }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'How much is this jacket?', es: '¿Cuánto cuesta esta chaqueta?' }, { t: 'Do you have it in blue?', es: '¿La tienes en azul?' },
      { t: 'I’d like a red T-shirt, please.', es: 'Quisiera una camiseta roja, por favor.', alt: ['I’d like a red t shirt please', 'I’d like a red tshirt please'] }, { t: 'I’ll take it!', es: '¡Me lo llevo!' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'How much is this jacket?', es: '¿Cuánto cuesta esta chaqueta?' }, { t: 'Do you have it in blue?', es: '¿La tienes en azul?' }, { t: 'I’ll take it!', es: '¡Me lo llevo!' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'La tienda de Tony', img: 'p07', alt: 'Tony, el vendedor, en su tienda de ropa', personaje: { n: 'Tony', e: '🧥', voz: 1 }, vozYo: 0,
      meta: 'Quieres una <b>chaqueta azul, talla M</b>, y tienes <b>60 dólares</b>. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hello, hello! What are you looking for?', es: '¡Hola, hola! ¿Qué buscas?', ops: [
          { t: 'Hi! I’d like a jacket, please.', es: '¡Hola! Quisiera una chaqueta, por favor.', a: 'talla' }, { t: 'A blue jacket, please.', es: 'Una chaqueta azul, por favor.', a: 'tallaA' },
          { t: 'I’m a jacket.', es: 'Soy una chaqueta.', no: 'Eso dice que la chaqueta eres tú. Para pedir: <b>I’d like…</b>' }] },
        talla: { t: 'Great! What size do you need?', es: '¡Muy bien! ¿Qué talla necesitas?', ops: [
          { t: 'I’m a medium.', es: 'Soy talla M.', a: 'roja' }, { t: 'Medium, please.', es: 'M, por favor.', a: 'roja' },
          { t: 'I’m twenty years old.', es: 'Tengo veinte años.', no: 'Te preguntó la talla: <b>size</b>.' }] },
        tallaA: { t: 'Blue is a great color! What size do you need?', es: '¡El azul es un gran color! ¿Qué talla necesitas?', ops: [
          { t: 'I’m a medium.', es: 'Soy talla M.', a: 'azul' }, { t: 'Medium, please.', es: 'M, por favor.', a: 'azul' },
          { t: 'I’m twenty years old.', es: 'Tengo veinte años.', no: 'Te preguntó la talla: <b>size</b>.' }] },
        roja: { t: 'Here you go. A red jacket, medium. Beautiful!', es: 'Aquí tienes. Una chaqueta roja, talla M. ¡Hermosa!', ops: [
          { t: 'Do you have it in blue?', es: '¿La tienes en azul?', a: 'azul' }, { t: 'Red? I’d like a blue one, please.', es: '¿Roja? Quisiera una azul, por favor.', a: 'azul' }, { t: 'I like red! How much is it?', es: '¡Me gusta el rojo! ¿Cuánto cuesta?', a: 'precioR' }] },
        azul: { t: 'Of course! Blue, medium. Here you go.', es: '¡Claro! Azul, talla M. Aquí tienes.', ops: [
          { t: 'Thank you! How much is it?', es: '¡Gracias! ¿Cuánto cuesta?', a: 'precio' }, { t: 'How much is this jacket?', es: '¿Cuánto cuesta esta chaqueta?', a: 'precio' }] },
        precio: { t: 'It’s seventy dollars.', es: 'Cuesta setenta dólares.', ops: [
          { t: 'Seventeen? I’ll take it!', es: '¿Diecisiete? ¡Me la llevo!', no: 'Dijo <b>seventy</b>, setenta. Diecisiete es <b>seventeen</b>, con la fuerza al final.' }, { t: 'Seventy? Sorry, I have sixty dollars.', es: '¿Setenta? Perdón, tengo sesenta dólares.', a: 'rebaja' }, { t: 'No, thank you. Have a nice day!', es: 'No, gracias. ¡Que tengas buen día!', a: 'finC' }] },
        precioR: { t: 'The red one is forty-five dollars.', es: 'La roja cuesta cuarenta y cinco dólares.', ops: [
          { t: 'Forty-five? I’ll take it!', es: '¿Cuarenta y cinco? ¡Me la llevo!', a: 'finR' }, { t: 'Do you have it in blue?', es: '¿La tienes en azul?', a: 'azul' }] },
        rebaja: { t: 'Hmm… You are my friend. Fifty-five dollars!', es: 'Mmm… Eres mi amigo. ¡Cincuenta y cinco dólares!', ops: [
          { t: 'Thank you, Tony! I’ll take it!', es: '¡Gracias, Tony! ¡Me la llevo!', a: 'pago' }, { t: 'No, thank you. Have a nice day!', es: 'No, gracias. ¡Que tengas buen día!', a: 'finC' }] },
        pago: { t: 'Cash or card?', es: '¿Efectivo o tarjeta?', ops: [
          { t: 'Cash, please.', es: 'Efectivo, por favor.', a: 'finA' }, { t: 'Card, please.', es: 'Tarjeta, por favor.', a: 'finA' }, { t: 'Yes, please.', es: 'Sí, por favor.', no: 'Te dio a escoger entre dos: <b>cash</b> o <b>card</b>.' }] },
        finA: { t: 'Perfect! You look great. Come back soon!', es: '¡Perfecto! Te ves muy bien. ¡Vuelve pronto!', fin: 'azul', cierre: '🧥 <b>Final con rebaja.</b> Dijiste cuánto tenías y saliste con la chaqueta azul.' },
        finR: { t: 'Red is the color of New York! Thank you!', es: '¡El rojo es el color de Nueva York! ¡Gracias!', fin: 'roja', cierre: '❤️ <b>Final rojo.</b> Cambiaste de idea y te sobraron quince dólares.' },
        finC: { t: 'No problem, my friend. See you later!', es: 'No hay problema, amigo. ¡Nos vemos!', fin: 'nada', cierre: '👋 <b>Final sin compra.</b> Preguntaste todo y te fuiste con la plata completa.' }
      } }
  ]
});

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

GUIA.modulos.push({
  id: 'm10', titulo: 'Tu gente', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces a toda la familia en inglés, hasta al gato.' },
    { id: 'practicar', n: 'Practicar', min: 6, pasos: [4, 5, 6], cierre: 'Armaste un perfil y ya presentas a tu gente.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Hablaste de tu familia con Ruth, de foto en foto.' }],
  estampas: [
    { img: 'estampa-familia', n: 'La foto de familia', t: 'This is my family.', es: 'Esta es mi familia.' },
    { img: 'estampa-gato', n: 'El gato', t: 'I have a cat.', es: 'Tengo un gato.' },
    { img: 'estampa-perro', n: 'El perro', t: 'Who’s this?', es: '¿Quién es este?', voz: 2 }],
  teoria: {
    formas: [
      { f: 'This is my <b>+ persona</b>.', e: 'Para presentar a alguien o mostrar una foto.', t: 'This is my family.', es: 'Esta es mi familia.' },
      { f: '<b>He’s</b> / <b>She’s</b> my <b>+ persona</b>.', e: '<b>He</b> es «él» y <b>she</b> es «ella». Siempre hay que decirlo: no basta con «is».', t: 'She’s my sister.', es: 'Es mi hermana.' },
      { f: 'I have <b>+ cuántos</b>', e: '<b>I have</b> es «tengo». Si son dos o más, la palabra termina en <b>s</b>.', t: 'I have two brothers.', es: 'Tengo dos hermanos.' },
      { f: 'Who’s this?', e: '<b>Who</b> es «quién». La <b>w</b> no suena: se dice «juu».', t: 'Who’s this?', es: '¿Quién es?' }],
    ojo: [
      '<b>Parents</b> no son los parientes: son tu papá y tu mamá.',
      'Para la edad se usa <b>is</b>: <b>She is twenty</b>. Para la familia se usa <b>have</b>: <b>I have a sister</b>.',
      '<b>His</b> es «de él» y <b>her</b> es «de ella»: <b>his name, her name</b>.',
      'En la casa dicen <b>mom</b> y <b>dad</b>, más cariñosos que <b>mother</b> y <b>father</b>.'] },
  postales: [
    { img: 'postal-chinatown', n: 'Noche en Chinatown', de: 'Ruth', voz: 2,
      t: [{ t: 'Hello, dear! This is Chinatown.', es: '¡Hola, mi amor! Esto es Chinatown.' }, { t: 'My grandmother’s house was on this street.', es: 'La casa de mi abuela quedaba en esta calle.' }, { t: 'Now my sister has a small restaurant here.', es: 'Ahora mi hermana tiene un restaurante pequeño aquí.' }, { t: 'Her name is Rose, and she cooks every day.', es: 'Se llama Rose, y cocina todos los días.' }, { t: 'The red lanterns are beautiful at night.', es: 'Los faroles rojos son hermosos de noche.' }],
      glos: [['dear', 'querido, querida'], ['my grandmother’s house', 'la casa de mi abuela'], ['was', 'era, quedaba'], ['now', 'ahora'], ['restaurant', 'restaurante'], ['cooks', 'cocina'], ['every day', 'todos los días'], ['lanterns', 'faroles'], ['are', 'son'], ['beautiful', 'hermoso']],
      preg: [{ q: '¿Quién tiene un restaurante?', ops: ['La hermana de Ruth', 'La abuela de Ruth', 'Emma'] }, { q: '¿Cómo son los faroles?', ops: ['Rojos', 'Azules', 'Amarillos'] }] },
    { img: 'postal-dumbo', n: 'La calle más famosa de DUMBO', de: 'Ruth', voz: 2,
      t: [{ t: 'Look at this street in Brooklyn!', es: '¡Mira esta calle en Brooklyn!' }, { t: 'The big blue bridge is the Manhattan Bridge.', es: 'El puente grande y azul es el puente de Manhattan.' }, { t: 'My son takes photos here with his camera.', es: 'Mi hijo toma fotos aquí con su cámara.' }, { t: 'He has a wife and two daughters.', es: 'Tiene esposa y dos hijas.' }, { t: 'Who is in your family?', es: '¿Quiénes hacen parte de tu familia?' }],
      glos: [['bridge', 'puente'], ['takes photos', 'toma fotos'], ['his', 'su, de él'], ['has', 'tiene'], ['daughters', 'hijas'], ['look at', 'mira'], ['big', 'grande'], ['who', 'quién']],
      preg: [{ q: '¿Qué hace el hijo de Ruth ahí?', ops: ['Toma fotos', 'Cocina', 'Vende cámaras'] }, { q: '¿Cuántas hijas tiene?', ops: ['Dos', 'Una', 'Ninguna'] }] }],
  palabras: [
    { id: 'mother', t: 'mother', suena: 'MÁ-der', es: 'mamá', img: '👩' },
    { id: 'father', t: 'father', suena: 'FÁ-der', es: 'papá', img: '👨' },
    { id: 'brother', t: 'brother', suena: 'BRÁ-der', es: 'hermano', img: '👦' },
    { id: 'sister', t: 'sister', suena: 'SÍS-ter', es: 'hermana', img: '👧' },
    { id: 'myfamily', t: 'This is my family.', suena: 'dis is mai FÁ-mi-li', es: 'Esta es mi familia.', img: '👨‍👩‍👧‍👦' },
    { id: 'whos', t: 'Who’s this?', suena: 'juus DIS', es: '¿Quién es? (señalas a alguien)', img: '🤔' },
    { id: 'shesister', t: 'She’s my sister.', suena: 'shiis mai SÍS-ter', es: 'Es mi hermana.', img: '👭' },
    { id: 'havebro', t: 'I have two brothers.', suena: 'ai jav tuu BRÁ-ders', es: 'Tengo dos hermanos.', img: '✌️' }
  ],
  conocidas: ['he', 'he’s', 'she', 'his', 'her', 'have', 'has', 'mom', 'dad', 'name', 'who', 'daughters', 'Luna', 'Sofía', 'Max'],   // salen en el paso 4
  bloques: [
    '<h2>Mira las fotos</h2>',
    { tipo: 'escena', titulo: 'Las fotos de la pared', img: 'e10', alt: 'Cuatro fotos enmarcadas: la mamá, el papá, el hermano y la hermana',
      puntos: [{ p: 'mother', x: 26, y: 24, r: 36 }, { p: 'father', x: 73, y: 24, r: 36 }, { p: 'brother', x: 26, y: 74, r: 36 }, { p: 'sister', x: 73, y: 74, r: 36 }],
      pedidos: [{ t: 'This is my mother.', es: 'Esta es mi mamá.', p: 'mother' }, { t: 'He’s my father.', es: 'Es mi papá.', p: 'father' }, { t: 'He’s my brother.', es: 'Es mi hermano.', p: 'brother' }, { t: 'She’s my sister.', es: 'Es mi hermana.', p: 'sister' }] },

    '<h2>Frases para presentar a tu gente</h2>',
    { tipo: 'frases', titulo: 'Tu familia', items: ['myfamily', 'whos', 'shesister', 'havebro'] },

    '<h2>El resto de la familia</h2>',
    { tipo: 'tablero', titulo: 'El resto de la familia', rondas: 8, min: 10, items: [
      { v: '👵', t: 'grandmother', es: 'abuela' }, { v: '👴', t: 'grandfather', es: 'abuelo' }, { v: '👰', t: 'wife', es: 'esposa' }, { v: '🤵', t: 'husband', es: 'esposo' }, { v: '🧒', t: 'son', es: 'hijo' }, { v: '👧', t: 'daughter', es: 'hija' },
      { v: '👶', t: 'baby', es: 'bebé' }, { v: '👩❤️', t: 'girlfriend', es: 'novia' }, { v: '👨❤️', t: 'boyfriend', es: 'novio' }, { v: '👦👧', t: 'cousins', es: 'primos' }, { v: '🐶', t: 'dog', es: 'perro' }, { v: '🐱', t: 'cat', es: 'gato' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué cambia entre él y ella?</p>
<p><span class="say id-grande">He’s my brother.</span></p>
<p><span class="say id-grande">She’s my sister.</span></p>
<p><span class="say id-grande">He’s my father.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula"><b>He’s</b> (él) / <b>She’s</b> (ella) my <b>+ persona</b></div>
<p>En español decimos «es mi hermano». En inglés siempre dices quién: <b>he</b> o <b>she</b>.</p>
</details>
<h3>Para contar más</h3>
<p><span class="say">I have</span> tengo · <span class="say">she has</span> ella tiene · <span class="say">he has</span> él tiene</p>
<p><span class="say">his name</span> el nombre de él · <span class="say">her name</span> el nombre de ella</p>
<p><span class="say">mom</span> mamá · <span class="say">dad</span> papá · <span class="say">who</span> quién</p>
<p><span class="say">daughter</span> hija · <b>daughters</b> hijas (dos o más llevan <b>s</b>)</p>`,

    '<h2>Arma un perfil</h2>',
    { tipo: 'formulario', titulo: 'Un perfil en línea', cabeza: 'My profile', instr: 'Lee lo que cuenta Maya y llena su perfil, en inglés o con números.', cierre: '¡Perfil listo! Entendiste quién es Maya y quién es su familia.',
      nota: '<h4>Maya</h4><p>Hi! My name is Maya. I’m 25 years old and I’m from India.</p><p>This is my family: my mother, my father and my two brothers.</p><p>I have a cat. Her name is Luna. She’s very small!</p>',
      campos: [{ r: 'Name', es: 'Nombre', v: 'Maya' }, { r: 'Age', es: 'Edad', v: '25', alt: ['twenty-five', 'twenty five', '25 years old', '25 years', 'twenty-five years old'] }, { r: 'From', es: 'De dónde es', v: 'India' }, { r: 'Brothers (how many?)', es: 'Hermanos (¿cuántos?)', v: '2', alt: ['two', 'two brothers', '2 brothers'] }, { r: 'Pet (animal)', es: 'Mascota (animal)', v: 'cat', alt: ['a cat'] }, { r: 'Pet’s name', es: 'Nombre de la mascota', v: 'Luna' }] },

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Él o ella?', rondas: 6,
      ayuda: '<p><b>He</b> empieza con un soplo suave, como «jii». <b>She</b> empieza como «shh». <b>This</b> es corta; <b>these</b> es larga, con sonrisa.</p>',
      pares: [
        [{ t: 'he', es: 'él', img: '👦' }, { t: 'she', es: 'ella', img: '👧' }],
        [{ t: 'this', es: 'este, esta', img: '🍎' }, { t: 'these', es: 'estos, estas', img: '🍎🍎🍎' }],
        [{ t: 'his', es: 'de él', img: '🎩' }, { t: 'he’s', es: 'él es', img: '🙋‍♂️' }]] },

    '<h2>Arma y escribe</h2>',
    { tipo: 'arma', titulo: 'Tu gente', items: [
      { es: 'Esta es mi familia.', t: 'This is my family.', fichas: ['This', 'is', 'my', 'family'], extra: ['he'] },
      { es: 'Ella es mi hermana.', t: 'She’s my sister.', fichas: ['She’s', 'my', 'sister'], extra: ['He’s'], pista: 'Casi. <b>He’s</b> es para él; para ella va <b>She’s</b>.' },
      { es: 'Tengo dos hermanos.', t: 'I have two brothers.', fichas: ['I', 'have', 'two', 'brothers'], extra: ['I’m'], pista: 'Casi. «Tengo» es <b>I have</b>.' },
      { es: '¿Quién es?', t: 'Who’s this?', fichas: ['Who’s', 'this'], extra: ['What’s'], pista: 'Casi. <b>What’s</b> es para cosas; para personas va <b>Who’s</b>.' },
      { es: 'Se llama Luna. (ella)', t: 'Her name is Luna.', fichas: ['Her', 'name', 'is', 'Luna'], extra: ['His'], pista: 'Casi. <b>His</b> es «de él».' }] },
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'This is my family.', es: 'Esta es mi familia.' }, { t: 'She’s my sister.', es: 'Es mi hermana.' },
      { t: 'I have two brothers.', es: 'Tengo dos hermanos.', alt: ['I have 2 brothers'] }, { t: 'He’s my father.', es: 'Es mi papá.' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'This is my family.', es: 'Esta es mi familia.' }, { t: 'She’s my sister.', es: 'Es mi hermana.' }, { t: 'I have two brothers.', es: 'Tengo dos hermanos.', alt: ['I have 2 brothers'] }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'El álbum de Ruth', img: 'tendera', alt: 'Ruth, la dueña de la tienda, detrás del mostrador', personaje: { n: 'Ruth', e: '🕰️', voz: 2 }, vozYo: 1,
      meta: 'Ruth te muestra sus fotos y quiere ver las tuyas. En esta historia tienes <b>una hermana, Sofía, de 18 años</b>, y <b>un perro, Max</b>. Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Alex, come here! Look at my photos.', es: '¡Alex, ven! Mira mis fotos.', ops: [
          { t: 'Hi, Ruth! Who’s this?', es: '¡Hola, Ruth! ¿Quién es?', a: 'hijo' }, { t: 'Is this your family?', es: '¿Esta es tu familia?', a: 'hijo' },
          { t: 'What time is it?', es: '¿Qué hora es?', no: 'Te está mostrando fotos. Pregúntale quién es: <b>Who’s this?</b>' }] },
        hijo: { t: 'This is my son, Daniel. And these are his daughters.', es: 'Este es mi hijo, Daniel. Y estas son sus hijas.', ops: [
          { t: 'They are beautiful! How old are they?', es: '¡Son hermosas! ¿Cuántos años tienen?', a: 'nietas' }, { t: 'Is he your brother?', es: '¿Es tu hermano?', a: 'aclara' }] },
        aclara: { t: 'No, no! Daniel is my son. I’m his mother!', es: '¡No, no! Daniel es mi hijo. ¡Yo soy su mamá!', ops: [
          { t: 'Oh, sorry! And how old are his daughters?', es: '¡Ay, perdón! ¿Y cuántos años tienen sus hijas?', a: 'nietas' }] },
        nietas: { t: 'They are six and nine. And you? Do you have brothers or sisters?', es: 'Tienen seis y nueve. ¿Y tú? ¿Tienes hermanos o hermanas?', ops: [
          { t: 'Yes! I have a sister. Look!', es: '¡Sí! Tengo una hermana. ¡Mira!', a: 'hermana' }, { t: 'Yes. Look! She’s my sister.', es: 'Sí. ¡Mira! Es mi hermana.', a: 'hermana' },
          { t: 'Yes, he’s my sister.', es: 'Sí, él es mi hermana.', no: 'Tu hermana es «ella»: <b>she’s</b>, no <b>he’s</b>.' }] },
        hermana: { t: 'Lovely! What’s her name?', es: '¡Qué linda! ¿Cómo se llama?', ops: [
          { t: 'Her name is Sofía.', es: 'Se llama Sofía.', a: 'edad' }, { t: 'His name is Max.', es: 'Se llama Max.', no: 'Max es el perro. Te preguntó por <b>ella</b>: <b>her name</b>.' }] },
        edad: { t: 'How old is she?', es: '¿Cuántos años tiene?', ops: [
          { t: 'She’s eighteen years old.', es: 'Tiene dieciocho años.', a: 'mascota' }, { t: 'She’s eighteen.', es: 'Tiene dieciocho.', a: 'mascota' },
          { t: 'She has eighteen.', es: 'Ella tiene dieciocho.', no: 'La edad va con <b>is</b>: <b>She’s eighteen</b>.' }] },
        mascota: { t: 'And who’s this? So cute!', es: '¿Y este quién es? ¡Qué ternura!', ops: [
          { t: 'This is Max, my dog!', es: '¡Este es Max, mi perro!', a: 'trae' }, { t: 'He’s my dog. His name is Max.', es: 'Es mi perro. Se llama Max.', a: 'trae' }] },
        trae: { t: 'I have a cat. Her name is Coco. Would you like to see her?', es: 'Yo tengo una gata. Se llama Coco. ¿Quieres verla?', ops: [
          { t: 'Yes, please! Where is she?', es: '¡Sí, por favor! ¿Dónde está?', a: 'finA' }, { t: 'Sorry, I’m busy now. See you tomorrow!', es: 'Perdón, ahora estoy ocupado. ¡Nos vemos mañana!', a: 'finB' }] },
        finA: { t: 'She’s on the books! Come, Coco!', es: '¡Está encima de los libros! ¡Ven, Coco!', fin: 'gata', cierre: '🐱 <b>Final con gata.</b> Conociste a toda la familia de Ruth, incluida Coco.' },
        finB: { t: 'See you tomorrow, dear. Say hi to your sister!', es: 'Nos vemos mañana, querido. ¡Saludos a tu hermana!', fin: 'manana', cierre: '👵 <b>Final de «nos vemos».</b> Presentaste a Sofía y a Max, y quedó pendiente la gata.' }
      } }
  ]
});

GUIA.modulos.push({
  id: 'm11', titulo: 'Cómo te sientes y qué te gusta', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2, 3], cierre: 'Ya reconoces cómo se siente alguien y cómo está el clima.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [4, 5, 6], cierre: 'Ya dices qué te gusta y qué no.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [7, 8], cierre: 'Tuviste una charla de verdad: clima, ánimo y gustos.' }],
  estampas: [
    { img: 'estampa-sol', n: 'El sol', t: 'It’s sunny today.', es: 'Hoy hace sol.' },
    { img: 'estampa-chocolate', n: 'El chocolate caliente', t: 'I like hot chocolate.', es: 'Me gusta el chocolate caliente.' },
    { img: 'estampa-maya', n: 'Maya', t: 'How are you feeling?', es: '¿Cómo te sientes?', voz: 2 }],
  teoria: {
    formas: [
      { f: 'I’m <b>+ cómo te sientes</b>', e: 'El cansancio, el hambre y la sed también van con <b>I’m</b>: en inglés uno «es» hambriento.', t: 'I’m tired.', es: 'Estoy cansado.' },
      { f: 'It’s <b>+ clima</b>', e: 'Para el clima siempre va <b>It’s</b>.', t: 'It’s sunny today.', es: 'Hoy hace sol.' },
      { f: 'I like <b>+ cosa</b>', e: 'Me gusta. Sin «me» ni «la»: <b>I like music</b>. Con el clima a veces se dice <b>the</b>: <b>the rain</b>.', t: 'I like music.', es: 'Me gusta la música.' },
      { f: 'I don’t like <b>+ cosa</b>', e: 'No me gusta. El «no» es <b>don’t</b>.', t: 'I don’t like the rain.', es: 'No me gusta la lluvia.' }],
    ojo: [
      '<b>I’m hungry</b> es «tengo hambre». Si dices <b>I’m angry</b>, estás bravo.',
      '<b>I like</b> es «me gusta» y <b>I’d like</b> es «quisiera».',
      '<b>I’m cold</b> es «tengo frío»; <b>It’s cold</b> es «hace frío».',
      'Cuando te dicen <b>How are you?</b> casi siempre esperan algo corto: <b>I’m fine, thank you</b>.'] },
  postales: [
    { img: 'postal-prospect', n: 'Domingo en Prospect Park', de: 'Maya', voz: 2,
      t: [{ t: 'Hi, I’m Maya! It’s sunny and hot today.', es: '¡Hola, soy Maya! Hoy hace sol y calor.' }, { t: 'I like this park on Sundays.', es: 'Me gusta este parque los domingos.' }, { t: 'We have sandwiches, fruit and cold water.', es: 'Tenemos sándwiches, fruta y agua fría.' }, { t: 'The dogs are happy, but my cat doesn’t like the park.', es: 'Los perros están felices, pero a mi gata no le gusta el parque.' }, { t: 'What do you like to do on Sundays?', es: '¿Qué te gusta hacer los domingos?' }],
      glos: [['Sundays', 'los domingos'], ['we have', 'tenemos'], ['sandwiches', 'sándwiches'], ['fruit', 'fruta'], ['doesn’t like', 'no le gusta'], ['but', 'pero'], ['are', 'están'], ['like to do', 'gustar hacer']],
      preg: [{ q: '¿Cómo está el clima?', ops: ['Con sol y calor', 'Con lluvia', 'Con nieve'] }, { q: '¿A quién no le gusta el parque?', ops: ['A la gata', 'A los perros', 'A Maya'] }] },
    { img: 'postal-jazz', n: 'Un club de jazz', de: 'Maya', voz: 2,
      t: [{ t: 'It’s raining, and I’m in a small jazz club.', es: 'Está lloviendo, y estoy en un club de jazz pequeño.' }, { t: 'I like the piano, and I love this music.', es: 'Me gusta el piano, y me encanta esta música.' }, { t: 'The place is warm, and the people are nice.', es: 'El lugar es acogedor, y la gente es amable.' }, { t: 'I was sad this morning. Now I’m happy!', es: 'Esta mañana estaba triste. ¡Ahora estoy feliz!' }, { t: 'Are you tired, or can you come?', es: '¿Estás cansado, o puedes venir?' }],
      glos: [['jazz club', 'club de jazz'], ['piano', 'piano'], ['I love', 'me encanta'], ['place', 'lugar'], ['warm', 'cálido, acogedor'], ['people', 'gente'], ['nice', 'amable'], ['I was', 'estaba'], ['now', 'ahora'], ['are', 'son, estás'], ['or', 'o']],
      preg: [{ q: '¿Cómo se siente Maya ahora?', ops: ['Feliz', 'Triste', 'Cansada'] }, { q: '¿Qué instrumento le gusta?', ops: ['El piano', 'La guitarra', 'El violín'] }] }],
  palabras: [
    { id: 'sunny', t: 'sunny', suena: 'SÁ-ni', es: 'soleado', img: '☀️' },
    { id: 'raining', t: 'raining', suena: 'RÉI-ning', es: 'lloviendo', img: '🌧️' },
    { id: 'cold', t: 'cold', suena: 'cóuld', es: 'frío', img: '🥶' },
    { id: 'windy', t: 'windy', suena: 'UÍN-di', es: 'con viento', img: '🌬️' },
    { id: 'howfeel', t: 'How are you feeling?', suena: 'jau ar iu FII-ling', es: '¿Cómo te sientes?', img: '💭' },
    { id: 'imtired', t: 'I’m tired.', suena: 'aim TÁI-erd', es: 'Estoy cansado.', img: '😮‍💨' },
    { id: 'likemusic', t: 'I like music.', suena: 'ai laik MIÚ-sik', es: 'Me gusta la música.', img: '🎵' },
    { id: 'dontlike', t: 'I don’t like the rain.', suena: 'ai dount laik de REIN', es: 'No me gusta la lluvia.', img: '🌂' }
  ],
  conocidas: ['hot', 'today', 'because', 'chocolate', 'love', 'weather', 'but', 'jazz', 'movies', 'books', 'dogs', 'cats', 'another'],   // salen en el paso 4
  bloques: [
    '<h2>Mira el clima</h2>',
    { tipo: 'escena', titulo: 'El mismo parque, cuatro días', img: 'e11', alt: 'Cuatro viñetas de Central Park: con sol, con lluvia, con nieve y con viento',
      puntos: [{ p: 'sunny', x: 29, y: 27, r: 38 }, { p: 'raining', x: 71, y: 27, r: 38 }, { p: 'cold', x: 29, y: 73, r: 38 }, { p: 'windy', x: 71, y: 73, r: 38 }],
      pedidos: [{ t: 'It’s sunny.', es: 'Hace sol.', p: 'sunny' }, { t: 'It’s raining.', es: 'Está lloviendo.', p: 'raining' }, { t: 'It’s very cold!', es: '¡Hace mucho frío!', p: 'cold' }, { t: 'It’s windy.', es: 'Hace viento.', p: 'windy' }] },

    '<h2>Frases para conversar</h2>',
    { tipo: 'frases', titulo: 'Ánimo y gustos', items: ['howfeel', 'imtired', 'likemusic', 'dontlike'] },

    '<h2>¿Cómo te sientes?</h2>',
    { tipo: 'tablero', titulo: 'Cómo te sientes', rondas: 8, min: 9, items: [
      { v: '😊', t: 'happy', es: 'feliz' }, { v: '😢', t: 'sad', es: 'triste' }, { v: '😴', t: 'sleepy', es: 'con sueño' }, { v: '🍽️', t: 'hungry', es: 'con hambre' }, { v: '🥤', t: 'thirsty', es: 'con sed' }, { v: '🤒', t: 'sick', es: 'enfermo, enferma' },
      { v: '😠', t: 'angry', es: 'bravo, brava' }, { v: '😨', t: 'scared', es: 'con miedo' }, { v: '🥱', t: 'bored', es: 'aburrido, aburrida' }, { v: '😰', t: 'nervous', es: 'nervioso, nerviosa' }, { v: '👌', t: 'fine', es: 'bien' }] },

    `<h2>Descubre el molde</h2>
<p>Oye estas cuatro. ¿Qué cambia cuando algo no te gusta?</p>
<p><span class="say id-grande">I like music.</span></p>
<p><span class="say id-grande">I like coffee.</span></p>
<p><span class="say id-grande">I don’t like the rain.</span></p>
<p><span class="say id-grande">I don’t like tea.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">I <b>like</b> / I <b>don’t like</b> + cosa</div>
<p>Igual que en <b>I don’t understand</b>: el «no» es <b>don’t</b> y va antes de la acción.</p>
</details>
<h3>Para conversar un poco más</h3>
<p><span class="say">hot</span> caliente, calor · <span class="say">weather</span> clima · <span class="say">because</span> porque · <span class="say">but</span> pero</p>
<p><span class="say">I love chocolate!</span> ¡me encanta el chocolate!</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Hambre o rabia?', rondas: 6,
      ayuda: '<p><b>Hungry</b> empieza con un soplo: «JÁN-gri». <b>Angry</b> empieza de una vez con la boca bien abierta: «ÁNG-gri».</p>',
      pares: [
        [{ t: 'hungry', es: 'con hambre', img: '🍽️' }, { t: 'angry', es: 'bravo', img: '😠' }],
        [{ t: 'sad', es: 'triste', img: '😢' }, { t: 'said', es: 'dijo', img: '💬' }],
        [{ t: 'hot', es: 'caliente', img: '🔥' }, { t: 'hat', es: 'sombrero', img: '👒' }]] },

    '<h2>Arma la frase</h2>',
    { tipo: 'arma', titulo: 'Ánimo, clima y gustos', items: [
      { es: '¿Cómo te sientes?', t: 'How are you feeling?', fichas: ['How', 'are', 'you', 'feeling'], extra: ['is'] },
      { es: 'Tengo hambre.', t: 'I’m hungry.', fichas: ['I’m', 'hungry'], extra: ['have'], pista: 'Casi. El hambre va con <b>I’m</b>, sin «have».' },
      { es: 'No me gusta la lluvia.', t: 'I don’t like the rain.', fichas: ['I', 'don’t', 'like', 'the', 'rain'], extra: ['no'], pista: 'Casi. El «no» es <b>don’t</b>.', alt: ['I don’t like rain.'] },
      { es: 'Hoy hace mucho frío.', t: 'It’s very cold today.', fichas: ['It’s', 'very', 'cold', 'today'], extra: ['I’m'], pista: 'Casi. Para el clima va <b>It’s</b>.', alt: ['Today it’s very cold.'] },
      { es: 'Me gusta el café, pero no me gusta el té.', t: 'I like coffee, but I don’t like tea.', fichas: ['I', 'like', 'coffee', 'but', 'I', 'don’t', 'like', 'tea'], extra: ['is'], alt: ['I like coffee, but don’t like tea.'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'How are you feeling?', es: '¿Cómo te sientes?' }, { t: 'I’m tired.', es: 'Estoy cansado.' },
      { t: 'It’s raining today.', es: 'Hoy está lloviendo.' }, { t: 'I don’t like the rain.', es: 'No me gusta la lluvia.' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'How are you feeling?', es: '¿Cómo te sientes?' }, { t: 'I like music.', es: 'Me gusta la música.' }, { t: 'I don’t like the rain.', es: 'No me gusta la lluvia.' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'Una banca en la lluvia', img: 'p11', alt: 'Maya, con sombrilla, en una banca de Central Park bajo la lluvia', personaje: { n: 'Maya', e: '☂️', voz: 2 }, vozYo: 0,
      meta: 'Empezó a llover y Maya te ofrece su sombrilla. Estás <b>cansado</b> y tienes <b>hambre</b>. Cuéntale qué te gusta. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Oh no, it’s raining! Come under my umbrella.', es: '¡Ay, no, está lloviendo! Ven bajo mi sombrilla.', ops: [
          { t: 'Thank you! I don’t like the rain.', es: '¡Gracias! No me gusta la lluvia.', a: 'animo' }, { t: 'Thank you! It’s very cold.', es: '¡Gracias! Hace mucho frío.', a: 'animo' },
          { t: 'It’s sunny today.', es: 'Hoy hace sol.', no: '¿Con esta lluvia? <b>Raining</b> es lloviendo.' }] },
        animo: { t: 'I’m Maya. You look tired! How are you feeling?', es: 'Soy Maya. ¡Te ves cansado! ¿Cómo te sientes?', ops: [
          { t: 'I’m Alex. I’m tired and hungry.', es: 'Soy Alex. Estoy cansado y tengo hambre.', a: 'hambre' }, { t: 'I’m Alex. I’m tired. And you?', es: 'Soy Alex. Estoy cansado. ¿Y tú?', a: 'ella' },
          { t: 'I’m tired and angry.', es: 'Estoy cansado y bravo.', no: '<b>Angry</b> es bravo. Con hambre es <b>hungry</b>.' }] },
        ella: { t: 'I’m happy! I love the rain. Are you hungry?', es: '¡Estoy feliz! Me encanta la lluvia. ¿Tienes hambre?', ops: [
          { t: 'Yes, I’m very hungry!', es: '¡Sí, tengo mucha hambre!', a: 'hambre' }] },
        hambre: { t: 'There’s a café next to the park. Do you like hot chocolate?', es: 'Hay un café al lado del parque. ¿Te gusta el chocolate caliente?', ops: [
          { t: 'Yes! I love chocolate.', es: '¡Sí! Me encanta el chocolate.', a: 'cafe' }, { t: 'No, I don’t like chocolate. I like tea.', es: 'No, no me gusta el chocolate. Me gusta el té.', a: 'te' }, { t: 'Yes, I’m a chocolate.', es: 'Sí, soy un chocolate.', no: 'Eso dice que el chocolate eres tú. Para gustos: <b>I like…</b>' }] },
        te: { t: 'Tea is great too! What music do you like?', es: '¡El té también es genial! ¿Qué música te gusta?', ops: [
          { t: 'I like jazz.', es: 'Me gusta el jazz.', a: 'jazz' }, { t: 'I don’t like music.', es: 'No me gusta la música.', a: 'sinm' }] },
        cafe: { t: 'Me too! And what music do you like?', es: '¡A mí también! ¿Y qué música te gusta?', ops: [
          { t: 'I like jazz.', es: 'Me gusta el jazz.', a: 'jazz' }, { t: 'I don’t like music.', es: 'No me gusta la música.', a: 'sinm' }] },
        sinm: { t: 'What? No music? So, what do you like?', es: '¿Qué? ¿Sin música? Entonces, ¿qué te gusta?', ops: [
          { t: 'I like movies and books.', es: 'Me gustan las películas y los libros.', a: 'finB' }, { t: 'I like dogs and cats!', es: '¡Me gustan los perros y los gatos!', a: 'finB' }] },
        jazz: { t: 'Really? There’s a concert tonight! Can you come?', es: '¿De verdad? ¡Hay un concierto esta noche! ¿Puedes venir?', ops: [
          { t: 'Yes, I can! What time?', es: '¡Sí puedo! ¿A qué hora?', a: 'finA' }, { t: 'Sorry, I’m very tired. Another day!', es: 'Perdón, estoy muy cansado. ¡Otro día!', a: 'finC' }] },
        finA: { t: 'At eight! First, the café. Let’s go!', es: '¡A las ocho! Primero, el café. ¡Vamos!', fin: 'jazz', cierre: '🎷 <b>Final con jazz.</b> De una lluvia salió un concierto y una amiga nueva.' },
        finB: { t: 'Me too! Look, it’s sunny now!', es: '¡A mí también! ¡Mira, ya salió el sol!', fin: 'sol', cierre: '☀️ <b>Final con sol.</b> No les gusta la misma música, pero la charla siguió.' },
        finC: { t: 'No problem. Take my umbrella! See you, Alex.', es: 'No hay problema. ¡Llévate mi sombrilla! Nos vemos, Alex.', fin: 'sombrilla', cierre: '☂️ <b>Final con sombrilla prestada.</b> Dijiste cómo te sentías y te entendieron.' }
      } }
  ]
});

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

GUIA.modulos.push({
  id: 'm13', titulo: '★ Prueba final: un día en la ciudad', mision: true,
  ratos: [
    { id: 'oir', n: 'Escuchar', min: 8, pasos: [0], cierre: 'Pasaste la parte de escuchar. Entiendes a la gente cuando te habla despacio y claro.' },
    { id: 'practicar', n: 'Leer y escribir', min: 10, pasos: [1, 2], cierre: 'Lees avisos, mensajes y postales, y llenas un formulario tú solo.' },
    { id: 'hablar', n: 'Hablar', min: 8, pasos: [3, 4], cierre: '¡Completaste el A0! Ya sabes lo del nivel Pre-A1: presentarte, pedir, preguntar, entender y contar tu día.' }],
  estampas: [
    { img: 'estampa-maleta', n: 'La maleta', t: 'Where is the airport?', es: '¿Dónde está el aeropuerto?' },
    { img: 'estampa-avion', n: 'El avión', t: 'Have a nice flight!', es: '¡Buen viaje!', voz: 0 },
    { img: 'estampa-medalla', n: 'La medalla', t: 'You did it!', es: '¡Lo lograste!', voz: 1 }],
  teoria: {
    formas: [
      { f: 'Para pedir', e: '<b>I’d like…</b> · <b>Can I have…?</b> · <b>How much is it?</b> · <b>I’ll take it!</b>', t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.' },
      { f: 'Para hablar de ti', e: '<b>I’m…</b> (quién eres, edad, cómo te sientes) · <b>I have…</b> (lo que tienes) · <b>I like…</b> (lo que te gusta)', t: 'I have two brothers.', es: 'Tengo dos hermanos.' },
      { f: 'Para preguntar', e: '<b>What</b> qué · <b>Where</b> dónde · <b>When</b> cuándo · <b>Who</b> quién · <b>How</b> cómo · <b>How much is…</b> cuánto cuesta', t: 'Where is the subway?', es: '¿Dónde está el metro?' },
      { f: 'in · on · at', e: '<b>in</b> May, <b>in</b> the morning · <b>on</b> Friday, <b>on</b> May tenth · <b>at</b> seven, <b>at</b> night', t: 'On Friday at seven.', es: 'El viernes a las siete.' },
      { f: 'Para salvarte', e: 'Si no entiendes, estas tres te sacan de apuros: <b>Sorry?</b> · <b>More slowly, please.</b> · <b>I don’t understand.</b>', t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?' }],
    ojo: [
      'La edad, el hambre y el cansancio van con <b>I’m</b>. Los hermanos y las mascotas van con <b>I have</b>.',
      'El color va antes de la cosa: <b>a blue hat</b>.',
      'La prueba se puede repetir las veces que quieras. Con 70 % pasas cada parte.'] },
  postales: [
    { img: 'postal-despegue', n: 'Nueva York desde el avión', de: 'todos', voz: 0,
      t: [{ t: 'Congratulations, my friend!', es: '¡Felicitaciones, amigo!' }, { t: 'You can say your name, your age and your address in English.', es: 'Puedes decir tu nombre, tu edad y tu dirección en inglés.' }, { t: 'You can buy a coffee, take the subway and make a plan.', es: 'Puedes comprar un café, tomar el metro y hacer un plan.' }, { t: 'Emma, Leo, Ruth and all your friends say hello.', es: 'Emma, Leo, Ruth y todos tus amigos te mandan saludos.' }, { t: 'New York is your city now!', es: '¡Nueva York ya es tu ciudad!' }],
      glos: [['congratulations', 'felicitaciones'], ['say', 'decir'], ['age', 'edad'], ['buy', 'comprar'], ['make a plan', 'hacer un plan'], ['all', 'todos'], ['now', 'ahora'], ['take', 'tomar']],
      preg: [{ q: '¿Qué dice que ya puedes hacer?', ops: ['Comprar, tomar el metro y hacer planes', 'Manejar un taxi', 'Trabajar en la radio'] }, { q: '¿Quiénes te mandan saludos?', ops: ['Todos tus amigos', 'Solo Emma', 'El piloto'] }] },
    { img: 'postal-amanecer', n: 'Próximo destino', de: 'todos', voz: 1,
      t: [{ t: 'It’s six in the morning, and the sky is orange and pink.', es: 'Son las seis de la mañana, y el cielo está naranja y rosado.' }, { t: 'You are tired, but you are very happy.', es: 'Estás cansado, pero muy feliz.' }, { t: 'You have a passport with many stamps.', es: 'Tienes un pasaporte con muchos sellos.' }, { t: 'The next trip is English A1.', es: 'El próximo viaje es inglés A1.' }, { t: 'See you there!', es: '¡Nos vemos allá!' }],
      glos: [['sky', 'cielo'], ['are', 'estás'], ['passport', 'pasaporte'], ['many', 'muchos'], ['stamps', 'sellos'], ['next', 'próximo'], ['trip', 'viaje'], ['you have', 'tienes']],
      preg: [{ q: '¿De qué color está el cielo?', ops: ['Naranja y rosado', 'Azul y blanco', 'Negro'] }, { q: '¿Cuál es el próximo viaje?', ops: ['Inglés A1', 'Japón', 'Colombia'] }] }],
  palabras: [],
  conocidas: ['English', 'you', 'can', 'tonight', 'now', 'again', 'India', 'Kim', 'that’s', 'window', 'aisle', 'stay'],
  bloques: [
    '<h2>Parte 1: escuchar</h2>',
    { tipo: 'prueba', titulo: 'Escuchar', instr: 'Son 12 preguntas con todo lo que has aprendido. Puedes oír cada una las veces que quieras. Pasas con el 70 %.',
      bien: '¡Pasaste la parte de escuchar!', puede: ['Entiendo precios, horas y números de teléfono', 'Entiendo indicaciones cortas para llegar', 'Entiendo cuando alguien se presenta o me invita'],
      items: [
        { k: 'oye', t: 'That’s fifteen dollars, please.', voz: 1, q: '¿Cuánto cuesta?', ops: ['15 dólares', '50 dólares', '5 dólares'] },
        { k: 'oye', t: 'Hi! My name is Maya, and I’m from India.', voz: 2, q: '¿Qué dice Maya?', ops: ['Su nombre y de dónde es', 'Su edad y su teléfono', 'Su dirección'] },
        { k: 'oye', t: 'My number is five, five, five, zero, one, eight, seven.', voz: 0, q: '¿Cuál es el teléfono?', ops: ['555-0187', '555-0178', '555-1087'] },
        { k: 'oye', t: 'Go straight and turn left. It’s next to the store.', voz: 0, q: '¿Por dónde es?', ops: ['Derecho y a la izquierda', 'Derecho y a la derecha', 'A la izquierda y derecho'] },
        { k: 'oye', t: 'The movie is at eight thirty on Friday.', voz: 1, q: '¿Cuándo es la película?', ops: ['Viernes, 8:30', 'Jueves, 8:30', 'Viernes, 8:13'] },
        { k: 'oye', t: 'My last name is Ruiz. R, U, I, Z.', voz: 0, q: '¿Qué está deletreando?', ops: ['Su apellido', 'Su calle', 'Su correo'] },
        { k: 'oye', t: 'Do you have this jacket in blue?', voz: 2, q: '¿Qué quiere?', ops: ['La chaqueta en azul', 'La chaqueta en otra talla', 'El precio de la chaqueta'] },
        { k: 'oye', t: 'I’m hungry and tired.', voz: 1, q: '¿Cómo se siente?', ops: ['Con hambre y cansado', 'Bravo y cansado', 'Con hambre y feliz'] },
        { k: 'oye', t: 'This is my sister. She’s eighteen.', voz: 0, q: '¿Quién es?', ops: ['Su hermana, de 18 años', 'Su hermana, de 80 años', 'Su mamá'] },
        { k: 'oye', t: 'Can you come to my party on Saturday?', voz: 2, q: '¿Qué te propone?', ops: ['Ir a su fiesta el sábado', 'Ir a cine el domingo', 'Ayudarle el sábado'] },
        { k: 'oye', t: 'I wake up at six, and I go to work by bike.', voz: 1, q: '¿Cómo va al trabajo?', ops: ['En bicicleta', 'En bus', 'A pie'] },
        { k: 'oye', t: 'It’s cold and windy today. Take a jacket!', voz: 2, q: '¿Qué te aconseja?', ops: ['Llevar chaqueta', 'Llevar sombrilla', 'Quedarte en casa'] }] },

    '<h2>Parte 2: leer</h2>',
    { tipo: 'prueba', titulo: 'Leer', instr: 'Lee cada texto con calma. Pasas con el 70 %.',
      bien: '¡Pasaste la parte de leer!', puede: ['Leo letreros y horarios', 'Entiendo un mensaje corto y una invitación', 'Entiendo un perfil sencillo'],
      items: [
        { k: 'lee', txt: '<h4>CITY CAFÉ</h4><p>Coffee $4 · Tea $3 · Cookie $2</p><p>Open every day, 7 a.m. – 6 p.m.</p>', q: '¿A qué hora cierra el café?', ops: ['A las 6 de la tarde', 'A las 7 de la mañana', 'A las 4'] },
        { k: 'lee', txt: '<h4>CITY CAFÉ</h4><p>Coffee $4 · Tea $3 · Cookie $2</p>', q: 'Pides un té y una galleta. ¿Cuánto pagas?', ops: ['5 dólares', '6 dólares', '7 dólares'] },
        { k: 'lee', txt: '<h4>LIBRARY</h4><p>CLOSED on Sunday</p><p>No food. No coffee. Thank you!</p>', q: '¿Qué día no abre la biblioteca?', ops: ['El domingo', 'El sábado', 'El lunes'] },
        { k: 'lee', txt: '<p><b>Leo:</b> Hey! Are you free tomorrow?</p><p><b>You:</b> Yes! What time?</p><p><b>Leo:</b> Dinner at seven. The restaurant is next to the subway.</p>', q: '¿Dónde queda el restaurante?', ops: ['Al lado del metro', 'Al lado del parque', 'En la casa de Leo'] },
        { k: 'lee', txt: '<h4>Happy birthday, Ruth!</h4><p>The party is on June 12 at 5:30 p.m.</p><p>Address: 18 Park Street</p>', q: '¿Cuándo es la fiesta?', ops: ['El 12 de junio', 'El 6 de diciembre', 'El 12 de julio'] },
        { k: 'lee', txt: '<h4>Sam</h4><p>Hi! I’m 35 and I’m from Harlem. I like basketball and music. I don’t like the rain.</p><p>I have a wife, a daughter and a dog.</p>', q: '¿Qué no le gusta a Sam?', ops: ['La lluvia', 'La música', 'Los perros'] },
        { k: 'lee', txt: '<h4>SALE!</h4><p>Jackets: <s>$90</s> $60</p><p>T-shirts: 2 for $20</p><p>Sizes S, M and L</p>', q: '¿Qué talla no hay?', ops: ['XL', 'S', 'L'] },
        { k: 'lee', txt: '<p>→ UPTOWN trains</p><p>← DOWNTOWN trains</p><p>↑ EXIT · RESTROOMS</p>', q: 'Buscas el baño. ¿Hacia dónde vas?', ops: ['Derecho', 'A la derecha', 'A la izquierda'] }] },

    '<h2>Parte 3: escribir</h2>',
    { tipo: 'prueba', titulo: 'Escribir', instr: 'Escríbelo en inglés. Mayúsculas, puntos y apóstrofos no cuentan. Pasas con el 70 %.',
      bien: '¡Pasaste la parte de escribir!', puede: ['Escribo frases cortas sobre mí', 'Pregunto lo básico: qué, dónde, cuánto, a qué hora'],
      items: [
        { k: 'escribe', es: 'Quisiera un café, por favor.', t: 'I’d like a coffee, please.', alt: ['a coffee please', 'can I have a coffee please', 'I’d like coffee please', 'I’d like one coffee please'] },
        { k: 'escribe', es: 'Soy de Colombia.', t: 'I’m from Colombia.' },
        { k: 'escribe', es: '¿Cuánto cuesta?', t: 'How much is it?', alt: ['how much is this', 'how much is that', 'how much does it cost', 'how much does this cost'] },
        { k: 'escribe', es: 'Tengo veinte años.', t: 'I’m twenty years old.', alt: ['I’m 20 years old', 'I’m twenty', 'I’m 20'] },
        { k: 'escribe', es: '¿Dónde está el metro?', t: 'Where is the subway?', alt: ['where is the subway station'] },
        { k: 'escribe', es: 'Tengo una hermana.', t: 'I have a sister.', alt: ['I have one sister', 'I have 1 sister'] },
        { k: 'dicta', es: '¿Puedes repetir eso, por favor?', t: 'Can you repeat that, please?', voz: 0 },
        { k: 'dicta', es: 'Nos vemos el sábado a las siete.', t: 'See you on Saturday at seven.', voz: 1, alt: ['see you on saturday at 7', 'see you on saturday at 7:00'] },
        { k: 'dicta', es: 'Me gusta la música, pero no me gusta la lluvia.', t: 'I like music, but I don’t like the rain.', voz: 2 }] },
    { tipo: 'formulario', titulo: 'La tarjeta de viaje', cabeza: 'Travel card', instr: 'Último formulario: llénalo con <b>los datos de la nota</b>.', cierre: '¡Tarjeta lista! Ya puedes ir a la puerta de embarque.',
      nota: '<h4>Tu viaje</h4><p>Alex Ruiz, 20 años, de Colombia.</p><p>Cumpleaños: 12 de octubre. Teléfono: 555-0123.</p><p>El vuelo sale el <b>domingo</b> a las <b>9:15 de la noche</b>.</p>',
      campos: [{ r: 'Last name', es: 'Apellido', v: 'Ruiz' }, { r: 'Age', es: 'Edad', v: '20', alt: ['twenty', '20 years old', 'twenty years old'] }, { r: 'Country of origin', es: 'País de origen', v: 'Colombia' }, { r: 'Birthday (month)', es: 'Cumpleaños (mes, en inglés)', v: 'October' }, { r: 'Flight day', es: 'Día del vuelo (en inglés)', v: 'Sunday' }, { r: 'Flight time', es: 'Hora del vuelo', v: '9:15', alt: ['nine fifteen', '21:15'] }] },

    '<h2>Parte 4: hablar</h2>',
    { tipo: 'habla', titulo: 'Cinco frases en voz alta', instr: 'Di las cinco como si hablaras con alguien. Aquí no hay nota: lo que cuenta es decirlas.', items: [
      { t: 'Hello! My name is Alex, and I’m from Colombia.', es: '¡Hola! Me llamo Alex y soy de Colombia.', alt: ['hello my name is alex and i’m from columbia'] }, { t: 'Excuse me, where is the subway?', es: 'Disculpa, ¿dónde está el metro?', alt: ['excuse me where’s the subway'] }, { t: 'I’d like a blue hat, please.', es: 'Quisiera un sombrero azul, por favor.' },
      { t: 'Are you free on Friday?', es: '¿Estás libre el viernes?' }, { t: 'I wake up at seven, and I go to work by bus.', es: 'Me despierto a las siete y voy al trabajo en bus.', alt: ['I wake up at 7 and I go to work by bus'] }] },

    '<h2>La última misión</h2>',
    { tipo: 'mision', titulo: 'En la puerta de embarque', img: 'p13', alt: 'Kim, agente de la aerolínea, en la puerta de embarque con un avión detrás', personaje: { n: 'Kim', e: '✈️', voz: 0 }, vozYo: 1,
      meta: 'Eres <b>Alex Ruiz</b>, de <b>Colombia</b>. Estás <b>cansado pero feliz</b>. Tu vuelo sale a las <b>9:15</b>. Es la charla más larga de todas. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Good evening! Welcome to gate twelve. Can I have your last name, please?', es: '¡Buenas noches! Bienvenido a la puerta doce. ¿Me das tu apellido, por favor?', ops: [
          { t: 'Good evening! It’s Ruiz. R, U, I, Z.', es: '¡Buenas noches! Es Ruiz. R, U, I, Z.', a: 'origen' }, { t: 'Hello! My last name is Ruiz.', es: '¡Hola! Mi apellido es Ruiz.', a: 'letras' },
          { t: 'It’s Alex.', es: 'Es Alex.', no: 'Ese es tu nombre. <b>Last name</b> es el apellido.' }] },
        letras: { t: 'How do you spell that?', es: '¿Cómo se deletrea eso?', ops: [
          { t: 'It’s R, U, I, Z.', es: 'Es R, U, I, Z.', a: 'origen' }, { t: 'It’s R, U, E, Z.', es: 'Es R, U, E, Z.', no: 'Dijiste <b>E</b>. La <b>I</b> suena «ai».' }] },
        origen: { t: 'Thank you, Alex. Where are you from?', es: 'Gracias, Alex. ¿De dónde eres?', ops: [
          { t: 'I’m from Colombia.', es: 'Soy de Colombia.', a: 'gusto' }, { t: 'I’m Colombian.', es: 'Soy colombiano/a.', a: 'gusto' }] },
        gusto: { t: 'Colombia! I love Colombian coffee. Do you like New York?', es: '¡Colombia! Me encanta el café colombiano. ¿Te gusta Nueva York?', ops: [
          { t: 'Yes, I love it! I have many friends here.', es: '¡Sí, me encanta! Tengo muchos amigos aquí.', a: 'amigos' }, { t: 'Yes, but I don’t like the rain.', es: 'Sí, pero no me gusta la lluvia.', a: 'lluvia' },
          { t: 'Yes, I’d like New York, please.', es: 'Sí, quisiera Nueva York, por favor.', no: '<b>I’d like</b> es para pedir algo. Para gustos: <b>I like</b> o <b>I love</b>.' }] },
        lluvia: { t: 'I like the sun too! And who’s in this photo on your phone?', es: '¡A mí también me gusta más el sol! ¿Y quién está en esa foto de tu teléfono?', ops: [
          { t: 'This is Emma, and this is Leo. They are my friends.', es: 'Esta es Emma, y este es Leo. Son mis amigos.', a: 'hora' }, { t: 'This is my family in New York!', es: '¡Esta es mi familia en Nueva York!', a: 'hora' }] },
        amigos: { t: 'Nice! Who’s in this photo on your phone?', es: '¡Qué bien! ¿Quién está en esa foto de tu teléfono?', ops: [
          { t: 'This is Emma, and this is Leo. They are my friends.', es: 'Esta es Emma, y este es Leo. Son mis amigos.', a: 'hora' }, { t: 'This is my family in New York!', es: '¡Esta es mi familia en Nueva York!', a: 'hora' }] },
        hora: { t: 'Great photo! What time is your flight?', es: '¡Qué linda foto! ¿A qué hora es tu vuelo?', ops: [
          { t: 'It’s at nine fifteen.', es: 'Es a las nueve y quince.', a: 'problema' }, { t: 'It’s at nine fifty.', es: 'Es a las nueve y cincuenta.', no: 'Es a las 9:<b>15</b>: <b>fifteen</b>, con la fuerza al final.' }, { t: 'Sorry? Can you repeat that, please?', es: '¿Cómo? ¿Puedes repetir eso, por favor?', a: 'hora2' }] },
        hora2: { t: 'Your flight. What time?', es: 'Tu vuelo. ¿A qué hora?', ops: [
          { t: 'At nine fifteen.', es: 'A las nueve y quince.', a: 'problema' }] },
        problema: { t: 'OK. There’s a small problem: the flight is now at ten thirty, because of the snow.', es: 'Bueno. Hay un problemita: el vuelo ahora es a las diez y media, por la nieve.', ops: [
          { t: 'At ten thirty? OK. Where is the café?', es: '¿A las diez y media? Bueno. ¿Dónde está el café?', a: 'cafe' }, { t: 'I don’t understand. More slowly, please.', es: 'No entiendo. Más despacio, por favor.', a: 'lento' }, { t: 'Oh no! I’m very tired.', es: '¡Ay, no! Estoy muy cansado.', a: 'animo' }] },
        lento: { t: 'Snow. New time: ten… thirty.', es: 'Nieve. Hora nueva: diez… y media.', ops: [
          { t: 'Oh, ten thirty! Thank you. Where is the café?', es: '¡Ah, diez y media! Gracias. ¿Dónde está el café?', a: 'cafe' }, { t: 'Ten thirty. OK! I’m tired, but I’m happy.', es: 'Diez y media. ¡Bueno! Estoy cansado, pero feliz.', a: 'animo' }] },
        animo: { t: 'I understand. Would you like a hot chocolate?', es: 'Te entiendo. ¿Quieres un chocolate caliente?', ops: [
          { t: 'Yes, please! How much is it?', es: '¡Sí, por favor! ¿Cuánto cuesta?', a: 'gratis' }, { t: 'No, thank you. Where is the café?', es: 'No, gracias. ¿Dónde está el café?', a: 'cafe' }] },
        gratis: { t: 'For you, it’s free! Here you go.', es: '¡Para ti es gratis! Aquí tienes.', ops: [
          { t: 'Thank you, Kim! You are very nice.', es: '¡Gracias, Kim! Eres muy amable.', a: 'puesto' }] },
        cafe: { t: 'Go straight and turn right. It’s next to the bookstore.', es: 'Sigue derecho y voltea a la derecha. Queda al lado de la librería.', ops: [
          { t: 'Straight and right. Thank you!', es: 'Derecho y a la derecha. ¡Gracias!', a: 'puesto' }, { t: 'Straight and left. Thank you!', es: 'Derecho y a la izquierda. ¡Gracias!', no: 'Dijo <b>right</b>: derecha.' }] },
        puesto: { t: 'One more question: window or aisle?', es: 'Una pregunta más: ¿ventana o pasillo?', ops: [
          { t: 'Window, please! I’d like to see the city.', es: '¡Ventana, por favor! Quisiera ver la ciudad.', a: 'finA' }, { t: 'Aisle, please. I’d like to sleep.', es: 'Pasillo, por favor. Quisiera dormir.', a: 'finB' }, { t: 'Can I stay in New York?', es: '¿Me puedo quedar en Nueva York?', a: 'finC' }] },
        finA: { t: 'Seat 12A. Your English is great, Alex! Have a nice flight!', es: 'Silla 12A. ¡Tu inglés es genial, Alex! ¡Buen viaje!', fin: 'ventana', cierre: '🌃 <b>Final con ventana.</b> Te vas viendo las luces de una ciudad que ya entiendes. <b>¡Terminaste el A0!</b>' },
        finB: { t: 'Seat 12C. Good night, and have a nice flight!', es: 'Silla 12C. ¡Buenas noches y buen viaje!', fin: 'pasillo', cierre: '😴 <b>Final de descanso.</b> Te lo ganaste: fueron trece escalas. <b>¡Terminaste el A0!</b>' },
        finC: { t: 'Ha ha! Come back for A1, Alex. We’ll be here!', es: '¡Ja, ja! Vuelve para el A1, Alex. ¡Aquí te esperamos!', fin: 'vuelve', cierre: '🗽 <b>Final de «ya vuelvo».</b> Nueva York te espera en el A1. <b>¡Terminaste el A0!</b>' }
      } }
  ]
});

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

/* Las guías: cada una junta varios temas de un mismo lugar y termina con su jefe. El orden de los temas es el orden en que se aprende.
   art: imagen de la cabecera de cada tema · que: lo que se logra. jefe.preg: k 'oye' (se escucha t), 'lee' (txt o solo la pregunta) o 'escribe' (es → t).
   En ops la correcta va de primera y la app las baraja; por: la explicación; m: el tema que se repasa si se falla. */
GUIA.guias = [
  { id: 'g1', t: 'Llegar y conocer gente', lugar: 'El café de Emma', img: 'barista', d: 'Saludar, presentarte, pedir un café y saber qué hacer cuando no entiendes.',
    temas: [
      { m: 's01', art: 'barista', que: 'Saludar a cualquier hora, preguntar cómo están y despedirte.' }, { m: 'm02', art: 'leo', que: 'Decir tu nombre, de dónde eres y qué haces.' },
      { m: 's02', art: 'p05', que: 'Hablar de otras personas, preguntar y decir que no.' }, { m: 'm01', art: 'barista', que: 'Pedir algo, preguntar cuánto cuesta y dar las gracias.' },
      { m: 'm03', art: 'tendera', que: 'Preguntar qué es algo y pedir que te repitan.' }, { m: 'm04', art: 'p04', que: 'Decir tu edad y tu teléfono, y reconocer los números hasta el 20.' }],
    preg: [
      { m: 's01', k: 'oye', t: 'Good evening! How are you?', voz: 2, q: '¿Qué está haciendo?', ops: ['Saludando al llegar, de noche', 'Despidiéndose, de noche', 'Saludando por la mañana'], por: '<b>Good evening</b> es para saludar cuando ya cayó el sol. Para despedirse de noche se dice <b>Good night</b>, y por la mañana, <b>Good morning</b>.' },
      { m: 's01', k: 'lee', q: 'Te preguntan «How are you?». ¿Qué contestas?', t: 'I’m fine, thank you. And you?', ops: ['I’m fine, thank you. And you?', 'I’m Alex. And you?', 'Good night! See you later!'], por: '<b>How are you?</b> pregunta cómo estás. <b>I’m Alex</b> contesta otra pregunta: <b>What’s your name?</b>' },
      { m: 's01', k: 'escribe', es: '¿Cómo estás?', t: 'How are you?', alt: ['how are you doing', 'how are you today'], por: 'Son tres palabras: <b>How</b> (cómo), <b>are</b> (estás) y <b>you</b> (tú).' },
      { m: 'm02', k: 'oye', t: 'Hi! My name is Leo, and I’m from New York.', voz: 1, q: '¿Qué te dijo Leo?', ops: ['Su nombre y de dónde es', 'Su nombre y su edad', 'De dónde es y qué hace'], por: '<b>My name is…</b> da el nombre y <b>I’m from…</b> dice de dónde es. No dijo su edad ni a qué se dedica.' },
      { m: 'm02', k: 'lee', q: '¿Cómo dices «Soy estudiante»?', t: 'I’m a student.', ops: ['I’m a student.', 'I’m student.', 'My student.'], por: 'Antes de lo que haces va <b>a</b>: <b>I’m a student</b>. En español no se dice «soy un estudiante», y por eso se olvida.' },
      { m: 'm02', k: 'escribe', es: 'Soy de Colombia.', t: 'I’m from Colombia.', por: 'El lugar de donde eres va con <b>from</b>: <b>I’m from</b> y el lugar. <b>Colombia</b> lleva dos «o».' },
      { m: 's02', k: 'oye', t: 'She’s my friend. She’s from Chicago.', voz: 1, q: '¿De quién habla?', ops: ['De una amiga', 'De un amigo', 'De sus amigos'], por: '<b>She’s</b> es «ella es». Para un amigo diría <b>He’s</b>, y para varios, <b>They’re</b>.' },
      { m: 's02', k: 'lee', q: 'Hablas de Sam. ¿Cómo dices «Es de Colombia»?', t: 'He’s from Colombia.', ops: ['He’s from Colombia.', 'Is from Colombia.', 'She’s from Colombia.'], por: 'En inglés siempre hay que decir de quién hablas. Sam es él: <b>He’s</b>. <b>Is from Colombia</b> queda sin persona.' },
      { m: 's02', k: 'lee', q: '¿Cuál es una pregunta?', t: 'Are you a teacher?', ops: ['Are you a teacher?', 'You are a teacher.', 'You’re not a teacher.'], por: 'Para preguntar, <b>are</b> pasa adelante: <b>You are</b> se voltea en <b>Are you…?</b>' },
      { m: 'm01', k: 'oye', t: 'I’d like a tea with milk, please.', voz: 0, q: '¿Qué está pidiendo?', ops: ['Un té con leche', 'Un café con leche', 'Un té y un agua'], por: '<b>Tea</b> es té y <b>with milk</b> es con leche. El café es <b>coffee</b> y el agua es <b>water</b>.' },
      { m: 'm01', k: 'lee', q: 'Quieres pedir una galleta. ¿Qué dices?', t: 'I’d like a cookie, please.', ops: ['I’d like a cookie, please.', 'I like a cookie, please.', 'How much is a cookie, thank you.'], por: '<b>I’d like</b> es «quisiera», para pedir. <b>I like</b> es «me gusta»: esa <b>d</b> cambia todo.' },
      { m: 'm01', k: 'escribe', es: '¿Cuánto cuesta?', t: 'How much is it?', alt: ['how much is this', 'how much is that', 'how much does it cost', 'how much does this cost'], por: '<b>How much</b> es «cuánto» y en la pregunta <b>is</b> va antes de <b>it</b>.' },
      { m: 'm03', k: 'oye', t: 'Sorry? Can you repeat that, please?', voz: 2, q: '¿Qué te pide?', ops: ['Que repitas', 'Que te vayas', 'Que le prestes el teléfono'], por: '<b>Repeat</b> es «repetir». <b>Sorry?</b> en pregunta es «¿cómo?», cuando alguien no oyó.' },
      { m: 'm03', k: 'lee', q: '¿Cuál está bien escrita?', t: 'It’s an umbrella.', ops: ['It’s an umbrella.', 'It’s a umbrella.', 'I’m an umbrella.'], por: '<b>Umbrella</b> empieza con sonido de vocal, así que lleva <b>an</b>. Y para las cosas se usa <b>It’s</b>: <b>I’m</b> es «yo soy».' },
      { m: 'm03', k: 'escribe', es: 'No entiendo.', t: 'I don’t understand.', por: 'Aquí el «no» se dice <b>don’t</b> y va antes de la acción: <b>I don’t understand</b>.' },
      { m: 'm04', k: 'oye', t: 'My number is five, five, five, zero, one, two, nine.', voz: 1, q: '¿Cuál es el teléfono?', ops: ['555-0129', '555-0192', '555-1029'], por: '<b>zero, one, two, nine</b>: 0, 1, 2, 9. Los teléfonos se dicen número por número.' },
      { m: 'm04', k: 'lee', q: '¿Cómo dices «Tengo veinte años»?', t: 'I’m twenty years old.', ops: ['I’m twenty years old.', 'I have twenty years.', 'My twenty years old.'], por: 'La edad en inglés va con «ser»: <b>I’m twenty</b>. <b>I have twenty years</b> es traducir palabra por palabra, y allá no se entiende.' },
      { m: 'm04', k: 'oye', t: 'How old are you?', voz: 0, q: '¿Qué te pregunta?', ops: ['Tu edad', 'Cómo estás', 'Tu teléfono'], por: '<b>How old</b> pregunta la edad. <b>How are you?</b> pregunta cómo estás: solo cambia <b>old</b>.' }] },

  { id: 'g2', t: 'Moverte por la ciudad', lugar: 'La estación del metro', img: 'p06', d: 'Dar tus datos, encontrar una calle, tomar el metro y comprar ropa.',
    temas: [
      { m: 'm05', art: 'p05', que: 'Deletrear tu apellido, dar tu dirección y llenar un formulario.' }, { m: 'm06', art: 'p06', que: 'Preguntar dónde queda algo, seguir indicaciones y leer letreros.' }, { m: 'm07', art: 'p07', que: 'Preguntar precios, pedir otro color o talla y comprar.' }],
    preg: [
      { m: 'm05', k: 'oye', t: 'It’s G, R, A, C, E.', voz: 0, q: '¿Qué deletreó?', ops: ['GRACE', 'JRACE', 'GRECE'], por: 'La <b>G</b> suena «yi» y la <b>J</b>, «yei». La <b>A</b> suena «ei» y la <b>E</b>, «i».' },
      { m: 'm05', k: 'oye', t: 'What’s your address?', voz: 2, q: '¿Qué te pide?', ops: ['Tu dirección', 'Tu apellido', 'Tu correo'], por: '<b>Address</b> es la dirección de tu casa. El apellido es <b>last name</b> y el correo es <b>email</b>.' },
      { m: 'm05', k: 'lee', txt: '<h4>Library card</h4><p>First name: Alex</p><p>Last name: Ruiz</p><p>City: New York</p>', q: '¿Cuál es el apellido?', ops: ['Ruiz', 'Alex', 'New York'], por: '<b>Last name</b> es el apellido. <b>First name</b> es el nombre y <b>city</b> es la ciudad.' },
      { m: 'm05', k: 'lee', q: 'No sabes cómo se escribe un nombre. ¿Qué preguntas?', t: 'How do you spell that?', ops: ['How do you spell that?', 'How much is that?', 'What’s your address?'], por: '<b>Spell</b> es «deletrear». <b>How much</b> pregunta un precio, y <b>address</b> es la dirección.' },
      { m: 'm05', k: 'escribe', es: 'Mi dirección es Park Street número 20.', t: 'My address is 20 Park Street.', alt: ['my address is twenty park street'], por: 'En las direcciones el número va primero: <b>20 Park Street</b>. Y <b>address</b> lleva doble «d» y doble «s».' },
      { m: 'm06', k: 'oye', t: 'Go straight and turn right. It’s next to the park.', voz: 1, q: '¿Por dónde es?', ops: ['Derecho y a la derecha', 'Derecho y a la izquierda', 'A la derecha y derecho'], por: '<b>Go straight</b> es seguir derecho y <b>turn right</b> es voltear a la derecha. La izquierda es <b>left</b>.' },
      { m: 'm06', k: 'oye', t: 'It’s on the left, next to the store.', voz: 0, q: '¿Dónde queda?', ops: ['A la izquierda, al lado de la tienda', 'A la derecha, al lado de la tienda', 'A la izquierda, al lado del parque'], por: '<b>On the left</b> es a la izquierda y <b>next to the store</b>, al lado de la tienda.' },
      { m: 'm06', k: 'lee', txt: '<h4>EXIT</h4>', q: 'Ves este letrero en el metro. ¿Qué indica?', ops: ['La salida', 'La entrada', 'El baño'], por: '<b>Exit</b> es salida, aunque se parezca a «éxito». El baño es <b>restroom</b>.' },
      { m: 'm06', k: 'lee', q: '¿Cómo preguntas por el metro?', t: 'Where is the subway?', ops: ['Where is the subway?', 'What is the subway?', 'Where the subway is?'], por: '<b>Where</b> es «dónde»; <b>what</b> es «qué». Y en la pregunta, <b>is</b> va antes de <b>the subway</b>.' },
      { m: 'm06', k: 'escribe', es: 'Sigue derecho.', t: 'Go straight.', por: '<b>Straight</b> es difícil de escribir: s-t-r-a-i-g-h-t. La «gh» no suena.' },
      { m: 'm07', k: 'oye', t: 'It’s thirty dollars.', voz: 1, q: '¿Cuánto cuesta?', ops: ['30 dólares', '13 dólares', '3 dólares'], por: '<b>Thirty</b> lleva la fuerza al comienzo: es 30. <b>Thirteen</b>, con la fuerza al final, es 13.' },
      { m: 'm07', k: 'oye', t: 'Do you have it in blue?', voz: 2, q: '¿Qué quiere saber?', ops: ['Si la tienen en azul', 'Si la tienen en otra talla', 'Cuánto cuesta la azul'], por: '<b>In blue</b> es «en azul». Para el precio diría <b>How much</b>.' },
      { m: 'm07', k: 'lee', q: '¿Cómo dices «un sombrero azul»?', t: 'a blue hat', ops: ['a blue hat', 'a hat blue', 'blue a hat'], por: 'En inglés el color va antes de la cosa: <b>a blue hat</b>.' },
      { m: 'm07', k: 'lee', q: 'Te gustó la chaqueta y la vas a comprar. ¿Qué dices?', t: 'I’ll take it!', ops: ['I’ll take it!', 'I’m a medium.', 'How much is it?'], por: '<b>I’ll take it</b> es «me lo llevo». <b>I’m a medium</b> dice tu talla.' },
      { m: 'm07', k: 'escribe', es: '¿Cuánto cuesta esta chaqueta?', t: 'How much is this jacket?', alt: ['how much does this jacket cost'], por: '<b>How much is</b> y luego la cosa: <b>this jacket</b>.' }] },

  { id: 'g3', t: 'Hacer planes', lugar: 'La fiesta en la azotea', img: 'leo', d: 'La hora, los días, las invitaciones y tu familia.',
    temas: [
      { m: 'm08', art: 'leo', que: 'Decir la hora, los días y cuadrar un plan.' }, { m: 'm09', art: 'barista', que: 'Decir fechas, invitar y contestar una invitación.' }, { m: 'm10', art: 'tendera', que: 'Presentar a tu familia y decir a quién tienes.' }],
    preg: [
      { m: 'm08', k: 'oye', t: 'It’s seven thirty.', voz: 0, q: '¿Qué hora es?', ops: ['7:30', '7:13', '6:30'], por: 'Se dicen la hora y los minutos en orden: <b>seven thirty</b>, 7:30.' },
      { m: 'm08', k: 'oye', t: 'Are you free on Friday?', voz: 1, q: '¿Qué te pregunta?', ops: ['Si estás libre el viernes', 'Si es gratis el viernes', 'Qué día es hoy'], por: '<b>Free</b> también es «gratis», pero con <b>are you</b> habla de ti: si estás libre. <b>Friday</b> es viernes.' },
      { m: 'm08', k: 'lee', q: '¿Cómo dices «el viernes a las siete»?', t: 'On Friday at seven.', ops: ['On Friday at seven.', 'In Friday at seven.', 'At Friday on seven.'], por: 'Los días van con <b>on</b> y las horas, con <b>at</b>: <b>on Friday at seven</b>.' },
      { m: 'm08', k: 'lee', txt: '<h4>MOVIE NIGHT</h4><p>Saturday · 8:15 p.m.</p>', q: '¿Cuándo es la película?', ops: ['El sábado por la noche', 'El domingo por la noche', 'El sábado por la mañana'], por: '<b>Saturday</b> es sábado, <b>Sunday</b> es domingo, y <b>p.m.</b> es después del mediodía.' },
      { m: 'm08', k: 'escribe', es: '¿Qué hora es?', t: 'What time is it?', por: 'Se pregunta «qué tiempo es»: <b>What time is it?</b>, con <b>is</b> antes de <b>it</b>.' },
      { m: 'm09', k: 'oye', t: 'Can you come to my party?', voz: 0, q: '¿Qué te está diciendo?', ops: ['Te invita a su fiesta', 'Te pregunta si te gustó la fiesta', 'Te cuenta que va a una fiesta'], por: '<b>Can you come…?</b> es «¿puedes venir…?»: una invitación.' },
      { m: 'm09', k: 'oye', t: 'My birthday is in May.', voz: 2, q: '¿Cuándo cumple años?', ops: ['En mayo', 'En marzo', 'En julio'], por: '<b>May</b> es mayo. Marzo es <b>March</b> y julio es <b>July</b>.' },
      { m: 'm09', k: 'lee', q: '¿Qué le dices a alguien que cumple años?', t: 'Happy birthday!', ops: ['Happy birthday!', 'Good birthday!', 'Birthday you!'], por: 'La frase fija es <b>Happy birthday!</b>, con <b>happy</b> (feliz).' },
      { m: 'm09', k: 'lee', q: '¿Cuál está bien?', t: 'My birthday is in May.', ops: ['My birthday is in May.', 'My birthday is on May.', 'My birthday is at May.'], por: 'Los meses solos van con <b>in</b>: <b>in May</b>. Los días van con <b>on</b> y las horas, con <b>at</b>.' },
      { m: 'm09', k: 'escribe', es: '¿Cuándo es tu cumpleaños?', t: 'When is your birthday?', por: '<b>When</b> es «cuándo» y <b>your</b> es «tu». <b>Birthday</b> lleva «th» en la mitad.' },
      { m: 'm10', k: 'oye', t: 'She’s my sister.', voz: 1, q: '¿Quién es?', ops: ['Su hermana', 'Su hermano', 'Su mamá'], por: '<b>Sister</b> es hermana y <b>brother</b> es hermano. Mamá es <b>mother</b> o <b>mom</b>.' },
      { m: 'm10', k: 'oye', t: 'I have two brothers.', voz: 0, q: '¿Qué te contó?', ops: ['Que tiene dos hermanos', 'Que tiene dos hijos', 'Que tiene dos hermanas'], por: '<b>Brothers</b> son hermanos. Hermanas es <b>sisters</b>.' },
      { m: 'm10', k: 'lee', q: '¿Cómo dices «Tengo dos hermanos»?', t: 'I have two brothers.', ops: ['I have two brothers.', 'I’m two brothers.', 'I have two brother.'], por: 'Lo que tienes va con <b>I have</b>. Y si son dos, <b>brothers</b> lleva «s».' },
      { m: 'm10', k: 'lee', q: 'Muestras una foto de tu familia. ¿Qué dices?', t: 'This is my family.', ops: ['This is my family.', 'This is family my.', 'Who’s this family?'], por: '<b>My</b> va antes: <b>my family</b>. <b>Who’s this?</b> es para preguntar quién es alguien.' },
      { m: 'm10', k: 'escribe', es: 'Ella es mi hermana.', t: 'She’s my sister.', alt: ['this is my sister'], por: '<b>She’s</b> es «ella es» y <b>my sister</b>, «mi hermana».' }] },

  { id: 'g4', t: 'Tu día a día', lugar: 'El parque', img: 'p11', d: 'Cómo te sientes, qué te gusta, el clima y tu rutina.',
    temas: [
      { m: 'm11', art: 'p11', que: 'Decir cómo te sientes, qué te gusta y cómo está el clima.' }, { m: 'm12', art: 'p12', que: 'Contar lo que haces en un día, con sus horas.' }, { m: 'm13', art: 'p13', que: 'Usar todo lo anterior: escuchar, leer, escribir y hablar.' }],
    preg: [
      { m: 'm11', k: 'oye', t: 'It’s cold and windy today.', voz: 0, q: '¿Cómo está el clima?', ops: ['Con frío y viento', 'Con frío y lluvia', 'Con calor y viento'], por: '<b>Cold</b> es frío y <b>windy</b>, con viento. Si lloviera, diría <b>raining</b>.' },
      { m: 'm11', k: 'oye', t: 'I’m tired.', voz: 1, q: '¿Cómo se siente?', ops: ['Con cansancio', 'Con hambre', 'Con frío'], por: '<b>Tired</b> es cansado. Con hambre es <b>hungry</b>.' },
      { m: 'm11', k: 'lee', q: '¿Cómo dices «No me gusta la lluvia»?', t: 'I don’t like the rain.', ops: ['I don’t like the rain.', 'I no like the rain.', 'I’m not like the rain.'], por: 'Con las acciones, el «no» es <b>don’t</b>: <b>I don’t like</b>. <b>I’m not</b> es para «no soy» o «no estoy».' },
      { m: 'm11', k: 'lee', q: '«I like music.» ¿Qué significa?', t: 'I like music.', ops: ['Me gusta la música', 'Quisiera música', 'Soy músico'], por: '<b>I like</b> es «me gusta». «Quisiera» lleva la «d»: <b>I’d like</b>.' },
      { m: 'm11', k: 'escribe', es: 'Me gusta la música.', t: 'I like music.', alt: ['I love music', 'I like the music'], por: 'En inglés, las cosas en general van sin <b>the</b>: <b>I like music</b>.' },
      { m: 'm12', k: 'oye', t: 'I wake up at seven.', voz: 2, q: '¿Qué hace a las siete?', ops: ['Se despierta', 'Se acuesta', 'Desayuna'], por: '<b>Wake up</b> es despertarse. Acostarse es <b>go to bed</b> y desayunar, <b>eat breakfast</b>.' },
      { m: 'm12', k: 'oye', t: 'I go to work by bus.', voz: 1, q: '¿Qué te contó?', ops: ['Que va al trabajo en bus', 'Que trabaja en un bus', 'Que va al trabajo en metro'], por: '<b>By bus</b> es «en bus», la manera de ir. El metro es <b>subway</b>.' },
      { m: 'm12', k: 'lee', q: '¿Cómo dices «Estudio de noche»?', t: 'I study at night.', ops: ['I study at night.', 'I study in night.', 'I study on night.'], por: '<b>At night</b> es una frase fija. En cambio: <b>in the morning</b>, <b>in the afternoon</b>.' },
      { m: 'm12', k: 'lee', txt: '<h4>Ben’s day</h4><p>I wake up at five. I eat breakfast at six. I go to work by bike.</p>', q: '¿Qué hace Ben a las seis?', ops: ['Desayuna', 'Se despierta', 'Se va al trabajo'], por: '<b>I eat breakfast at six</b>: desayuna a las seis. A las cinco se despierta.' },
      { m: 'm12', k: 'escribe', es: 'Me acuesto a las once.', t: 'I go to bed at eleven.', alt: ['I go to bed at 11'], por: 'Acostarse es <b>go to bed</b>, «ir a la cama», y la hora va con <b>at</b>.' },
      { m: 'm13', k: 'oye', t: 'Where is the airport?', voz: 0, q: '¿Qué pregunta?', ops: ['Dónde está el aeropuerto', 'Cuándo sale el avión', 'Cuánto cuesta el vuelo'], por: '<b>Where</b> pregunta el lugar y <b>airport</b> es aeropuerto. «Cuándo» sería <b>when</b>.' },
      { m: 'm13', k: 'lee', q: '¿Con qué palabra preguntas «quién»?', ops: ['Who', 'How', 'When'], por: '<b>Who</b> es quién, <b>how</b> es cómo y <b>when</b> es cuándo.' },
      { m: 'm13', k: 'lee', txt: '<h4>CITY CAFÉ</h4><p>Open every day, 7 a.m. to 6 p.m.</p>', q: '¿A qué hora cierra?', ops: ['A las 6 de la tarde', 'A las 7 de la mañana', 'A las 6 de la mañana'], por: 'Está abierto de 7 <b>a.m.</b> a 6 <b>p.m.</b>, es decir, hasta las 6 de la tarde.' },
      { m: 'm13', k: 'oye', t: 'Can I have your last name, please?', voz: 2, q: '¿Qué te piden?', ops: ['Tu apellido', 'Tu nombre', 'Tu pasaporte'], por: '<b>Last name</b> es el apellido. El nombre es <b>first name</b>.' },
      { m: 'm13', k: 'escribe', es: 'Tengo una hermana.', t: 'I have a sister.', alt: ['I have one sister', 'I have 1 sister'], por: 'Lo que tienes va con <b>I have</b>, y «una hermana» es <b>a sister</b>.' }] }
];
/* lo que sigue después: solo se anuncia */
GUIA.vienen = [['Londres', 'Tu casa y tu barrio'], ['San Francisco', 'Lo que haces ahora y lo que sabes hacer'], ['Toronto', 'Comer afuera y hacer mercado'], ['Dublín', 'Contar lo que ya pasó'], ['Sídney', 'Planes y viajes']];
(() => { const orden = GUIA.guias.flatMap(g => g.temas.map(t => t.m)); GUIA.modulos.sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id)); GUIA.modulos.find(m => m.id === 'm13').titulo = 'Un día en la ciudad'; })();

window.GUIA_IMG={"barista": "img/en/barista.jpg", "cafe": "img/en/cafe.jpg", "cara-ben": "img/en/cara-ben.webp", "cara-grace": "img/en/cara-grace.webp", "cara-nina": "img/en/cara-nina.webp", "cara-sam": "img/en/cara-sam.webp", "cielo-atardecer": "img/en/cielo-atardecer.webp", "cielo-manana": "img/en/cielo-manana.webp", "cielo-noche": "img/en/cielo-noche.webp", "cielo-tarde": "img/en/cielo-tarde.webp", "e04": "img/en/e04.webp", "e05": "img/en/e05.webp", "e06": "img/en/e06.webp", "e07": "img/en/e07.webp", "e08": "img/en/e08.webp", "e09": "img/en/e09.webp", "e10": "img/en/e10.webp", "e11": "img/en/e11.webp", "e12": "img/en/e12.webp", "estampa-amanecer": "img/en/estampa-amanecer.webp", "estampa-avion": "img/en/estampa-avion.webp", "estampa-balon": "img/en/estampa-balon.webp", "estampa-ben": "img/en/estampa-ben.webp", "estampa-boligrafo": "img/en/estampa-boligrafo.webp", "estampa-cafe": "img/en/estampa-cafe.webp", "estampa-camara": "img/en/estampa-camara.webp", "estampa-chaqueta": "img/en/estampa-chaqueta.webp", "estampa-chocolate": "img/en/estampa-chocolate.webp", "estampa-desayuno": "img/en/estampa-desayuno.webp", "estampa-despertador": "img/en/estampa-despertador.webp", "estampa-emma": "img/en/estampa-emma.webp", "estampa-familia": "img/en/estampa-familia.webp", "estampa-galleta": "img/en/estampa-galleta.webp", "estampa-gato": "img/en/estampa-gato.webp", "estampa-globos": "img/en/estampa-globos.webp", "estampa-grace": "img/en/estampa-grace.webp", "estampa-lampara": "img/en/estampa-lampara.webp", "estampa-leo": "img/en/estampa-leo.webp", "estampa-leon": "img/en/estampa-leon.webp", "estampa-luces": "img/en/estampa-luces.webp", "estampa-maleta": "img/en/estampa-maleta.webp", "estampa-maya": "img/en/estampa-maya.webp", "estampa-medalla": "img/en/estampa-medalla.webp", "estampa-metro": "img/en/estampa-metro.webp", "estampa-morral": "img/en/estampa-morral.webp", "estampa-nina": "img/en/estampa-nina.webp", "estampa-palomitas": "img/en/estampa-palomitas.webp", "estampa-pastel": "img/en/estampa-pastel.webp", "estampa-perro": "img/en/estampa-perro.webp", "estampa-pizza": "img/en/estampa-pizza.webp", "estampa-puerta": "img/en/estampa-puerta.webp", "estampa-puestasol": "img/en/estampa-puestasol.webp", "estampa-radio": "img/en/estampa-radio.webp", "estampa-regalo": "img/en/estampa-regalo.webp", "estampa-reloj": "img/en/estampa-reloj.webp", "estampa-ruth": "img/en/estampa-ruth.webp", "estampa-sam": "img/en/estampa-sam.webp", "estampa-sol": "img/en/estampa-sol.webp", "estampa-sombrero": "img/en/estampa-sombrero.webp", "estampa-sombrilla": "img/en/estampa-sombrilla.webp", "estampa-tanque": "img/en/estampa-tanque.webp", "estampa-taxi": "img/en/estampa-taxi.webp", "estampa-tenis": "img/en/estampa-tenis.webp", "estampa-tony": "img/en/estampa-tony.webp", "fiesta": "img/en/fiesta.jpg", "leo": "img/en/leo.jpg", "mesa": "img/en/mesa.jpg", "p04": "img/en/p04.webp", "p05": "img/en/p05.webp", "p06": "img/en/p06.webp", "p07": "img/en/p07.webp", "p11": "img/en/p11.webp", "p12": "img/en/p12.webp", "p13": "img/en/p13.webp", "postal-amanecer": "img/en/postal-amanecer.webp", "postal-biblioteca": "img/en/postal-biblioteca.webp", "postal-cancha": "img/en/postal-cancha.webp", "postal-cerezos": "img/en/postal-cerezos.webp", "postal-chinatown": "img/en/postal-chinatown.webp", "postal-coney": "img/en/postal-coney.webp", "postal-despegue": "img/en/postal-despegue.webp", "postal-dumbo": "img/en/postal-dumbo.webp", "postal-estacion": "img/en/postal-estacion.webp", "postal-estadio": "img/en/postal-estadio.webp", "postal-estatua": "img/en/postal-estatua.webp", "postal-ferry": "img/en/postal-ferry.webp", "postal-flatiron": "img/en/postal-flatiron.webp", "postal-fuegos": "img/en/postal-fuegos.webp", "postal-highline": "img/en/postal-highline.webp", "postal-jazz": "img/en/postal-jazz.webp", "postal-lectura": "img/en/postal-lectura.webp", "postal-lincoln": "img/en/postal-lincoln.webp", "postal-manhattan": "img/en/postal-manhattan.webp", "postal-manhattanhenge": "img/en/postal-manhattanhenge.webp", "postal-navidad": "img/en/postal-navidad.webp", "postal-nieve": "img/en/postal-nieve.webp", "postal-parque": "img/en/postal-parque.webp", "postal-prospect": "img/en/postal-prospect.webp", "postal-puente": "img/en/postal-puente.webp", "postal-soho": "img/en/postal-soho.webp", "tendera": "img/en/tendera.jpg"};
window.GUIA_AUDIO={"coffee": {"0": "654cfb9b5210.mp3", "1": "46f0dda55c98.mp3", "2": "eb464d876dac.mp3"}, "tea": {"0": "c864abc266d7.mp3", "1": "9f1cf8479fc9.mp3", "2": "0713585a3226.mp3"}, "water": {"0": "219b252ed949.mp3", "1": "8717f34ab9fd.mp3", "2": "5f61204b2aee.mp3"}, "milk": {"0": "51006bca3ffd.mp3", "1": "1ae6253f5178.mp3", "2": "c87e4236fdce.mp3"}, "cookie": {"0": "be18b7a9f32f.mp3", "1": "b83dd365ddad.mp3", "2": "56efa2fbce6c.mp3"}, "i'd like a coffee, please.": {"0": "d7fee2712b30.mp3", "1": "4afbe750be3e.mp3", "2": "96f991906f2e.mp3"}, "how much is it?": {"0": "df6e3811d781.mp3", "1": "c167dbf2b6a2.mp3", "2": "0a02ff2e219b.mp3"}, "thank you!": {"0": "cbb2030cc02c.mp3", "1": "44f195c265c9.mp3", "2": "33e52b65e794.mp3"}, "man": {"0": "5cae270fd7cb.mp3", "1": "d53604b58617.mp3", "2": "ab712f539e54.mp3"}, "woman": {"0": "72584743c4d8.mp3", "1": "16b9ed7dbaf9.mp3", "2": "eaf11fe576e7.mp3"}, "friends": {"0": "55288fd87255.mp3", "1": "28a4cf132e70.mp3", "2": "0a04d12d88b6.mp3"}, "student": {"0": "6908cbce4407.mp3", "1": "6ff0ed8c38e0.mp3", "2": "bb150252df94.mp3"}, "what's your name?": {"0": "719c672062ba.mp3", "1": "5bc2068514bb.mp3", "2": "c811f7a70356.mp3"}, "my name is alex.": {"0": "28774d1b9dd8.mp3", "1": "834fdc838672.mp3", "2": "c4c862ea5788.mp3"}, "i'm from colombia.": {"0": "0eb8cd8db974.mp3", "1": "4128aebbcd87.mp3", "2": "1fd473cdd89d.mp3"}, "nice to meet you!": {"0": "318f8c3061e9.mp3", "1": "a1d2255ab9f2.mp3", "2": "6e0d29e28cc4.mp3"}, "phone": {"0": "4ce533c2ba39.mp3", "1": "d0f3b1996424.mp3", "2": "1e03667ed17b.mp3"}, "bag": {"0": "1ed80bafe612.mp3", "1": "471157f38d05.mp3", "2": "f127e38d310c.mp3"}, "umbrella": {"0": "31870ed87c1c.mp3", "1": "2551e37441b1.mp3", "2": "18ed2a727618.mp3"}, "book": {"0": "a70ffbdedfcb.mp3", "1": "2578baa1bcf3.mp3", "2": "16e44741b157.mp3"}, "camera": {"0": "53b45f4a6330.mp3", "1": "7c8f8860e0f7.mp3", "2": "202c890d4180.mp3"}, "what's this?": {"0": "572ae3940a5f.mp3", "1": "23f4920fcc03.mp3", "2": "9ee07592fdad.mp3"}, "can you repeat that, please?": {"0": "2447a36e7ac4.mp3", "1": "3317ab140134.mp3", "2": "b3f4af2e7b07.mp3"}, "i don't understand.": {"0": "85e2b0235b32.mp3", "1": "f3e14da86055.mp3", "2": "9c9e7eaeb918.mp3"}, "ball": {"0": "3d686d715fbc.mp3", "1": "5b1d77963de9.mp3", "2": "ba510a88fc93.mp3"}, "bike": {"0": "c627469d0a31.mp3", "1": "edf7e1ba47eb.mp3", "2": "d4d76bad3491.mp3"}, "bottle": {"0": "7cf495856d8e.mp3", "1": "cf2fd08e31ba.mp3", "2": "3a72aaf35476.mp3"}, "shoes": {"0": "dceb370a8d4b.mp3", "1": "0d0bbabd6387.mp3", "2": "c2639bea3271.mp3"}, "how old are you?": {"0": "d0770e607e88.mp3", "1": "41f29be67340.mp3", "2": "2fc3507244f6.mp3"}, "i'm twenty years old.": {"0": "a870b3a24851.mp3", "1": "21eabfb60d21.mp3", "2": "61a82071f50a.mp3"}, "what's your phone number?": {"0": "643c2fa781d7.mp3", "1": "15d546f8c09e.mp3", "2": "2ef896c56fd2.mp3"}, "my number is five, five, five.": {"0": "2b454c96e368.mp3", "1": "9bbad61266a3.mp3", "2": "2b1592d9fc96.mp3"}, "pen": {"0": "815bdf5c5f9d.mp3", "1": "7bbf060813f1.mp3", "2": "c9c8227fd181.mp3"}, "card": {"0": "faa283785835.mp3", "1": "a0bc70664941.mp3", "2": "c9851e29152d.mp3"}, "form": {"0": "90ce291d2251.mp3", "1": "744269404160.mp3", "2": "b2e8cbfe5c64.mp3"}, "map": {"0": "c1eb29323189.mp3", "1": "3f9472c2c344.mp3", "2": "92a0a1707a7a.mp3"}, "how do you spell that?": {"0": "d4128f2dac8e.mp3", "1": "52275e4ceb8a.mp3", "2": "3632f8eb5d6a.mp3"}, "it's r, u, i, z.": {"0": "5f98f2cd56bc.mp3", "1": "784ff58ef626.mp3", "2": "47b08e1145bd.mp3"}, "what's your address?": {"0": "baf0b49413bb.mp3", "1": "9753715b44f8.mp3", "2": "54d58fec0ccd.mp3"}, "my address is 20 park street.": {"0": "f81c9041805f.mp3", "1": "87d4dafa9d9f.mp3", "2": "43d088070ee3.mp3"}, "bus": {"0": "dbf9b254fa46.mp3", "1": "c089744f6212.mp3", "2": "0e3392b6f570.mp3"}, "taxi": {"0": "170f6f9c45a2.mp3", "1": "3a91714d5d54.mp3", "2": "924c4b936434.mp3"}, "subway": {"0": "463b6932c827.mp3", "1": "be9d604984d1.mp3", "2": "bd45d311050f.mp3"}, "store": {"0": "427805e76ad3.mp3", "1": "6658ffb22d33.mp3", "2": "0a1ada26977b.mp3"}, "where is the subway?": {"0": "e2f1d6e21cb0.mp3", "1": "e95507592d1a.mp3", "2": "64eb04079570.mp3"}, "it's on the left.": {"0": "601767c1b1af.mp3", "1": "d1086db22b14.mp3", "2": "a5624aaad2c4.mp3"}, "it's on the right.": {"0": "6cc08ad353ee.mp3", "1": "012373125268.mp3", "2": "6778ae86f1a8.mp3"}, "go straight.": {"0": "f40cb9ab4920.mp3", "1": "3b15ca31c8b0.mp3", "2": "0c63aa195597.mp3"}, "t-shirt": {"0": "db45d4da2088.mp3", "1": "65c95066856c.mp3", "2": "0b01f4028b99.mp3"}, "jacket": {"0": "5f2088858821.mp3", "1": "1189a0e0d00d.mp3", "2": "d0a1d79c470b.mp3"}, "hat": {"0": "e2d7c0e0ef58.mp3", "1": "20378351f757.mp3", "2": "87a014e28112.mp3"}, "pants": {"0": "4b081da7cb65.mp3", "1": "07f2c96c559d.mp3", "2": "c3c708e37f0a.mp3"}, "how much is this jacket?": {"0": "401baebaa7a0.mp3", "1": "03456cceeadb.mp3", "2": "2eb68c1f23d7.mp3"}, "do you have it in blue?": {"0": "c417dbd8e330.mp3", "1": "a5de98e710a5.mp3", "2": "4b9a91dfa55f.mp3"}, "i'm a medium.": {"0": "e274060107ba.mp3", "1": "178a78341961.mp3", "2": "0d9ffaead479.mp3"}, "i'll take it!": {"0": "4ae8e8605626.mp3", "1": "2ec5fccf205d.mp3", "2": "9f0f6ae159b6.mp3"}, "movie": {"0": "4b0756a87927.mp3", "1": "5ed05ccb9b2f.mp3", "2": "a414f1f11e31.mp3"}, "dinner": {"0": "147edf949cca.mp3", "1": "02bcd6b2d3da.mp3", "2": "bfa8cce957e8.mp3"}, "concert": {"0": "6d5462d0eb86.mp3", "1": "c31e274cc5c3.mp3", "2": "3b5d51a7a450.mp3"}, "game": {"0": "79fced190387.mp3", "1": "39d417b3a22d.mp3", "2": "a8ff7c80d678.mp3"}, "what time is it?": {"0": "65dd3a087000.mp3", "1": "d940bc98fbd9.mp3", "2": "c845c8fcd5f6.mp3"}, "it's seven thirty.": {"0": "59c1f2b54471.mp3", "1": "c824e366cbbd.mp3", "2": "4d57639fb563.mp3"}, "are you free on friday?": {"0": "8b97e77eb9f6.mp3", "1": "1eba7a2f09d9.mp3", "2": "1b29ab39b3a0.mp3"}, "see you at seven!": {"0": "9ffcba80ec0c.mp3", "1": "32b44c9a12b0.mp3", "2": "f663813c1a95.mp3"}, "cake": {"0": "947afe02cf00.mp3", "1": "04616d2b7062.mp3", "2": "bdf5cacc88c6.mp3"}, "balloon": {"0": "22285800eb20.mp3", "1": "c9e83aecc6a9.mp3", "2": "8419654cdcfc.mp3"}, "gift": {"0": "cacce02d1da0.mp3", "1": "30cec86bdd2d.mp3", "2": "c91433add76b.mp3"}, "candle": {"0": "0fe44f8eb3e2.mp3", "1": "4027746a9228.mp3", "2": "3a484d288ea9.mp3"}, "when is your birthday?": {"0": "80bcb6237874.mp3", "1": "620bd98a0bd6.mp3", "2": "7cf68bb8347a.mp3"}, "my birthday is in may.": {"0": "f801abb6b288.mp3", "1": "425d78efdb16.mp3", "2": "f57c02c5a6bb.mp3"}, "can you come to my party?": {"0": "8f089ed9fa6b.mp3", "1": "305e53d12596.mp3", "2": "8af33692ba0e.mp3"}, "happy birthday!": {"0": "698a8b7a13be.mp3", "1": "3f30d5586779.mp3", "2": "788ac8ea0cf8.mp3"}, "mother": {"0": "60f72f4fd1fa.mp3", "1": "b9db6e716fb5.mp3", "2": "ac990de8de4d.mp3"}, "father": {"0": "b0ebf9016843.mp3", "1": "7783187f0712.mp3", "2": "bfd24a93b352.mp3"}, "brother": {"0": "5542ddd90f52.mp3", "1": "478706d2060d.mp3", "2": "ce33812d047b.mp3"}, "sister": {"0": "7e3afc47506f.mp3", "1": "b9bcca7e0316.mp3", "2": "ee1c17aef312.mp3"}, "this is my family.": {"0": "715036c3ca0e.mp3", "1": "5d5a252da865.mp3", "2": "ea8dd60b0ede.mp3"}, "who's this?": {"0": "c59c5cc92a9e.mp3", "1": "be311670be5a.mp3", "2": "70f7ec4dd1d7.mp3"}, "she's my sister.": {"0": "b67b0a402eb3.mp3", "1": "25856c677850.mp3", "2": "ae889b19fafb.mp3"}, "i have two brothers.": {"0": "84bd533757a1.mp3", "1": "400cccb099b6.mp3", "2": "a3c61b6aeee3.mp3"}, "sunny": {"0": "650a777182a6.mp3", "1": "f1b323a4f79d.mp3", "2": "91b25853b052.mp3"}, "raining": {"0": "ab80852f3011.mp3", "1": "634cfc294947.mp3", "2": "2a154f91ca28.mp3"}, "cold": {"0": "f1b00267240b.mp3", "1": "f3390b2f88a8.mp3", "2": "7c69b2c90c24.mp3"}, "windy": {"0": "aecf3c3a0f9d.mp3", "1": "2d7ee01fad33.mp3", "2": "b565f7bd105f.mp3"}, "how are you feeling?": {"0": "ced691fbe2c6.mp3", "1": "30be28a5efd9.mp3", "2": "fa6b3ac88c9c.mp3"}, "i'm tired.": {"0": "1c1726cab671.mp3", "1": "00e99e431085.mp3", "2": "a7205956e4e5.mp3"}, "i like music.": {"0": "d93424fdd803.mp3", "1": "2e8d8317cd80.mp3", "2": "8056d33b9c8d.mp3"}, "i don't like the rain.": {"0": "a7dfd6655599.mp3", "1": "135d80533f65.mp3", "2": "170e0d998f25.mp3"}, "wake up": {"0": "284cb137950b.mp3", "1": "d634c614602f.mp3", "2": "59688953ff2b.mp3"}, "eat breakfast": {"0": "5547f6aff45f.mp3", "1": "3e8dd28121c1.mp3", "2": "178be31affdd.mp3"}, "work": {"0": "cfc71f4e4d48.mp3", "1": "63f44a98a268.mp3", "2": "f0e13e486723.mp3"}, "sleep": {"0": "3855a4b0998f.mp3", "1": "9985df4a85de.mp3", "2": "5383e23b8542.mp3"}, "what do you do in the morning?": {"0": "e0d142aa595c.mp3", "1": "58c0ba36d749.mp3", "2": "f5d693726f15.mp3"}, "i wake up at seven.": {"0": "dd55224ead00.mp3", "1": "b6e507124b0a.mp3", "2": "5e20ec3eecbb.mp3"}, "i go to work by bus.": {"0": "2767586c3c50.mp3", "1": "8118cd192ecf.mp3", "2": "e83b6b432f23.mp3"}, "i go to bed at eleven.": {"0": "ef86e2498d58.mp3", "1": "77aa0024794a.mp3", "2": "40aa4f83b9b9.mp3"}, "i'd like a tea, please.": {"0": "a05a1aab67fd.mp3", "1": "3abe13b4b254.mp3", "2": "d705caec9e22.mp3"}, "i'd like a water, please.": {"0": "f2ccffcaec4f.mp3", "1": "3e1c71a49609.mp3", "2": "2c2d4362ed99.mp3"}, "i'd like a cookie, please.": {"0": "fcde44c1e5ef.mp3", "1": "ce73993cf740.mp3", "2": "cacf97fb1a34.mp3"}, "with milk, please.": {"0": "f7126494ad70.mp3", "1": "45404c8bd1e5.mp3", "2": "5a5eb787549a.mp3"}, "sheep": {"0": "50d4bd9451d9.mp3", "1": "842930255d79.mp3", "2": "0248ddb1192b.mp3"}, "ship": {"0": "b8ff4c0c4608.mp3", "1": "679366a58735.mp3", "2": "a79a5e545fe5.mp3"}, "leap": {"0": "43986c43a844.mp3", "1": "6d61f6c0605f.mp3", "2": "688ad9358e3d.mp3"}, "lip": {"0": "1b46aa6bd865.mp3", "1": "78b4ca71d59d.mp3", "2": "4a3d7822f986.mp3"}, "seat": {"0": "321bc799af1d.mp3", "1": "796a632d0ede.mp3", "2": "a6f4b1f68a96.mp3"}, "sit": {"0": "a8d9cd0cde60.mp3", "1": "5d6d150c17a2.mp3", "2": "579a6561df42.mp3"}, "a tea, please.": {"0": "5d5c3b1508a9.mp3"}, "a coffee with milk, please.": {"0": "145acd127b3e.mp3"}, "i'd like a coffee and a cookie.": {"0": "efcc077ce189.mp3"}, "hi! what can i get you?": {"0": "ea6da53a1ffd.mp3"}, "would you like milk?": {"0": "9aaefb8788af.mp3"}, "yes, please.": {"1": "83d60364d469.mp3"}, "anything else?": {"0": "1f2a5e659a52.mp3"}, "a cookie, please.": {"1": "23d7f5604901.mp3"}, "sure! that's five dollars.": {"0": "8113d68b0e75.mp3"}, "here you go. enjoy!": {"0": "1d59ecac04a4.mp3"}, "a water, please.": {"1": "ff01c9630157.mp3"}, "sure! that's four dollars.": {"0": "be74ecbd2984.mp3"}, "here you go. have a nice day!": {"0": "68d5debb72cf.mp3"}, "no, thank you. how much is it?": {"1": "bafbe0a5ba15.mp3"}, "it's three dollars.": {"0": "8fc96ffbb83c.mp3"}, "thank you! have a great day!": {"0": "fd31c681ad17.mp3"}, "no, thank you.": {"1": "d55b61f138d9.mp3"}, "hi! i'm emma.": {"0": "d343ae20e955.mp3"}, "this is the brooklyn bridge.": {"0": "cec3b7d16daa.mp3"}, "it's big, and it's very old.": {"0": "12e72438e42c.mp3"}, "i walk here with my coffee.": {"0": "3c40d7ae14b0.mp3"}, "it's a beautiful place!": {"0": "1d08844aee6f.mp3"}, "this is manhattan at night.": {"0": "f3f514cb4fe3.mp3"}, "look at the lights!": {"0": "e096e2750578.mp3"}, "the tall building is the empire state building.": {"0": "f7b08031dd33.mp3"}, "it has 102 floors.": {"0": "75502c2a3e4c.mp3"}, "i'd like a cookie and this view, please!": {"0": "fc7f10fcb0cc.mp3"}, "with": {"0": "2b2d039c9fa4.mp3"}, "and": {"0": "1453608bc82a.mp3"}, "yes": {"0": "94cfd7073853.mp3"}, "no": {"0": "5352dcd8c0e5.mp3"}, "a man.": {"0": "5ac6e44b700a.mp3", "1": "247f7cb33add.mp3", "2": "c21ac7a9a54f.mp3"}, "a woman.": {"0": "07ac0b9b82a0.mp3", "1": "77e66cbec4d1.mp3", "2": "299e5d5b2194.mp3"}, "a student.": {"0": "cb438a04f277.mp3", "1": "3428cd1070b6.mp3", "2": "f67852f87575.mp3"}, "my friends.": {"0": "a5251716f7ca.mp3", "1": "9d4fb79fc9ed.mp3", "2": "1dea8a4e5b80.mp3"}, "cap": {"0": "ef0aeb57494e.mp3", "1": "ad35b885227e.mp3", "2": "fb3ed9cadae7.mp3"}, "cup": {"0": "d087de78f4b0.mp3", "1": "40f8744d66c9.mp3", "2": "30e3d80007f0.mp3"}, "bug": {"0": "a5b2f97710f0.mp3", "1": "aa3f70c9a8e7.mp3", "2": "8b45ad13e43a.mp3"}, "hut": {"0": "066dc1822561.mp3", "1": "90b248e2f023.mp3", "2": "68e045def30e.mp3"}, "i'm a student.": {"0": "1eec6ec3e502.mp3"}, "nice to meet you, leo!": {"0": "59507aec7cd9.mp3"}, "hi! i'm leo. what's your name?": {"1": "fef13d7dd958.mp3"}, "hi, leo! my name is alex.": {"0": "b02240d74d32.mp3"}, "nice to meet you, alex!": {"1": "3377bf7f1d46.mp3"}, "nice to meet you too!": {"0": "90eb60adfefd.mp3"}, "where are you from?": {"1": "81212c311103.mp3"}, "cool! are you a student?": {"1": "0710edbef80e.mp3"}, "yes, i'm a student.": {"0": "cfd32368d93e.mp3"}, "me too! come and meet my friends.": {"1": "e79316f027b7.mp3"}, "yes! thank you, leo.": {"0": "75855b915bc9.mp3"}, "hey, everyone! this is alex, from colombia.": {"1": "00a1a7a0d6fc.mp3"}, "no, thank you. see you later!": {"0": "99cbbec36180.mp3"}, "bye, alex! see you later!": {"1": "5872599daf3a.mp3"}, "no. and you?": {"0": "59b06adedde7.mp3"}, "i'm a teacher. come and meet my friends.": {"1": "a3f237a2eaae.mp3"}, "i'm colombian.": {"0": "de91c2885911.mp3", "1": "7b3a8e6d96fe.mp3"}, "hello! i'm alex.": {"0": "c3fc3df34589.mp3"}, "hello! i'm leo, from the party.": {"1": "1d82896a3e34.mp3"}, "this is central park.": {"1": "3392a551d33b.mp3"}, "my friends and i walk here.": {"1": "4a8c89c2cc6e.mp3"}, "the trees are red and yellow.": {"1": "9cc0cae3b53f.mp3"}, "it's fall in new york!": {"1": "b76f34f7314d.mp3"}, "now it's winter in central park.": {"1": "fd9d7fd28547.mp3"}, "the park is white, and it's very cold.": {"1": "85abd078d554.mp3"}, "i'm happy with my hot coffee.": {"1": "f087ade6918a.mp3"}, "is it cold in colombia?": {"1": "83d49c59d307.mp3"}, "see you later, my friend!": {"1": "1fdc21b5a381.mp3"}, "hello": {"0": "f40809afa079.mp3"}, "hi": {"0": "92d85cc1b9dd.mp3"}, "bye": {"0": "ccc13432194e.mp3"}, "see you later": {"0": "d76246551004.mp3"}, "it's a phone.": {"0": "fc568a0e4423.mp3", "1": "c3f979db89f8.mp3", "2": "4c05b22c39c9.mp3"}, "it's a bag.": {"0": "34fae05735d2.mp3", "1": "068704d2c436.mp3", "2": "82b5115dd7b9.mp3"}, "it's an umbrella.": {"0": "3e8076c93573.mp3", "1": "67039132df5b.mp3", "2": "2a6c50673e88.mp3"}, "it's a book.": {"0": "4d97e579931d.mp3", "1": "289ed1b1196c.mp3", "2": "56a5bad76838.mp3"}, "it's a camera.": {"0": "5cd913497c00.mp3", "1": "cac24d7eee6b.mp3", "2": "f2dd289b5877.mp3"}, "boat": {"0": "ffb9a2d85a5c.mp3", "1": "40cc319c2dda.mp3", "2": "f1baac0780f4.mp3"}, "vote": {"0": "89cf60097c99.mp3", "1": "18defc358433.mp3", "2": "8726e1d830e8.mp3"}, "berry": {"0": "67dc53e6b3e1.mp3", "1": "dfaaa31db12e.mp3", "2": "9c6781fccbbf.mp3"}, "very": {"0": "eb01e3ec6d92.mp3", "1": "08289bb54b41.mp3", "2": "ae32cdfa0b7f.mp3"}, "ban": {"0": "9596c17e218a.mp3", "1": "d634f972f407.mp3", "2": "a72b8dbe1602.mp3"}, "van": {"0": "b6d4b48ed089.mp3", "1": "bf78585ec538.mp3", "2": "0b937fbcd3fa.mp3"}, "excuse me, what's this?": {"0": "875ebb0505a1.mp3"}, "hello! can i help you?": {"2": "01baa90c5c71.mp3"}, "hello! what's this?": {"1": "45a8ebeca34a.mp3"}, "oh, that's an umbrella my grandfather brought from italy a long time ago.": {"2": "2dc5923369c4.mp3"}, "sorry, i don't understand.": {"1": "35e40b7e7aa8.mp3"}, "of course. it's an umbrella.": {"2": "4ed536139ff7.mp3"}, "an umbrella! thank you.": {"1": "9990775c45bd.mp3"}, "and this is a camera. it still works! would you like it?": {"2": "87262fa166cd.mp3"}, "a camera! how much is it?": {"1": "c3515059709d.mp3"}, "it's twenty dollars.": {"2": "f5a74f5fee89.mp3"}, "sorry? can you repeat that, please?": {"0": "fa1cd76d69fe.mp3", "1": "b93e063a702f.mp3", "2": "6043f05c4663.mp3"}, "twenty. two, zero. would you like it?": {"2": "b88fd21d9811.mp3"}, "yes, please! thank you.": {"1": "223d9bc8ff50.mp3"}, "here you go. enjoy your camera!": {"2": "851e84c0f323.mp3"}, "no, thank you. bye!": {"1": "7a576260a840.mp3"}, "no problem. have a good night!": {"2": "f371fbc913c5.mp3"}, "i'd like this camera, please!": {"1": "9b526e4cd484.mp3"}, "more slowly, please.": {"0": "7a76a0af973a.mp3", "1": "8de50b84e1d2.mp3"}, "umbrella. for the rain!": {"2": "9383121dcd2f.mp3"}, "yes, please. what's this?": {"1": "da8eea46348f.mp3"}, "hello! i'm ruth, from the store.": {"2": "ed3ca0fe2c36.mp3"}, "what's this? it's grand central.": {"2": "54225cc90a62.mp3"}, "it's a big train station.": {"2": "1cd9c1571c66.mp3"}, "look up! you can see gold stars.": {"2": "73400931e0e2.mp3"}, "the clock is very old, and it still works!": {"2": "30eda1a59cdd.mp3"}, "this is the statue of liberty.": {"2": "691a20561056.mp3"}, "it's a gift from france.": {"2": "1c3244f2a15d.mp3"}, "it's on a small island.": {"2": "79ed572f62e1.mp3"}, "you get there by boat.": {"2": "3a7402502803.mp3"}, "take your camera and your umbrella!": {"2": "70a3ed488bca.mp3"}, "excuse me": {"0": "4648ccf630b5.mp3"}, "sorry": {"0": "f67c5d0764fa.mp3"}, "sorry?": {"0": "6d74f1139452.mp3"}, "it's a ball.": {"0": "f6be8bad29c5.mp3", "1": "3ca3f791d48a.mp3", "2": "105bb78676bd.mp3"}, "it's a bike.": {"0": "eec9d1cbb064.mp3", "1": "670360caa754.mp3", "2": "599c209e92da.mp3"}, "with a bottle, please.": {"0": "a360e04be184.mp3", "1": "f37f766daaad.mp3", "2": "36ef711b22fe.mp3"}, "my shoes!": {"0": "92bd8111795d.mp3", "1": "45d01dc3e169.mp3", "2": "3f2280c367f7.mp3"}, "zero": {"0": "c14d287aacd8.mp3"}, "one": {"0": "f8b0419dc0df.mp3"}, "two": {"0": "a1f8580dec2d.mp3"}, "three": {"0": "74b103cf1103.mp3", "1": "006b6f724ed6.mp3", "2": "5c53652cd06b.mp3"}, "four": {"0": "1bbcd50c52dc.mp3"}, "five": {"0": "e9d392374e5e.mp3"}, "six": {"0": "fdec4bcb1c1a.mp3"}, "seven": {"0": "a33b8d7c26f6.mp3"}, "eight": {"0": "fa6e4fa2d19d.mp3"}, "nine": {"0": "e80c45619904.mp3"}, "ten": {"0": "6870477c7221.mp3"}, "eleven": {"0": "224659b33f9e.mp3"}, "twelve": {"0": "7ca726a6c60f.mp3"}, "thirteen": {"0": "aa6803dbf15d.mp3", "1": "e8507238607b.mp3", "2": "25585a2d22ef.mp3"}, "fourteen": {"0": "d97637eb5da7.mp3", "1": "aeb3f4188d81.mp3", "2": "6709802aea66.mp3"}, "fifteen": {"0": "2ec06d604929.mp3", "1": "224e061b95d3.mp3", "2": "57bfd7fc0aa5.mp3"}, "sixteen": {"0": "ac9dcd543599.mp3"}, "seventeen": {"0": "1f3a04a0e9a0.mp3"}, "eighteen": {"0": "bcddba08fe1b.mp3"}, "nineteen": {"0": "c14e09c2dbf3.mp3"}, "twenty": {"0": "a1b832d8b76f.mp3"}, "thirty": {"0": "d46e7b02fece.mp3", "1": "9255517bfec9.mp3", "2": "57d91441ea14.mp3"}, "forty": {"0": "b768faaf5cf0.mp3", "1": "9cc143911aaa.mp3", "2": "f4633e74d0f7.mp3"}, "fifty": {"0": "aa0a273226ef.mp3", "1": "14eea24cd375.mp3", "2": "44156a7cbeb3.mp3"}, "my number is nine, one, two.": {"0": "37fe21bddd9b.mp3"}, "seven, three, eight.": {"0": "622ee816b8a7.mp3"}, "welcome to the gym! i'm sam. what's your name?": {"1": "e19c4bbdf6a7.mp3"}, "hi, sam! my name is alex.": {"0": "dc5ddb3a67e8.mp3"}, "nice to meet you, alex! how old are you?": {"1": "23515c017601.mp3"}, "great. and what's your phone number?": {"1": "5dfb04560c8c.mp3"}, "it's five, five, five, zero, one, two, three.": {"0": "ee3aced86196.mp3"}, "five, five, five, zero, one, two, three. is that right?": {"1": "6f239707ab5f.mp3"}, "yes! thank you, sam.": {"0": "0d24bb916a4b.mp3"}, "great! the gym is fifteen dollars a week. would you like to start today?": {"1": "4eede439c2d2.mp3"}, "yes, please!": {"0": "2edb548d2e0b.mp3"}, "great! basketball or bikes?": {"1": "817c72a2cf67.mp3"}, "a ball, please!": {"0": "37101b656b70.mp3"}, "here you go. let's play!": {"1": "e2f9d410abce.mp3"}, "a bike, please!": {"0": "fc62dfe784a6.mp3"}, "bike number nine. enjoy!": {"1": "2efeb783f872.mp3"}, "fifty dollars? no, thank you.": {"0": "9eaa05f53f05.mp3"}, "no, no! fifteen. one, five.": {"1": "b9f108a1c5cf.mp3"}, "oh, fifteen! yes, please.": {"0": "828613464cf8.mp3"}, "no problem, alex. see you later!": {"1": "6dfb7aecc434.mp3"}, "yes. how much is it?": {"0": "60fb5dd87f76.mp3"}, "sorry, can you repeat that, please?": {"0": "854830b70e59.mp3"}, "sure! your phone number, please.": {"1": "87a4f187f94f.mp3"}, "i'm twenty.": {"0": "c632c9ab2e3c.mp3"}, "i'm alex. nice to meet you!": {"0": "c8c278b649a4.mp3"}, "hi! i'm sam, from the gym.": {"1": "d69735bb28e0.mp3"}, "this is a basketball court in harlem.": {"1": "942d005cb8e4.mp3"}, "i play here with ten friends.": {"1": "c2555b005fad.mp3"}, "i'm thirty-five years old, and i'm very fast!": {"1": "7b8a5bfd915f.mp3"}, "can you play basketball?": {"1": "13e596db97bd.mp3"}, "today i'm at the beach in coney island.": {"1": "b23f79fa159e.mp3"}, "look at the ferris wheel!": {"1": "f970e54f36cb.mp3"}, "it's more than one hundred years old.": {"1": "acba0cae4847.mp3"}, "i have one ball, two bottles and no shoes.": {"1": "5b4791ce5293.mp3"}, "it's a beautiful day!": {"1": "d83985747f84.mp3"}, "number": {"0": "32d16906b5c0.mp3"}, "the": {"0": "61eeb5b16ae1.mp3"}, "gym": {"0": "fd141d9fa582.mp3"}, "dollars": {"0": "31bd29c887df.mp3"}, "welcome!": {"0": "0bebba371b55.mp3"}, "a pen, please.": {"0": "7fb040e16da4.mp3", "1": "1ecabbefe549.mp3", "2": "04c9918faed8.mp3"}, "it's a card.": {"0": "f587f5a48ce4.mp3", "1": "f619b6d87f0c.mp3", "2": "5e2e50805b8d.mp3"}, "this is the form.": {"0": "625787d721a3.mp3", "1": "1b059d50f15c.mp3", "2": "3fcc40825792.mp3"}, "i'd like a map, please.": {"0": "a96c54fbae94.mp3", "1": "60dacc916424.mp3", "2": "ebc8e0c9073b.mp3"}, "a.": {"0": "0816f8f0f16c.mp3"}, "b.": {"0": "1125d35d16b0.mp3", "1": "c5e8b750230d.mp3", "2": "aa7002ec8074.mp3"}, "c.": {"0": "2acdcf7a9732.mp3"}, "d.": {"0": "6ab606f78688.mp3"}, "e.": {"0": "df2434cc1128.mp3", "1": "2e568959d4cc.mp3", "2": "b252df7e14ff.mp3"}, "f.": {"0": "46fc3975ebca.mp3"}, "g.": {"0": "34f3a6f001c8.mp3", "1": "70dc755e51c7.mp3", "2": "8a504c88a5be.mp3"}, "h.": {"0": "7dd8a6900ab0.mp3"}, "i.": {"0": "2e5e3df78f03.mp3", "1": "7abb29f8c0e6.mp3", "2": "bfb4614d4765.mp3"}, "j.": {"0": "e4de25c71b8a.mp3", "1": "36d1051176fb.mp3", "2": "6a471ba51c89.mp3"}, "k.": {"0": "744f4252f7d4.mp3"}, "l.": {"0": "71daea9f3fe0.mp3"}, "m.": {"0": "24de0159343c.mp3"}, "n.": {"0": "147ac174f756.mp3"}, "o.": {"0": "c2ae493b64e0.mp3"}, "p.": {"0": "521369294c10.mp3"}, "q.": {"0": "0e32d7798503.mp3"}, "r.": {"0": "9b111d5bf431.mp3"}, "s.": {"0": "ba0ac6c32be5.mp3"}, "t.": {"0": "864aa4ce6499.mp3"}, "u.": {"0": "22747a2b764c.mp3"}, "v.": {"0": "4dceff553687.mp3", "1": "edb220e7f302.mp3", "2": "27e57498b725.mp3"}, "w.": {"0": "5fd33a7aa603.mp3"}, "x.": {"0": "6b2d1584fc18.mp3"}, "y.": {"0": "cbce86240845.mp3"}, "z.": {"0": "bcf317b59ab3.mp3"}, "i'd like a pen, please.": {"0": "9140ecb467c0.mp3"}, "what's your last name?": {"0": "fbc7b2d5dde0.mp3"}, "good afternoon! can i help you?": {"2": "5dbddff98345.mp3"}, "yes, please. i'd like a library card.": {"1": "545268deb2ff.mp3"}, "of course. what's your last name?": {"2": "577c6248970f.mp3"}, "it's ruiz.": {"1": "4ee77858e5e5.mp3"}, "r, u, i, z. thank you! and what's your address?": {"2": "8cf8f952af67.mp3"}, "perfect. please sign the form.": {"2": "1982b35ff9a2.mp3"}, "can i have a pen, please?": {"1": "9b1b8c76a8d3.mp3"}, "of course. here's a pen. what's your first name?": {"2": "95effd64ad2b.mp3"}, "it's alex. here you go.": {"1": "07f08510431d.mp3"}, "thank you, alex. here is your card! would you like a map of the library?": {"2": "b1b98095f933.mp3"}, "yes, please! thank you, grace.": {"1": "751754f49f09.mp3"}, "the big reading room is here. enjoy!": {"2": "9ad144f87d33.mp3"}, "no, thank you. have a nice day!": {"0": "f5d4dd40c597.mp3", "1": "ef44781bd306.mp3"}, "you too, alex. welcome to the library!": {"2": "9350662ab800.mp3"}, "sorry, what's this?": {"1": "e22df170785a.mp3"}, "it's the form for your card. your name goes here.": {"2": "b1d762d750b8.mp3"}, "thank you! can i have a pen, please?": {"1": "6bfad05add85.mp3"}, "it's 20 park street.": {"1": "2fad68f68ad2.mp3"}, "sure. your last name, letter by letter.": {"2": "94a38e8bd198.mp3"}, "r, u, i, z.": {"1": "1e620fd53394.mp3"}, "my last name is ruiz.": {"1": "77abc69a78f0.mp3"}, "hello! a card, please.": {"1": "809a2840f065.mp3"}, "hello! i'm grace, from the library.": {"2": "2b00ae9d32c6.mp3"}, "this is the new york public library.": {"2": "c4337b00c49d.mp3"}, "look at the two lions!": {"2": "8dab49b0e07e.mp3"}, "their names are patience and fortitude.": {"2": "8f95f3773bac.mp3"}, "the library is free for you and your friends.": {"2": "ded41ef7b77c.mp3"}, "this is the big reading room.": {"2": "4de7ee58409f.mp3"}, "you can see clouds on the ceiling.": {"2": "6a7d59318d68.mp3"}, "it's very quiet here.": {"2": "284d6c3905c9.mp3"}, "bring a book, a pen and your card.": {"2": "e1011848e101.mp3"}, "no coffee, please!": {"2": "eed532dadfca.mp3"}, "first name": {"0": "403a86078a03.mp3"}, "last name": {"0": "56549cab49e6.mp3"}, "city": {"0": "0c22ea00eaf0.mp3"}, "country": {"0": "b3b34fb9be73.mp3"}, "email": {"0": "e767b38484c9.mp3"}, "at": {"0": "304b85fc749c.mp3"}, "dot": {"0": "6c1650712d6c.mp3"}, "library": {"0": "3fe8fceb8fdb.mp3"}, "where is the bus?": {"0": "1de32eeb6fb3.mp3", "1": "9ffd5038f2e3.mp3", "2": "b5adce30821c.mp3"}, "where is the taxi?": {"0": "5d459194cbba.mp3", "1": "28e0bba5bd67.mp3", "2": "bf45612de05e.mp3"}, "where is the store?": {"0": "ed4348c316d5.mp3", "1": "14c61927f8d4.mp3", "2": "d5a8a22e277b.mp3"}, "exit": {"0": "3cf0402366e8.mp3"}, "entrance": {"0": "f11953b25a51.mp3"}, "push": {"0": "8a473c1dcb32.mp3"}, "pull": {"0": "13eb914503d2.mp3"}, "open": {"0": "7afd6cf2da6b.mp3"}, "closed": {"0": "c04a7e022358.mp3"}, "restrooms": {"0": "9f523c493eb7.mp3"}, "tickets": {"0": "c902e5b0d711.mp3"}, "no smoking": {"0": "898e8d641fc1.mp3"}, "uptown": {"0": "5ba284690262.mp3"}, "downtown": {"0": "faf5827fb8bf.mp3"}, "stop": {"0": "e3b98acda3ab.mp3"}, "share": {"0": "3cc5af116e2d.mp3", "1": "c02a9b132dd9.mp3", "2": "a18043e7a7f8.mp3"}, "chair": {"0": "d83d310d6f9f.mp3", "1": "f7d6873a1474.mp3", "2": "2d3ee395ef6b.mp3"}, "wash": {"0": "773201737193.mp3", "1": "15b2fe32aa2e.mp3", "2": "2695d05b692e.mp3"}, "watch": {"0": "ac65e4af5835.mp3", "1": "1c8e788f8035.mp3", "2": "f27c61a5bc8e.mp3"}, "shop": {"0": "2c00c10ef8a4.mp3", "1": "aad4c45d27ad.mp3", "2": "265d4fe42605.mp3"}, "chop": {"0": "db3ab7edc2f2.mp3", "1": "a41809153c82.mp3", "2": "dccb3d18172d.mp3"}, "go straight and turn left.": {"0": "470f66d8660c.mp3"}, "it's next to the store.": {"0": "47f31ecb8019.mp3"}, "excuse me, where is the park?": {"0": "ca3be456fcae.mp3"}, "hi there! are you lost?": {"0": "bf3333e20978.mp3"}, "yes! excuse me, where is central park?": {"1": "abaf57f53b43.mp3"}, "it's easy. take the uptown train.": {"0": "3a6acb5c85ba.mp3"}, "where is the uptown train?": {"1": "c43bdab4d381.mp3"}, "go straight and turn left. it's next to the store.": {"0": "317197f5a7d5.mp3"}, "straight and left. thank you!": {"1": "9fd381169240.mp3"}, "there are two signs: uptown and downtown. which one is your train?": {"0": "e31741fff3cb.mp3"}, "uptown!": {"1": "d32183c8fc9c.mp3"}, "yes! have fun at the park!": {"0": "ae8af916b0bc.mp3"}, "downtown!": {"1": "8a2a129e9b95.mp3"}, "ok! have a nice trip!": {"0": "16c0c6c95208.mp3"}, "straight. then left. next to the store.": {"0": "f0b211bb4053.mp3"}, "sorry? more slowly, please.": {"1": "44ca792c0f85.mp3"}, "the train. uptown. it's this way.": {"0": "114a854de929.mp3"}, "uptown, thank you! where is it?": {"1": "a6ff06825f6b.mp3"}, "how much is a taxi?": {"1": "53ba25ff640b.mp3"}, "a taxi is thirty dollars. the subway is three!": {"0": "e05de6a38f94.mp3"}, "three dollars? where is the subway?": {"1": "a6ff1bf324ac.mp3"}, "a taxi is ok. thank you!": {"1": "0db9443c3ed3.mp3"}, "ok! the taxis are on the right. have a nice day!": {"0": "fcec54875ed3.mp3"}, "yes! can you help me, please?": {"1": "d01ef0aea64e.mp3"}, "of course! where do you want to go?": {"0": "5752fe8f0a41.mp3"}, "to central park, please.": {"1": "de587c1ffb39.mp3"}, "hi! i'm nina, from the subway.": {"0": "7503839d7874.mp3"}, "this is the flatiron building.": {"0": "ce5db25eb033.mp3"}, "it looks like a big piece of pizza!": {"0": "e8eac89273ae.mp3"}, "the subway is on the right.": {"0": "9cd021a1f579.mp3"}, "look at the yellow taxis in the rain!": {"0": "69ec3b1f38a1.mp3"}, "this is the high line.": {"0": "52f7a821addf.mp3"}, "it's a park above the street!": {"0": "5044e5ef5002.mp3"}, "a long time ago, trains used it.": {"0": "abe4220d2f52.mp3"}, "now you can walk here and see flowers.": {"0": "2ea0814b1fd7.mp3"}, "and it's free!": {"0": "8327fb711fdf.mp3"}, "here": {"0": "84fcd1a62da6.mp3"}, "there": {"0": "019c0f2e8244.mp3"}, "next to": {"0": "f9695ca8c153.mp3"}, "street": {"0": "b80ad460a423.mp3"}, "park": {"0": "232aaefc668f.mp3"}, "train": {"0": "ccc8e8c50f91.mp3"}, "help": {"0": "eb7606afe2a3.mp3"}, "how much is the t-shirt?": {"0": "9d026e5ae280.mp3", "1": "9dc870b3d86c.mp3", "2": "31fc0d3ccf8f.mp3"}, "i'd like a hat, please.": {"0": "03c4ca403cd8.mp3", "1": "42d7aa292bda.mp3", "2": "07a9abb56f51.mp3"}, "where are the pants?": {"0": "60eafb913a5b.mp3", "1": "602a4bc46686.mp3", "2": "0c246bd20581.mp3"}, "red": {"0": "dffa1c434955.mp3"}, "blue": {"0": "6cbf97c56389.mp3"}, "green": {"0": "4175b5b09b8e.mp3"}, "yellow": {"0": "770e09aa7be7.mp3"}, "black": {"0": "44ed8bedb962.mp3"}, "white": {"0": "5290c95ea32c.mp3"}, "brown": {"0": "ffa72e985a2a.mp3"}, "pink": {"0": "d60174f0f495.mp3"}, "orange": {"0": "6b3f4d533c26.mp3"}, "gray": {"0": "16cd76e41a00.mp3"}, "sixty": {"0": "68dc8dca8f66.mp3"}, "seventy": {"0": "e205fab02fb1.mp3"}, "eighty": {"0": "59cd92d99f89.mp3"}, "ninety": {"0": "7d3f731b07dd.mp3"}, "one hundred": {"0": "0a8593451826.mp3"}, "twenty-five": {"0": "2129073ed577.mp3"}, "forty-five": {"0": "3722922f18d1.mp3"}, "ninety-nine": {"0": "5047584a9214.mp3"}, "car": {"0": "8e38fa932deb.mp3", "1": "ed9ada1a7f2a.mp3", "2": "17bb86ffc311.mp3"}, "pay": {"0": "74643c9d3c7f.mp3", "1": "629f2b875334.mp3", "2": "33a58a7f1515.mp3"}, "paid": {"0": "2e1572a6609f.mp3", "1": "7a59aa23450b.mp3", "2": "b2a6c84dc005.mp3"}, "but": {"0": "10fdbdb1c03d.mp3", "1": "e97346295776.mp3", "2": "6d9cf2bdec19.mp3"}, "i'd like a blue hat, please.": {"0": "df9054430091.mp3"}, "do you have it in black?": {"0": "2d784e7a9efa.mp3"}, "i'd like a red t-shirt, please.": {"0": "37d0ea5a5065.mp3"}, "hello, hello! what are you looking for?": {"1": "0f91d8b99e7f.mp3"}, "hi! i'd like a jacket, please.": {"0": "6a1a1d05350f.mp3"}, "great! what size do you need?": {"1": "c7768db5d7ca.mp3"}, "here you go. a red jacket, medium. beautiful!": {"1": "2162ae1a2c3f.mp3"}, "of course! blue, medium. here you go.": {"1": "6752d8c6648a.mp3"}, "thank you! how much is it?": {"0": "fb9b240b617c.mp3"}, "it's seventy dollars.": {"1": "bbc1e462c927.mp3"}, "seventy? sorry, i have sixty dollars.": {"0": "65d5f287c0bd.mp3"}, "hmm… you are my friend. fifty-five dollars!": {"1": "1739450791ec.mp3"}, "thank you, tony! i'll take it!": {"0": "dddb4d2843f6.mp3"}, "cash or card?": {"1": "a1edf7d5b469.mp3"}, "cash, please.": {"0": "3042ccd7acc9.mp3"}, "perfect! you look great. come back soon!": {"1": "a811ad53056b.mp3"}, "card, please.": {"0": "77001b91f659.mp3"}, "no problem, my friend. see you later!": {"1": "b55882269f32.mp3"}, "red? i'd like a blue one, please.": {"0": "ca051c900409.mp3"}, "i like red! how much is it?": {"0": "425098de1621.mp3"}, "the red one is forty-five dollars.": {"1": "ae49e1e6d752.mp3"}, "forty-five? i'll take it!": {"0": "60795bc0c4a9.mp3"}, "red is the color of new york! thank you!": {"1": "fb1d05ab8dfc.mp3"}, "medium, please.": {"0": "2614f37841fa.mp3"}, "a blue jacket, please.": {"0": "c1605192a8ce.mp3"}, "blue is a great color! what size do you need?": {"1": "4222e5488f12.mp3"}, "hello, my friend! i'm tony, from the clothing store.": {"1": "3224c4b2b32d.mp3"}, "this is soho. my store is on this street.": {"1": "00b38be9f719.mp3"}, "the buildings are very old, and the stores are new.": {"1": "7739869ed518.mp3"}, "you can buy a black jacket for ninety dollars.": {"1": "3ef85828c48e.mp3"}, "for you, seventy!": {"1": "d6aaa9f6ae07.mp3"}, "merry christmas from rockefeller center!": {"1": "1fa6bbec943b.mp3"}, "the tree is very tall and it has many lights.": {"1": "40d0c55a03d4.mp3"}, "you can see red, blue and green lights.": {"1": "c506a6eb665c.mp3"}, "people skate next to the tree.": {"1": "9dbeffe9007e.mp3"}, "it's cold! take a jacket and a hat.": {"1": "5adf5c7477ec.mp3"}, "small": {"0": "12c83c7f4127.mp3"}, "medium": {"0": "de7cf44b2a7d.mp3"}, "large": {"0": "1a5ce0de6888.mp3"}, "size": {"0": "3f2e1d0a7b49.mp3"}, "need": {"0": "91d1d1b6e70d.mp3"}, "cash": {"0": "19cea3d4ca7c.mp3"}, "great!": {"0": "e34ef1ae2e69.mp3"}, "the movie is at seven.": {"0": "43b5f46f19fb.mp3", "1": "b8aa36df2593.mp3", "2": "0564fe4116e2.mp3"}, "dinner is at six.": {"0": "2dbe3f796aa8.mp3", "1": "df5f06774bca.mp3", "2": "81d3df1b5ba7.mp3"}, "the concert is on friday.": {"0": "c24df2458467.mp3", "1": "d66a6f570e11.mp3", "2": "6e7468673b37.mp3"}, "where is the game?": {"0": "58abb0d97549.mp3", "1": "fe302bcead40.mp3", "2": "b5553ff4f35f.mp3"}, "monday": {"0": "c74ffac4b975.mp3"}, "tuesday": {"0": "f0a4b2d50fac.mp3"}, "wednesday": {"0": "ed9e3b472ed5.mp3"}, "thursday": {"0": "11bd4c617fcb.mp3"}, "friday": {"0": "f90d32a7a654.mp3"}, "saturday": {"0": "fcc3deb7eb40.mp3"}, "sunday": {"0": "282863f66ff5.mp3"}, "one o'clock": {"0": "8ea6747629ab.mp3"}, "two thirty": {"0": "97a7ffd6038a.mp3"}, "three fifteen": {"0": "24eb6a7be4e0.mp3"}, "four o'clock": {"0": "89a9eae13e51.mp3"}, "five forty-five": {"0": "93ab2e49c3b5.mp3"}, "six thirty": {"0": "4dbbbbc76e0f.mp3"}, "seven o'clock": {"0": "16ede518ae08.mp3"}, "eight fifteen": {"0": "3b58c90cd34d.mp3"}, "nine thirty": {"0": "a440f958250d.mp3"}, "ten o'clock": {"0": "5c11551c7ca3.mp3"}, "eleven forty-five": {"0": "785c0e8185b3.mp3"}, "twelve o'clock": {"0": "125565a92625.mp3"}, "tree": {"0": "68d94e3fae70.mp3", "1": "ac55e235c9a5.mp3", "2": "e59b2baea5a1.mp3"}, "thin": {"0": "a5136ba162f7.mp3", "1": "1436e021b9ce.mp3", "2": "f73508469830.mp3"}, "tin": {"0": "d54760e41703.mp3", "1": "d6ce3f466efb.mp3", "2": "4e7cf9dd36b3.mp3"}, "thank": {"0": "3744ee7a235f.mp3", "1": "3b9429547e48.mp3", "2": "60a1d7f570b4.mp3"}, "tank": {"0": "7176ae899dcb.mp3", "1": "48234a536527.mp3", "2": "51638a15c956.mp3"}, "the movie is at eight.": {"0": "b55f724f4d2e.mp3"}, "see you tomorrow!": {"0": "8802d6837047.mp3"}, "hey, alex! are you free on thursday?": {"1": "5e0d92a6732e.mp3"}, "sorry, i'm busy on thursday.": {"0": "771adc6715b5.mp3"}, "ok! what about friday? there's a movie and there's a concert.": {"1": "be0b84cad11d.mp3"}, "the movie!": {"0": "02ac4314462e.mp3"}, "the movie is at five thirty.": {"1": "f9219404fd91.mp3"}, "five thirty? sorry, i'm busy.": {"0": "dc51df088cfb.mp3"}, "no problem! there's a movie at eight fifteen.": {"1": "17a86adbc831.mp3"}, "eight fifteen is great!": {"0": "b6f19dd2abe0.mp3"}, "dinner first? there's pizza next to the theater.": {"1": "7067f6032ba4.mp3"}, "yes! dinner at seven?": {"0": "84f0455381b7.mp3"}, "perfect! friday, pizza at seven. see you!": {"1": "60306fd1b494.mp3"}, "no, thank you. see you at eight!": {"0": "5f39bc92bd59.mp3"}, "ok! friday at eight. i'll buy the popcorn!": {"1": "1d61d90c37fe.mp3"}, "eight fifty?": {"0": "cbde2b7744c0.mp3"}, "fifteen! one, five. eight fifteen.": {"1": "a52a07358899.mp3"}, "oh, eight fifteen. great!": {"0": "f44644f74583.mp3"}, "is there a movie at eight?": {"0": "b8c489566716.mp3"}, "the concert!": {"0": "3c4050fa90bc.mp3"}, "the concert is at nine. it's twenty dollars.": {"1": "117b09358ae5.mp3"}, "at nine? great!": {"0": "283b9939f633.mp3"}, "dinner at seven thirty?": {"1": "ea308169f6db.mp3"}, "yes! see you at seven thirty.": {"0": "4cf08ba713ed.mp3"}, "ok! friday is going to be great!": {"1": "810376d55da0.mp3"}, "no, thank you. see you at the concert!": {"0": "63ebe4c3379d.mp3"}, "twenty dollars? what time is the movie?": {"0": "bedd67d37131.mp3"}, "what time is the movie?": {"0": "f81713e7a7b2.mp3"}, "no. are you free on friday?": {"0": "0c5673002b96.mp3"}, "yes, i'm free! there's a movie and there's a concert.": {"1": "94a4086a9a68.mp3"}, "on friday at seven.": {"0": "989ef168f105.mp3"}, "hi! it's friday night and i'm at the stadium.": {"1": "1e505aeef367.mp3"}, "the game starts at seven.": {"1": "ffcfa650eb47.mp3"}, "i have popcorn and a big bottle of water.": {"1": "0bb9ce1f5e48.mp3"}, "it's ten o'clock now, and the game is not over!": {"1": "2b4d2eabdfaa.mp3"}, "are you free next saturday?": {"1": "8ab5e711c739.mp3"}, "this is lincoln center on saturday night.": {"1": "df1c40c6928f.mp3"}, "you can see concerts, dance and theater here.": {"1": "d630509ff1c5.mp3"}, "the concert is at eight thirty.": {"1": "5b85a3b9bcf9.mp3"}, "first, dinner at six!": {"1": "f786c99ea062.mp3"}, "the fountain is my favorite place.": {"1": "5bdae190b39c.mp3"}, "today": {"0": "48b8188a2682.mp3"}, "tomorrow": {"0": "44f03e55bbc4.mp3"}, "morning": {"0": "1de130f80858.mp3"}, "afternoon": {"0": "1eececab0c57.mp3"}, "night": {"0": "8feb0599edbc.mp3"}, "free": {"0": "e60c90e52bd3.mp3"}, "busy": {"0": "0b250f9b391a.mp3"}, "i'd like a cake, please.": {"0": "205508362d8c.mp3", "1": "d6315c6396e9.mp3", "2": "5a146e0023e8.mp3"}, "a red balloon.": {"0": "67dd4a14acee.mp3", "1": "aa741d13085b.mp3", "2": "7f1d1865ca11.mp3"}, "this is my gift.": {"0": "38623e77be5b.mp3", "1": "4e3dcf6a0557.mp3", "2": "c83f3a139600.mp3"}, "it's a candle.": {"0": "223dddba8727.mp3", "1": "260c9d34c4d0.mp3", "2": "e04c190d14da.mp3"}, "january": {"0": "b10400474177.mp3"}, "february": {"0": "44a3129e0c4f.mp3"}, "march": {"0": "9baf3fe97352.mp3"}, "april": {"0": "8aff3a7fe562.mp3"}, "may": {"0": "df8ddd3ba67e.mp3"}, "june": {"0": "d28205fa1baf.mp3"}, "july": {"0": "7f3ff8cc5bda.mp3"}, "august": {"0": "81a75d29b616.mp3"}, "september": {"0": "89f52d66d209.mp3"}, "october": {"0": "22d84f44eb82.mp3"}, "november": {"0": "34634024f7e4.mp3"}, "december": {"0": "d620d23e6b1f.mp3"}, "first": {"0": "abe7af4b1b0c.mp3"}, "second": {"0": "83b9bd59b50a.mp3"}, "third": {"0": "a403bd02d140.mp3"}, "fourth": {"0": "4d522259cdd5.mp3"}, "fifth": {"0": "3ca045d4bc28.mp3"}, "tenth": {"0": "116af10497ab.mp3"}, "twelfth": {"0": "7e7f5c869565.mp3"}, "fifteenth": {"0": "4c90fd1a8941.mp3"}, "twentieth": {"0": "63291d98e74d.mp3"}, "thirty-first": {"0": "d1b48a2e7a8e.mp3"}, "pan": {"0": "18572ef18d9f.mp3", "1": "cd4ce736ee23.mp3", "2": "4910ca237b1f.mp3"}, "bed": {"0": "0f91f3978d5d.mp3", "1": "5232d952bf9e.mp3", "2": "088e8b2044ab.mp3"}, "bad": {"0": "9404ed229f0f.mp3", "1": "9b4d8eb1e2a4.mp3", "2": "86a3374ee782.mp3"}, "men": {"0": "2a9ab908a501.mp3", "1": "1e461daf0f6b.mp3", "2": "0e6106e8e973.mp3"}, "this gift is for you.": {"0": "ad84141e6398.mp3"}, "the party is on saturday.": {"0": "ddc98d08957b.mp3"}, "alex! a coffee for you. and a question: when is your birthday?": {"0": "8289ca9ca7f4.mp3"}, "it's in october.": {"1": "f30df01e0653.mp3"}, "october! what day?": {"0": "0fadff4e6091.mp3"}, "october twelfth.": {"1": "dd4cf00db164.mp3"}, "nice! my birthday is on saturday. can you come to my party?": {"0": "8785c31da330.mp3"}, "yes, i can! what time?": {"0": "8f60f0b3e9e1.mp3", "1": "bd4243ff0640.mp3"}, "at six. is that ok?": {"0": "a6c656988612.mp3"}, "sorry, i'm busy at six. at seven?": {"1": "c0c9fb66a8fa.mp3"}, "no problem! the cake is at eight.": {"0": "fb9d7cb002aa.mp3"}, "great! where is the party?": {"1": "d72dc240bb89.mp3"}, "at my house. 45 bridge street. it's next to the park.": {"0": "fafcd44b1303.mp3"}, "45 bridge street. thank you!": {"1": "15d82f5ec3e8.mp3"}, "bring a friend! see you on saturday!": {"0": "93100a33cb1c.mp3"}, "see you! and happy birthday, emma!": {"1": "e4655b9e6e2c.mp3"}, "thank you, alex! you are a great friend!": {"0": "5e53d451f919.mp3"}, "i have a gift for you!": {"1": "8c09eb37b90e.mp3"}, "sure! forty-five, bridge street.": {"0": "b79e8348acd6.mp3"}, "great! what time is the party?": {"1": "d2e8b68098a4.mp3"}, "sorry, i can't.": {"0": "ea63f5d62a35.mp3", "1": "2d6d91997f47.mp3"}, "oh no! the cake is at eight. can you come at eight?": {"0": "72a2c07b4cc0.mp3"}, "at eight? i can come!": {"1": "43cde66c8e94.mp3"}, "sorry, i can't. happy birthday, emma!": {"1": "daadf870b834.mp3"}, "thank you, alex! i'll keep some cake for you.": {"0": "f53585934220.mp3"}, "my birthday is on october twelfth.": {"1": "d0d334719cf6.mp3"}, "hi! it's april, and it's spring in brooklyn.": {"0": "c9d1c5e7a06f.mp3"}, "the trees are pink and white.": {"0": "8d2ee18baa6d.mp3"}, "my birthday is on may tenth.": {"0": "9f730bfb4d13.mp3"}, "every year i come here with my friends.": {"0": "50d8fce22d9d.mp3"}, "can you come with us?": {"0": "7b262264cccc.mp3"}, "today is july fourth, independence day.": {"0": "c78d64a23e38.mp3"}, "at nine thirty you can see the fireworks.": {"0": "6b4eb8cb2085.mp3"}, "they are red, white and blue.": {"0": "0fdbd0e1e3ad.mp3"}, "we eat cake and cookies by the river.": {"0": "dc1d4413d7fe.mp3"}, "when is independence day in colombia?": {"0": "fc4e9452c207.mp3"}, "yes, i can!": {"0": "96d3d2477b46.mp3"}, "for": {"0": "b8e834fb605e.mp3"}, "birthday": {"0": "4e7d3f51c679.mp3"}, "month": {"0": "100fb701027c.mp3"}, "this is my mother.": {"0": "4bc72ac6bd24.mp3", "1": "a035d328483c.mp3", "2": "2bacf94ef669.mp3"}, "he's my father.": {"0": "398da31b28d2.mp3", "1": "e11ece19b430.mp3", "2": "7b4283b340a6.mp3"}, "he's my brother.": {"0": "6e78487b307b.mp3", "1": "85bbc470a873.mp3", "2": "6a415f0e8a05.mp3"}, "grandmother": {"0": "32e16083e9ef.mp3"}, "grandfather": {"0": "c93eea17b746.mp3"}, "wife": {"0": "81838fc5c331.mp3"}, "husband": {"0": "b4b95230846b.mp3"}, "son": {"0": "b1f2ded5427c.mp3"}, "daughter": {"0": "a384e37b5358.mp3"}, "baby": {"0": "9fa3805671de.mp3"}, "girlfriend": {"0": "591c0340fbbc.mp3"}, "boyfriend": {"0": "5a5a5ccb2670.mp3"}, "cousins": {"0": "1f64f97d8307.mp3"}, "dog": {"0": "1cb051c54c06.mp3"}, "cat": {"0": "1e29d0c0157a.mp3"}, "he": {"0": "b7aa71bfaf50.mp3", "1": "b3e5f91c159d.mp3", "2": "5ef2d613565e.mp3"}, "she": {"0": "f288f1a8b357.mp3", "1": "da6391467168.mp3", "2": "d9eb9b404422.mp3"}, "this": {"0": "2323c6bda7d5.mp3", "1": "1eb5bda6dfb3.mp3", "2": "28715a20ab06.mp3"}, "these": {"0": "be17c44b653a.mp3", "1": "4e6243e390f8.mp3", "2": "c51745b13508.mp3"}, "his": {"0": "b9823d689cd5.mp3", "1": "149e7762ea63.mp3", "2": "ca1c212959e5.mp3"}, "he's": {"0": "cbc6b391036d.mp3", "1": "4d69c35ff9b7.mp3", "2": "30060ebcfc7e.mp3"}, "her name is luna.": {"0": "d097081f8f6f.mp3"}, "alex, come here! look at my photos.": {"2": "2ff3ba4ecf89.mp3"}, "hi, ruth! who's this?": {"1": "a2e928ff3e81.mp3"}, "this is my son, daniel. and these are his daughters.": {"2": "4d7608ec49ff.mp3"}, "they are beautiful! how old are they?": {"1": "2af9ebaee82d.mp3"}, "they are six and nine. and you? do you have brothers or sisters?": {"2": "52467a219138.mp3"}, "yes! i have a sister. look!": {"1": "b6623ed28c33.mp3"}, "lovely! what's her name?": {"2": "f216d876bcae.mp3"}, "her name is sofía.": {"1": "9e1ba4ce707b.mp3"}, "how old is she?": {"2": "2a9649894afc.mp3"}, "she's eighteen years old.": {"1": "5fd6ff22a11a.mp3"}, "and who's this? so cute!": {"2": "589f8501a80d.mp3"}, "this is max, my dog!": {"1": "d86414cbcc66.mp3"}, "i have a cat. her name is coco. would you like to see her?": {"2": "b49f1828512b.mp3"}, "yes, please! where is she?": {"1": "3104f60d59f7.mp3"}, "she's on the books! come, coco!": {"2": "57ee6b40edb2.mp3"}, "sorry, i'm busy now. see you tomorrow!": {"1": "4bba0793549e.mp3"}, "see you tomorrow, dear. say hi to your sister!": {"2": "3ad37f4a2ef5.mp3"}, "he's my dog. his name is max.": {"1": "86f6f9ffe22b.mp3"}, "she's eighteen.": {"1": "2714f6ec7e9a.mp3"}, "yes. look! she's my sister.": {"1": "ca26a73a7586.mp3"}, "is he your brother?": {"1": "958ac90e3878.mp3"}, "no, no! daniel is my son. i'm his mother!": {"2": "d7cd034ef034.mp3"}, "oh, sorry! and how old are his daughters?": {"1": "8d42ba9580e4.mp3"}, "is this your family?": {"1": "ce42bf09238d.mp3"}, "hello, dear! this is chinatown.": {"2": "01f010d7d3ec.mp3"}, "my grandmother's house was on this street.": {"2": "807c1fea27aa.mp3"}, "now my sister has a small restaurant here.": {"2": "7b7b24e6a347.mp3"}, "her name is rose, and she cooks every day.": {"2": "d8babb835d37.mp3"}, "the red lanterns are beautiful at night.": {"2": "f7d5a078f450.mp3"}, "look at this street in brooklyn!": {"2": "ebdfed580598.mp3"}, "the big blue bridge is the manhattan bridge.": {"2": "16ff3dfa4792.mp3"}, "my son takes photos here with his camera.": {"2": "89b22a4e8991.mp3"}, "he has a wife and two daughters.": {"2": "adc7187bf958.mp3"}, "who is in your family?": {"2": "f2ac09222def.mp3"}, "i have": {"0": "18a16ecbd81d.mp3"}, "she has": {"0": "653c0f734d06.mp3"}, "he has": {"0": "0862b190f94b.mp3"}, "his name": {"0": "4e9ce0715c97.mp3"}, "her name": {"0": "5ab642ac6fbd.mp3"}, "mom": {"0": "d66ba7392525.mp3"}, "dad": {"0": "6fa5950f27d8.mp3"}, "who": {"0": "503b07253edc.mp3"}, "it's sunny.": {"0": "b776b3b09a33.mp3", "1": "20001f178247.mp3", "2": "e16637b2462e.mp3"}, "it's raining.": {"0": "7b057fea2527.mp3", "1": "f6c33f96febb.mp3", "2": "c1b44aa6859f.mp3"}, "it's very cold!": {"0": "bd08959563dc.mp3", "1": "7f172b625385.mp3", "2": "775763909062.mp3"}, "it's windy.": {"0": "c3563512b764.mp3", "1": "95b560330922.mp3", "2": "e6c09d302a70.mp3"}, "happy": {"0": "a0a3337a6dd0.mp3"}, "sad": {"0": "b7cbc3d35b83.mp3", "1": "8d024a956389.mp3", "2": "b603375c611f.mp3"}, "sleepy": {"0": "145cdccce5e3.mp3"}, "hungry": {"0": "2aab673b43be.mp3", "1": "5e12490aca50.mp3", "2": "4b0a43f1ad78.mp3"}, "thirsty": {"0": "c2114c7b798a.mp3"}, "sick": {"0": "40cb26295363.mp3"}, "angry": {"0": "ba81f0c6d8e1.mp3", "1": "c7ff1bdd140a.mp3", "2": "384ff4996f2b.mp3"}, "scared": {"0": "7b1376920cd6.mp3"}, "bored": {"0": "8087f4db8414.mp3"}, "nervous": {"0": "fc31d2d9859e.mp3"}, "fine": {"0": "1617ce88a678.mp3"}, "said": {"0": "8f6bcc824f66.mp3", "1": "4df66b93609e.mp3", "2": "37d967ffc91a.mp3"}, "hot": {"0": "3b20088e8046.mp3", "1": "63884461b0d0.mp3", "2": "5544aec86231.mp3"}, "i'm hungry.": {"0": "d0a629d152d9.mp3"}, "it's very cold today.": {"0": "1f96e7ba2e25.mp3"}, "i like coffee, but i don't like tea.": {"0": "ef68e3308fb2.mp3"}, "it's raining today.": {"0": "3b3a11b76696.mp3"}, "oh no, it's raining! come under my umbrella.": {"2": "ea627ef8da13.mp3"}, "thank you! i don't like the rain.": {"0": "22195ea4476c.mp3"}, "i'm maya. you look tired! how are you feeling?": {"2": "9624432599c7.mp3"}, "i'm alex. i'm tired and hungry.": {"0": "42dc1e5d3bab.mp3"}, "there's a café next to the park. do you like hot chocolate?": {"2": "2381534afab5.mp3"}, "yes! i love chocolate.": {"0": "524d0ccdab04.mp3"}, "me too! and what music do you like?": {"2": "04528da698a8.mp3"}, "i like jazz.": {"0": "290e81bd98d7.mp3"}, "really? there's a concert tonight! can you come?": {"2": "6397b6e6a566.mp3"}, "at eight! first, the café. let's go!": {"2": "94b74bd62745.mp3"}, "sorry, i'm very tired. another day!": {"0": "bd2127bf80a3.mp3"}, "no problem. take my umbrella! see you, alex.": {"2": "f8aed14ebaeb.mp3"}, "i don't like music.": {"0": "760d1523a85b.mp3"}, "what? no music? so, what do you like?": {"2": "1c46c4e98ff5.mp3"}, "i like movies and books.": {"0": "665c3aaa3172.mp3"}, "me too! look, it's sunny now!": {"2": "d7bef31154aa.mp3"}, "i like dogs and cats!": {"0": "856ce6a28564.mp3"}, "no, i don't like chocolate. i like tea.": {"0": "7415a2eee0e6.mp3"}, "tea is great too! what music do you like?": {"2": "78e12635faa6.mp3"}, "i'm alex. i'm tired. and you?": {"0": "38a9010d3dc3.mp3"}, "i'm happy! i love the rain. are you hungry?": {"2": "5ab41904832a.mp3"}, "yes, i'm very hungry!": {"0": "9d2921397f41.mp3"}, "thank you! it's very cold.": {"0": "608ca1bd08b5.mp3"}, "it's sunny today.": {"0": "ecc563d0425f.mp3"}, "hi, i'm maya! it's sunny and hot today.": {"2": "4171752d2551.mp3"}, "i like this park on sundays.": {"2": "b87e4070c92b.mp3"}, "we have sandwiches, fruit and cold water.": {"2": "47b34bd0b408.mp3"}, "the dogs are happy, but my cat doesn't like the park.": {"2": "a04f5ab3a19a.mp3"}, "what do you like to do on sundays?": {"2": "31cef6a556bd.mp3"}, "it's raining, and i'm in a small jazz club.": {"2": "6135a78a41cb.mp3"}, "i like the piano, and i love this music.": {"2": "dfdaa914ae92.mp3"}, "the place is warm, and the people are nice.": {"2": "b8ad7db697c4.mp3"}, "i was sad this morning. now i'm happy!": {"2": "9ee12dc5b3a1.mp3"}, "are you tired, or can you come?": {"2": "db05457c589a.mp3"}, "weather": {"0": "7b014adf3ac7.mp3"}, "because": {"0": "3d1d26854f3b.mp3"}, "i love chocolate!": {"0": "5c64a6d714dc.mp3"}, "i eat breakfast at eight.": {"0": "81c8983a9e10.mp3", "1": "3569b452edf7.mp3", "2": "6fa96c06f607.mp3"}, "i work in the afternoon.": {"0": "a4a1521349e4.mp3", "1": "c3a43ae812f4.mp3", "2": "19c3ab3f3855.mp3"}, "i sleep at night.": {"0": "84602a49929d.mp3", "1": "2104f391be09.mp3", "2": "5d8f26ffc5bd.mp3"}, "take a shower": {"0": "3eb065cdaec1.mp3"}, "brush my teeth": {"0": "369b6690351b.mp3"}, "cook": {"0": "582923d3d83e.mp3"}, "study": {"0": "b3c8767721a2.mp3"}, "read": {"0": "bd2327b93be1.mp3"}, "watch tv": {"0": "314eb20405ba.mp3"}, "exercise": {"0": "3108b85735d6.mp3"}, "go home": {"0": "f17f53103888.mp3"}, "call my mom": {"0": "c1056558b5f0.mp3"}, "clean the house": {"0": "fc13092fbb75.mp3"}, "buy food": {"0": "c15e34e764ce.mp3"}, "listen to music": {"0": "4aa4c2fe3337.mp3"}, "walk": {"0": "19ae26f396c3.mp3", "1": "2b7fdeb6da89.mp3", "2": "6478070f9c20.mp3"}, "slip": {"0": "cdf4310fd091.mp3", "1": "ec29820f6b49.mp3", "2": "54fc3d4b88f3.mp3"}, "eat": {"0": "e828645db9e4.mp3", "1": "b1aca3e84f8f.mp3", "2": "2c03e2a5fae4.mp3"}, "it": {"0": "57738469db42.mp3", "1": "67030aa0bcac.mp3", "2": "014f763d41cb.mp3"}, "i study english every day.": {"0": "201b221632ce.mp3"}, "good morning, new york! today we have alex. how are you feeling?": {"1": "2f6f033364aa.mp3"}, "i'm happy to be here!": {"0": "e1f7b3568c26.mp3"}, "so, alex, what do you do in the morning?": {"1": "f904666b19e1.mp3"}, "i wake up at six and i eat breakfast.": {"0": "9a0468193c9c.mp3"}, "at six! that's early. where do you work?": {"1": "efae23ef8222.mp3"}, "i work at a café.": {"0": "7880d5ad55ab.mp3"}, "nice! and how do you go to work?": {"1": "83ec5063eca0.mp3"}, "i go by bus.": {"0": "6b77fbcd3d9e.mp3"}, "and what do you do at night?": {"1": "8e19641c9ea2.mp3"}, "i study english every night.": {"0": "e9ecaf846215.mp3"}, "your english is great! what song would you like?": {"1": "e520550a10ce.mp3"}, "i like jazz. jazz, please!": {"0": "4b27c80fe088.mp3"}, "jazz for alex! have a great day, new york!": {"1": "010dcd4241ea.mp3"}, "a song for my family, please!": {"0": "52b25fc0425f.mp3"}, "this song is for alex's family in colombia!": {"1": "fe6fdbcaaf47.mp3"}, "i study, and then i go to bed.": {"0": "d319c188ac5b.mp3"}, "i go by bike.": {"0": "3b38857ec81d.mp3"}, "i walk. it's next to my house.": {"0": "84a0823cc552.mp3"}, "your job. where do you work?": {"1": "3024f0d4fa59.mp3"}, "i wake up at six. then i take a shower.": {"0": "4a6bfcfb7682.mp3"}, "i'm nervous!": {"0": "321def11f9fb.mp3"}, "don't worry! it's only two million people!": {"1": "ade2f53e7637.mp3"}, "oh no! ok, i'm ready.": {"0": "4a1f7e056493.mp3"}, "i study at night.": {"0": "6a013a394252.mp3"}, "good morning! i'm ben, from the radio.": {"1": "d8dfc57ef725.mp3"}, "i wake up at five every day.": {"1": "cd005f2062c7.mp3"}, "i go to work by boat! this is the staten island ferry.": {"1": "5d6c834e88d4.mp3"}, "it's orange, and it's free.": {"1": "e6afb23f577a.mp3"}, "in the morning i drink coffee and look at the statue.": {"1": "265514e10be7.mp3"}, "this is manhattanhenge.": {"1": "077e8fae117b.mp3"}, "a few days a year, the sun goes down in the middle of the street.": {"1": "6ca250723132.mp3"}, "i finish work at six, and i walk here with my wife.": {"1": "7ce248d55243.mp3"}, "people stop and take photos.": {"1": "bab6109a0134.mp3"}, "at ten i go to bed, tired and happy.": {"1": "40e9b75428fd.mp3"}, "every day": {"0": "095eab36b85a.mp3"}, "then": {"0": "b69753c48cf3.mp3"}, "in the morning": {"0": "4a2823de1422.mp3"}, "in the evening": {"0": "e2f4440654de.mp3"}, "at night": {"0": "d7033fb54758.mp3"}, "eat lunch": {"0": "28c2219bb855.mp3"}, "english": {"0": "3b1553b7a94a.mp3"}, "song": {"0": "fcb57569cdbb.mp3"}, "that's fifteen dollars, please.": {"1": "8aec9eadc161.mp3"}, "hi! my name is maya, and i'm from india.": {"2": "068ab32bc570.mp3"}, "my number is five, five, five, zero, one, eight, seven.": {"0": "8ead20c41588.mp3"}, "the movie is at eight thirty on friday.": {"1": "906a2b34ce0e.mp3"}, "my last name is ruiz. r, u, i, z.": {"0": "632cced68ed2.mp3"}, "do you have this jacket in blue?": {"2": "16831a7ed3fd.mp3"}, "i'm hungry and tired.": {"1": "4163181b266e.mp3"}, "this is my sister. she's eighteen.": {"0": "fc9a4396c00c.mp3"}, "can you come to my party on saturday?": {"2": "d35f4194ad8b.mp3"}, "i wake up at six, and i go to work by bike.": {"1": "2bfbfe7519bc.mp3"}, "it's cold and windy today. take a jacket!": {"2": "ab38f1a43623.mp3"}, "i have a sister.": {"0": "045d9f20e808.mp3"}, "see you on saturday at seven.": {"1": "3ee4f470b296.mp3"}, "i like music, but i don't like the rain.": {"2": "617eab434cd2.mp3"}, "hello! my name is alex, and i'm from colombia.": {"0": "f686aa761a19.mp3"}, "excuse me, where is the subway?": {"0": "ed53c413411d.mp3"}, "i wake up at seven, and i go to work by bus.": {"0": "01c58c60b092.mp3"}, "good evening! welcome to gate twelve. can i have your last name, please?": {"0": "936cfb565ce8.mp3"}, "good evening! it's ruiz. r, u, i, z.": {"1": "c0fc7c1bd20f.mp3"}, "thank you, alex. where are you from?": {"0": "0abe16016e84.mp3"}, "colombia! i love colombian coffee. do you like new york?": {"0": "8e5207954b73.mp3"}, "yes, i love it! i have many friends here.": {"1": "f333b14a74cc.mp3"}, "nice! who's in this photo on your phone?": {"0": "81d2c1101b87.mp3"}, "this is emma, and this is leo. they are my friends.": {"1": "ddd349d313d1.mp3"}, "great photo! what time is your flight?": {"0": "b791561727c0.mp3"}, "it's at nine fifteen.": {"1": "0825a334c3bf.mp3"}, "ok. there's a small problem: the flight is now at ten thirty, because of the snow.": {"0": "75755f552e9a.mp3"}, "at ten thirty? ok. where is the café?": {"1": "6a6b1f350a13.mp3"}, "go straight and turn right. it's next to the bookstore.": {"0": "f34d858b5615.mp3"}, "straight and right. thank you!": {"1": "8a51b4260a5d.mp3"}, "one more question: window or aisle?": {"0": "3b49d0175fbb.mp3"}, "window, please! i'd like to see the city.": {"1": "3fe70f7f3c00.mp3"}, "seat 12a. your english is great, alex! have a nice flight!": {"0": "6914f83525d9.mp3"}, "aisle, please. i'd like to sleep.": {"1": "8c6b41ac08d2.mp3"}, "seat 12c. good night, and have a nice flight!": {"0": "95827cf2bf04.mp3"}, "can i stay in new york?": {"1": "ed8e5dfeb0bd.mp3"}, "ha ha! come back for a1, alex. we'll be here!": {"0": "b91138529c10.mp3"}, "i don't understand. more slowly, please.": {"1": "b24eeb413743.mp3"}, "snow. new time: ten… thirty.": {"0": "4920bf4bebaa.mp3"}, "oh, ten thirty! thank you. where is the café?": {"1": "3d54a03a3074.mp3"}, "ten thirty. ok! i'm tired, but i'm happy.": {"1": "d9bb46e0c9a9.mp3"}, "i understand. would you like a hot chocolate?": {"0": "4dde65980102.mp3"}, "yes, please! how much is it?": {"1": "7045a47ad833.mp3"}, "for you, it's free! here you go.": {"0": "38dceee26f5d.mp3"}, "thank you, kim! you are very nice.": {"1": "01a876692e5e.mp3"}, "no, thank you. where is the café?": {"1": "878d92f74376.mp3"}, "oh no! i'm very tired.": {"1": "87a9abd3dd67.mp3"}, "your flight. what time?": {"0": "138ac434c777.mp3"}, "at nine fifteen.": {"1": "f54ba9913198.mp3"}, "this is my family in new york!": {"1": "c4f8e31f549a.mp3"}, "yes, but i don't like the rain.": {"1": "73ed793e29a0.mp3"}, "i like the sun too! and who's in this photo on your phone?": {"0": "d3d56ed32ec7.mp3"}, "hello! my last name is ruiz.": {"1": "f554ff86443f.mp3"}, "congratulations, my friend!": {"0": "7059e37c1036.mp3"}, "you can say your name, your age and your address in english.": {"0": "a31b6eed2433.mp3"}, "you can buy a coffee, take the subway and make a plan.": {"0": "e698b1fb2090.mp3"}, "emma, leo, ruth and all your friends say hello.": {"0": "79beb0875db7.mp3"}, "new york is your city now!": {"0": "ff6bb4f435d5.mp3"}, "it's six in the morning, and the sky is orange and pink.": {"1": "54c13bbe5c38.mp3"}, "you are tired, but you are very happy.": {"1": "27c47fa79aff.mp3"}, "you have a passport with many stamps.": {"1": "bb88832947bd.mp3"}, "the next trip is english a1.": {"1": "1cc5255fa124.mp3"}, "see you there!": {"1": "2e0a5d336235.mp3"}, "good morning!": {"0": "f0db9dff8f70.mp3", "1": "fe57b02910dc.mp3", "2": "7f7c4ed17c56.mp3"}, "good afternoon!": {"0": "b35e3cc540d2.mp3", "1": "17e0e4576146.mp3", "2": "ee512562408a.mp3"}, "good evening!": {"0": "c4a762f1ca9d.mp3", "1": "71172b588192.mp3", "2": "faaccd80aa8e.mp3"}, "good night!": {"0": "1bfa735f3302.mp3", "1": "cbe94ec3190d.mp3", "2": "202890ad01d2.mp3"}, "how are you?": {"0": "88385714df8b.mp3", "1": "b8565da0e7f2.mp3", "2": "d05820960776.mp3"}, "i'm fine, thank you.": {"0": "b98cc657904a.mp3", "1": "629d4b29627d.mp3", "2": "2d202f8539bc.mp3"}, "and you?": {"0": "8b4cc6f93cd4.mp3", "1": "006873b5265c.mp3", "2": "2709564ebe0f.mp3"}, "see you later!": {"0": "89966f888e54.mp3", "1": "97846c648f44.mp3", "2": "c49641fe48c3.mp3"}, "he's sam.": {"0": "c8f902a4ed5e.mp3", "1": "f01b9d9e5ef2.mp3", "2": "a141784d6866.mp3"}, "she's grace.": {"0": "b20b0f08b9eb.mp3", "1": "045a194064ca.mp3", "2": "0c80fbac63cf.mp3"}, "she's nina.": {"0": "f04fd85f950a.mp3", "1": "d4c2e7a71586.mp3", "2": "0b320f718a79.mp3"}, "he's ben.": {"0": "9b5bf383c462.mp3", "1": "82e0125d4001.mp3", "2": "5d0acb15f854.mp3"}, "they're my friends.": {"0": "3b07cb38b19e.mp3", "1": "ac14ed2c04fd.mp3", "2": "802613d1f754.mp3"}, "we're from colombia.": {"0": "1b745c4a555f.mp3", "1": "f1fef7351614.mp3", "2": "4626064244f8.mp3"}, "are you a student?": {"0": "8a34a51defc5.mp3", "1": "6dca5469aab9.mp3", "2": "56c14cb202b6.mp3"}, "no, i'm not.": {"0": "da5f8a5fc918.mp3", "1": "06fb07f1ad75.mp3", "2": "7f10303dedac.mp3"}, "hear": {"0": "2b633f9479f4.mp3", "1": "48a765126b12.mp3", "2": "f765caadfaaf.mp3"}, "ear": {"0": "ff7c832e0f5e.mp3", "1": "1beb875984ae.mp3", "2": "9de443d59dc9.mp3"}, "hair": {"0": "3c1d4a0b00fe.mp3", "1": "708403c18b1f.mp3", "2": "8ab3a361411d.mp3"}, "air": {"0": "48719febf148.mp3", "1": "122c5f78cd36.mp3", "2": "b79560ab7c05.mp3"}, "heat": {"0": "93b7ad6221a1.mp3", "1": "512a3d019cc2.mp3", "2": "24e7c9d4ca94.mp3"}, "i'm fine. and you?": {"0": "09745848eeca.mp3"}, "good morning! how are you?": {"0": "37efca0c7280.mp3"}, "i'm fine, thank you. and you?": {"0": "7740aea3ead2.mp3", "1": "c116d98537a7.mp3"}, "hello! good morning!": {"0": "dd9a76f49bfc.mp3"}, "how are you today?": {"0": "b5b55a1021ad.mp3"}, "i'm fine too, thank you!": {"0": "99889abb515b.mp3"}, "bye! see you later!": {"1": "fb89a7918b33.mp3"}, "see you later! come back soon!": {"0": "ff9a9ef55659.mp3"}, "good! have a nice day!": {"0": "e2aa734dd8fd.mp3"}, "thank you! bye!": {"1": "2fb14bf20da4.mp3"}, "bye! see you!": {"0": "df677ad31691.mp3"}, "hi!": {"1": "1300840d10d5.mp3"}, "good morning from new york!": {"0": "e56c52bb0c01.mp3"}, "i'm emma, and this is my café.": {"0": "e1356235ef34.mp3"}, "i'm fine, thank you!": {"0": "e6bacaa02449.mp3"}, "i'm": {"0": "cfcbdc6a37d9.mp3"}, "you're": {"0": "2cf52677ff56.mp3"}, "she's": {"0": "a7965149a7fb.mp3"}, "we're": {"0": "9a9a32891e16.mp3"}, "they're": {"0": "cedf64b151a2.mp3"}, "he's a student.": {"0": "b6f0739747ba.mp3", "1": "080b6b58e9bf.mp3", "2": "b7682452753d.mp3"}, "she's a student.": {"0": "e0f6542929cb.mp3", "1": "b3cac425c91c.mp3", "2": "7e70bd5afe61.mp3"}, "he's from colombia.": {"0": "f65c8d250583.mp3", "1": "f9345e4c3427.mp3", "2": "f4207c082592.mp3"}, "she's from colombia.": {"0": "f05662c9c9a6.mp3", "1": "8687ee65f082.mp3", "2": "c55073fceb58.mp3"}, "i'm not a student.": {"0": "1e07c5703fa5.mp3"}, "she's my friend.": {"0": "92ff8e546460.mp3"}, "hi, alex! she's grace, and he's sam.": {"1": "3c6a81dfe37f.mp3"}, "nice to meet you! i'm alex.": {"0": "3dc1d0e78a9c.mp3"}, "sam is from chicago. are you from chicago too?": {"1": "e5a0f2994d03.mp3"}, "no, i'm not. i'm from colombia.": {"0": "48049769a288.mp3"}, "look, that's nina. is she a student?": {"1": "61e7c1039c44.mp3"}, "yes, she is.": {"0": "2cd7f937e42f.mp3"}, "no, she's not! she works in the subway.": {"1": "69a088ff6bef.mp3"}, "oh! and you? are you a teacher?": {"0": "c125a93f92ae.mp3"}, "yes, i am! and now we're friends too.": {"1": "37837f7c0635.mp3"}, "ok. good night, leo!": {"0": "b28ba212d863.mp3"}, "good night, alex! see you later!": {"1": "f12e173717f1.mp3"}, "no, she's not.": {"0": "74e0239f5ff1.mp3"}, "right! she works in the subway.": {"1": "43c37cd0269e.mp3"}, "and you? are you a teacher?": {"0": "14c53319853b.mp3"}, "hi! are you friends?": {"0": "71457973917c.mp3"}, "yes, we are! we're good friends.": {"1": "f529d9d8f2eb.mp3"}, "yes, i am.": {"0": "4eddc4acad26.mp3"}, "hello! i'm grace.": {"0": "ce4d85970c66.mp3"}, "i'm from new york.": {"0": "7b37770b63b3.mp3"}, "this is my library. it's very old.": {"0": "3afb40d9af4c.mp3"}, "sam and nina are my friends.": {"0": "39898bd0dee6.mp3"}, "we're here every day. are you a student?": {"0": "b4fe8a3f6d32.mp3"}, "no, he's not.": {"0": "12b98e917deb.mp3"}, "teacher": {"0": "a6686ee744d4.mp3"}, "good evening! how are you?": {"2": "a1d0549e6821.mp3"}, "hi! my name is leo, and i'm from new york.": {"1": "66b79b94dfc3.mp3"}, "she's my friend. she's from chicago.": {"1": "4a05e3a4d571.mp3"}, "are you a teacher?": {"0": "a08e263ff63d.mp3"}, "i'd like a tea with milk, please.": {"0": "3deb45c917db.mp3"}, "my number is five, five, five, zero, one, two, nine.": {"1": "4909a8d5cf0f.mp3"}, "it's g, r, a, c, e.": {"0": "9fa98cb90740.mp3"}, "go straight and turn right. it's next to the park.": {"1": "bec86eb7941e.mp3"}, "it's on the left, next to the store.": {"0": "2468390677e6.mp3"}, "it's thirty dollars.": {"1": "51ccc64ac9b2.mp3"}, "a blue hat": {"0": "57c8f383113f.mp3"}, "it's cold and windy today.": {"0": "137254c38c44.mp3"}, "where is the airport?": {"0": "1ae67b05e6c7.mp3"}, "can i have your last name, please?": {"2": "77479dc3c9b3.mp3"}};
window.GUIA_PAQ={"f0db9dff8f70.mp3": ["s01", 0, 5997], "fe57b02910dc.mp3": ["s01", 5997, 6861], "7f7c4ed17c56.mp3": ["s01", 12858, 5565], "b35e3cc540d2.mp3": ["s01", 18423, 7005], "17e0e4576146.mp3": ["s01", 25428, 8301], "ee512562408a.mp3": ["s01", 33729, 6861], "c4a762f1ca9d.mp3": ["s01", 40590, 5709], "71172b588192.mp3": ["s01", 46299, 7005], "faaccd80aa8e.mp3": ["s01", 53304, 5421], "1bfa735f3302.mp3": ["s01", 58725, 5565], "cbe94ec3190d.mp3": ["s01", 64290, 6141], "202890ad01d2.mp3": ["s01", 70431, 4989], "88385714df8b.mp3": ["s01", 75420, 5853], "b8565da0e7f2.mp3": ["s01", 81273, 6861], "d05820960776.mp3": ["s01", 88134, 5565], "b98cc657904a.mp3": ["s01", 93699, 8445], "629d4b29627d.mp3": ["s01", 102144, 9021], "2d202f8539bc.mp3": ["s01", 111165, 8877], "8b4cc6f93cd4.mp3": ["s01", 120042, 5277], "006873b5265c.mp3": ["s01", 125319, 5853], "2709564ebe0f.mp3": ["s01", 131172, 4845], "89966f888e54.mp3": ["s01", 136017, 6141], "97846c648f44.mp3": ["s01", 142158, 7005], "c49641fe48c3.mp3": ["s01", 149163, 5565], "5cae270fd7cb.mp3": ["m02", 0, 3840], "d53604b58617.mp3": ["m02", 3840, 4080], "ab712f539e54.mp3": ["m02", 7920, 3720], "72584743c4d8.mp3": ["m02", 11640, 3960], "16b9ed7dbaf9.mp3": ["m02", 15600, 4320], "eaf11fe576e7.mp3": ["m02", 19920, 3840], "55288fd87255.mp3": ["m02", 23760, 4440], "28a4cf132e70.mp3": ["m02", 28200, 4680], "0a04d12d88b6.mp3": ["m02", 32880, 4320], "6908cbce4407.mp3": ["m02", 37200, 4560], "6ff0ed8c38e0.mp3": ["m02", 41760, 4800], "bb150252df94.mp3": ["m02", 46560, 4320], "719c672062ba.mp3": ["m02", 50880, 5280], "5bc2068514bb.mp3": ["m02", 56160, 6120], "c811f7a70356.mp3": ["m02", 62280, 5160], "28774d1b9dd8.mp3": ["m02", 67440, 6960], "834fdc838672.mp3": ["m02", 74400, 7680], "c4c862ea5788.mp3": ["m02", 82080, 6480], "0eb8cd8db974.mp3": ["m02", 88560, 6720], "4128aebbcd87.mp3": ["m02", 95280, 7200], "1fd473cdd89d.mp3": ["m02", 102480, 6360], "318f8c3061e9.mp3": ["m02", 108840, 6000], "a1d2255ab9f2.mp3": ["m02", 114840, 6480], "6e0d29e28cc4.mp3": ["m02", 121320, 5760], "c8f902a4ed5e.mp3": ["s02", 0, 5853], "f01b9d9e5ef2.mp3": ["s02", 5853, 6429], "a141784d6866.mp3": ["s02", 12282, 5133], "b20b0f08b9eb.mp3": ["s02", 17415, 6573], "045a194064ca.mp3": ["s02", 23988, 7005], "0c80fbac63cf.mp3": ["s02", 30993, 5853], "f04fd85f950a.mp3": ["s02", 36846, 5853], "d4c2e7a71586.mp3": ["s02", 42699, 7149], "0b320f718a79.mp3": ["s02", 49848, 5565], "9b5bf383c462.mp3": ["s02", 55413, 5565], "82e0125d4001.mp3": ["s02", 60978, 6861], "5d0acb15f854.mp3": ["s02", 67839, 5277], "3b07cb38b19e.mp3": ["s02", 73116, 7437], "ac14ed2c04fd.mp3": ["s02", 80553, 8301], "802613d1f754.mp3": ["s02", 88854, 7005], "1b745c4a555f.mp3": ["s02", 95859, 7869], "f1fef7351614.mp3": ["s02", 103728, 8445], "4626064244f8.mp3": ["s02", 112173, 7293], "8a34a51defc5.mp3": ["s02", 119466, 7293], "6dca5469aab9.mp3": ["s02", 126759, 8445], "56c14cb202b6.mp3": ["s02", 135204, 6717], "da5f8a5fc918.mp3": ["s02", 141921, 6861], "06fb07f1ad75.mp3": ["s02", 148782, 7725], "7f10303dedac.mp3": ["s02", 156507, 5997], "654cfb9b5210.mp3": ["m01", 0, 4440], "46f0dda55c98.mp3": ["m01", 4440, 4440], "eb464d876dac.mp3": ["m01", 8880, 4200], "c864abc266d7.mp3": ["m01", 13080, 3720], "9f1cf8479fc9.mp3": ["m01", 16800, 3840], "0713585a3226.mp3": ["m01", 20640, 3360], "219b252ed949.mp3": ["m01", 24000, 4080], "8717f34ab9fd.mp3": ["m01", 28080, 4320], "5f61204b2aee.mp3": ["m01", 32400, 3960], "51006bca3ffd.mp3": ["m01", 36360, 3960], "1ae6253f5178.mp3": ["m01", 40320, 4200], "c87e4236fdce.mp3": ["m01", 44520, 3840], "be18b7a9f32f.mp3": ["m01", 48360, 4200], "b83dd365ddad.mp3": ["m01", 52560, 4440], "56efa2fbce6c.mp3": ["m01", 57000, 3960], "d7fee2712b30.mp3": ["m01", 60960, 8280], "4afbe750be3e.mp3": ["m01", 69240, 8880], "96f991906f2e.mp3": ["m01", 78120, 7920], "df6e3811d781.mp3": ["m01", 86040, 5640], "c167dbf2b6a2.mp3": ["m01", 91680, 6120], "0a02ff2e219b.mp3": ["m01", 97800, 5400], "cbb2030cc02c.mp3": ["m01", 103200, 4560], "44f195c265c9.mp3": ["m01", 107760, 5280], "33e52b65e794.mp3": ["m01", 113040, 4320], "4ce533c2ba39.mp3": ["m03", 0, 3960], "d0f3b1996424.mp3": ["m03", 3960, 4320], "1e03667ed17b.mp3": ["m03", 8280, 3840], "1ed80bafe612.mp3": ["m03", 12120, 3840], "471157f38d05.mp3": ["m03", 15960, 3960], "f127e38d310c.mp3": ["m03", 19920, 3720], "31870ed87c1c.mp3": ["m03", 23640, 4560], "2551e37441b1.mp3": ["m03", 28200, 4920], "18ed2a727618.mp3": ["m03", 33120, 4320], "a70ffbdedfcb.mp3": ["m03", 37440, 3600], "2578baa1bcf3.mp3": ["m03", 41040, 3480], "16e44741b157.mp3": ["m03", 44520, 3480], "53b45f4a6330.mp3": ["m03", 48000, 4200], "7c8f8860e0f7.mp3": ["m03", 52200, 4320], "202c890d4180.mp3": ["m03", 56520, 3840], "572ae3940a5f.mp3": ["m03", 60360, 4920], "23f4920fcc03.mp3": ["m03", 65280, 5520], "9ee07592fdad.mp3": ["m03", 70800, 4800], "2447a36e7ac4.mp3": ["m03", 75600, 8040], "3317ab140134.mp3": ["m03", 83640, 8880], "b3f4af2e7b07.mp3": ["m03", 92520, 7920], "85e2b0235b32.mp3": ["m03", 100440, 6600], "f3e14da86055.mp3": ["m03", 107040, 7200], "9c9e7eaeb918.mp3": ["m03", 114240, 6120], "3d686d715fbc.mp3": ["m04", 0, 3720], "5b1d77963de9.mp3": ["m04", 3720, 3960], "ba510a88fc93.mp3": ["m04", 7680, 3360], "c627469d0a31.mp3": ["m04", 11040, 3840], "edf7e1ba47eb.mp3": ["m04", 14880, 3720], "d4d76bad3491.mp3": ["m04", 18600, 3600], "7cf495856d8e.mp3": ["m04", 22200, 4200], "cf2fd08e31ba.mp3": ["m04", 26400, 4560], "3a72aaf35476.mp3": ["m04", 30960, 3960], "dceb370a8d4b.mp3": ["m04", 34920, 4320], "0d0bbabd6387.mp3": ["m04", 39240, 4320], "c2639bea3271.mp3": ["m04", 43560, 4200], "d0770e607e88.mp3": ["m04", 47760, 5400], "41f29be67340.mp3": ["m04", 53160, 7080], "2fc3507244f6.mp3": ["m04", 60240, 5280], "a870b3a24851.mp3": ["m04", 65520, 7440], "21eabfb60d21.mp3": ["m04", 72960, 7920], "61a82071f50a.mp3": ["m04", 80880, 6720], "643c2fa781d7.mp3": ["m04", 87600, 7440], "15d546f8c09e.mp3": ["m04", 95040, 8040], "2ef896c56fd2.mp3": ["m04", 103080, 6480], "2b454c96e368.mp3": ["m04", 109560, 10440], "9bbad61266a3.mp3": ["m04", 120000, 11520], "2b1592d9fc96.mp3": ["m04", 131520, 10800], "815bdf5c5f9d.mp3": ["m05", 0, 3720], "7bbf060813f1.mp3": ["m05", 3720, 3960], "c9c8227fd181.mp3": ["m05", 7680, 3480], "faa283785835.mp3": ["m05", 11160, 3600], "a0bc70664941.mp3": ["m05", 14760, 3840], "c9851e29152d.mp3": ["m05", 18600, 3360], "90ce291d2251.mp3": ["m05", 21960, 3960], "744269404160.mp3": ["m05", 25920, 4320], "b2e8cbfe5c64.mp3": ["m05", 30240, 3840], "c1eb29323189.mp3": ["m05", 34080, 3720], "3f9472c2c344.mp3": ["m05", 37800, 3720], "92a0a1707a7a.mp3": ["m05", 41520, 3480], "d4128f2dac8e.mp3": ["m05", 45000, 6720], "52275e4ceb8a.mp3": ["m05", 51720, 6720], "3632f8eb5d6a.mp3": ["m05", 58440, 6120], "5f98f2cd56bc.mp3": ["m05", 64560, 6960], "784ff58ef626.mp3": ["m05", 71520, 7320], "47b08e1145bd.mp3": ["m05", 78840, 6960], "baf0b49413bb.mp3": ["m05", 85800, 5760], "9753715b44f8.mp3": ["m05", 91560, 6720], "54d58fec0ccd.mp3": ["m05", 98280, 5520], "f81c9041805f.mp3": ["m05", 103800, 10920], "87d4dafa9d9f.mp3": ["m05", 114720, 11280], "43d088070ee3.mp3": ["m05", 126000, 10320], "dbf9b254fa46.mp3": ["m06", 0, 3840], "c089744f6212.mp3": ["m06", 3840, 3960], "0e3392b6f570.mp3": ["m06", 7800, 3600], "170f6f9c45a2.mp3": ["m06", 11400, 4560], "3a91714d5d54.mp3": ["m06", 15960, 4920], "924c4b936434.mp3": ["m06", 20880, 4440], "463b6932c827.mp3": ["m06", 25320, 4560], "be9d604984d1.mp3": ["m06", 29880, 4800], "bd45d311050f.mp3": ["m06", 34680, 4200], "427805e76ad3.mp3": ["m06", 38880, 3960], "6658ffb22d33.mp3": ["m06", 42840, 4200], "0a1ada26977b.mp3": ["m06", 47040, 3720], "e2f1d6e21cb0.mp3": ["m06", 50760, 6480], "e95507592d1a.mp3": ["m06", 57240, 7200], "64eb04079570.mp3": ["m06", 64440, 6240], "601767c1b1af.mp3": ["m06", 70680, 6000], "d1086db22b14.mp3": ["m06", 76680, 6600], "a5624aaad2c4.mp3": ["m06", 83280, 5400], "6cc08ad353ee.mp3": ["m06", 88680, 5760], "012373125268.mp3": ["m06", 94440, 6360], "6778ae86f1a8.mp3": ["m06", 100800, 5400], "f40cb9ab4920.mp3": ["m06", 106200, 5160], "3b15ca31c8b0.mp3": ["m06", 111360, 5280], "0c63aa195597.mp3": ["m06", 116640, 4800], "db45d4da2088.mp3": ["m07", 0, 4680], "65c95066856c.mp3": ["m07", 4680, 4800], "0b01f4028b99.mp3": ["m07", 9480, 4440], "5f2088858821.mp3": ["m07", 13920, 4320], "1189a0e0d00d.mp3": ["m07", 18240, 3960], "d0a1d79c470b.mp3": ["m07", 22200, 4080], "e2d7c0e0ef58.mp3": ["m07", 26280, 3600], "20378351f757.mp3": ["m07", 29880, 3600], "87a014e28112.mp3": ["m07", 33480, 3360], "4b081da7cb65.mp3": ["m07", 36840, 3960], "07f2c96c559d.mp3": ["m07", 40800, 3960], "c3c708e37f0a.mp3": ["m07", 44760, 3840], "401baebaa7a0.mp3": ["m07", 48600, 8400], "03456cceeadb.mp3": ["m07", 57000, 8520], "2eb68c1f23d7.mp3": ["m07", 65520, 7440], "c417dbd8e330.mp3": ["m07", 72960, 6840], "a5de98e710a5.mp3": ["m07", 79800, 7920], "4b9a91dfa55f.mp3": ["m07", 87720, 6480], "e274060107ba.mp3": ["m07", 94200, 5400], "178a78341961.mp3": ["m07", 99600, 5760], "0d9ffaead479.mp3": ["m07", 105360, 5160], "4ae8e8605626.mp3": ["m07", 110520, 5160], "2ec5fccf205d.mp3": ["m07", 115680, 5520], "9f0f6ae159b6.mp3": ["m07", 121200, 4920], "4b0756a87927.mp3": ["m08", 0, 4080], "5ed05ccb9b2f.mp3": ["m08", 4080, 4320], "a414f1f11e31.mp3": ["m08", 8400, 3720], "147edf949cca.mp3": ["m08", 12120, 3960], "02bcd6b2d3da.mp3": ["m08", 16080, 4080], "bfa8cce957e8.mp3": ["m08", 20160, 3600], "6d5462d0eb86.mp3": ["m08", 23760, 4560], "c31e274cc5c3.mp3": ["m08", 28320, 4800], "3b5d51a7a450.mp3": ["m08", 33120, 4440], "79fced190387.mp3": ["m08", 37560, 3960], "39d417b3a22d.mp3": ["m08", 41520, 4080], "a8ff7c80d678.mp3": ["m08", 45600, 3840], "65dd3a087000.mp3": ["m08", 49440, 6000], "d940bc98fbd9.mp3": ["m08", 55440, 6480], "c845c8fcd5f6.mp3": ["m08", 61920, 5640], "59c1f2b54471.mp3": ["m08", 67560, 6720], "c824e366cbbd.mp3": ["m08", 74280, 6960], "4d57639fb563.mp3": ["m08", 81240, 6240], "8b97e77eb9f6.mp3": ["m08", 87480, 7680], "1eba7a2f09d9.mp3": ["m08", 95160, 8400], "1b29ab39b3a0.mp3": ["m08", 103560, 7200], "9ffcba80ec0c.mp3": ["m08", 110760, 6240], "32b44c9a12b0.mp3": ["m08", 117000, 6720], "f663813c1a95.mp3": ["m08", 123720, 6120], "947afe02cf00.mp3": ["m09", 0, 3840], "04616d2b7062.mp3": ["m09", 3840, 3720], "bdf5cacc88c6.mp3": ["m09", 7560, 3720], "22285800eb20.mp3": ["m09", 11280, 4320], "c9e83aecc6a9.mp3": ["m09", 15600, 5040], "8419654cdcfc.mp3": ["m09", 20640, 4080], "cacce02d1da0.mp3": ["m09", 24720, 3960], "30cec86bdd2d.mp3": ["m09", 28680, 4080], "c91433add76b.mp3": ["m09", 32760, 3720], "0fe44f8eb3e2.mp3": ["m09", 36480, 3960], "4027746a9228.mp3": ["m09", 40440, 4440], "3a484d288ea9.mp3": ["m09", 44880, 3840], "80bcb6237874.mp3": ["m09", 48720, 7320], "620bd98a0bd6.mp3": ["m09", 56040, 7680], "7cf68bb8347a.mp3": ["m09", 63720, 6960], "f801abb6b288.mp3": ["m09", 70680, 8040], "425d78efdb16.mp3": ["m09", 78720, 8640], "f57c02c5a6bb.mp3": ["m09", 87360, 7800], "8f089ed9fa6b.mp3": ["m09", 95160, 7800], "305e53d12596.mp3": ["m09", 102960, 8520], "8af33692ba0e.mp3": ["m09", 111480, 7080], "698a8b7a13be.mp3": ["m09", 118560, 6240], "3f30d5586779.mp3": ["m09", 124800, 6840], "788ac8ea0cf8.mp3": ["m09", 131640, 6000], "60f72f4fd1fa.mp3": ["m10", 0, 3840], "b9db6e716fb5.mp3": ["m10", 3840, 3480], "ac990de8de4d.mp3": ["m10", 7320, 3600], "b0ebf9016843.mp3": ["m10", 10920, 3960], "7783187f0712.mp3": ["m10", 14880, 4560], "bfd24a93b352.mp3": ["m10", 19440, 3840], "5542ddd90f52.mp3": ["m10", 23280, 3840], "478706d2060d.mp3": ["m10", 27120, 3480], "ce33812d047b.mp3": ["m10", 30600, 3240], "7e3afc47506f.mp3": ["m10", 33840, 4440], "b9bcca7e0316.mp3": ["m10", 38280, 4800], "ee1c17aef312.mp3": ["m10", 43080, 4320], "715036c3ca0e.mp3": ["m10", 47400, 6960], "5d5a252da865.mp3": ["m10", 54360, 8280], "ea8dd60b0ede.mp3": ["m10", 62640, 6600], "c59c5cc92a9e.mp3": ["m10", 69240, 4800], "be311670be5a.mp3": ["m10", 74040, 5280], "70f7ec4dd1d7.mp3": ["m10", 79320, 4680], "b67b0a402eb3.mp3": ["m10", 84000, 6240], "25856c677850.mp3": ["m10", 90240, 6960], "ae889b19fafb.mp3": ["m10", 97200, 6120], "84bd533757a1.mp3": ["m10", 103320, 7080], "400cccb099b6.mp3": ["m10", 110400, 7560], "a3c61b6aeee3.mp3": ["m10", 117960, 6720], "650a777182a6.mp3": ["m11", 0, 4080], "f1b323a4f79d.mp3": ["m11", 4080, 4440], "91b25853b052.mp3": ["m11", 8520, 3840], "ab80852f3011.mp3": ["m11", 12360, 4200], "634cfc294947.mp3": ["m11", 16560, 4320], "2a154f91ca28.mp3": ["m11", 20880, 4080], "f1b00267240b.mp3": ["m11", 24960, 4080], "f3390b2f88a8.mp3": ["m11", 29040, 4080], "7c69b2c90c24.mp3": ["m11", 33120, 3960], "aecf3c3a0f9d.mp3": ["m11", 37080, 4200], "2d7ee01fad33.mp3": ["m11", 41280, 4440], "b565f7bd105f.mp3": ["m11", 45720, 3960], "ced691fbe2c6.mp3": ["m11", 49680, 6000], "30be28a5efd9.mp3": ["m11", 55680, 6480], "fa6b3ac88c9c.mp3": ["m11", 62160, 5640], "1c1726cab671.mp3": ["m11", 67800, 5160], "00e99e431085.mp3": ["m11", 72960, 5400], "a7205956e4e5.mp3": ["m11", 78360, 5040], "d93424fdd803.mp3": ["m11", 83400, 6120], "2e8d8317cd80.mp3": ["m11", 89520, 6480], "8056d33b9c8d.mp3": ["m11", 96000, 5880], "a7dfd6655599.mp3": ["m11", 101880, 6600], "135d80533f65.mp3": ["m11", 108480, 7200], "170e0d998f25.mp3": ["m11", 115680, 6120], "284cb137950b.mp3": ["m12", 0, 4320], "d634c614602f.mp3": ["m12", 4320, 4560], "59688953ff2b.mp3": ["m12", 8880, 4080], "5547f6aff45f.mp3": ["m12", 12960, 5880], "3e8dd28121c1.mp3": ["m12", 18840, 6000], "178be31affdd.mp3": ["m12", 24840, 5640], "cfc71f4e4d48.mp3": ["m12", 30480, 3960], "63f44a98a268.mp3": ["m12", 34440, 4080], "f0e13e486723.mp3": ["m12", 38520, 3840], "3855a4b0998f.mp3": ["m12", 42360, 3960], "9985df4a85de.mp3": ["m12", 46320, 4200], "5383e23b8542.mp3": ["m12", 50520, 3840], "e0d142aa595c.mp3": ["m12", 54360, 7200], "58c0ba36d749.mp3": ["m12", 61560, 8520], "f5d693726f15.mp3": ["m12", 70080, 6960], "dd55224ead00.mp3": ["m12", 77040, 7200], "b6e507124b0a.mp3": ["m12", 84240, 7560], "5e20ec3eecbb.mp3": ["m12", 91800, 6600], "2767586c3c50.mp3": ["m12", 98400, 7560], "8118cd192ecf.mp3": ["m12", 105960, 8160], "e83b6b432f23.mp3": ["m12", 114120, 6960], "ef86e2498d58.mp3": ["m12", 121080, 7920], "77aa0024794a.mp3": ["m12", 129000, 8280], "40aa4f83b9b9.mp3": ["m12", 137280, 7080], "2b633f9479f4.mp3": ["s01", 154728, 4125], "48a765126b12.mp3": ["s01", 158853, 4845], "f765caadfaaf.mp3": ["s01", 163698, 3981], "ff7c832e0f5e.mp3": ["s01", 167679, 3981], "1beb875984ae.mp3": ["s01", 171660, 4413], "9de443d59dc9.mp3": ["s01", 176073, 3405], "3c1d4a0b00fe.mp3": ["s01", 179478, 3981], "708403c18b1f.mp3": ["s01", 183459, 5133], "8ab3a361411d.mp3": ["s01", 188592, 3837], "48719febf148.mp3": ["s01", 192429, 3981], "122c5f78cd36.mp3": ["s01", 196410, 4413], "b79560ab7c05.mp3": ["s01", 200823, 3549], "93b7ad6221a1.mp3": ["s01", 204372, 4557], "512a3d019cc2.mp3": ["s01", 208929, 4845], "24e7c9d4ca94.mp3": ["s01", 213774, 3981], "e828645db9e4.mp3": ["s01", 217755, 3480], "b1aca3e84f8f.mp3": ["s01", 221235, 3600], "2c03e2a5fae4.mp3": ["s01", 224835, 3360], "09745848eeca.mp3": ["s01", 228195, 8877], "37efca0c7280.mp3": ["s01", 237072, 10173], "7740aea3ead2.mp3": ["s01", 247245, 12909], "c116d98537a7.mp3": ["s01", 260154, 13053], "dd9a76f49bfc.mp3": ["s01", 273207, 8733], "b5b55a1021ad.mp3": ["s01", 281940, 7437], "99889abb515b.mp3": ["s01", 289377, 9597], "fb89a7918b33.mp3": ["s01", 298974, 8445], "ff9a9ef55659.mp3": ["s01", 307419, 11037], "e2aa734dd8fd.mp3": ["s01", 318456, 8445], "2fb14bf20da4.mp3": ["s01", 326901, 7725], "df677ad31691.mp3": ["s01", 334626, 6573], "1300840d10d5.mp3": ["s01", 341199, 4701], "e56c52bb0c01.mp3": ["s01", 345900, 9453], "e1356235ef34.mp3": ["s01", 355353, 13053], "e6bacaa02449.mp3": ["s01", 368406, 8301], "f40809afa079.mp3": ["s01", 376707, 4080], "92d85cc1b9dd.mp3": ["s01", 380787, 3480], "ccc13432194e.mp3": ["s01", 384267, 3720], "94cfd7073853.mp3": ["s01", 387987, 3840], "5352dcd8c0e5.mp3": ["s01", 391827, 3360], "5ac6e44b700a.mp3": ["m02", 127080, 4200], "247f7cb33add.mp3": ["m02", 131280, 4560], "c21ac7a9a54f.mp3": ["m02", 135840, 4080], "07ac0b9b82a0.mp3": ["m02", 139920, 4320], "77e66cbec4d1.mp3": ["m02", 144240, 4920], "299e5d5b2194.mp3": ["m02", 149160, 4320], "cb438a04f277.mp3": ["m02", 153480, 4920], "3428cd1070b6.mp3": ["m02", 158400, 5520], "f67852f87575.mp3": ["m02", 163920, 4800], "a5251716f7ca.mp3": ["m02", 168720, 5160], "9d4fb79fc9ed.mp3": ["m02", 173880, 5640], "1dea8a4e5b80.mp3": ["m02", 179520, 5040], "ef0aeb57494e.mp3": ["m02", 184560, 3720], "ad35b885227e.mp3": ["m02", 188280, 3120], "fb3ed9cadae7.mp3": ["m02", 191400, 3600], "d087de78f4b0.mp3": ["m02", 195000, 3600], "40f8744d66c9.mp3": ["m02", 198600, 2880], "30e3d80007f0.mp3": ["m02", 201480, 3360], "a5b2f97710f0.mp3": ["m02", 204840, 3720], "aa3f70c9a8e7.mp3": ["m02", 208560, 3840], "8b45ad13e43a.mp3": ["m02", 212400, 3480], "066dc1822561.mp3": ["m02", 215880, 3480], "90b248e2f023.mp3": ["m02", 219360, 3600], "68e045def30e.mp3": ["m02", 222960, 3240], "1eec6ec3e502.mp3": ["m02", 226200, 5520], "59507aec7cd9.mp3": ["m02", 231720, 7320], "fef13d7dd958.mp3": ["m02", 239040, 10560], "b02240d74d32.mp3": ["m02", 249600, 10200], "3377bf7f1d46.mp3": ["m02", 259800, 8520], "90eb60adfefd.mp3": ["m02", 268320, 6960], "81212c311103.mp3": ["m02", 275280, 6240], "0710edbef80e.mp3": ["m02", 281520, 8160], "cfd32368d93e.mp3": ["m02", 289680, 6720], "e79316f027b7.mp3": ["m02", 296400, 11640], "75855b915bc9.mp3": ["m02", 308040, 8040], "00a1a7a0d6fc.mp3": ["m02", 316080, 16800], "99cbbec36180.mp3": ["m02", 332880, 9960], "5872599daf3a.mp3": ["m02", 342840, 8880], "59b06adedde7.mp3": ["m02", 351720, 6120], "a3f237a2eaae.mp3": ["m02", 357840, 12720], "de91c2885911.mp3": ["m02", 370560, 5760], "7b3a8e6d96fe.mp3": ["m02", 376320, 6240], "c3fc3df34589.mp3": ["m02", 382560, 6720], "1d82896a3e34.mp3": ["m02", 389280, 10080], "3392a551d33b.mp3": ["m02", 399360, 8400], "4a8c89c2cc6e.mp3": ["m02", 407760, 8760], "9cc0cae3b53f.mp3": ["m02", 416520, 10440], "b76f34f7314d.mp3": ["m02", 426960, 8160], "fd9d7fd28547.mp3": ["m02", 435120, 10920], "85abd078d554.mp3": ["m02", 446040, 12600], "f087ade6918a.mp3": ["m02", 458640, 9960], "83d49c59d307.mp3": ["m02", 468600, 9480], "1fdc21b5a381.mp3": ["m02", 478080, 8400], "d76246551004.mp3": ["m02", 486480, 5280], "cfcbdc6a37d9.mp3": ["s02", 162504, 3981], "2cf52677ff56.mp3": ["s02", 166485, 3981], "cbc6b391036d.mp3": ["s02", 170466, 3840], "4d69c35ff9b7.mp3": ["s02", 174306, 3720], "30060ebcfc7e.mp3": ["s02", 178026, 3600], "a7965149a7fb.mp3": ["s02", 181626, 4269], "9a9a32891e16.mp3": ["s02", 185895, 3981], "cedf64b151a2.mp3": ["s02", 189876, 4557], "b6f0739747ba.mp3": ["s02", 194433, 7149], "080b6b58e9bf.mp3": ["s02", 201582, 7581], "b7682452753d.mp3": ["s02", 209163, 6573], "e0f6542929cb.mp3": ["s02", 215736, 7149], "b3cac425c91c.mp3": ["s02", 222885, 7725], "7e70bd5afe61.mp3": ["s02", 230610, 6861], "f65c8d250583.mp3": ["s02", 237471, 8157], "f9345e4c3427.mp3": ["s02", 245628, 8733], "f4207c082592.mp3": ["s02", 254361, 7581], "f05662c9c9a6.mp3": ["s02", 261942, 8301], "8687ee65f082.mp3": ["s02", 270243, 9021], "c55073fceb58.mp3": ["s02", 279264, 7869], "1e07c5703fa5.mp3": ["s02", 287133, 8157], "92ff8e546460.mp3": ["s02", 295290, 7293], "3c6a81dfe37f.mp3": ["s02", 302583, 16365], "3dc1d0e78a9c.mp3": ["s02", 318948, 12189], "e5a0f2994d03.mp3": ["s02", 331137, 21693], "48049769a288.mp3": ["s02", 352830, 13773], "61e7c1039c44.mp3": ["s02", 366603, 14781], "2cd7f937e42f.mp3": ["s02", 381384, 6573], "69a088ff6bef.mp3": ["s02", 387957, 16077], "c125a93f92ae.mp3": ["s02", 404034, 12765], "37837f7c0635.mp3": ["s02", 416799, 16653], "b28ba212d863.mp3": ["s02", 433452, 9885], "f12e173717f1.mp3": ["s02", 443337, 12909], "74e0239f5ff1.mp3": ["s02", 456246, 7437], "43c37cd0269e.mp3": ["s02", 463683, 11181], "14c53319853b.mp3": ["s02", 474864, 10317], "71457973917c.mp3": ["s02", 485181, 8733], "f529d9d8f2eb.mp3": ["s02", 493914, 12765], "4eddc4acad26.mp3": ["s02", 506679, 7005], "ce4d85970c66.mp3": ["s02", 513684, 8157], "7b37770b63b3.mp3": ["s02", 521841, 8157], "3afb40d9af4c.mp3": ["s02", 529998, 15213], "39898bd0dee6.mp3": ["s02", 545211, 10749], "b4fe8a3f6d32.mp3": ["s02", 555960, 14349], "12b98e917deb.mp3": ["s02", 570309, 7149], "a6686ee744d4.mp3": ["s02", 577458, 5133], "a05a1aab67fd.mp3": ["m01", 117360, 7680], "3abe13b4b254.mp3": ["m01", 125040, 8040], "d705caec9e22.mp3": ["m01", 133080, 7680], "f2ccffcaec4f.mp3": ["m01", 140760, 8160], "3e1c71a49609.mp3": ["m01", 148920, 8520], "2c2d4362ed99.mp3": ["m01", 157440, 7680], "fcde44c1e5ef.mp3": ["m01", 165120, 7800], "ce73993cf740.mp3": ["m01", 172920, 8520], "cacf97fb1a34.mp3": ["m01", 181440, 7560], "f7126494ad70.mp3": ["m01", 189000, 6480], "45404c8bd1e5.mp3": ["m01", 195480, 7080], "5a5eb787549a.mp3": ["m01", 202560, 6360], "50d4bd9451d9.mp3": ["m01", 208920, 3720], "842930255d79.mp3": ["m01", 212640, 3960], "0248ddb1192b.mp3": ["m01", 216600, 3600], "b8ff4c0c4608.mp3": ["m01", 220200, 3480], "679366a58735.mp3": ["m01", 223680, 3480], "a79a5e545fe5.mp3": ["m01", 227160, 3360], "43986c43a844.mp3": ["m01", 230520, 3720], "6d61f6c0605f.mp3": ["m01", 234240, 3960], "688ad9358e3d.mp3": ["m01", 238200, 3480], "1b46aa6bd865.mp3": ["m01", 241680, 3600], "78b4ca71d59d.mp3": ["m01", 245280, 3720], "4a3d7822f986.mp3": ["m01", 249000, 3480], "321bc799af1d.mp3": ["m01", 252480, 3720], "796a632d0ede.mp3": ["m01", 256200, 3720], "a6f4b1f68a96.mp3": ["m01", 259920, 3600], "a8d9cd0cde60.mp3": ["m01", 263520, 3600], "5d6d150c17a2.mp3": ["m01", 267120, 3600], "579a6561df42.mp3": ["m01", 270720, 3480], "5d5c3b1508a9.mp3": ["m01", 274200, 6000], "145acd127b3e.mp3": ["m01", 280200, 8520], "efcc077ce189.mp3": ["m01", 288720, 9360], "ea6da53a1ffd.mp3": ["m01", 298080, 7560], "9aaefb8788af.mp3": ["m01", 305640, 6480], "83d60364d469.mp3": ["m01", 312120, 6120], "1f2a5e659a52.mp3": ["m01", 318240, 5640], "23d7f5604901.mp3": ["m01", 323880, 6720], "8113d68b0e75.mp3": ["m01", 330600, 8760], "1d59ecac04a4.mp3": ["m01", 339360, 8640], "ff01c9630157.mp3": ["m01", 348000, 6960], "be74ecbd2984.mp3": ["m01", 354960, 8400], "68d5debb72cf.mp3": ["m01", 363360, 9960], "bafbe0a5ba15.mp3": ["m01", 373320, 9720], "8fc96ffbb83c.mp3": ["m01", 383040, 6720], "fd31c681ad17.mp3": ["m01", 389760, 9120], "d55b61f138d9.mp3": ["m01", 398880, 6240], "d343ae20e955.mp3": ["m01", 405120, 5760], "cec3b7d16daa.mp3": ["m01", 410880, 8880], "12e72438e42c.mp3": ["m01", 419760, 9360], "3c40d7ae14b0.mp3": ["m01", 429120, 8400], "1d08844aee6f.mp3": ["m01", 437520, 7320], "f3f514cb4fe3.mp3": ["m01", 444840, 8400], "e096e2750578.mp3": ["m01", 453240, 5880], "f7b08031dd33.mp3": ["m01", 459120, 14400], "75502c2a3e4c.mp3": ["m01", 473520, 9360], "fc7f10fcb0cc.mp3": ["m01", 482880, 11040], "2b2d039c9fa4.mp3": ["m01", 493920, 3600], "1453608bc82a.mp3": ["m01", 497520, 3360], "fc568a0e4423.mp3": ["m03", 120360, 5280], "c3f979db89f8.mp3": ["m03", 125640, 5880], "4c05b22c39c9.mp3": ["m03", 131520, 5280], "34fae05735d2.mp3": ["m03", 136800, 5160], "068704d2c436.mp3": ["m03", 141960, 5520], "82b5115dd7b9.mp3": ["m03", 147480, 4800], "3e8076c93573.mp3": ["m03", 152280, 6000], "67039132df5b.mp3": ["m03", 158280, 7080], "2a6c50673e88.mp3": ["m03", 165360, 5760], "4d97e579931d.mp3": ["m03", 171120, 4920], "289ed1b1196c.mp3": ["m03", 176040, 5400], "56a5bad76838.mp3": ["m03", 181440, 4680], "5cd913497c00.mp3": ["m03", 186120, 5640], "cac24d7eee6b.mp3": ["m03", 191760, 6240], "f2dd289b5877.mp3": ["m03", 198000, 5040], "ffb9a2d85a5c.mp3": ["m03", 203040, 3720], "40cc319c2dda.mp3": ["m03", 206760, 3720], "f1baac0780f4.mp3": ["m03", 210480, 3600], "89cf60097c99.mp3": ["m03", 214080, 3840], "18defc358433.mp3": ["m03", 217920, 3840], "8726e1d830e8.mp3": ["m03", 221760, 3600], "67dc53e6b3e1.mp3": ["m03", 225360, 4080], "dfaaa31db12e.mp3": ["m03", 229440, 4080], "9c6781fccbbf.mp3": ["m03", 233520, 3720], "eb01e3ec6d92.mp3": ["m03", 237240, 4080], "08289bb54b41.mp3": ["m03", 241320, 4320], "ae32cdfa0b7f.mp3": ["m03", 245640, 3720], "9596c17e218a.mp3": ["m03", 249360, 3840], "d634f972f407.mp3": ["m03", 253200, 3840], "a72b8dbe1602.mp3": ["m03", 257040, 3600], "b6d4b48ed089.mp3": ["m03", 260640, 3720], "bf78585ec538.mp3": ["m03", 264360, 4080], "0b937fbcd3fa.mp3": ["m03", 268440, 3480], "875ebb0505a1.mp3": ["m03", 271920, 7920], "01baa90c5c71.mp3": ["m03", 279840, 7800], "45a8ebeca34a.mp3": ["m03", 287640, 7080], "2dc5923369c4.mp3": ["m03", 294720, 23880], "35e40b7e7aa8.mp3": ["m03", 318600, 9240], "4ed536139ff7.mp3": ["m03", 327840, 9480], "9990775c45bd.mp3": ["m03", 337320, 8280], "87262fa166cd.mp3": ["m03", 345600, 16800], "c3515059709d.mp3": ["m03", 362400, 8520], "f5a74f5fee89.mp3": ["m03", 370920, 6720], "fa1cd76d69fe.mp3": ["m03", 377640, 10320], "b93e063a702f.mp3": ["m03", 387960, 11040], "6043f05c4663.mp3": ["m03", 399000, 13053], "b88fd21d9811.mp3": ["m03", 412053, 12120], "223d9bc8ff50.mp3": ["m03", 424173, 7920], "851e84c0f323.mp3": ["m03", 432093, 10920], "7a576260a840.mp3": ["m03", 443013, 7680], "f371fbc913c5.mp3": ["m03", 450693, 10440], "9b526e4cd484.mp3": ["m03", 461133, 9600], "7a76a0af973a.mp3": ["m03", 470733, 7440], "8de50b84e1d2.mp3": ["m03", 478173, 7920], "9383121dcd2f.mp3": ["m03", 486093, 8760], "da8eea46348f.mp3": ["m03", 494853, 8400], "ed3ca0fe2c36.mp3": ["m03", 503253, 9960], "54225cc90a62.mp3": ["m03", 513213, 10680], "1cd9c1571c66.mp3": ["m03", 523893, 7680], "73400931e0e2.mp3": ["m03", 531573, 11520], "30eda1a59cdd.mp3": ["m03", 543093, 13320], "691a20561056.mp3": ["m03", 556413, 8880], "1c3244f2a15d.mp3": ["m03", 565293, 7560], "79ed572f62e1.mp3": ["m03", 572853, 6960], "3a7402502803.mp3": ["m03", 579813, 6720], "70a3ed488bca.mp3": ["m03", 586533, 10680], "4648ccf630b5.mp3": ["m03", 597213, 5520], "f67c5d0764fa.mp3": ["m03", 602733, 3960], "6d74f1139452.mp3": ["m03", 606693, 4080], "f6be8bad29c5.mp3": ["m04", 142320, 4920], "3ca3f791d48a.mp3": ["m04", 147240, 5520], "105bb78676bd.mp3": ["m04", 152760, 4800], "eec9d1cbb064.mp3": ["m04", 157560, 5040], "670360caa754.mp3": ["m04", 162600, 5520], "599c209e92da.mp3": ["m04", 168120, 4680], "a360e04be184.mp3": ["m04", 172800, 7320], "f37f766daaad.mp3": ["m04", 180120, 7800], "36ef711b22fe.mp3": ["m04", 187920, 6960], "92bd8111795d.mp3": ["m04", 194880, 5160], "45d01dc3e169.mp3": ["m04", 200040, 5760], "3f2280c367f7.mp3": ["m04", 205800, 5040], "c14d287aacd8.mp3": ["m04", 210840, 4200], "f8b0419dc0df.mp3": ["m04", 215040, 3840], "a1f8580dec2d.mp3": ["m04", 218880, 3720], "74b103cf1103.mp3": ["m04", 222600, 3840], "006b6f724ed6.mp3": ["m04", 226440, 4200], "5c53652cd06b.mp3": ["m04", 230640, 3600], "1bbcd50c52dc.mp3": ["m04", 234240, 3720], "e9d392374e5e.mp3": ["m04", 237960, 4200], "fdec4bcb1c1a.mp3": ["m04", 242160, 3840], "a33b8d7c26f6.mp3": ["m04", 246000, 4080], "fa6e4fa2d19d.mp3": ["m04", 250080, 3600], "e80c45619904.mp3": ["m04", 253680, 4440], "6870477c7221.mp3": ["m04", 258120, 3720], "224659b33f9e.mp3": ["m04", 261840, 4200], "7ca726a6c60f.mp3": ["m04", 266040, 3960], "aa6803dbf15d.mp3": ["m04", 270000, 4920], "e8507238607b.mp3": ["m04", 274920, 5520], "25585a2d22ef.mp3": ["m04", 280440, 4680], "d97637eb5da7.mp3": ["m04", 285120, 4920], "aeb3f4188d81.mp3": ["m04", 290040, 5400], "6709802aea66.mp3": ["m04", 295440, 4800], "2ec06d604929.mp3": ["m04", 300240, 4680], "224e061b95d3.mp3": ["m04", 304920, 5400], "57bfd7fc0aa5.mp3": ["m04", 310320, 4560], "ac9dcd543599.mp3": ["m04", 314880, 5160], "1f3a04a0e9a0.mp3": ["m04", 320040, 5280], "bcddba08fe1b.mp3": ["m04", 325320, 4680], "c14e09c2dbf3.mp3": ["m04", 330000, 5040], "a1b832d8b76f.mp3": ["m04", 335040, 4680], "d46e7b02fece.mp3": ["m04", 339720, 4200], "9255517bfec9.mp3": ["m04", 343920, 4440], "57d91441ea14.mp3": ["m04", 348360, 3960], "b768faaf5cf0.mp3": ["m04", 352320, 4200], "9cc143911aaa.mp3": ["m04", 356520, 4680], "f4633e74d0f7.mp3": ["m04", 361200, 3960], "aa0a273226ef.mp3": ["m04", 365160, 4440], "14eea24cd375.mp3": ["m04", 369600, 4920], "44156a7cbeb3.mp3": ["m04", 374520, 4200], "37fe21bddd9b.mp3": ["m04", 378720, 9960], "622ee816b8a7.mp3": ["m04", 388680, 7080], "e19c4bbdf6a7.mp3": ["m04", 395760, 14760], "dc5ddb3a67e8.mp3": ["m04", 410520, 10080], "23515c017601.mp3": ["m04", 420600, 14520], "5dfb04560c8c.mp3": ["m04", 435120, 10440], "ee3aced86196.mp3": ["m04", 445560, 13920], "6f239707ab5f.mp3": ["m04", 459480, 20040], "0d24bb916a4b.mp3": ["m04", 479520, 7680], "4eede439c2d2.mp3": ["m04", 487200, 23640], "2edb548d2e0b.mp3": ["m04", 510840, 5640], "817c72a2cf67.mp3": ["m04", 516480, 9960], "37101b656b70.mp3": ["m04", 526440, 6120], "e2f9d410abce.mp3": ["m04", 532560, 8760], "fc62dfe784a6.mp3": ["m04", 541320, 6120], "2efeb783f872.mp3": ["m04", 547440, 9960], "9eaa05f53f05.mp3": ["m04", 557400, 10200], "b9f108a1c5cf.mp3": ["m04", 567600, 11880], "828613464cf8.mp3": ["m04", 579480, 9240], "6dfb7aecc434.mp3": ["m04", 588720, 11640], "60fb5dd87f76.mp3": ["m04", 600360, 7800], "854830b70e59.mp3": ["m04", 608160, 10320], "87a4f187f94f.mp3": ["m04", 618480, 10200], "c632c9ab2e3c.mp3": ["m04", 628680, 5160], "c8c278b649a4.mp3": ["m04", 633840, 9360], "d69735bb28e0.mp3": ["m04", 643200, 9240], "942d005cb8e4.mp3": ["m04", 652440, 12720], "c2555b005fad.mp3": ["m04", 665160, 10080], "7b8a5bfd915f.mp3": ["m04", 675240, 14760], "13e596db97bd.mp3": ["m04", 690000, 8880], "b23f79fa159e.mp3": ["m04", 698880, 12120], "f970e54f36cb.mp3": ["m04", 711000, 8280], "acba0cae4847.mp3": ["m04", 719280, 11880], "5b4791ce5293.mp3": ["m04", 731160, 14040], "d83985747f84.mp3": ["m04", 745200, 7800], "32d16906b5c0.mp3": ["m04", 753000, 4080], "61eeb5b16ae1.mp3": ["m04", 757080, 3120], "fd141d9fa582.mp3": ["m04", 760200, 3720], "31bd29c887df.mp3": ["m04", 763920, 4560], "0bebba371b55.mp3": ["m04", 768480, 4440], "7fb040e16da4.mp3": ["m05", 136320, 6120], "1ecabbefe549.mp3": ["m05", 142440, 6720], "04c9918faed8.mp3": ["m05", 149160, 6000], "f587f5a48ce4.mp3": ["m05", 155160, 5400], "f619b6d87f0c.mp3": ["m05", 160560, 5760], "5e2e50805b8d.mp3": ["m05", 166320, 4920], "625787d721a3.mp3": ["m05", 171240, 6240], "1b059d50f15c.mp3": ["m05", 177480, 7560], "3fcc40825792.mp3": ["m05", 185040, 6000], "a96c54fbae94.mp3": ["m05", 191040, 7680], "60dacc916424.mp3": ["m05", 198720, 8040], "ebc8e0c9073b.mp3": ["m05", 206760, 7440], "0816f8f0f16c.mp3": ["m05", 214200, 2640], "1125d35d16b0.mp3": ["m05", 216840, 3480], "c5e8b750230d.mp3": ["m05", 220320, 3720], "aa7002ec8074.mp3": ["m05", 224040, 3240], "2acdcf7a9732.mp3": ["m05", 227280, 3600], "6ab606f78688.mp3": ["m05", 230880, 3480], "df2434cc1128.mp3": ["m05", 234360, 3240], "2e568959d4cc.mp3": ["m05", 237600, 3720], "b252df7e14ff.mp3": ["m05", 241320, 3000], "46fc3975ebca.mp3": ["m05", 244320, 3480], "34f3a6f001c8.mp3": ["m05", 247800, 3600], "70dc755e51c7.mp3": ["m05", 251400, 3720], "8a504c88a5be.mp3": ["m05", 255120, 3360], "7dd8a6900ab0.mp3": ["m05", 258480, 3240], "2e5e3df78f03.mp3": ["m05", 261720, 2640], "7abb29f8c0e6.mp3": ["m05", 264360, 3000], "bfb4614d4765.mp3": ["m05", 267360, 2400], "e4de25c71b8a.mp3": ["m05", 269760, 3480], "36d1051176fb.mp3": ["m05", 273240, 3480], "6a471ba51c89.mp3": ["m05", 276720, 3240], "744f4252f7d4.mp3": ["m05", 279960, 3240], "71daea9f3fe0.mp3": ["m05", 283200, 3360], "24de0159343c.mp3": ["m05", 286560, 3480], "147ac174f756.mp3": ["m05", 290040, 3480], "c2ae493b64e0.mp3": ["m05", 293520, 2760], "521369294c10.mp3": ["m05", 296280, 3600], "0e32d7798503.mp3": ["m05", 299880, 3840], "9b111d5bf431.mp3": ["m05", 303720, 3360], "ba0ac6c32be5.mp3": ["m05", 307080, 3600], "864aa4ce6499.mp3": ["m05", 310680, 3720], "22747a2b764c.mp3": ["m05", 314400, 3600], "4dceff553687.mp3": ["m05", 318000, 3600], "edb220e7f302.mp3": ["m05", 321600, 3720], "27e57498b725.mp3": ["m05", 325320, 3360], "5fd33a7aa603.mp3": ["m05", 328680, 4320], "6b2d1584fc18.mp3": ["m05", 333000, 3600], "cbce86240845.mp3": ["m05", 336600, 3600], "bcf317b59ab3.mp3": ["m05", 340200, 3600], "9140ecb467c0.mp3": ["m05", 343800, 7800], "fbc7b2d5dde0.mp3": ["m05", 351600, 6600], "5dbddff98345.mp3": ["m05", 358200, 9960], "545268deb2ff.mp3": ["m05", 368160, 13800], "577c6248970f.mp3": ["m05", 381960, 10080], "4ee77858e5e5.mp3": ["m05", 392040, 5760], "8cf8f952af67.mp3": ["m05", 397800, 14640], "1982b35ff9a2.mp3": ["m05", 412440, 10560], "9b1b8c76a8d3.mp3": ["m05", 423000, 8400], "95effd64ad2b.mp3": ["m05", 431400, 14040], "07f08510431d.mp3": ["m05", 445440, 8520], "b1b98095f933.mp3": ["m05", 453960, 22320], "751754f49f09.mp3": ["m05", 476280, 9720], "9ad144f87d33.mp3": ["m05", 486000, 12480], "f5d4dd40c597.mp3": ["m05", 498480, 10200], "ef44781bd306.mp3": ["m05", 508680, 10560], "9350662ab800.mp3": ["m05", 519240, 13920], "e22df170785a.mp3": ["m05", 533160, 6720], "b1d762d750b8.mp3": ["m05", 539880, 14760], "6bfad05add85.mp3": ["m05", 554640, 11160], "2fad68f68ad2.mp3": ["m05", 565800, 8040], "94a38e8bd198.mp3": ["m05", 573840, 12240], "1e620fd53394.mp3": ["m05", 586080, 6360], "77abc69a78f0.mp3": ["m05", 592440, 9360], "809a2840f065.mp3": ["m05", 601800, 8760], "2b00ae9d32c6.mp3": ["m05", 610560, 12120], "c4337b00c49d.mp3": ["m05", 622680, 12600], "8dab49b0e07e.mp3": ["m05", 635280, 6720], "8f95f3773bac.mp3": ["m05", 642000, 10800], "ded41ef7b77c.mp3": ["m05", 652800, 11760], "4de7ee58409f.mp3": ["m05", 664560, 8640], "6a7d59318d68.mp3": ["m05", 673200, 9240], "284d6c3905c9.mp3": ["m05", 682440, 6960], "e1011848e101.mp3": ["m05", 689400, 10800], "eed532dadfca.mp3": ["m05", 700200, 7080], "403a86078a03.mp3": ["m05", 707280, 5400], "56549cab49e6.mp3": ["m05", 712680, 5040], "0c22ea00eaf0.mp3": ["m05", 717720, 3960], "b3b34fb9be73.mp3": ["m05", 721680, 4440], "e767b38484c9.mp3": ["m05", 726120, 4080], "304b85fc749c.mp3": ["m05", 730200, 3000], "6c1650712d6c.mp3": ["m05", 733200, 3720], "3fe8fceb8fdb.mp3": ["m05", 736920, 4800], "1de32eeb6fb3.mp3": ["m06", 121440, 5880], "9ffd5038f2e3.mp3": ["m06", 127320, 6600], "b5adce30821c.mp3": ["m06", 133920, 5640], "5d459194cbba.mp3": ["m06", 139560, 6720], "28e0bba5bd67.mp3": ["m06", 146280, 7560], "bf45612de05e.mp3": ["m06", 153840, 6240], "ed4348c316d5.mp3": ["m06", 160080, 6120], "14c61927f8d4.mp3": ["m06", 166200, 6720], "d5a8a22e277b.mp3": ["m06", 172920, 6000], "3cf0402366e8.mp3": ["m06", 178920, 4200], "f11953b25a51.mp3": ["m06", 183120, 4680], "8a473c1dcb32.mp3": ["m06", 187800, 3840], "13eb914503d2.mp3": ["m06", 191640, 3720], "7afd6cf2da6b.mp3": ["m06", 195360, 4080], "c04a7e022358.mp3": ["m06", 199440, 4320], "9f523c493eb7.mp3": ["m06", 203760, 5280], "c902e5b0d711.mp3": ["m06", 209040, 4560], "898e8d641fc1.mp3": ["m06", 213600, 5400], "5ba284690262.mp3": ["m06", 219000, 4560], "faf5827fb8bf.mp3": ["m06", 223560, 4680], "e3b98acda3ab.mp3": ["m06", 228240, 3960], "3cc5af116e2d.mp3": ["m06", 232200, 3600], "c02a9b132dd9.mp3": ["m06", 235800, 4200], "a18043e7a7f8.mp3": ["m06", 240000, 3480], "d83d310d6f9f.mp3": ["m06", 243480, 3600], "f7d6873a1474.mp3": ["m06", 247080, 3960], "2d3ee395ef6b.mp3": ["m06", 251040, 3360], "773201737193.mp3": ["m06", 254400, 4080], "15b2fe32aa2e.mp3": ["m06", 258480, 4320], "2695d05b692e.mp3": ["m06", 262800, 3840], "ac65e4af5835.mp3": ["m06", 266640, 4080], "1c8e788f8035.mp3": ["m06", 270720, 4200], "f27c61a5bc8e.mp3": ["m06", 274920, 3840], "2c00c10ef8a4.mp3": ["m06", 278760, 3960], "aad4c45d27ad.mp3": ["m06", 282720, 3960], "265d4fe42605.mp3": ["m06", 286680, 3600], "db3ab7edc2f2.mp3": ["m06", 290280, 3720], "a41809153c82.mp3": ["m06", 294000, 3840], "dccb3d18172d.mp3": ["m06", 297840, 3600], "470f66d8660c.mp3": ["m06", 301440, 8640], "47f31ecb8019.mp3": ["m06", 310080, 6960], "ca3be456fcae.mp3": ["m06", 317040, 9480], "bf3333e20978.mp3": ["m06", 326520, 7440], "abaf57f53b43.mp3": ["m06", 333960, 14280], "3a6acb5c85ba.mp3": ["m06", 348240, 11520], "c43bdab4d381.mp3": ["m06", 359760, 9000], "317197f5a7d5.mp3": ["m06", 368760, 15120], "9fd381169240.mp3": ["m06", 383880, 9360], "e31741fff3cb.mp3": ["m06", 393240, 20400], "d32183c8fc9c.mp3": ["m06", 413640, 4800], "ae8af916b0bc.mp3": ["m06", 418440, 8880], "8a2a129e9b95.mp3": ["m06", 427320, 5640], "16c0c6c95208.mp3": ["m06", 432960, 8400], "f0b211bb4053.mp3": ["m06", 441360, 12240], "44ca792c0f85.mp3": ["m06", 453600, 9840], "114a854de929.mp3": ["m06", 463440, 12840], "a6ff06825f6b.mp3": ["m06", 476280, 9600], "53ba25ff640b.mp3": ["m06", 485880, 8400], "e05de6a38f94.mp3": ["m06", 494280, 15600], "a6ff1bf324ac.mp3": ["m06", 509880, 12240], "0db9443c3ed3.mp3": ["m06", 522120, 11160], "fcec54875ed3.mp3": ["m06", 533280, 15600], "d01ef0aea64e.mp3": ["m06", 548880, 9360], "5752fe8f0a41.mp3": ["m06", 558240, 9240], "de587c1ffb39.mp3": ["m06", 567480, 8760], "7503839d7874.mp3": ["m06", 576240, 9720], "ce5db25eb033.mp3": ["m06", 585960, 9960], "e8eac89273ae.mp3": ["m06", 595920, 9960], "9cd021a1f579.mp3": ["m06", 605880, 8160], "69ec3b1f38a1.mp3": ["m06", 614040, 10440], "52f7a821addf.mp3": ["m06", 624480, 7440], "5044e5ef5002.mp3": ["m06", 631920, 8640], "abe4220d2f52.mp3": ["m06", 640560, 11040], "2ea0814b1fd7.mp3": ["m06", 651600, 10680], "8327fb711fdf.mp3": ["m06", 662280, 5400], "84fcd1a62da6.mp3": ["m06", 667680, 3600], "019c0f2e8244.mp3": ["m06", 671280, 3360], "f9695ca8c153.mp3": ["m06", 674640, 5040], "b80ad460a423.mp3": ["m06", 679680, 4320], "232aaefc668f.mp3": ["m06", 684000, 3840], "ccc8e8c50f91.mp3": ["m06", 687840, 4200], "eb7606afe2a3.mp3": ["m06", 692040, 3720], "9d026e5ae280.mp3": ["m07", 126120, 7920], "9dc870b3d86c.mp3": ["m07", 134040, 8640], "31fc0d3ccf8f.mp3": ["m07", 142680, 7200], "03c4ca403cd8.mp3": ["m07", 149880, 7560], "42d7aa292bda.mp3": ["m07", 157440, 7800], "07a9abb56f51.mp3": ["m07", 165240, 7440], "60eafb913a5b.mp3": ["m07", 172680, 5880], "602a4bc46686.mp3": ["m07", 178560, 6840], "0c246bd20581.mp3": ["m07", 185400, 5880], "dffa1c434955.mp3": ["m07", 191280, 3480], "6cbf97c56389.mp3": ["m07", 194760, 3840], "4175b5b09b8e.mp3": ["m07", 198600, 4080], "770e09aa7be7.mp3": ["m07", 202680, 4320], "44ed8bedb962.mp3": ["m07", 207000, 3840], "5290c95ea32c.mp3": ["m07", 210840, 3840], "ffa72e985a2a.mp3": ["m07", 214680, 4080], "d60174f0f495.mp3": ["m07", 218760, 3840], "6b3f4d533c26.mp3": ["m07", 222600, 4080], "16cd76e41a00.mp3": ["m07", 226680, 3840], "68dc8dca8f66.mp3": ["m07", 230520, 4680], "e205fab02fb1.mp3": ["m07", 235200, 4800], "59cd92d99f89.mp3": ["m07", 240000, 3960], "7d3f731b07dd.mp3": ["m07", 243960, 4320], "0a8593451826.mp3": ["m07", 248280, 5400], "2129073ed577.mp3": ["m07", 253680, 5280], "3722922f18d1.mp3": ["m07", 258960, 5400], "5047584a9214.mp3": ["m07", 264360, 5160], "8e38fa932deb.mp3": ["m07", 269520, 3600], "ed9ada1a7f2a.mp3": ["m07", 273120, 3720], "17bb86ffc311.mp3": ["m07", 276840, 3360], "74643c9d3c7f.mp3": ["m07", 280200, 3480], "629f2b875334.mp3": ["m07", 283680, 3600], "33a58a7f1515.mp3": ["m07", 287280, 3360], "2e1572a6609f.mp3": ["m07", 290640, 3960], "7a59aa23450b.mp3": ["m07", 294600, 3840], "b2a6c84dc005.mp3": ["m07", 298440, 3840], "10fdbdb1c03d.mp3": ["m07", 302280, 3480], "e97346295776.mp3": ["m07", 305760, 3120], "6d9cf2bdec19.mp3": ["m07", 308880, 3360], "df9054430091.mp3": ["m07", 312240, 8640], "2d784e7a9efa.mp3": ["m07", 320880, 7200], "37d0ea5a5065.mp3": ["m07", 328080, 9720], "0f91d8b99e7f.mp3": ["m07", 337800, 12240], "6a1a1d05350f.mp3": ["m07", 350040, 9960], "c7768db5d7ca.mp3": ["m07", 360000, 9720], "2162ae1a2c3f.mp3": ["m07", 369720, 15840], "6752d8c6648a.mp3": ["m07", 385560, 12360], "fb9b240b617c.mp3": ["m07", 397920, 8520], "bbc1e462c927.mp3": ["m07", 406440, 8280], "65d5f287c0bd.mp3": ["m07", 414720, 13200], "1739450791ec.mp3": ["m07", 427920, 15480], "dddb4d2843f6.mp3": ["m07", 443400, 9720], "a1edf7d5b469.mp3": ["m07", 453120, 6600], "3042ccd7acc9.mp3": ["m07", 459720, 5760], "a811ad53056b.mp3": ["m07", 465480, 12720], "77001b91f659.mp3": ["m07", 478200, 5640], "b55882269f32.mp3": ["m07", 483840, 13800], "ca051c900409.mp3": ["m07", 497640, 10200], "425098de1621.mp3": ["m07", 507840, 9480], "ae49e1e6d752.mp3": ["m07", 517320, 13080], "60795bc0c4a9.mp3": ["m07", 530400, 9360], "fb1d05ab8dfc.mp3": ["m07", 539760, 13320], "2614f37841fa.mp3": ["m07", 553080, 6480], "c1605192a8ce.mp3": ["m07", 559560, 7680], "4222e5488f12.mp3": ["m07", 567240, 15840], "3224c4b2b32d.mp3": ["m07", 583080, 17040], "00b38be9f719.mp3": ["m07", 600120, 14400], "7739869ed518.mp3": ["m07", 614520, 17040], "3ef85828c48e.mp3": ["m07", 631560, 14760], "d6aaa9f6ae07.mp3": ["m07", 646320, 7200], "1fa6bbec943b.mp3": ["m07", 653520, 12720], "40d0c55a03d4.mp3": ["m07", 666240, 15120], "c506a6eb665c.mp3": ["m07", 681360, 12960], "9dbeffe9007e.mp3": ["m07", 694320, 9360], "5adf5c7477ec.mp3": ["m07", 703680, 12000], "12c83c7f4127.mp3": ["m07", 715680, 3840], "de7cf44b2a7d.mp3": ["m07", 719520, 4560], "1a5ce0de6888.mp3": ["m07", 724080, 3960], "3f2e1d0a7b49.mp3": ["m07", 728040, 4200], "91d1d1b6e70d.mp3": ["m07", 732240, 3840], "19cea3d4ca7c.mp3": ["m07", 736080, 3960], "e34ef1ae2e69.mp3": ["m07", 740040, 4200], "43b5f46f19fb.mp3": ["m08", 129840, 7440], "b8aa36df2593.mp3": ["m08", 137280, 7920], "0564fe4116e2.mp3": ["m08", 145200, 7200], "2dbe3f796aa8.mp3": ["m08", 152400, 7200], "df5f06774bca.mp3": ["m08", 159600, 7440], "81d3df1b5ba7.mp3": ["m08", 167040, 6720], "c24df2458467.mp3": ["m08", 173760, 8640], "d66a6f570e11.mp3": ["m08", 182400, 9480], "6e7468673b37.mp3": ["m08", 191880, 8160], "58abb0d97549.mp3": ["m08", 200040, 5880], "fe302bcead40.mp3": ["m08", 205920, 6600], "b5553ff4f35f.mp3": ["m08", 212520, 5760], "c74ffac4b975.mp3": ["m08", 218280, 4560], "f0a4b2d50fac.mp3": ["m08", 222840, 4440], "ed9e3b472ed5.mp3": ["m08", 227280, 4800], "11bd4c617fcb.mp3": ["m08", 232080, 4560], "f90d32a7a654.mp3": ["m08", 236640, 4200], "fcc3deb7eb40.mp3": ["m08", 240840, 4680], "282863f66ff5.mp3": ["m08", 245520, 4560], "8ea6747629ab.mp3": ["m08", 250080, 5280], "97a7ffd6038a.mp3": ["m08", 255360, 5040], "24eb6a7be4e0.mp3": ["m08", 260400, 5760], "89a9eae13e51.mp3": ["m08", 266160, 5160], "93ab2e49c3b5.mp3": ["m08", 271320, 6840], "4dbbbbc76e0f.mp3": ["m08", 278160, 5280], "16ede518ae08.mp3": ["m08", 283440, 5880], "3b58c90cd34d.mp3": ["m08", 289320, 5400], "a440f958250d.mp3": ["m08", 294720, 5280], "5c11551c7ca3.mp3": ["m08", 300000, 5160], "785c0e8185b3.mp3": ["m08", 305160, 7080], "125565a92625.mp3": ["m08", 312240, 5640], "68d94e3fae70.mp3": ["m08", 317880, 3840], "ac55e235c9a5.mp3": ["m08", 321720, 3960], "e59b2baea5a1.mp3": ["m08", 325680, 3600], "a5136ba162f7.mp3": ["m08", 329280, 3720], "1436e021b9ce.mp3": ["m08", 333000, 3960], "f73508469830.mp3": ["m08", 336960, 3600], "d54760e41703.mp3": ["m08", 340560, 3960], "d6ce3f466efb.mp3": ["m08", 344520, 4080], "4e7cf9dd36b3.mp3": ["m08", 348600, 3720], "3744ee7a235f.mp3": ["m08", 352320, 3840], "3b9429547e48.mp3": ["m08", 356160, 3960], "60a1d7f570b4.mp3": ["m08", 360120, 3720], "7176ae899dcb.mp3": ["m08", 363840, 3720], "48234a536527.mp3": ["m08", 367560, 3840], "51638a15c956.mp3": ["m08", 371400, 3480], "b55f724f4d2e.mp3": ["m08", 374880, 6720], "8802d6837047.mp3": ["m08", 381600, 5880], "5e0d92a6732e.mp3": ["m08", 387480, 13560], "771adc6715b5.mp3": ["m08", 401040, 10200], "be0b84cad11d.mp3": ["m08", 411240, 20640], "02ac4314462e.mp3": ["m08", 431880, 4560], "f9219404fd91.mp3": ["m08", 436440, 9720], "dc51df088cfb.mp3": ["m08", 446160, 11040], "17a86adbc831.mp3": ["m08", 457200, 15720], "b6f19dd2abe0.mp3": ["m08", 472920, 7440], "7067f6032ba4.mp3": ["m08", 480360, 15720], "84f0455381b7.mp3": ["m08", 496080, 8280], "60306fd1b494.mp3": ["m08", 504360, 13920], "5f39bc92bd59.mp3": ["m08", 518280, 9600], "1d61d90c37fe.mp3": ["m08", 527880, 14880], "cbde2b7744c0.mp3": ["m08", 542760, 5400], "a52a07358899.mp3": ["m08", 548160, 12960], "f44644f74583.mp3": ["m08", 561120, 10080], "b8c489566716.mp3": ["m08", 571200, 7800], "3c4050fa90bc.mp3": ["m08", 579000, 5280], "117b09358ae5.mp3": ["m08", 584280, 15600], "283b9939f633.mp3": ["m08", 599880, 7440], "ea308169f6db.mp3": ["m08", 607320, 8640], "4cf08ba713ed.mp3": ["m08", 615960, 9480], "810376d55da0.mp3": ["m08", 625440, 12240], "63ebe4c3379d.mp3": ["m08", 637680, 11880], "bedd67d37131.mp3": ["m08", 649560, 11760], "f81713e7a7b2.mp3": ["m08", 661320, 7200], "0c5673002b96.mp3": ["m08", 668520, 9360], "94a4086a9a68.mp3": ["m08", 677880, 17520], "989ef168f105.mp3": ["m08", 695400, 7800], "1e505aeef367.mp3": ["m08", 703200, 13560], "ffcfa650eb47.mp3": ["m08", 716760, 8880], "0bb9ce1f5e48.mp3": ["m08", 725640, 14520], "2b4d2eabdfaa.mp3": ["m08", 740160, 15840], "8ab5e711c739.mp3": ["m08", 756000, 8880], "df1c40c6928f.mp3": ["m08", 764880, 13680], "d630509ff1c5.mp3": ["m08", 778560, 15720], "5b85a3b9bcf9.mp3": ["m08", 794280, 10080], "f786c99ea062.mp3": ["m08", 804360, 8040], "5bdae190b39c.mp3": ["m08", 812400, 12000], "48b8188a2682.mp3": ["m08", 824400, 4080], "44f03e55bbc4.mp3": ["m08", 828480, 4080], "1de130f80858.mp3": ["m08", 832560, 4200], "1eececab0c57.mp3": ["m08", 836760, 5040], "8feb0599edbc.mp3": ["m08", 841800, 3720], "e60c90e52bd3.mp3": ["m08", 845520, 3840], "0b250f9b391a.mp3": ["m08", 849360, 4200], "205508362d8c.mp3": ["m09", 137640, 7800], "d6315c6396e9.mp3": ["m09", 145440, 8280], "5a146e0023e8.mp3": ["m09", 153720, 7560], "67dd4a14acee.mp3": ["m09", 161280, 5880], "aa741d13085b.mp3": ["m09", 167160, 6480], "7f1d1865ca11.mp3": ["m09", 173640, 5760], "38623e77be5b.mp3": ["m09", 179400, 6480], "4e3dcf6a0557.mp3": ["m09", 185880, 7440], "c83f3a139600.mp3": ["m09", 193320, 6360], "223dddba8727.mp3": ["m09", 199680, 5640], "260c9d34c4d0.mp3": ["m09", 205320, 6240], "e04c190d14da.mp3": ["m09", 211560, 5400], "b10400474177.mp3": ["m09", 216960, 4680], "44a3129e0c4f.mp3": ["m09", 221640, 5040], "9baf3fe97352.mp3": ["m09", 226680, 4080], "8aff3a7fe562.mp3": ["m09", 230760, 4200], "df8ddd3ba67e.mp3": ["m09", 234960, 3600], "d28205fa1baf.mp3": ["m09", 238560, 3840], "7f3ff8cc5bda.mp3": ["m09", 242400, 4080], "81a75d29b616.mp3": ["m09", 246480, 3960], "89f52d66d209.mp3": ["m09", 250440, 4800], "22d84f44eb82.mp3": ["m09", 255240, 4800], "34634024f7e4.mp3": ["m09", 260040, 4680], "d620d23e6b1f.mp3": ["m09", 264720, 4560], "abe7af4b1b0c.mp3": ["m09", 269280, 4200], "83b9bd59b50a.mp3": ["m09", 273480, 4200], "a403bd02d140.mp3": ["m09", 277680, 3960], "4d522259cdd5.mp3": ["m09", 281640, 4080], "3ca045d4bc28.mp3": ["m09", 285720, 3960], "116af10497ab.mp3": ["m09", 289680, 3720], "7e7f5c869565.mp3": ["m09", 293400, 4200], "4c90fd1a8941.mp3": ["m09", 297600, 4920], "63291d98e74d.mp3": ["m09", 302520, 4680], "d1b48a2e7a8e.mp3": ["m09", 307200, 5400], "18572ef18d9f.mp3": ["m09", 312600, 3600], "cd4ce736ee23.mp3": ["m09", 316200, 3720], "4910ca237b1f.mp3": ["m09", 319920, 3360], "0f91f3978d5d.mp3": ["m09", 323280, 2880], "5232d952bf9e.mp3": ["m09", 326160, 3120], "088e8b2044ab.mp3": ["m09", 329280, 2640], "9404ed229f0f.mp3": ["m09", 331920, 3840], "9b4d8eb1e2a4.mp3": ["m09", 335760, 3840], "86a3374ee782.mp3": ["m09", 339600, 3600], "2a9ab908a501.mp3": ["m09", 343200, 3720], "1e461daf0f6b.mp3": ["m09", 346920, 3960], "0e6106e8e973.mp3": ["m09", 350880, 3600], "ad84141e6398.mp3": ["m09", 354480, 7200], "ddc98d08957b.mp3": ["m09", 361680, 8040], "8289ca9ca7f4.mp3": ["m09", 369720, 18720], "f30df01e0653.mp3": ["m09", 388440, 7080], "0fadff4e6091.mp3": ["m09", 395520, 7320], "dd4cf00db164.mp3": ["m09", 402840, 6960], "8785c31da330.mp3": ["m09", 409800, 18120], "8f60f0b3e9e1.mp3": ["m09", 427920, 7920], "bd4243ff0640.mp3": ["m09", 435840, 8880], "a6c656988612.mp3": ["m09", 444720, 8640], "c0c9fb66a8fa.mp3": ["m09", 453360, 13200], "fb9d7cb002aa.mp3": ["m09", 466560, 11040], "d72dc240bb89.mp3": ["m09", 477600, 8760], "fafcd44b1303.mp3": ["m09", 486360, 19320], "15d82f5ec3e8.mp3": ["m09", 505680, 12720], "93100a33cb1c.mp3": ["m09", 518400, 10920], "e4655b9e6e2c.mp3": ["m09", 529320, 11400], "5e53d451f919.mp3": ["m09", 540720, 11520], "8c09eb37b90e.mp3": ["m09", 552240, 7320], "b79e8348acd6.mp3": ["m09", 559560, 10440], "d2e8b68098a4.mp3": ["m09", 570000, 9720], "ea63f5d62a35.mp3": ["m09", 579720, 6000], "2d6d91997f47.mp3": ["m09", 585720, 6600], "72a2c07b4cc0.mp3": ["m09", 592320, 13800], "43cde66c8e94.mp3": ["m09", 606120, 7560], "daadf870b834.mp3": ["m09", 613680, 13680], "f53585934220.mp3": ["m09", 627360, 12600], "d0d334719cf6.mp3": ["m09", 639960, 12600], "c9d1c5e7a06f.mp3": ["m09", 652560, 12240], "8d2ee18baa6d.mp3": ["m09", 664800, 8880], "9f730bfb4d13.mp3": ["m09", 673680, 9360], "50d8fce22d9d.mp3": ["m09", 683040, 11280], "7b262264cccc.mp3": ["m09", 694320, 6600], "c78d64a23e38.mp3": ["m09", 700920, 13320], "6b4eb8cb2085.mp3": ["m09", 714240, 12120], "0fdbd0e1e3ad.mp3": ["m09", 726360, 9480], "dc1d4413d7fe.mp3": ["m09", 735840, 10680], "fc4e9452c207.mp3": ["m09", 746520, 12480], "96d3d2477b46.mp3": ["m09", 759000, 5520], "b8e834fb605e.mp3": ["m09", 764520, 3480], "4e7d3f51c679.mp3": ["m09", 768000, 4560], "100fb701027c.mp3": ["m09", 772560, 3840], "4bc72ac6bd24.mp3": ["m10", 124680, 6840], "a035d328483c.mp3": ["m10", 131520, 7560], "2bacf94ef669.mp3": ["m10", 139080, 6120], "398da31b28d2.mp3": ["m10", 145200, 6120], "e11ece19b430.mp3": ["m10", 151320, 6720], "7b4283b340a6.mp3": ["m10", 158040, 5520], "6e78487b307b.mp3": ["m10", 163560, 6000], "85bbc470a873.mp3": ["m10", 169560, 6480], "6a415f0e8a05.mp3": ["m10", 176040, 5640], "32e16083e9ef.mp3": ["m10", 181680, 5040], "c93eea17b746.mp3": ["m10", 186720, 5160], "81838fc5c331.mp3": ["m10", 191880, 3960], "b4b95230846b.mp3": ["m10", 195840, 4440], "b1f2ded5427c.mp3": ["m10", 200280, 3840], "a384e37b5358.mp3": ["m10", 204120, 4080], "9fa3805671de.mp3": ["m10", 208200, 4080], "591c0340fbbc.mp3": ["m10", 212280, 5160], "5a5a5ccb2670.mp3": ["m10", 217440, 4920], "1f64f97d8307.mp3": ["m10", 222360, 4320], "1cb051c54c06.mp3": ["m10", 226680, 3840], "1e29d0c0157a.mp3": ["m10", 230520, 3600], "b7aa71bfaf50.mp3": ["m10", 234120, 3480], "b3e5f91c159d.mp3": ["m10", 237600, 3240], "5ef2d613565e.mp3": ["m10", 240840, 3120], "f288f1a8b357.mp3": ["m10", 243960, 3480], "da6391467168.mp3": ["m10", 247440, 3360], "d9eb9b404422.mp3": ["m10", 250800, 3120], "2323c6bda7d5.mp3": ["m10", 253920, 3600], "1eb5bda6dfb3.mp3": ["m10", 257520, 3840], "28715a20ab06.mp3": ["m10", 261360, 3480], "be17c44b653a.mp3": ["m10", 264840, 4320], "4e6243e390f8.mp3": ["m10", 269160, 4440], "c51745b13508.mp3": ["m10", 273600, 4200], "b9823d689cd5.mp3": ["m10", 277800, 3840], "149e7762ea63.mp3": ["m10", 281640, 3840], "ca1c212959e5.mp3": ["m10", 285480, 3720], "d097081f8f6f.mp3": ["m10", 289200, 6240], "2ff3ba4ecf89.mp3": ["m10", 295440, 12480], "a2e928ff3e81.mp3": ["m10", 307920, 8520], "4d7608ec49ff.mp3": ["m10", 316440, 16320], "2af9ebaee82d.mp3": ["m10", 332760, 12360], "52467a219138.mp3": ["m10", 345120, 21960], "b6623ed28c33.mp3": ["m10", 367080, 9360], "f216d876bcae.mp3": ["m10", 376440, 8520], "9e1ba4ce707b.mp3": ["m10", 384960, 7800], "2a9649894afc.mp3": ["m10", 392760, 5640], "5fd6ff22a11a.mp3": ["m10", 398400, 9240], "589f8501a80d.mp3": ["m10", 407640, 9480], "d86414cbcc66.mp3": ["m10", 417120, 8520], "b49f1828512b.mp3": ["m10", 425640, 18240], "3104f60d59f7.mp3": ["m10", 443880, 8520], "57ee6b40edb2.mp3": ["m10", 452400, 10800], "4bba0793549e.mp3": ["m10", 463200, 13320], "3ad37f4a2ef5.mp3": ["m10", 476520, 13680], "86f6f9ffe22b.mp3": ["m10", 490200, 12840], "2714f6ec7e9a.mp3": ["m10", 503040, 6600], "ca26a73a7586.mp3": ["m10", 509640, 9120], "958ac90e3878.mp3": ["m10", 518760, 6840], "d7cd034ef034.mp3": ["m10", 525600, 13320], "8d42ba9580e4.mp3": ["m10", 538920, 13920], "ce42bf09238d.mp3": ["m10", 552840, 7800], "01f010d7d3ec.mp3": ["m10", 560640, 11400], "807c1fea27aa.mp3": ["m10", 572040, 11160], "7b7b24e6a347.mp3": ["m10", 583200, 13080], "d8babb835d37.mp3": ["m10", 596280, 14160], "f7d5a078f450.mp3": ["m10", 610440, 11520], "ebdfed580598.mp3": ["m10", 621960, 8640], "16ff3dfa4792.mp3": ["m10", 630600, 13320], "89b22a4e8991.mp3": ["m10", 643920, 12000], "adc7187bf958.mp3": ["m10", 655920, 9120], "f2ac09222def.mp3": ["m10", 665040, 6480], "18a16ecbd81d.mp3": ["m10", 671520, 4320], "653c0f734d06.mp3": ["m10", 675840, 4680], "0862b190f94b.mp3": ["m10", 680520, 4560], "4e9ce0715c97.mp3": ["m10", 685080, 4560], "5ab642ac6fbd.mp3": ["m10", 689640, 4440], "d66ba7392525.mp3": ["m10", 694080, 3840], "6fa5950f27d8.mp3": ["m10", 697920, 3960], "503b07253edc.mp3": ["m10", 701880, 3600], "b776b3b09a33.mp3": ["m11", 121800, 4800], "20001f178247.mp3": ["m11", 126600, 5280], "e16637b2462e.mp3": ["m11", 131880, 4560], "7b057fea2527.mp3": ["m11", 136440, 4920], "f6c33f96febb.mp3": ["m11", 141360, 5400], "c1b44aa6859f.mp3": ["m11", 146760, 4800], "bd08959563dc.mp3": ["m11", 151560, 6360], "7f172b625385.mp3": ["m11", 157920, 7320], "775763909062.mp3": ["m11", 165240, 5880], "c3563512b764.mp3": ["m11", 171120, 4920], "95b560330922.mp3": ["m11", 176040, 5400], "e6c09d302a70.mp3": ["m11", 181440, 4800], "a0a3337a6dd0.mp3": ["m11", 186240, 4200], "b7cbc3d35b83.mp3": ["m11", 190440, 3840], "8d024a956389.mp3": ["m11", 194280, 4080], "b603375c611f.mp3": ["m11", 198360, 3600], "145cdccce5e3.mp3": ["m11", 201960, 4680], "2aab673b43be.mp3": ["m11", 206640, 4320], "5e12490aca50.mp3": ["m11", 210960, 4920], "4b0a43f1ad78.mp3": ["m11", 215880, 4080], "c2114c7b798a.mp3": ["m11", 219960, 4680], "40cb26295363.mp3": ["m11", 224640, 3720], "ba81f0c6d8e1.mp3": ["m11", 228360, 4080], "c7ff1bdd140a.mp3": ["m11", 232440, 4320], "384ff4996f2b.mp3": ["m11", 236760, 3720], "7b1376920cd6.mp3": ["m11", 240480, 4200], "8087f4db8414.mp3": ["m11", 244680, 3480], "fc31d2d9859e.mp3": ["m11", 248160, 4560], "1617ce88a678.mp3": ["m11", 252720, 3960], "8f6bcc824f66.mp3": ["m11", 256680, 3720], "4df66b93609e.mp3": ["m11", 260400, 4080], "37d967ffc91a.mp3": ["m11", 264480, 3600], "3b20088e8046.mp3": ["m11", 268080, 3600], "63884461b0d0.mp3": ["m11", 271680, 3600], "5544aec86231.mp3": ["m11", 275280, 3480], "d0a629d152d9.mp3": ["m11", 278760, 5040], "1f96e7ba2e25.mp3": ["m11", 283800, 7680], "ef68e3308fb2.mp3": ["m11", 291480, 10920], "3b3a11b76696.mp3": ["m11", 302400, 6480], "ea627ef8da13.mp3": ["m11", 308880, 13800], "22195ea4476c.mp3": ["m11", 322680, 9720], "9624432599c7.mp3": ["m11", 332400, 13440], "42dc1e5d3bab.mp3": ["m11", 345840, 11280], "2381534afab5.mp3": ["m11", 357120, 17520], "524d0ccdab04.mp3": ["m11", 374640, 8400], "04528da698a8.mp3": ["m11", 383040, 11880], "290e81bd98d7.mp3": ["m11", 394920, 5880], "6397b6e6a566.mp3": ["m11", 400800, 14520], "94b74bd62745.mp3": ["m11", 415320, 12960], "bd2127bf80a3.mp3": ["m11", 428280, 13200], "f8aed14ebaeb.mp3": ["m11", 441480, 14520], "760d1523a85b.mp3": ["m11", 456000, 6480], "1c46c4e98ff5.mp3": ["m11", 462480, 12480], "665c3aaa3172.mp3": ["m11", 474960, 8160], "d7bef31154aa.mp3": ["m11", 483120, 10320], "856ce6a28564.mp3": ["m11", 493440, 8400], "7415a2eee0e6.mp3": ["m11", 501840, 10800], "78e12635faa6.mp3": ["m11", 512640, 12960], "38a9010d3dc3.mp3": ["m11", 525600, 9600], "5ab41904832a.mp3": ["m11", 535200, 13680], "9d2921397f41.mp3": ["m11", 548880, 8280], "608ca1bd08b5.mp3": ["m11", 557160, 9240], "ecc563d0425f.mp3": ["m11", 566400, 6360], "4171752d2551.mp3": ["m11", 572760, 13440], "b87e4070c92b.mp3": ["m11", 586200, 9480], "47b34bd0b408.mp3": ["m11", 595680, 13800], "a04f5ab3a19a.mp3": ["m11", 609480, 16200], "31cef6a556bd.mp3": ["m11", 625680, 9480], "6135a78a41cb.mp3": ["m11", 635160, 14160], "dfdaa914ae92.mp3": ["m11", 649320, 14040], "b8ad7db697c4.mp3": ["m11", 663360, 13560], "9ee12dc5b3a1.mp3": ["m11", 676920, 12480], "db05457c589a.mp3": ["m11", 689400, 9000], "7b014adf3ac7.mp3": ["m11", 698400, 3840], "3d1d26854f3b.mp3": ["m11", 702240, 4560], "5c64a6d714dc.mp3": ["m11", 706800, 6480], "81c8983a9e10.mp3": ["m12", 144360, 8040], "3569b452edf7.mp3": ["m12", 152400, 8760], "6fa96c06f607.mp3": ["m12", 161160, 7560], "a4a1521349e4.mp3": ["m12", 168720, 8040], "c3a43ae812f4.mp3": ["m12", 176760, 8520], "19c3ab3f3855.mp3": ["m12", 185280, 7560], "84602a49929d.mp3": ["m12", 192840, 6360], "2104f391be09.mp3": ["m12", 199200, 6840], "5d8f26ffc5bd.mp3": ["m12", 206040, 5880], "3eb065cdaec1.mp3": ["m12", 211920, 5040], "369b6690351b.mp3": ["m12", 216960, 6120], "582923d3d83e.mp3": ["m12", 223080, 3600], "b3c8767721a2.mp3": ["m12", 226680, 4200], "bd2327b93be1.mp3": ["m12", 230880, 3960], "314eb20405ba.mp3": ["m12", 234840, 5040], "3108b85735d6.mp3": ["m12", 239880, 5400], "f17f53103888.mp3": ["m12", 245280, 4320], "c1056558b5f0.mp3": ["m12", 249600, 5400], "fc13092fbb75.mp3": ["m12", 255000, 5400], "c15e34e764ce.mp3": ["m12", 260400, 5040], "4aa4c2fe3337.mp3": ["m12", 265440, 6720], "19ae26f396c3.mp3": ["m12", 272160, 3720], "2b7fdeb6da89.mp3": ["m12", 275880, 3960], "6478070f9c20.mp3": ["m12", 279840, 3600], "cdf4310fd091.mp3": ["m12", 283440, 3720], "ec29820f6b49.mp3": ["m12", 287160, 3960], "54fc3d4b88f3.mp3": ["m12", 291120, 3600], "57738469db42.mp3": ["m12", 294720, 3000], "67030aa0bcac.mp3": ["m12", 297720, 2880], "014f763d41cb.mp3": ["m12", 300600, 2880], "201b221632ce.mp3": ["m12", 303480, 9120], "2f6f033364aa.mp3": ["m12", 312600, 18960], "e1f7b3568c26.mp3": ["m12", 331560, 6960], "f904666b19e1.mp3": ["m12", 338520, 13080], "9a0468193c9c.mp3": ["m12", 351600, 11640], "efae23ef8222.mp3": ["m12", 363240, 13080], "7880d5ad55ab.mp3": ["m12", 376320, 6960], "83ec5063eca0.mp3": ["m12", 383280, 10080], "6b77fbcd3d9e.mp3": ["m12", 393360, 6120], "8e19641c9ea2.mp3": ["m12", 399480, 8160], "e9ecaf846215.mp3": ["m12", 407640, 9480], "e520550a10ce.mp3": ["m12", 417120, 15000], "4b27c80fe088.mp3": ["m12", 432120, 10080], "010dcd4241ea.mp3": ["m12", 442200, 15000], "52b25fc0425f.mp3": ["m12", 457200, 9840], "fe6fdbcaaf47.mp3": ["m12", 467040, 15360], "d319c188ac5b.mp3": ["m12", 482400, 10320], "3b38857ec81d.mp3": ["m12", 492720, 6120], "84a0823cc552.mp3": ["m12", 498840, 10200], "3024f0d4fa59.mp3": ["m12", 509040, 8760], "4a6bfcfb7682.mp3": ["m12", 517800, 13200], "321def11f9fb.mp3": ["m12", 531000, 5160], "ade2f53e7637.mp3": ["m12", 536160, 13680], "4a1f7e056493.mp3": ["m12", 549840, 9120], "6a013a394252.mp3": ["m12", 558960, 6480], "d8dfc57ef725.mp3": ["m12", 565440, 12960], "cd005f2062c7.mp3": ["m12", 578400, 10200], "5d6c834e88d4.mp3": ["m12", 588600, 18960], "e6afb23f577a.mp3": ["m12", 607560, 8520], "265514e10be7.mp3": ["m12", 616080, 16080], "077e8fae117b.mp3": ["m12", 632160, 9240], "6ca250723132.mp3": ["m12", 641400, 20280], "7ce248d55243.mp3": ["m12", 661680, 17880], "bab6109a0134.mp3": ["m12", 679560, 10200], "40e9b75428fd.mp3": ["m12", 689760, 13920], "095eab36b85a.mp3": ["m12", 703680, 4920], "b69753c48cf3.mp3": ["m12", 708600, 3840], "4a2823de1422.mp3": ["m12", 712440, 5040], "e2f4440654de.mp3": ["m12", 717480, 5400], "d7033fb54758.mp3": ["m12", 722880, 4560], "28c2219bb855.mp3": ["m12", 727440, 5040], "3b1553b7a94a.mp3": ["m12", 732480, 4320], "fcb57569cdbb.mp3": ["m12", 736800, 3960], "8aec9eadc161.mp3": ["m13", 0, 10440], "068ab32bc570.mp3": ["m13", 10440, 14400], "8ead20c41588.mp3": ["m13", 24840, 18240], "906a2b34ce0e.mp3": ["m13", 43080, 12360], "632cced68ed2.mp3": ["m13", 55440, 13920], "16831a7ed3fd.mp3": ["m13", 69360, 8520], "4163181b266e.mp3": ["m13", 77880, 8760], "fc9a4396c00c.mp3": ["m13", 86640, 11760], "d35f4194ad8b.mp3": ["m13", 98400, 10440], "2bfbfe7519bc.mp3": ["m13", 108840, 15360], "ab38f1a43623.mp3": ["m13", 124200, 13680], "045d9f20e808.mp3": ["m13", 137880, 6120], "3ee4f470b296.mp3": ["m13", 144000, 9840], "617eab434cd2.mp3": ["m13", 153840, 13080], "f686aa761a19.mp3": ["m13", 166920, 15000], "ed53c413411d.mp3": ["m13", 181920, 10800], "01c58c60b092.mp3": ["m13", 192720, 14280], "936cfb565ce8.mp3": ["m13", 207000, 21120], "c0fc7c1bd20f.mp3": ["m13", 228120, 15240], "0abe16016e84.mp3": ["m13", 243360, 10680], "8e5207954b73.mp3": ["m13", 254040, 18000], "f333b14a74cc.mp3": ["m13", 272040, 14160], "81d2c1101b87.mp3": ["m13", 286200, 11640], "ddd349d313d1.mp3": ["m13", 297840, 17160], "b791561727c0.mp3": ["m13", 315000, 11400], "0825a334c3bf.mp3": ["m13", 326400, 8640], "75755f552e9a.mp3": ["m13", 335040, 25440], "6a6b1f350a13.mp3": ["m13", 360480, 15240], "f34d858b5615.mp3": ["m13", 375720, 15480], "8a51b4260a5d.mp3": ["m13", 391200, 9120], "3b49d0175fbb.mp3": ["m13", 400320, 12600], "3fe70f7f3c00.mp3": ["m13", 412920, 14160], "6914f83525d9.mp3": ["m13", 427080, 18960], "8c6b41ac08d2.mp3": ["m13", 446040, 10200], "95827cf2bf04.mp3": ["m13", 456240, 14760], "ed8e5dfeb0bd.mp3": ["m13", 471000, 8400], "b91138529c10.mp3": ["m13", 479400, 14520], "b24eeb413743.mp3": ["m13", 493920, 14160], "4920bf4bebaa.mp3": ["m13", 508080, 10920], "3d54a03a3074.mp3": ["m13", 519000, 14880], "d9bb46e0c9a9.mp3": ["m13", 533880, 17160], "4dde65980102.mp3": ["m13", 551040, 13920], "7045a47ad833.mp3": ["m13", 564960, 9000], "38dceee26f5d.mp3": ["m13", 573960, 9240], "01a876692e5e.mp3": ["m13", 583200, 11760], "878d92f74376.mp3": ["m13", 594960, 12360], "87a9abd3dd67.mp3": ["m13", 607320, 8640], "138ac434c777.mp3": ["m13", 615960, 7200], "f54ba9913198.mp3": ["m13", 623160, 7440], "c4f8e31f549a.mp3": ["m13", 630600, 11040], "73ed793e29a0.mp3": ["m13", 641640, 9480], "d3d56ed32ec7.mp3": ["m13", 651120, 17160], "f554ff86443f.mp3": ["m13", 668280, 10800], "7059e37c1036.mp3": ["m13", 679080, 9240], "a31b6eed2433.mp3": ["m13", 688320, 17280], "e698b1fb2090.mp3": ["m13", 705600, 16320], "79beb0875db7.mp3": ["m13", 721920, 15120], "ff6bb4f435d5.mp3": ["m13", 737040, 8160], "54c13bbe5c38.mp3": ["m13", 745200, 18360], "27c47fa79aff.mp3": ["m13", 763560, 11760], "bb88832947bd.mp3": ["m13", 775320, 11760], "1cc5255fa124.mp3": ["m13", 787080, 10800], "2e0a5d336235.mp3": ["m13", 797880, 5400], "a1d0549e6821.mp3": ["jefe-g1", 0, 10317], "66b79b94dfc3.mp3": ["jefe-g1", 10317, 19101], "4a05e3a4d571.mp3": ["jefe-g1", 29418, 16941], "a08e263ff63d.mp3": ["jefe-g1", 46359, 7149], "3deb45c917db.mp3": ["jefe-g1", 53508, 11325], "4909a8d5cf0f.mp3": ["jefe-g1", 64833, 22701], "9fa98cb90740.mp3": ["jefe-g2", 0, 10749], "bec86eb7941e.mp3": ["jefe-g2", 10749, 20397], "2468390677e6.mp3": ["jefe-g2", 31146, 11901], "51ccc64ac9b2.mp3": ["jefe-g2", 43047, 9021], "57c8f383113f.mp3": ["jefe-g2", 52068, 5997], "137254c38c44.mp3": ["jefe-g4", 0, 10605], "1ae67b05e6c7.mp3": ["jefe-g4", 10605, 8157], "77479dc3c9b3.mp3": ["jefe-g4", 18762, 11757]};
