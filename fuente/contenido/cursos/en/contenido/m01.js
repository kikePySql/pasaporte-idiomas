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
