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
