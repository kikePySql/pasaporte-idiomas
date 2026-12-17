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
