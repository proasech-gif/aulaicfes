/* AULA360 · Módulo Primaria — actividades (Preescolar y 1° listos; 2°–5° se agregan con el mismo formato)
   Cada actividad: {id,g:[grados],a:área,i:icono,n:nombre,gen:'generador',p:{...}}  o  {…,bank:[ 'pregunta|correcta|mala1|mala2#emoji' ]}
   En los bancos, si hay más de 2 malas, se sortean 2. Lo que va después de # se muestra grande. */
window.PRIM_D={acts:[
/* ───────── PREESCOLAR ───────── */
{id:'p0_mat_contar',g:[0],a:'mat',i:'🍎',n:'Contar objetos',gen:'contar',p:{min:1,max:6}},
{id:'p0_mat_contar10',g:[0],a:'mat',i:'🔟',n:'Contar hasta 10',gen:'contar',p:{min:4,max:10}},
{id:'p0_mat_numeral',g:[0],a:'mat',i:'7️⃣',n:'Conozco los números',gen:'numeral',p:{max:10}},
{id:'p0_mat_masmenos',g:[0],a:'mat',i:'⚖️',n:'¿Dónde hay más?',gen:'masmenos',p:{max:7}},
{id:'p0_mat_figuras',g:[0],a:'mat',i:'🔺',n:'Figuras',bank:[
'¿Cuál es el círculo?|⚪ círculo|🟦 cuadrado|🔺 triángulo','¿Cuál es el cuadrado?|🟦 cuadrado|⚪ círculo|🔺 triángulo','¿Cuál es el triángulo?|🔺 triángulo|⚪ círculo|🟦 cuadrado',
'¿Cuál es la estrella?|⭐ estrella|❤️ corazón|🔺 triángulo','¿Cuál es el corazón?|❤️ corazón|⭐ estrella|⚪ círculo','¿Cuál es el rombo?|🔷 rombo|🟦 cuadrado|⚪ círculo',
'La pelota ⚽ tiene forma de…|círculo|cuadrado|triángulo','Un pedazo de pizza 🍕 parece un…|triángulo|círculo|cuadrado','La ventana 🪟 tiene forma de…|cuadrado|círculo|estrella']},
{id:'p0_mat_patrones',g:[0],a:'mat',i:'🔴',n:'Patrones',gen:'patron',p:{}},
{id:'p0_mat_tamano',g:[0],a:'mat',i:'🐘',n:'Grande y pequeño',bank:[
'¿Cuál es más grande?|🐘 elefante|🐭 ratón','¿Cuál es más pequeño?|🐜 hormiga|🐘 elefante','¿Cuál es más largo?|🐍 serpiente|🐛 oruga','¿Cuál es más alto?|🦒 jirafa|🐶 perro',
'¿Cuál es más pesado?|🐘 elefante|🐦 pájaro','¿Cuál es más liviano?|🪶 pluma|🪨 piedra','¿Cuál es más grande?|🌳 árbol|🌱 plantita','¿Cuál es más pequeño?|🐥 pollito|🐄 vaca']},

{id:'p0_len_vocales',g:[0],a:'len',i:'🅰️',n:'Las vocales',bank:[
'¿Con qué vocal empieza abeja?|a|e|i|o|u#🐝','¿Con qué vocal empieza elefante?|e|a|i|o|u#🐘','¿Con qué vocal empieza iguana?|i|a|e|o|u#🦎','¿Con qué vocal empieza oso?|o|a|e|i|u#🐻',
'¿Con qué vocal empieza uva?|u|a|e|i|o#🍇','¿Con qué vocal empieza avión?|a|e|i|o|u#✈️','¿Con qué vocal empieza estrella?|e|a|i|o|u#⭐','¿Con qué vocal empieza isla?|i|a|e|o|u#🏝️',
'¿Con qué vocal empieza oveja?|o|a|e|i|u#🐑','¿Con qué vocal empieza unicornio?|u|a|e|i|o#🦄']},
{id:'p0_len_letras',g:[0],a:'len',i:'🔤',n:'Letra con que empieza',bank:[
'¿Con qué letra empieza luna?|l|m|s|p|t#🌙','¿Con qué letra empieza mono?|m|l|s|p|t#🐵','¿Con qué letra empieza sol?|s|m|l|p|t#🌞','¿Con qué letra empieza pez?|p|m|l|s|t#🐟',
'¿Con qué letra empieza tortuga?|t|m|l|s|p#🐢','¿Con qué letra empieza casa?|c|m|l|s|p#🏠','¿Con qué letra empieza banano?|b|m|l|s|t#🍌','¿Con qué letra empieza silla?|s|m|l|p|t#🪑',
'¿Con qué letra empieza leche?|l|m|s|p|t#🥛','¿Con qué letra empieza pelota?|p|m|l|s|t#⚽']},
{id:'p0_len_silabas',g:[0],a:'len',i:'👏',n:'Palmadas de sílabas',bank:[
'¿Cuántas sílabas (palmadas) tiene sol?|1|2|3|4#☀️','¿Cuántas sílabas (palmadas) tiene mesa?|2|1|3|4#🪑','¿Cuántas sílabas (palmadas) tiene mariposa?|4|1|2|3#🦋','¿Cuántas sílabas (palmadas) tiene gato?|2|1|3|4#🐱',
'¿Cuántas sílabas (palmadas) tiene pelota?|3|1|2|4#⚽','¿Cuántas sílabas (palmadas) tiene flor?|1|2|3|4#🌸','¿Cuántas sílabas (palmadas) tiene elefante?|4|1|2|3#🐘','¿Cuántas sílabas (palmadas) tiene zapato?|3|1|2|4#👟',
'¿Cuántas sílabas (palmadas) tiene pan?|1|2|3|4#🍞','¿Cuántas sílabas (palmadas) tiene camisa?|3|1|2|4#👕']},
{id:'p0_len_cuentos',g:[0],a:'len',i:'📚',n:'Escucho y respondo',bank:[
'Pipo tiene un perro. El perro se llama Rocky. ¿Cómo se llama el perro?|Rocky|Pipo|Luna#🐶','Ana come una manzana roja. ¿De qué color es la manzana?|roja|azul|verde#🍎','Hoy llueve. Sara abre su paraguas. ¿Qué abre Sara?|su paraguas|su libro|su puerta#☔',
'El gato duerme en la cama. ¿Dónde duerme el gato?|en la cama|en el árbol|en el agua#🐱','Tomás tiene tres globos. ¿Qué tiene Tomás?|globos|zapatos|libros#🎈','La abuela hace un pastel. ¿Quién hace el pastel?|la abuela|el perro|el bebé#🎂']},

{id:'p0_cie_vivos',g:[0],a:'cie',i:'🌳',n:'Seres vivos',bank:[
'¿Es un ser vivo?|Sí|No#🐶','¿Es un ser vivo?|Sí|No#🌳','¿Es un ser vivo?|No|Sí#🪨','¿Es un ser vivo?|Sí|No#🦋','¿Es un ser vivo?|No|Sí#⚽','¿Es un ser vivo?|Sí|No#🌻','¿Es un ser vivo?|No|Sí#🚗','¿Es un ser vivo?|Sí|No#🐟','¿Es un ser vivo?|No|Sí#🧸','¿Es un ser vivo?|Sí|No#👧']},
{id:'p0_cie_sentidos',g:[0],a:'cie',i:'👀',n:'Mis sentidos',bank:[
'¿Con qué parte del cuerpo veo?|👀 ojos|👂 oídos|👃 nariz|🤲 manos','¿Con qué parte del cuerpo oigo?|👂 oídos|👀 ojos|👃 nariz|🤲 manos','¿Con qué parte del cuerpo huelo?|👃 nariz|👂 oídos|👀 ojos|🤲 manos',
'¿Con qué parte del cuerpo pruebo la comida?|👅 lengua|👂 oídos|👀 ojos|👃 nariz','¿Con qué parte del cuerpo toco?|🤲 manos|👂 oídos|👀 ojos|👃 nariz','¿Con qué parte del cuerpo camino?|🦶 pies|👂 oídos|👀 ojos|👃 nariz']},
{id:'p0_cie_donde',g:[0],a:'cie',i:'🐟',n:'¿Dónde vive?',bank:[
'¿Dónde vive el pez?|en el agua|en el aire|en la tierra#🐟','¿Dónde vuela el pájaro?|en el aire|en el agua|bajo la tierra#🐦','¿Dónde vive la vaca?|en el campo|en el agua|en el cielo#🐄','¿Dónde vive la ballena?|en el mar|en el árbol|en el campo#🐋',
'¿Dónde vuela la mariposa?|en el aire|en el agua|bajo la tierra#🦋','¿Dónde vive el caballo?|en el campo|en el mar|en el cielo#🐴']},
{id:'p0_cie_clima',g:[0],a:'cie',i:'🌧️',n:'El clima',bank:[
'Está lloviendo. ¿Qué necesito?|paraguas|gorra|bufanda#☔','Hace mucho calor. ¿Qué me pongo?|gorra|abrigo|bufanda#☀️','Hace mucho frío. ¿Qué me pongo?|abrigo|gorra|sandalias#❄️','¿Qué sale en el día?|el sol|la luna|las estrellas#🌞','¿Qué vemos en la noche?|la luna|el sol|el arcoíris#🌙','¿Cuándo sale el arcoíris?|después de la lluvia|de noche|cuando hace frío#🌈']},

{id:'p0_ing_colors',g:[0],a:'ing',i:'🎨',n:'Colors',lang:'en',bank:[
'What color is this?|red|blue|yellow|green#🔴','What color is this?|blue|red|yellow|green#🔵','What color is this?|yellow|red|blue|green#🟡','What color is this?|green|red|blue|yellow#🟢',
'What color is this?|orange|red|blue|green#🟠','What color is this?|purple|red|blue|green#🟣','What color is this?|black|red|blue|green#⚫','What color is this?|white|red|blue|green#⚪','What color is this?|brown|red|blue|green#🟤']},
{id:'p0_ing_numbers',g:[0],a:'ing',i:'🔢',n:'Numbers',lang:'en',bank:[
'Which number is one?|1|2|3#1','Which number is two?|2|1|3#2','Which number is three?|3|1|2#3','Which number is four?|4|5|6#4','Which number is five?|5|4|6#5',
'Which number is six?|6|5|7#6','Which number is seven?|7|6|8#7','Which number is eight?|8|7|9#8','Which number is nine?|9|8|10#9','Which number is ten?|10|9|8#10']},
{id:'p0_ing_animals',g:[0],a:'ing',i:'🐶',n:'Animals',lang:'en',bank:[
'What animal is this?|dog|cat|fish|bird#🐶','What animal is this?|cat|dog|fish|bird#🐱','What animal is this?|fish|dog|cat|bird#🐟','What animal is this?|bird|dog|cat|fish#🐦',
'What animal is this?|cow|pig|horse|frog#🐮','What animal is this?|pig|cow|horse|frog#🐷','What animal is this?|horse|cow|pig|frog#🐴','What animal is this?|frog|cow|pig|horse#🐸']},

{id:'p0_soc_familia',g:[0],a:'soc',i:'👪',n:'Mi familia',bank:[
'¿Quién es ella?|mamá|papá|abuelo#👩','¿Quién es él?|papá|mamá|abuela#👨','¿Quién es ella?|abuela|papá|bebé#👵','¿Quién es él?|abuelo|mamá|bebé#👴','¿Quién es?|bebé|abuelo|papá#👶','¿Cómo se llama el hijo de mi mamá?|mi hermano|mi tío|mi abuelo#👦']},
{id:'p0_soc_oficios',g:[0],a:'soc',i:'🧑‍🚒',n:'Oficios y ayudantes',bank:[
'¿Quién apaga el fuego?|el bombero|el doctor|el cocinero#🧑‍🚒','¿Quién cuida a los enfermos?|el doctor|el bombero|el conductor#👩‍⚕️','¿Quién nos enseña en el colegio?|la maestra|el policía|el panadero#👩‍🏫','¿Quién conduce el bus?|el conductor|la maestra|el doctor#🚌',
'¿Quién prepara el pan?|el panadero|el bombero|el pintor#🥖','¿Quién nos cuida en la calle?|el policía|el cocinero|el panadero#👮']},
{id:'p0_soc_normas',g:[0],a:'soc',i:'🚦',n:'Buenas costumbres',bank:[
'En el semáforo, el rojo significa…|parar|avanzar|dormir#🔴','En el semáforo, el verde significa…|avanzar|parar|bailar#🟢','Si recibo un regalo digo…|gracias|adiós|no quiero#🎁','Si quiero algo digo…|por favor|dame ya|nada#🙏',
'Si me equivoco digo…|perdón|no fui yo|adiós#😔','Antes de comer me lavo…|las manos|los pies|el pelo#🧼','Cuando llego al salón digo…|buenos días|mañana|nada#🏫','Para ir al baño pido…|permiso|dulces|un juguete#🚻']},

/* ───────── PRIMERO ───────── */
{id:'p1_mat_sumar',g:[1],a:'mat',i:'➕',n:'Sumas con dibujos',gen:'sumar',p:{max:10,vis:1}},
{id:'p1_mat_sumar20',g:[1],a:'mat',i:'➕',n:'Sumas hasta 20',gen:'sumar',p:{max:20}},
{id:'p1_mat_restar',g:[1],a:'mat',i:'➖',n:'Restas con dibujos',gen:'restar',p:{max:10,vis:1}},
{id:'p1_mat_restar20',g:[1],a:'mat',i:'➖',n:'Restas hasta 20',gen:'restar',p:{max:20}},
{id:'p1_mat_vecinos',g:[1],a:'mat',i:'🔢',n:'Antes y después',gen:'vecinos',p:{max:30}},
{id:'p1_mat_mayor',g:[1],a:'mat',i:'🔼',n:'Mayor y menor',gen:'mayor',p:{max:50}},
{id:'p1_mat_decenas',g:[1],a:'mat',i:'🔟',n:'Decenas y unidades',gen:'decenas',p:{max:99}},
{id:'p1_mat_secuencias',g:[1],a:'mat',i:'🪜',n:'¿Qué número sigue?',gen:'secuencia',p:{steps:[1,2,5,10]}},
{id:'p1_mat_figuras',g:[1],a:'mat',i:'🔷',n:'Figuras y lados',bank:[
'¿Cuántos lados tiene un triángulo?|3|2|4#🔺','¿Cuántos lados tiene un cuadrado?|4|3|5#🟦','¿Cuántos lados tiene un rectángulo?|4|3|5#▭','¿Cuántos lados tiene un círculo?|0|1|4#⚪',
'¿Cuántas esquinas tiene un triángulo?|3|4|0#🔺','¿Qué figura tiene 4 lados iguales?|cuadrado|círculo|triángulo#🟦','Una rueda 🛞 tiene forma de…|círculo|cuadrado|triángulo','Un dado 🎲 tiene caras en forma de…|cuadrado|círculo|triángulo']},
{id:'p1_mat_dinero',g:[1],a:'mat',i:'🪙',n:'Monedas y dinero',bank:[
'Tengo 2 monedas de $100. ¿Cuánto dinero tengo?|$200|$100|$300#🪙🪙','Tengo 1 moneda de $500. ¿Cuánto dinero tengo?|$500|$50|$100#🪙','Un dulce cuesta $200 y pago con $500. ¿Me devuelven?|$300|$200|$700#🍬','Tengo 3 monedas de $100. ¿Cuánto tengo?|$300|$100|$30#🪙🪙🪙',
'¿Cuál moneda vale más?|$500|$200|$100#🪙','¿Cuál moneda vale menos?|$50|$500|$200#🪙','Mi lápiz cuesta $300 y el cuaderno $700. ¿Cuánto pago en total?|$1.000|$400|$1.700#✏️📒']},

{id:'p1_len_silaba',g:[1],a:'len',i:'🧩',n:'Sílaba que falta',bank:[
'Completa: ga-_o|to|ta|te#🐱','Completa: ca-_a|sa|so|se#🏠','Completa: lu-_a|na|ne|no#🌙','Completa: ma-_a|no|na|ni#🤲','Completa: pe-_o|ro|ra|re#🐶','Completa: me-_a|sa|so|si#🪑','Completa: pa-_o|to|ta|te#🦆','Completa: _-so|o|a|e#🐻','Completa: ven-ta-_a|na|ne|ni#🪟','Completa: za-pa-_|to|ta|ti#👟']},
{id:'p1_len_escribir',g:[1],a:'len',i:'✍️',n:'¿Cómo se escribe?',bank:[
'¿Cómo se escribe?|vaca|baca|vaka#🐄','¿Cómo se escribe?|jirafa|girafa|jirrafa#🦒','¿Cómo se escribe?|queso|keso|cueso#🧀','¿Cómo se escribe?|zapato|sapato|zappato#👟','¿Cómo se escribe?|hormiga|ormiga|jormiga#🐜',
'¿Cómo se escribe?|huevo|uevo|juevo#🥚','¿Cómo se escribe?|llave|yave|llabe#🔑','¿Cómo se escribe?|ballena|vallena|bayena#🐋','¿Cómo se escribe?|guitarra|gitarra|guitara#🎸','¿Cómo se escribe?|chocolate|chokolate|shocolate#🍫']},
{id:'p1_len_plural',g:[1],a:'len',i:'🐱🐱',n:'Uno y muchos',bank:[
'Un gato, dos…|gatos|gato|gatas#🐱','Una casa, tres…|casas|casa|casos#🏠','Un lápiz, dos…|lápices|lápizes|lápiz#✏️','Una flor, muchas…|flores|flors|flor#🌸','Un libro, dos…|libros|libro|libres#📕','Una luz, dos…|luces|luzes|luz#💡','Un pez, dos…|peces|pezes|pez#🐟']},
{id:'p1_len_contrarios',g:[1],a:'len',i:'↕️',n:'Palabras contrarias',bank:[
'Lo contrario de grande es…|pequeño|alto|largo#🐘','Lo contrario de arriba es…|abajo|encima|lejos#⬆️','Lo contrario de día es…|noche|tarde|sol#🌞','Lo contrario de frío es…|caliente|helado|fresco#🥶',
'Lo contrario de lleno es…|vacío|grande|pesado#🥛','Lo contrario de alegre es…|triste|feliz|contento#😊','Lo contrario de rápido es…|lento|veloz|fuerte#🐇','Lo contrario de limpio es…|sucio|claro|nuevo#🧼']},
{id:'p1_len_lectura',g:[1],a:'len',i:'📖',n:'Leo y respondo',bank:[
'Ana tiene un perro. El perro es negro y juega en el parque. ¿De qué color es el perro?|negro|blanco|café#🐕','Mi mamá cocina arroz. Yo pongo la mesa. ¿Quién cocina?|mi mamá|yo|mi papá#🍚','Hoy es sábado. Pedro va al parque con su hermano. ¿Con quién va Pedro?|con su hermano|con su mamá|solo#🌳',
'La rana salta en el charco. Hace croac. ¿Qué hace la rana?|salta|vuela|duerme#🐸','Luis tiene cinco globos. Se le va uno. ¿Cuántos globos le quedan?|cuatro|cinco|seis#🎈','En mi escuela hay un patio grande. Allí jugamos. ¿Dónde jugamos?|en el patio|en la cocina|en el baño#🏫']},
{id:'p1_len_oraciones',g:[1],a:'len',i:'🔠',n:'Oraciones bien escritas',bank:[
'¿Cuál oración está bien escrita?|Mi mamá se llama Rosa.|mi mamá se llama rosa|Mi mamá se llama Rosa#','¿Cuál oración está bien escrita?|El perro come.|el perro come|El perro come#','¿Cuál oración está bien escrita?|Hoy voy al colegio.|hoy voy al colegio|Hoy voy al colegio#',
'¿Cuál oración está bien escrita?|Me gusta jugar.|me gusta jugar|Me gusta jugar#','Una oración empieza con letra…|mayúscula|minúscula|redonda','Una oración termina con…|punto|coma|nada']},

{id:'p1_cie_planta',g:[1],a:'cie',i:'🌱',n:'Partes de la planta',bank:[
'¿Qué parte de la planta toma el agua del suelo?|la raíz|la hoja|la flor#🌱','¿Qué parte de la planta sostiene todo?|el tallo|la raíz|la flor#🌿','¿Qué parte de la planta es muy colorida y huele rico?|la flor|la raíz|el tallo#🌸',
'¿Qué parte de la planta recibe la luz del sol?|las hojas|la raíz|el fruto#🍃','De la flor nace el…|fruto|tallo|suelo#🍎','¿Qué necesita una planta para crecer?|agua y sol|dulces|televisión#💧☀️']},
{id:'p1_cie_agua',g:[1],a:'cie',i:'🧊',n:'El agua',bank:[
'El hielo es agua en estado…|sólido|líquido|gaseoso#🧊','El vapor es agua en estado…|gaseoso|sólido|líquido#♨️','El agua del río es…|líquida|sólida|gaseosa#🏞️','Si el hielo recibe calor, se…|derrite|endurece|vuela#🧊',
'¿Para qué usamos el agua?|para beber y bañarnos|para volar|para dormir#🚿','¿Cómo cuidamos el agua?|cerramos la llave|la dejamos correr|la botamos#🚰']},
{id:'p1_cie_cuerpo',g:[1],a:'cie',i:'🦷',n:'Cuido mi cuerpo',bank:[
'Después de ir al baño me lavo…|las manos|los zapatos|el pelo#🚽','Para cuidar mis dientes me cepillo…|después de comer|nunca|solo los domingos#🪥','¿Cuál alimento es una fruta?|manzana|papas fritas|helado#🍎','¿Cuál alimento es una verdura?|zanahoria|torta|gaseosa#🥕',
'Para crecer sano debo…|dormir bien|comer solo dulces|no tomar agua#😴','¿Qué bebida es mejor para mí?|agua|gaseosa|nada#💧']},
{id:'p1_cie_animales',g:[1],a:'cie',i:'🦁',n:'Los animales',bank:[
'¿Cuál animal vuela?|el águila|el pez|la vaca#🦅','¿Cuál animal nada?|el pez|el perro|la gallina#🐟','¿Cuál animal tiene plumas?|la gallina|el gato|el pez#🐔','¿Cuál animal da leche?|la vaca|la gallina|el pez#🐄',
'¿Cuál animal pone huevos?|la gallina|el perro|la vaca#🥚','¿Cuál animal es insecto?|la abeja|el perro|el pez#🐝','¿Cuál animal es doméstico?|el perro|el león|el tigre#🐶','¿Cuál animal es salvaje?|el león|el gato|la gallina#🦁']},
{id:'p1_cie_reciclar',g:[1],a:'cie',i:'♻️',n:'Cuido el planeta',bank:[
'La cáscara de banano va en la caneca…|verde|blanca|negra#🍌','La botella plástica va en la caneca…|blanca|verde|negra#🧴','El papel limpio va en la caneca…|blanca|verde|negra#📄','Los residuos que no se aprovechan van en la caneca…|negra|blanca|verde#🗑️',
'Si veo basura en el piso, yo…|la recojo y la boto|la dejo|la pateo#🚮','¿Qué hacemos para cuidar el planeta?|reciclar|botar basura|gastar agua#🌎']},

{id:'p1_ing_saludos',g:[1],a:'ing',i:'👋',n:'Greetings',lang:'en',bank:[
'How are you?|I am fine, thanks.|My name is Ana.|Goodbye.','What is your name?|My name is Ana.|I am fine.|I am six.','Hello!|Hello!|Goodbye!|Thank you!','Goodbye!|Goodbye!|Hello!|Good morning!',
'Good morning! means…|Buenos días|Buenas noches|Adiós','Thank you! means…|Gracias|Por favor|Perdón','Please means…|por favor|gracias|hola','How old are you?|I am six.|I am fine.|I am Ana.']},
{id:'p1_ing_family',g:[1],a:'ing',i:'👪',n:'My family',lang:'en',bank:[
'Who is she?|mother|father|brother#👩','Who is he?|father|mother|sister#👨','Who is she?|grandmother|father|brother#👵','Who is he?|grandfather|mother|sister#👴',
'Who is he?|brother|sister|mother#👦','Who is she?|sister|brother|father#👧','Who is this?|baby|grandfather|father#👶']},
{id:'p1_ing_school',g:[1],a:'ing',i:'🎒',n:'In the classroom',lang:'en',bank:[
'What is this?|pencil|book|chair|bag#✏️','What is this?|book|pencil|chair|bag#📕','What is this?|bag|pencil|book|chair#🎒','What is this?|chair|pencil|book|bag#🪑',
'What is this?|scissors|pencil|book|bag#✂️','What is this?|ruler|pencil|book|bag#📏','What is this?|clock|pencil|book|bag#🕒']},
{id:'p1_ing_body',g:[1],a:'ing',i:'🖐️',n:'My body',lang:'en',bank:[
'What is this?|eye|ear|nose|mouth#👁️','What is this?|ear|eye|nose|mouth#👂','What is this?|nose|eye|ear|mouth#👃','What is this?|mouth|eye|ear|nose#👄',
'What is this?|hand|foot|leg|arm#🖐️','What is this?|foot|hand|leg|arm#🦶','What is this?|hand|foot|head|arm#🤚','We see with our…|eyes|ears|hands','We hear with our…|ears|eyes|feet']},

{id:'p1_soc_familia',g:[1],a:'soc',i:'🏡',n:'Mi familia y mi casa',bank:[
'Los papás de mi mamá son mis…|abuelos|tíos|primos#👵👴','El hijo de mis tíos es mi…|primo|hermano|abuelo#🧒','Ayudar en casa es un…|deber|castigo|juego#🧹','Mi familia me da…|cariño y cuidado|tareas|nada#❤️',
'¿Cuál es una buena forma de ayudar en casa?|guardar mis juguetes|gritar|dejar todo tirado#🧸','Todos los niños tienen derecho a…|estudiar|trabajar|pelear#🎒']},
{id:'p1_soc_escuela',g:[1],a:'soc',i:'🏫',n:'Mi colegio y mi barrio',bank:[
'En el colegio debo…|respetar a mis compañeros|pelear|gritar#🏫','Si alguien habla, yo…|escucho|interrumpo|me río#👂','¿Dónde compramos pan?|en la panadería|en el hospital|en la escuela#🥖','¿Dónde nos atienden si estamos enfermos?|en el hospital|en la panadería|en el parque#🏥',
'¿Dónde jugamos y paseamos?|en el parque|en el banco|en la iglesia#🌳','¿Dónde compramos las verduras?|en la plaza de mercado|en la biblioteca|en el colegio#🥕','¿Dónde leemos libros prestados?|en la biblioteca|en la panadería|en el hospital#📚']},
{id:'p1_soc_colombia',g:[1],a:'soc',i:'🇨🇴',n:'Mi país Colombia',bank:[
'¿Cómo se llama nuestro país?|Colombia|Brasil|México#🇨🇴','¿Cuáles son los colores de la bandera de Colombia?|amarillo, azul y rojo|verde y blanco|rojo y negro#🇨🇴','¿Cuál es la capital de Colombia?|Bogotá|Medellín|Cali#🏙️','¿Cuál color de la bandera va arriba y es más grande?|amarillo|azul|rojo#🇨🇴',
'¿Cuál es el ave símbolo de Colombia?|el cóndor|la gallina|el loro#🦅','Cantamos el himno nacional con…|respeto|risa|gritos#🎵']},
{id:'p1_soc_tiempo',g:[1],a:'soc',i:'📅',n:'Días y meses',bank:[
'¿Cuántos días tiene la semana?|7|5|10#📅','¿Qué día va después del lunes?|martes|domingo|jueves#📅','¿Qué día va antes del miércoles?|martes|jueves|viernes#📅','¿Cuál es el primer mes del año?|enero|marzo|diciembre#🎆',
'¿Cuál es el último mes del año?|diciembre|enero|junio#🎄','¿Qué día va después del viernes?|sábado|lunes|miércoles#📅','¿Cuántos meses tiene un año?|12|10|7#📆']}
]};
