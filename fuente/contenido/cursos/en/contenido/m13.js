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
