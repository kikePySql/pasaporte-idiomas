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
