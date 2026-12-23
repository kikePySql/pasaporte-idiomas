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
