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
