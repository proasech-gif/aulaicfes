/* AULA360 · Primaria — 10 actividades más por grado (Preescolar a 5°) en las 5 áreas base */
(function(){
const A=window.PRIM_D.acts;const add=(...x)=>x.forEach(a=>A.push(a));
/* ═════ PREESCOLAR ═════ */
add(
{id:'x0_mat_signo',g:[0],a:'mat',i:'⚖️',n:'Mayor, menor o igual',gen:'comp',p:{max:9}},
{id:'x0_mat_compl',g:[0],a:'mat',i:'🧩',n:'¿Cuántos faltan?',gen:'compl',p:{t:[4,5,6]}},
{id:'x0_mat_vecinos',g:[0],a:'mat',i:'👀',n:'El número que sigue',gen:'vecinos',p:{max:10}},
{id:'x0_mat_sumar',g:[0],a:'mat',i:'➕',n:'Juntar grupos',gen:'sumar',p:{max:6,vis:1}},
{id:'x0_len_letras',g:[0],a:'len',i:'🔡',n:'Conozco las letras',bank:[
'Toca la letra M|m|n|w#','Toca la letra P|p|q|b#','Toca la letra S|s|z|c#','Toca la letra L|l|i|t#','Toca la letra T|t|f|l#','Toca la letra A|a|o|e#','Toca la letra O|o|a|u#','Toca la letra B|b|d|p#']},
{id:'x0_len_dibujos',g:[0],a:'len',i:'🖼️',n:'¿Qué dibujo es?',bank:[
'¿Cuál dibujo es el sol?|☀️|🌙|⭐','¿Cuál dibujo es la casa?|🏠|🌳|🚗','¿Cuál dibujo es el gato?|🐱|🐶|🐟','¿Cuál dibujo es el carro?|🚗|✈️|🚲','¿Cuál dibujo es la flor?|🌸|🍎|🌳','¿Cuál dibujo es el pez?|🐟|🐦|🐱','¿Cuál dibujo es la luna?|🌙|☀️|⭐','¿Cuál dibujo es el libro?|📕|⚽|🍎']},
{id:'x0_cie_crias',g:[0],a:'cie',i:'🐣',n:'Animales y sus bebés',bank:[
'El bebé de la gallina es el…|pollito|ternero|cachorro#🐔','El bebé de la vaca es el…|ternero|pollito|gatito#🐄','El bebé del perro es el…|cachorro|pollito|ternero#🐶','El bebé del gato es el…|gatito|ternero|pollito#🐱','El bebé de la oveja es el…|cordero|pollito|cachorro#🐑','El bebé del pato es el…|patito|ternero|gatito#🦆']},
{id:'x0_cie_planta',g:[0],a:'cie',i:'🌻',n:'Las plantas',bank:[
'Las plantas necesitan…|agua y sol|dulces|juguetes#🌱','¿De dónde nace una planta?|de una semilla|de una piedra|de un zapato#🌰','¿Qué parte de la planta es colorida?|la flor|la raíz|la piedra#🌸','¿Qué parte de la planta está bajo la tierra?|la raíz|la flor|la hoja#🌱','¿Cuál es una fruta?|la manzana|el carro|la silla#🍎','¿Cuál es una verdura?|la zanahoria|el helado|la galleta#🥕']},
{id:'x0_soc_lugares',g:[0],a:'soc',i:'🏥',n:'Lugares de mi comunidad',bank:[
'¿Dónde estudiamos?|en la escuela|en el hospital|en el parque#🏫','¿Dónde nos curan si estamos enfermos?|en el hospital|en la escuela|en la panadería#🏥','¿Dónde jugamos al aire libre?|en el parque|en el banco|en el hospital#🌳','¿Dónde compramos el pan?|en la panadería|en la escuela|en el hospital#🥖','¿Dónde vivimos con la familia?|en la casa|en el hospital|en el banco#🏠','¿Dónde compramos frutas y verduras?|en el mercado|en la escuela|en la biblioteca#🍅']},
{id:'x0_ing_greet',g:[0],a:'ing',i:'👋',n:'Hello!',lang:'en',bank:[
'Say hello|Hello!|Goodbye!|Sorry!#👋','Say goodbye|Goodbye!|Hello!|Thank you!#👋','Say thank you|Thank you!|Sorry!|Hello!#🙏','What is this?|ball|cat|sun#⚽','What is this?|sun|ball|moon#☀️','What is this?|book|ball|cat#📕','What is this?|house|dog|car#🏠']},
/* ═════ PRIMERO ═════ */
{id:'x1_mat_signo',g:[1],a:'mat',i:'⚖️',n:'Mayor, menor o igual',gen:'comp',p:{max:50}},
{id:'x1_mat_dobles',g:[1],a:'mat',i:'✌️',n:'El doble y la mitad',gen:'dobles',p:{max:10}},
{id:'x1_mat_pares',g:[1],a:'mat',i:'🔢',n:'Pares e impares',gen:'pares',p:{max:30}},
{id:'x1_mat_compl',g:[1],a:'mat',i:'🧩',n:'¿Cuánto falta?',gen:'compl',p:{t:[10,15,20]}},
{id:'x1_len_silabas',g:[1],a:'len',i:'👏',n:'Las sílabas',bank:[
'¿Cuántas sílabas tiene "mariposa"?|4|2|3#🦋','¿Cuántas sílabas tiene "gato"?|2|1|3#🐱','¿Cuántas sílabas tiene "sol"?|1|2|3#☀️','¿Cuántas sílabas tiene "elefante"?|4|2|3#🐘','¿Cuántas sílabas tiene "casa"?|2|1|3#🏠','¿Cuántas sílabas tiene "teléfono"?|4|2|3#📞']},
{id:'x1_len_nombres',g:[1],a:'len',i:'📛',n:'Nombres y acciones',bank:[
'¿Cuál palabra es un nombre de cosa?|mesa|saltar|rápido','¿Cuál palabra es una acción?|correr|libro|azul','¿Cuál palabra dice cómo es algo?|grande|comer|casa','¿Cuál es el nombre de un animal?|conejo|silla|rojo#🐰','¿Cuál es una acción que hace un pájaro?|volar|dormir en el agua|ladrar#🐦','¿Cuál es el nombre de una persona?|María|mesa|correr']},
{id:'x1_cie_estaciones',g:[1],a:'cie',i:'🌦️',n:'El tiempo y el clima',bank:[
'Cuando llueve usamos…|paraguas|gafas de sol|trajes de baño#☔','Cuando hace calor nos ponemos ropa…|fresca|de lana|de abrigo#☀️','El arcoíris sale después de…|la lluvia|la noche|el frío#🌈','El sol sale en el…|día|la noche|sueño#🌞','La luna se ve en la…|noche|mañana|tarde#🌙','Una nube de lluvia es…|gris|amarilla|verde#☁️']},
{id:'x1_cie_materiales',g:[1],a:'cie',i:'🧱',n:'Materiales y objetos',bank:[
'Una mesa se hace de…|madera|agua|aire#🪑','Un vaso transparente es de…|vidrio|madera|tela#🥛','La ropa se hace de…|tela|piedra|agua#👕','Las botellas de plástico son…|livianas|muy pesadas|de azúcar#🧴','¿Cuál es un material duro?|la piedra|el algodón|la esponja#🪨','¿Cuál es un material blando?|el algodón|la piedra|el hierro#☁️']},
{id:'x1_soc_trabajos',g:[1],a:'soc',i:'👷',n:'Los oficios',bank:[
'El doctor trabaja en el…|hospital|colegio|mercado#👩‍⚕️','La maestra trabaja en la…|escuela|panadería|granja#👩‍🏫','El agricultor trabaja en el…|campo|hospital|banco#👨‍🌾','El bombero apaga…|incendios|las estrellas|el sol#🧑‍🚒','El panadero prepara…|pan|libros|zapatos#🥖','El conductor maneja el…|bus|computador|libro#🚌']},
{id:'x1_ing_fruits',g:[1],a:'ing',i:'🍎',n:'Fruits',lang:'en',bank:[
'What fruit is this?|apple|banana|grape#🍎','What fruit is this?|banana|apple|orange#🍌','What fruit is this?|strawberry|apple|banana#🍓','What fruit is this?|watermelon|apple|grape#🍉','What fruit is this?|pineapple|banana|orange#🍍','What fruit is this?|orange|apple|grape#🍊']},
/* ═════ SEGUNDO ═════ */
{id:'x2_mat_signo',g:[2],a:'mat',i:'⚖️',n:'Comparar números',gen:'comp',p:{max:999}},
{id:'x2_mat_dobles',g:[2],a:'mat',i:'✌️',n:'Dobles y mitades',gen:'dobles',p:{max:50}},
{id:'x2_mat_monedas',g:[2],a:'mat',i:'🪙',n:'Monedas colombianas',gen:'monedas',p:{}},
{id:'x2_mat_ecuac',g:[2],a:'mat',i:'🕵️',n:'¿Qué número falta?',gen:'ecuac',p:{max:20}},
{id:'x2_len_cuentos',g:[2],a:'len',i:'📕',n:'Partes del cuento',bank:[
'El comienzo de un cuento se llama…|inicio|final|nudo','Lo que pasa en el medio del cuento es el…|nudo (problema)|título|autor','Cómo termina el cuento es el…|desenlace|inicio|dibujo','Los que hacen las acciones en el cuento son los…|personajes|lectores|títulos#🧙','El lugar donde sucede el cuento es el…|escenario|personaje|título#🏰','El nombre del cuento es el…|título|final|autor#📖']},
{id:'x2_len_palabras',g:[2],a:'len',i:'🧠',n:'Palabras y significados',bank:[
'"Veloz" significa…|rápido|lento|pesado','"Hermoso" significa…|bonito|feo|pequeño','"Diminuto" significa…|muy pequeño|muy grande|alto','"Enorme" significa…|muy grande|muy pequeño|feo','Lo contrario de "dentro" es…|fuera|cerca|dentro','Lo contrario de "ganar" es…|perder|jugar|correr']},
{id:'x2_cie_agua',g:[2],a:'cie',i:'💧',n:'El ciclo del agua',bank:[
'Cuando el agua del mar se calienta, se…|evapora|congela|rompe#☀️','El vapor sube y forma las…|nubes|piedras|montañas#☁️','Cuando las nubes sueltan agua, ocurre la…|lluvia|evaporación|sequía#🌧️','El agua de la lluvia llega al…|río y al mar|cielo solamente|desierto solamente#🌊','Para cuidar el agua debemos…|cerrar la llave|dejarla correr|botar basura al río#🚰','El agua potable es agua…|limpia para beber|con barro|salada#🚰']},
{id:'x2_cie_suelo',g:[2],a:'cie',i:'🌱',n:'El suelo y las plantas',bank:[
'Las plantas toman el agua del suelo por la…|raíz|hoja|flor#🌱','Las hojas verdes reciben la…|luz del sol|lluvia de piedras|sombra#🍃','Una semilla germina cuando tiene…|agua, aire y calor|solo luz de luna|solo viento#🌰','El suelo fértil tiene muchos…|nutrientes|plásticos|vidrios#🌾','Los árboles nos dan…|oxígeno y sombra|gasolina|plástico#🌳','Una planta que da frutos es un…|árbol frutal|poste|tubo#🍎']},
{id:'x2_soc_trabajo',g:[2],a:'soc',i:'💼',n:'Trabajos y servicios',bank:[
'El servicio que nos da luz en casa es la…|energía eléctrica|biblioteca|panadería#💡','El servicio que recoge la basura es el de…|aseo|televisión|correo#🗑️','Los servicios de salud los prestan los…|hospitales|bancos|estadios#🏥','El transporte público incluye el…|bus|helicóptero privado|camión de juguete#🚌','Para comunicarnos a distancia usamos el…|teléfono|martillo|balde#📞','El agricultor produce…|alimentos|computadores|automóviles#🌾']},
{id:'x2_ing_clothes',g:[2],a:'ing',i:'👕',n:'Clothes and colors',lang:'en',bank:[
'What is this?|shirt|pants|hat#👕','What is this?|hat|shirt|shoes#🎩','What is this?|shoes|hat|socks#👟','What is this?|dress|shirt|hat#👗','What color is the banana?|yellow|red|blue#🍌','What color is the sky?|blue|green|red#🌤️','What color is the grass?|green|blue|yellow#🌱']},
/* ═════ TERCERO ═════ */
{id:'x3_mat_signo',g:[3],a:'mat',i:'⚖️',n:'Comparar números',gen:'comp',p:{max:9999}},
{id:'x3_mat_dobles',g:[3],a:'mat',i:'✌️',n:'Dobles y mitades',gen:'dobles',p:{max:250}},
{id:'x3_mat_monedas',g:[3],a:'mat',i:'🪙',n:'Dinero y monedas',gen:'monedas',p:{}},
{id:'x3_mat_ecuac',g:[3],a:'mat',i:'🕵️',n:'Hallo el número que falta',gen:'ecuac',p:{max:50,mul:1}},
{id:'x3_len_tipos',g:[3],a:'len',i:'📰',n:'Textos que leemos',bank:[
'Un afiche sirve para…|anunciar algo|resolver sumas|medir el tiempo#📢','Una carta tiene saludo, mensaje y…|despedida|ingredientes|moraleja#✉️','Una receta tiene ingredientes y…|preparación|moraleja|rima#🍳','Un cuento tiene…|inicio, nudo y final|solo rimas|solo números#📖','Una noticia responde preguntas como ¿qué pasó? y…|¿cuándo pasó?|¿qué color tiene?|¿cuántos lados tiene?#📰','Un poema se organiza en…|versos y estrofas|ingredientes|capítulos de ciencias#📜']},
{id:'x3_len_signos',g:[3],a:'len',i:'❓',n:'Signos y puntuación',bank:[
'Una oración que pregunta lleva…|signos de interrogación|solo punto|dos puntos#❓','Para expresar sorpresa usamos…|signos de exclamación|comas|guiones#❗','Para separar elementos de una lista usamos la…|coma|tilde|mayúscula','Al final de una oración afirmativa va el…|punto|signo de pregunta|asterisco','El nombre de las personas empieza con…|mayúscula|minúscula|número','Los días de la semana se escriben con…|minúscula|mayúscula siempre|números']},
{id:'x3_cie_luz',g:[3],a:'cie',i:'💡',n:'Luz y sonido',bank:[
'Un objeto que produce luz propia es una fuente…|luminosa|opaca|sombría#💡','El Sol es una…|estrella|luna|nube#☀️','Un objeto que no deja pasar la luz es…|opaco|transparente|brillante#🧱','Un objeto que deja pasar la luz es…|transparente|opaco|duro#🪟','El sonido se produce por…|vibraciones|colores|imanes#🔊','Un sonido muy fuerte puede dañar el…|oído|zapato|ojo#👂']},
{id:'x3_cie_ambiente',g:[3],a:'cie',i:'🌳',n:'Cuido el ambiente',bank:[
'Reciclar es…|volver a usar los materiales|botar la basura al río|quemar plástico#♻️','El papel se puede…|reciclar|echar al río|quemar siempre#📄','La caneca blanca es para…|materiales aprovechables|restos de comida|residuos peligrosos#🗑️','La caneca verde es para…|residuos orgánicos|vidrio|papel#🍌','La contaminación del río afecta a los…|peces y a las personas|celulares|carros de juguete#🏞️','Ahorrar energía es…|apagar la luz que no uso|dejar todo encendido|abrir la nevera sin motivo#💡']},
{id:'x3_soc_mapas',g:[3],a:'soc',i:'🧭',n:'Mapas y ubicación',bank:[
'El mapa sirve para…|ubicar lugares|calcular sumas|cantar#🗺️','La brújula señala el…|norte|centro|techo#🧭','El punto cardinal opuesto al norte es el…|sur|este|oeste','El punto cardinal opuesto al este es el…|oeste|norte|sur','Las convenciones de un mapa se llaman…|símbolos y leyenda|ingredientes|capítulos','La escala de un mapa muestra…|la relación con el tamaño real|el nombre del autor|el clima de mañana']},
{id:'x3_ing_house',g:[3],a:'ing',i:'🏠',n:'My house',lang:'en',bank:[
'Where do we cook?|kitchen|bedroom|garden#🍳','Where do we sleep?|bedroom|kitchen|garden#🛏️','Where do we take a shower?|bathroom|kitchen|living room#🚿','Where do we watch TV?|living room|bathroom|garden#📺','Where do plants grow?|garden|bedroom|kitchen#🌻','Which one is furniture?|sofa|banana|dog#🛋️']},
/* ═════ CUARTO ═════ */
{id:'x4_mat_dobles',g:[4],a:'mat',i:'✌️',n:'Dobles y mitades',gen:'dobles',p:{max:500}},
{id:'x4_mat_ecuac',g:[4],a:'mat',i:'🕵️',n:'Ecuaciones sencillas',gen:'ecuac',p:{max:90,mul:1}},
{id:'x4_mat_monedas',g:[4],a:'mat',i:'🪙',n:'Problemas con dinero',gen:'monedas',p:{}},
{id:'x4_mat_signo',g:[4],a:'mat',i:'⚖️',n:'Comparar números grandes',gen:'comp',p:{max:99999}},
{id:'x4_len_figuras',g:[4],a:'len',i:'✨',n:'Figuras literarias',bank:[
'«Tus ojos son dos estrellas» es una…|metáfora|pregunta|orden','«Corre como el viento» es un…|símil (comparación)|dato|título','«El sol nos sonríe» es una…|personificación|rima|noticia','Las palabras que terminan igual en un poema forman la…|rima|tilde|firma','Cada renglón de un poema es un…|verso|capítulo|párrafo','Un conjunto de versos es una…|estrofa|oración|tilde']},
{id:'x4_len_ortografia',g:[4],a:'len',i:'✍️',n:'Tildes y mayúsculas',bank:[
'¿Cuál palabra lleva tilde?|camión|camion|camíon','¿Cuál palabra lleva tilde?|lápiz|lapiz|lapíz','¿Cuál palabra NO lleva tilde?|mesa|árbol|teléfono','Los nombres de ciudades se escriben con…|mayúscula|minúscula|números','Después de un punto, la siguiente palabra empieza con…|mayúscula|minúscula|tilde','¿Cuál oración está bien escrita?|Pedro vive en Cali.|pedro vive en cali.|Pedro vive en cali']},
{id:'x4_cie_electri',g:[4],a:'cie',i:'🔌',n:'Electricidad e imanes',bank:[
'Para que un bombillo prenda el circuito debe estar…|cerrado|abierto|roto#💡','Un material que NO deja pasar la corriente es un…|aislante|conductor|metal#🔌','El plástico es un…|aislante|conductor|imán#🔌','El cobre es un buen…|conductor|aislante|gas#🔩','Los polos iguales de dos imanes se…|repelen|atraen|apagan#🧲','Un imán atrae al…|hierro|vidrio|plástico#🧲']},
{id:'x4_cie_universo',g:[4],a:'cie',i:'🪐',n:'Tierra y universo',bank:[
'La Tierra tarda en dar una vuelta al Sol…|un año|un día|un mes#🌍','La Tierra gira sobre su eje en…|un día|un año|una semana#🌍','La Luna tiene fases porque vemos…|distinta parte iluminada|que se rompe|que la tapa una nube#🌙','El planeta rojo es…|Marte|Venus|Júpiter#🔴','El Sol es una…|estrella|planeta|luna#☀️','El planeta con anillos más famosos es…|Saturno|Tierra|Mercurio#🪐']},
{id:'x4_soc_regiones',g:[4],a:'soc',i:'🇨🇴',n:'Regiones de Colombia',bank:[
'La región Andina tiene muchas…|montañas|playas|dunas#⛰️','La región Pacífica queda frente al océano…|Pacífico|Atlántico|Índico#🌊','La región Caribe tiene…|playas y costa|nevados|selva amazónica#🏖️','La región Amazónica es famosa por su…|selva|nieve|desierto#🌴','La región Orinoquía se conoce por sus…|llanos|nevados|volcanes#🐎','La región Insular incluye a…|San Andrés y Providencia|Boyacá|Cundinamarca#🏝️']},
{id:'x4_ing_routine',g:[4],a:'ing',i:'⏰',n:'My routine',lang:'en',bank:[
'I ___ up at six o’clock.|get|gets|getting','She ___ her teeth every morning.|brushes|brush|brushing','We ___ lunch at noon.|have|has|having','He ___ to school by bus.|goes|go|going','They ___ soccer on Saturdays.|play|plays|playing','I ___ my homework in the afternoon.|do|does|doing']},
/* ═════ QUINTO ═════ */
{id:'x5_mat_dobles',g:[5],a:'mat',i:'✌️',n:'Dobles y mitades',gen:'dobles',p:{max:900}},
{id:'x5_mat_ecuac',g:[5],a:'mat',i:'🕵️',n:'Ecuaciones',gen:'ecuac',p:{max:200,mul:1}},
{id:'x5_mat_monedas',g:[5],a:'mat',i:'🪙',n:'Cuentas con dinero',gen:'monedas',p:{}},
{id:'x5_mat_redondeo',g:[5],a:'mat',i:'🎯',n:'Aproximaciones',gen:'redondeo',p:{min:1001,max:99999}},
{id:'x5_len_argumento',g:[5],a:'len',i:'🗣️',n:'Opinar y argumentar',bank:[
'Un argumento sirve para…|defender una idea|contar un chiste|cantar una canción','Una opinión es…|lo que pienso de algo|un dato científico|una receta','Un hecho es…|algo que se puede comprobar|lo que me gusta|un deseo','«Creo que el recreo debe ser más largo porque nos ayuda a concentrarnos.» ¿Qué es "porque nos ayuda a concentrarnos"?|el argumento|el título|el saludo','En un debate debemos…|escuchar y respetar|interrumpir|gritar','Un texto que busca convencer es…|argumentativo|narrativo|lírico']},
{id:'x5_len_vocab',g:[5],a:'len',i:'📚',n:'Vocabulario',bank:[
'"Perseverar" significa…|insistir sin rendirse|abandonar|dormir','"Escaso" significa…|poco|mucho|enorme','"Cordial" significa…|amable|grosero|lejano','Un sinónimo de "bondadoso" es…|generoso|cruel|perezoso','El antónimo de "abundante" es…|escaso|enorme|rico','Un sinónimo de "iniciar" es…|comenzar|terminar|olvidar']},
{id:'x5_cie_materia',g:[5],a:'cie',i:'⚗️',n:'Mezclas y sustancias',bank:[
'El agua con arena es una mezcla…|heterogénea|homogénea|pura#🏖️','El agua con sal disuelta es una mezcla…|homogénea|heterogénea|sólida#🧂','Para separar el agua de la sal se usa la…|evaporación|imantación|filtración de arena#☀️','Para separar hierro de arena se usa un…|imán|colador|embudo#🧲','El agua pura está formada por hidrógeno y…|oxígeno|carbono|hierro#💧','La filtración sirve para separar…|un sólido de un líquido|dos gases|dos sólidos iguales#☕']},
{id:'x5_cie_nutri',g:[5],a:'cie',i:'🥗',n:'Nutrición y salud',bank:[
'Las proteínas ayudan a…|construir el cuerpo|encender luces|lavar ropa#🍗','Los carbohidratos nos dan…|energía|color|ruido#🍞','Las vitaminas ayudan a…|proteger el cuerpo|volar|cantar#🍊','El calcio fortalece…|los huesos|el pelo solamente|la voz#🥛','Una alimentación sana incluye…|frutas y verduras|solo dulces|solo gaseosas#🥗','Beber agua ayuda a…|hidratar el cuerpo|ensuciarlo|dormir menos#💧']},
{id:'x5_soc_derechos',g:[5],a:'soc',i:'🕊️',n:'Derechos y deberes',bank:[
'El derecho a la educación significa que todos podemos…|estudiar|trabajar de niños|faltar siempre','El derecho a la salud es que todos podemos…|recibir atención médica|no ir al médico|comer solo dulces','Un deber de los estudiantes es…|respetar las normas|romper las reglas|llegar tarde siempre','La Defensoría del Pueblo protege los…|derechos humanos|precios del mercado|partidos de fútbol','La personería estudiantil es elegida por…|los estudiantes|el alcalde|el presidente','El respeto a la diferencia se llama…|tolerancia|burla|violencia']},
{id:'x5_ing_future',g:[5],a:'ing',i:'🔮',n:'Past and future',lang:'en',bank:[
'Yesterday I ___ soccer.|played|play|will play','Tomorrow I ___ visit my aunt.|will|did|was','Last week we ___ to the beach.|went|go|going','She ___ a book last night.|read|reads|will read','Next year, I ___ be ten.|will|did|were','They ___ at home yesterday.|were|are|will be']}
);
})();
