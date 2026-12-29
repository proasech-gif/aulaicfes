/* AULA360 · Primaria — actividades de Segundo a Quinto (se suman a PRIM_D.acts) */
(function(){
const A=window.PRIM_D.acts;
const add=(...x)=>x.forEach(a=>A.push(a));
/* ═════════ SEGUNDO ═════════ */
add(
{id:'p2_mat_suma',g:[2],a:'mat',i:'➕',n:'Sumas de dos cifras',gen:'sumagr',p:{min:10,max:99}},
{id:'p2_mat_resta',g:[2],a:'mat',i:'➖',n:'Restas de dos cifras',gen:'restagr',p:{min:10,max:99}},
{id:'p2_mat_mult',g:[2],a:'mat',i:'✖️',n:'Tablas del 2, 3, 4 y 5',gen:'mult',p:{a:[2,10],b:5}},
{id:'p2_mat_valor',g:[2],a:'mat',i:'🔢',n:'Unidades, decenas y centenas',gen:'valor',p:{min:100,max:999}},
{id:'p2_mat_frac',g:[2],a:'mat',i:'🍕',n:'Mitades, tercios y cuartos',gen:'fracpint',p:{d:[2,3,4]}},
{id:'p2_mat_medidas',g:[2],a:'mat',i:'📏',n:'Medidas y tiempo',bank:[
'¿Cuántos centímetros tiene 1 metro?|100|10|1000#📏','¿Cuántos días tiene una semana?|7|5|10#📅','¿Cuántas horas tiene un día?|24|12|60#🕒','¿Cuántos meses tiene un año?|12|10|7#📆',
'¿Cuántos minutos tiene una hora?|60|30|100#⏱️','¿Qué se usa para medir el peso?|la balanza|la regla|el reloj#⚖️','¿Qué se usa para medir la longitud?|la regla|la balanza|el termómetro#📏','Un kilo tiene…|1.000 gramos|100 gramos|10 gramos#⚖️']},
{id:'p2_len_ortografia',g:[2],a:'len',i:'✍️',n:'Escribo bien',bank:[
'¿Cómo se escribe?|ballena|vallena|bayena#🐋','¿Cómo se escribe?|hormiga|ormiga|jormiga#🐜','¿Cómo se escribe?|jirafa|girafa|jirrafa#🦒','¿Cómo se escribe?|abeja|abexa|avega#🐝',
'¿Cómo se escribe?|cielo|sielo|zielo#☁️','¿Cómo se escribe?|zorro|sorro|zoro#🦊','¿Cómo se escribe?|queso|keso|cheso#🧀','¿Cómo se escribe?|escuela|escuea|eskuela#🏫']},
{id:'p2_len_gramatica',g:[2],a:'len',i:'🔠',n:'Sustantivos, verbos y adjetivos',bank:[
'En "El perro corre", ¿cuál es el verbo?|corre|perro|El','En "La niña canta", ¿cuál es el verbo?|canta|niña|La','En "Mi gato duerme", ¿cuál es el sustantivo?|gato|duerme|Mi','¿Cuál palabra es un adjetivo (dice cómo es)?|grande|mesa|saltar',
'¿Cuál palabra es un sustantivo (nombre)?|ventana|rápido|correr','¿Cuál palabra es una acción?|nadar|azul|libro','¿Cuál palabra dice cómo es una flor?|hermosa|saltar|casa#🌸','El plural de "lápiz" es…|lápices|lápizes|lápiz']},
{id:'p2_len_lectura',g:[2],a:'len',i:'📖',n:'Leo y comprendo',bank:[
'Julián tenía una pelota roja. Se le cayó al río y la corriente se la llevó. ¿Qué le pasó a la pelota?|se la llevó el río|se rompió|se la regaló a un amigo#⚽','El oso se despertó con hambre y salió a buscar miel. ¿Qué buscaba el oso?|miel|peces|frutas#🐻','Camila ayuda a su mamá a sembrar flores en el jardín. ¿Qué siembra Camila?|flores|papas|árboles#🌷',
'Llovió toda la noche y por la mañana había charcos. ¿Cuándo llovió?|en la noche|en la mañana|al mediodía#🌧️','Pablo se lavó los dientes antes de dormir. ¿Cuándo se lavó los dientes?|antes de dormir|al despertar|en el recreo#🪥','Mi abuela teje bufandas de lana para el invierno. ¿Para qué teje?|para el frío|para el calor|para vender zapatos#🧶']},
{id:'p2_len_rimas',g:[2],a:'len',i:'🎵',n:'Rimas y sinónimos',bank:[
'¿Cuál palabra rima con casa?|masa|mesa|cama#🏠','¿Cuál palabra rima con luna?|cuna|sol|nube#🌙','¿Cuál palabra rima con gato?|pato|perro|pez#🐱','¿Cuál palabra rima con corazón?|canción|casa|cielo#❤️',
'¿Cuál palabra significa lo mismo que "bonito"?|lindo|feo|triste','¿Cuál palabra significa lo mismo que "contento"?|feliz|triste|enojado','Lo contrario de "subir" es…|bajar|saltar|correr','Lo contrario de "claro" es…|oscuro|bonito|brillante']},
{id:'p2_cie_vivos',g:[2],a:'cie',i:'🌿',n:'Seres vivos y su ambiente',bank:[
'Los seres vivos nacen, crecen, se reproducen y…|mueren|brillan|se pegan','¿Qué necesitan las plantas para vivir?|agua, luz y aire|dulces|televisión#🌱','¿Cuál animal es mamífero?|la vaca|la gallina|el pez#🐄','¿Cuál animal es ave?|el águila|el perro|la rana#🦅',
'¿Cuál animal es reptil?|la serpiente|el perro|el pez#🐍','¿Cuál animal vive en el agua?|el delfín|el conejo|la gallina#🐬','¿Cuál es un animal herbívoro (come plantas)?|el conejo|el león|el lobo#🐰','¿Cuál es un animal carnívoro (come carne)?|el león|la vaca|el conejo#🦁']},
{id:'p2_cie_materia',g:[2],a:'cie',i:'🧊',n:'La materia y sus estados',bank:[
'La piedra es un material…|sólido|líquido|gaseoso#🪨','El jugo es un material…|líquido|sólido|gaseoso#🧃','El aire es un material…|gaseoso|sólido|líquido#💨','Si calentamos el hielo se vuelve…|agua líquida|más duro|piedra#🧊',
'Si congelamos el agua se vuelve…|hielo|vapor|arena#❄️','¿Qué material es flexible?|la goma|la piedra|el vidrio#','¿Qué material es transparente?|el vidrio|la madera|el metal#🪟','¿Qué material conduce bien el calor?|el metal|la madera|el plástico#🔩']},
{id:'p2_cie_cuerpo',g:[2],a:'cie',i:'🫀',n:'Mi cuerpo y mi salud',bank:[
'¿Qué órgano bombea la sangre?|el corazón|el estómago|los pulmones#🫀','¿Con qué órganos respiramos?|los pulmones|el estómago|los riñones#🫁','¿Dónde se digiere la comida?|en el estómago|en los pulmones|en el corazón#🍽️','¿Qué hueso protege el cerebro?|el cráneo|la costilla|el fémur#💀',
'¿Cuál hábito cuida mi salud?|hacer ejercicio|comer solo dulces|dormir poco#🏃','¿Cuántos sentidos tenemos?|5|3|10#👀','¿Cuál alimento da energía?|el arroz|el humo|la arena#🍚','Para prevenir enfermedades debo…|lavarme las manos|jugar en el barro|no bañarme#🧼']},
{id:'p2_ing_vocab',g:[2],a:'ing',i:'🔤',n:'Fruits and food',lang:'en',bank:[
'What fruit is this?|apple|banana|orange#🍎','What fruit is this?|banana|apple|grape#🍌','What fruit is this?|orange|apple|banana#🍊','What fruit is this?|grapes|apple|orange#🍇',
'What is this?|bread|milk|cheese#🍞','What is this?|milk|bread|egg#🥛','What is this?|egg|milk|rice#🥚','What is this?|cheese|bread|egg#🧀']},
{id:'p2_ing_weather',g:[2],a:'ing',i:'⛅',n:'Weather and days',lang:'en',bank:[
'How is the weather?|sunny|rainy|snowy#☀️','How is the weather?|rainy|sunny|windy#🌧️','How is the weather?|snowy|sunny|rainy#❄️','How is the weather?|cloudy|sunny|rainy#☁️',
'The day after Monday is…|Tuesday|Sunday|Friday','The day before Wednesday is…|Tuesday|Thursday|Saturday','How many days are in a week?|seven|five|ten','Saturday and Sunday are the…|weekend|week|month']},
{id:'p2_ing_actions',g:[2],a:'ing',i:'🏃',n:'Actions',lang:'en',bank:[
'What is he doing?|running|sleeping|eating#🏃','What is she doing?|sleeping|running|reading#😴','What is he doing?|eating|jumping|singing#🍽️','What is she doing?|reading|writing|swimming#📖',
'What is he doing?|swimming|walking|dancing#🏊','What is she doing?|singing|crying|drawing#🎤','What is he doing?|writing|reading|running#✍️']},
{id:'p2_soc_comunidad',g:[2],a:'soc',i:'🏘️',n:'Mi comunidad',bank:[
'¿Quién cuida la seguridad de la comunidad?|el policía|el panadero|el pintor#👮','¿Dónde nos atienden cuando estamos enfermos?|en el hospital|en la plaza|en el banco#🏥','¿Qué servicio público nos trae el agua a la casa?|el acueducto|el teléfono|el mercado#🚰','¿Quién enseña en la escuela?|el maestro|el cartero|el médico#👩‍🏫',
'¿Quién lleva las cartas?|el cartero|el bombero|el cocinero#📬','¿Para qué sirve la biblioteca?|para leer y estudiar|para comprar pan|para jugar fútbol#📚','Un servicio público es…|la energía eléctrica|una gaseosa|un juguete#💡','Cuidar los parques es un deber de…|todos|nadie|solo los niños#🌳']},
{id:'p2_soc_normas',g:[2],a:'soc',i:'🤝',n:'Normas y valores',bank:[
'Respetar a los demás es un…|valor|castigo|juego','Decir la verdad es ser…|honesto|mentiroso|perezoso','Compartir con los compañeros es ser…|solidario|egoísta|grosero','Esperar el turno es ser…|respetuoso|grosero|rápido',
'Una norma del salón es…|levantar la mano para hablar|gritar|correr dentro del salón','En un semáforo, el color amarillo significa…|precaución|avanzar|parar#🟡','¿Qué hago si encuentro un objeto que no es mío?|lo entrego a la profesora|me lo quedo|lo escondo#🎒','Los derechos de los niños incluyen…|educación y salud|trabajar|pelear#🧒']},
{id:'p2_soc_espacio',g:[2],a:'soc',i:'🗺️',n:'Mi barrio, mi pueblo y mi mapa',bank:[
'Un mapa sirve para…|ubicarnos|dormir|cocinar#🗺️','¿Cuáles son los puntos cardinales?|norte, sur, este y oeste|arriba, abajo y centro|rojo, azul y verde#🧭','El sol sale por el…|oriente (este)|occidente (oeste)|norte#🌅','El sol se oculta por el…|occidente (oeste)|oriente (este)|sur#🌇',
'Una vereda está en el…|campo|centro de la ciudad|mar#🌾','Una ciudad tiene muchas…|calles y edificios|vacas|montañas#🏙️','El lugar donde vivimos se llama…|vivienda|colegio|hospital#🏠','¿Cómo se llama el país donde vivimos?|Colombia|Perú|Chile#🇨🇴']}
);
/* ═════════ TERCERO ═════════ */
add(
{id:'p3_mat_suma',g:[3],a:'mat',i:'➕',n:'Sumas hasta 1.000',gen:'sumagr',p:{min:100,max:900}},
{id:'p3_mat_resta',g:[3],a:'mat',i:'➖',n:'Restas hasta 1.000',gen:'restagr',p:{min:100,max:999}},
{id:'p3_mat_mult',g:[3],a:'mat',i:'✖️',n:'Tablas de multiplicar',gen:'mult',p:{a:[2,10],b:10}},
{id:'p3_mat_div',g:[3],a:'mat',i:'➗',n:'Divisiones',gen:'dividir',p:{b:9,q:10}},
{id:'p3_mat_valor',g:[3],a:'mat',i:'🔢',n:'Valor de las cifras',gen:'valor',p:{min:1000,max:9999}},
{id:'p3_mat_frac',g:[3],a:'mat',i:'🍕',n:'Fracciones',gen:'fracpint',p:{d:[2,3,4,5,6,8]}},
{id:'p3_mat_perim',g:[3],a:'mat',i:'📐',n:'Perímetro',gen:'perim',p:{t:['cuad','rect','tri']}},
{id:'p3_len_texto',g:[3],a:'len',i:'📖',n:'Comprendo textos',bank:[
'La rana verde saltó al estanque para esconderse de la garza. ¿Por qué saltó la rana?|para esconderse|para jugar|para dormir#🐸','Marta guardó sus ahorros durante seis meses para comprar una bicicleta. ¿Para qué ahorró?|para una bicicleta|para un viaje|para un helado#🚲','El viento era tan fuerte que se llevó los sombreros de todos. ¿Qué consecuencia tuvo el viento?|se llevó los sombreros|rompió las ventanas|apagó la luz#🌬️',
'Aunque estaba cansado, Andrés terminó la tarea. ¿Cómo es Andrés?|responsable|perezoso|distraído#📚','El colibrí se alimenta del néctar de las flores. ¿De qué se alimenta?|del néctar|de insectos|de semillas#🐦','Los camellos pueden pasar días sin beber agua porque guardan grasa en sus jorobas. ¿Qué guardan en sus jorobas?|grasa|agua|arena#🐪']},
{id:'p3_len_gramatica',g:[3],a:'len',i:'🔠',n:'Gramática',bank:[
'En "Los niños juegan", ¿cuál es el sujeto?|Los niños|juegan|ninguno','¿Cuál palabra es un verbo?|saltar|azul|mesa','¿Cuál es el plural de "pez"?|peces|pezes|pez','¿Cuál es el femenino de "actor"?|actriz|actora|actorita','¿Cuál palabra es esdrújula?|teléfono|camión|casa','¿Cuál palabra es aguda?|canción|árbol|mesa','¿Qué signo cierra una pregunta?|?|!|.','En "El perro ladra fuerte", ¿qué palabra es el verbo?|ladra|perro|fuerte']},
{id:'p3_len_ortografia',g:[3],a:'len',i:'✍️',n:'Ortografía',bank:[
'¿Cuál está bien escrita?|exagerar|exajerar|esagerar','¿Cuál está bien escrita?|hacer|acer|haser','¿Cuál está bien escrita?|llegar|yegar|jegar','¿Cuál está bien escrita?|bonito|vonito|bonitto','¿Cuál está bien escrita?|invierno|imbierno|inbierno','¿Cuál está bien escrita?|aprender|aprehnder|apreder','¿Cuál está bien escrita?|corazón|corasón|corazon','¿Cuál está bien escrita?|ejercicio|ejersicio|eyercicio']},
{id:'p3_len_textos',g:[3],a:'len',i:'📜',n:'Tipos de texto',bank:[
'Un texto que cuenta una historia con personajes es un…|cuento|aviso|recibo','Un texto que dice cómo preparar algo es una…|receta|noticia|carta','Un texto que informa un hecho reciente es una…|noticia|fábula|canción','Un texto con versos y rimas es un…|poema|aviso|mapa','Una fábula siempre deja una…|moraleja|receta|factura','Un mensaje que se envía a otra persona es una…|carta|noticia|receta#✉️']},
{id:'p3_cie_ecosistema',g:[3],a:'cie',i:'🌎',n:'Ecosistemas y cadenas',bank:[
'En una cadena alimenticia, las plantas son los…|productores|consumidores|descomponedores#🌿','El conejo que come pasto es un consumidor…|primario|secundario|terciario#🐰','Los hongos y las bacterias que descomponen la materia son los…|descomponedores|productores|depredadores#🍄','Un lugar donde viven y se relacionan seres vivos es un…|ecosistema|planeta|mapa#🌳',
'El zorro que come al conejo es consumidor…|secundario|primario|productor#🦊','El Sol es la principal fuente de…|energía|piedras|agua dulce#☀️','Los animales que comen plantas y carne son los…|omnívoros|herbívoros|carnívoros#🐻','Una planta fabrica su alimento con luz, agua y…|aire (dióxido de carbono)|tierra seca|azúcar#🍃']},
{id:'p3_cie_materia',g:[3],a:'cie',i:'⚗️',n:'Materia, mezclas y energía',bank:[
'El agua con sal es una…|mezcla|roca|planta#🧂','Para separar arena y piedras grandes se usa el…|tamiz|imán|termómetro#','Un imán atrae…|el hierro|la madera|el plástico#🧲','La energía del Sol se llama energía…|solar|eólica|nuclear#☀️',
'La energía del viento se llama energía…|eólica|solar|hidráulica#🌬️','La luz y el calor son formas de…|energía|materia|agua#💡','El agua en forma de vapor es un…|gas|sólido|metal#♨️','Si frotamos las manos sentimos…|calor|frío|hambre#🤲']},
{id:'p3_cie_tierra',g:[3],a:'cie',i:'🌍',n:'La Tierra y el sistema solar',bank:[
'La Tierra gira alrededor del…|Sol|la Luna|Marte#🌍','La Luna gira alrededor de la…|Tierra|el Sol|Marte#🌙','¿Cuántos planetas tiene el sistema solar?|8|5|12#🪐','El planeta que habitamos es la…|Tierra|Luna|Venus#🌎',
'El día y la noche ocurren porque la Tierra…|rota sobre su eje|se apaga|se hace pequeña#🌗','¿Cuál es el planeta más grande?|Júpiter|Mercurio|Tierra#🪐','Las estaciones se deben a que la Tierra…|se inclina y gira alrededor del Sol|se apaga|se detiene#','La capa de gases que rodea la Tierra es la…|atmósfera|montaña|laguna#🌫️']},
{id:'p3_ing_vocab',g:[3],a:'ing',i:'🔤',n:'Daily life',lang:'en',bank:[
'What time is it?|It is seven o’clock.|It is Monday.|It is red.#🕖','What is your favorite color?|My favorite color is blue.|I am six.|It is a dog.','Where is the book?|It is on the table.|It is a cat.|I am fine.#📕','How many fingers are there on one hand?|five|two|ten#🖐️',
'Which one is a fruit?|apple|chair|window#🍎','Which one is an animal?|horse|table|pencil#🐴','I brush my teeth in the…|bathroom|kitchen|garden#🪥','I sleep in the…|bedroom|kitchen|garden#🛏️']},
{id:'p3_ing_grammar',g:[3],a:'ing',i:'💬',n:'Simple sentences',lang:'en',bank:[
'I ___ a student.|am|is|are','She ___ my sister.|is|am|are','They ___ friends.|are|is|am','He ___ a dog.|has|have|haves','I ___ two brothers.|have|has|am','We ___ happy.|are|is|am','The cat is ___ the box.|in|on the|at the#🐱📦','This is ___ apple.|an|a|the#🍎']},
{id:'p3_soc_colombia',g:[3],a:'soc',i:'🇨🇴',n:'Colombia: regiones y símbolos',bank:[
'La capital de Colombia es…|Bogotá|Medellín|Cali#🏙️','¿Cuántas regiones naturales tiene Colombia?|6|3|10#🗺️','La región del Caribe está en el…|norte|sur|oriente#🏖️','La región Amazónica se caracteriza por su…|selva|desierto|nieve#🌴',
'El océano que baña la costa occidental de Colombia es el…|Pacífico|Atlántico|Índico#🌊','El ave símbolo de Colombia es el…|cóndor|loro|búho#🦅','¿Cuáles son los colores de la bandera de Colombia?|amarillo, azul y rojo|verde, blanco y rojo|rojo y negro#🇨🇴','El himno nacional es un símbolo…|patrio|deportivo|comercial#🎵']},
{id:'p3_soc_gobierno',g:[3],a:'soc',i:'🏛️',n:'Gobierno y participación',bank:[
'El jefe del gobierno de un municipio es el…|alcalde|gobernador|presidente#🏛️','El jefe del gobierno de un departamento es el…|gobernador|alcalde|rector','El jefe del gobierno de Colombia es el…|presidente|alcalde|gobernador#🇨🇴','En el colegio elegimos al personero con el…|voto|sorteo|grito#🗳️',
'La Constitución es la norma…|más importante del país|solo del colegio|de un barrio#📜','Un deber de los ciudadanos es…|cumplir las normas|romper las reglas|ensuciar las calles#⚖️','Un derecho de los niños es…|jugar|trabajar|pelear#🧒','Para vivir en paz debemos…|dialogar|gritar|pelear#🕊️']},
{id:'p3_soc_tiempo',g:[3],a:'soc',i:'⏳',n:'Historia y comunidades',bank:[
'Los primeros habitantes de América eran los pueblos…|indígenas|europeos|asiáticos#🪶','La Independencia de Colombia se celebra el…|20 de julio|12 de octubre|25 de diciembre#🇨🇴','El 7 de agosto se recuerda la Batalla de…|Boyacá|Cartagena|Bogotá#⚔️','La persona que estudia el pasado es el…|historiador|panadero|conductor#📚',
'El 12 de octubre se recuerda el Día de la…|diversidad étnica y cultural|Independencia|Madre#🌎','Un siglo tiene…|100 años|10 años|1.000 años#📅','Una década tiene…|10 años|100 años|5 años#📆','Los objetos antiguos se guardan en un…|museo|banco|estadio#🏺']}
);
/* ═════════ CUARTO ═════════ */
add(
{id:'p4_mat_suma',g:[4],a:'mat',i:'➕',n:'Sumas grandes',gen:'sumagr',p:{min:1000,max:9000}},
{id:'p4_mat_resta',g:[4],a:'mat',i:'➖',n:'Restas grandes',gen:'restagr',p:{min:1000,max:9999}},
{id:'p4_mat_mult',g:[4],a:'mat',i:'✖️',n:'Multiplicaciones',gen:'mult',p:{a:[11,30],b:9}},
{id:'p4_mat_div',g:[4],a:'mat',i:'➗',n:'Divisiones exactas',gen:'dividir',p:{b:9,q:30}},
{id:'p4_mat_valor',g:[4],a:'mat',i:'🔢',n:'Valor posicional',gen:'valor',p:{min:10000,max:99999}},
{id:'p4_mat_frac',g:[4],a:'mat',i:'🍕',n:'Fracciones',gen:'fracpint',p:{d:[5,6,8,10]}},
{id:'p4_mat_area',g:[4],a:'mat',i:'📐',n:'Perímetro y área',gen:'perim',p:{t:['cuad','rect','tri','area']}},
{id:'p4_mat_redondeo',g:[4],a:'mat',i:'🎯',n:'Redondear números',gen:'redondeo',p:{min:101,max:9999}},
{id:'p4_len_texto',g:[4],a:'len',i:'📖',n:'Comprensión de lectura',bank:[
'El volcán estuvo en calma por siglos, pero una mañana comenzó a expulsar ceniza y los habitantes fueron evacuados. ¿Qué hicieron los habitantes?|se fueron del lugar|se quedaron a mirar|cerraron la escuela#🌋','Lucía practicó el piano todos los días y por eso ganó el concurso. ¿Por qué ganó?|por practicar|por suerte|por su vestido#🎹','«Cuando el río suena, piedras lleva.» Este refrán significa que…|si hay rumores, algo hay de cierto|el río es peligroso|las piedras hablan',
'La abeja trabaja en equipo: unas recogen néctar y otras cuidan la colmena. ¿Qué idea expresa el texto?|las abejas se organizan|las abejas son solitarias|las abejas no trabajan#🐝','El narrador de un cuento es quien…|cuenta la historia|escribe la tarea|dibuja la portada','En un cuento, el problema que viven los personajes se llama…|conflicto|moraleja|título']},
{id:'p4_len_gramatica',g:[4],a:'len',i:'🔠',n:'Gramática y ortografía',bank:[
'¿Cuál palabra es un adverbio?|rápidamente|rápido|rapidez','El sinónimo de "valiente" es…|audaz|cobarde|tímido','El antónimo de "antiguo" es…|moderno|viejo|lejano','El diminutivo de "casa" es…|casita|casona|casucha','¿Cuál oración usa bien la coma?|Compré pan, leche y huevos.|Compré, pan leche y huevos.|Compré pan leche, y huevos.','¿Cuál palabra lleva tilde?|árbol|arbol|arból','¿Cuántas sílabas tiene la palabra "luz"?|1|2|3#💡','¿Cuál es el tiempo verbal de "jugaré"?|futuro|pasado|presente']},
{id:'p4_len_textos',g:[4],a:'len',i:'📰',n:'Tipos de texto',bank:[
'Un texto que explica cómo funciona algo es un texto…|informativo|narrativo|lírico','El poema pertenece al género…|lírico|narrativo|dramático#📜','Una obra de teatro pertenece al género…|dramático|lírico|informativo#🎭','Los diálogos de teatro los dicen los…|personajes|lectores|dibujos#🎭','La parte de la noticia que cuenta lo más importante es la…|entrada o lead|firma|fecha#📰','Una entrevista se hace con…|preguntas y respuestas|solo dibujos|solo rimas#🎤']},
{id:'p4_cie_materia',g:[4],a:'cie',i:'⚗️',n:'Materia y energía',bank:[
'Las propiedades que no cambian la sustancia, como el color, son propiedades…|físicas|químicas|musicales','Cuando el hierro se oxida ocurre un cambio…|químico|físico|de lugar#🔩','Cuando el hielo se derrite ocurre un cambio…|físico|químico|biológico#🧊','El agua hierve a…|100 °C|0 °C|50 °C#🌡️',
'El agua se congela a…|0 °C|100 °C|50 °C#🧊','La energía que tiene un objeto en movimiento se llama…|cinética|solar|química#🏃','Un material que deja pasar la corriente eléctrica es un…|conductor|aislante|imán#🔌','La masa se mide en…|kilogramos|litros|metros#⚖️']},
{id:'p4_cie_vivos',g:[4],a:'cie',i:'🔬',n:'Células y seres vivos',bank:[
'La unidad básica de los seres vivos es la…|célula|piedra|gota#🔬','Para ver las células se usa el…|microscopio|telescopio|termómetro#🔬','Los seres vivos formados por una sola célula son…|unicelulares|pluricelulares|inertes#🦠','¿Cuál es un reino de seres vivos?|hongos|rocas|nubes#🍄',
'Las plantas fabrican su alimento mediante la…|fotosíntesis|digestión|respiración#🌿','Los animales con columna vertebral son los…|vertebrados|invertebrados|unicelulares#🦴','La araña es un animal…|invertebrado|vertebrado|mamífero#🕷️','Los mamíferos se alimentan de bebés con…|leche|huevos|néctar#🐄']},
{id:'p4_cie_cuerpo',g:[4],a:'cie',i:'🫀',n:'Sistemas del cuerpo',bank:[
'El sistema que transporta la sangre es el…|circulatorio|digestivo|óseo#🫀','El sistema que nos permite respirar es el…|respiratorio|circulatorio|nervioso#🫁','El sistema que descompone los alimentos es el…|digestivo|respiratorio|óseo#🍽️','El órgano que controla todo el cuerpo es el…|cerebro|estómago|pulmón#🧠',
'El sistema que sostiene el cuerpo es el…|óseo (esquelético)|digestivo|circulatorio#🦴','Los músculos permiten el…|movimiento|olfato|sueño#💪','El oxígeno entra al cuerpo por los…|pulmones|riñones|huesos#🫁','Una alimentación balanceada incluye…|frutas, verduras y proteínas|solo dulces|solo gaseosas#🥗']},
{id:'p4_ing_vocab',g:[4],a:'ing',i:'🔤',n:'Vocabulary',lang:'en',bank:[
'Which one is a profession?|doctor|table|green#👩‍⚕️','Which one is a month?|March|Tuesday|winter','Which one is a season?|summer|Friday|April#☀️','Which one is a sport?|soccer|pencil|apple#⚽',
'The opposite of hot is…|cold|big|fast#🥶','The opposite of big is…|small|tall|old#🐘','The opposite of happy is…|sad|angry|tired#😊','The opposite of open is…|close|run|read#🚪']},
{id:'p4_ing_grammar',g:[4],a:'ing',i:'💬',n:'Grammar',lang:'en',bank:[
'She ___ to school every day.|goes|go|going','They ___ playing soccer now.|are|is|am','I ___ my homework yesterday.|did|do|does','There ___ three books on the desk.|are|is|am','He ___ breakfast at seven.|eats|eat|eating','We ___ a trip last year.|took|take|taking','My mother is ___ than my father.|shorter|short|shortest','___ do you live?|Where|Who|When']},
{id:'p4_soc_colombia',g:[4],a:'soc',i:'🇨🇴',n:'Colombia: geografía',bank:[
'¿Cuántos departamentos tiene Colombia?|32|20|50#🗺️','La cordillera de Colombia se divide en…|tres ramales|dos ramales|cinco ramales#⛰️','El río más importante que va al Caribe es el…|Magdalena|Amazonas|Orinoco#🌊','La región de la Orinoquía es famosa por sus…|llanos|nevados|desiertos#🐎',
'El mar que baña el norte de Colombia es el…|Caribe|Pacífico|Mediterráneo#🏖️','¿Cuál de estos países es vecino de Colombia?|Perú|Argentina|Chile#🇨🇴','El departamento de San Andrés es una…|isla|montaña|selva#🏝️','Los llanos están ubicados al…|oriente|occidente|norte#🧭']},
{id:'p4_soc_historia',g:[4],a:'soc',i:'⏳',n:'Historia de Colombia',bank:[
'Los muiscas vivían en el actual…|altiplano cundiboyacense|desierto de La Guajira|Amazonas#🪶','La Colonia empezó con la llegada de los…|españoles|romanos|vikingos#⛵','La Independencia de Colombia se declaró en…|1810|1500|1950#📜','El libertador que lideró la independencia fue…|Simón Bolívar|Cristóbal Colón|Napoleón#🐎',
'La Batalla de Boyacá ocurrió en…|1819|1910|1700#⚔️','El Museo del Oro está en…|Bogotá|Cali|Santa Marta#🏺','La actual Constitución de Colombia es de…|1991|1886|2010#📜','La comunidad afrodescendiente celebra la…|Afrocolombianidad el 21 de mayo|Navidad el 4 de julio|Independencia el 12 de abril#🌍']},
{id:'p4_soc_ciudadania',g:[4],a:'soc',i:'🗳️',n:'Ciudadanía',bank:[
'Las tres ramas del poder público son ejecutiva, legislativa y…|judicial|militar|deportiva#⚖️','El Congreso de la República hace las…|leyes|carreteras|vacunas#🏛️','Los jueces forman parte de la rama…|judicial|ejecutiva|legislativa#⚖️','El presidente forma parte de la rama…|ejecutiva|judicial|legislativa#🇨🇴',
'Votar es un…|derecho y deber ciudadano|castigo|juego#🗳️','Se puede votar desde los…|18 años|10 años|15 años#🔞','Resolver los conflictos hablando es…|mediación|pelea|castigo#🤝','Las normas de convivencia ayudan a…|vivir en armonía|pelear|ensuciar#🕊️']}
);
/* ═════════ QUINTO ═════════ */
add(
{id:'p5_mat_suma',g:[5],a:'mat',i:'➕',n:'Sumas y restas grandes',gen:'sumagr',p:{min:10000,max:90000}},
{id:'p5_mat_resta',g:[5],a:'mat',i:'➖',n:'Restas grandes',gen:'restagr',p:{min:10000,max:99999}},
{id:'p5_mat_mult',g:[5],a:'mat',i:'✖️',n:'Multiplicaciones',gen:'mult',p:{a:[12,99],b:9}},
{id:'p5_mat_div',g:[5],a:'mat',i:'➗',n:'Divisiones',gen:'dividir',p:{b:12,q:50}},
{id:'p5_mat_dec',g:[5],a:'mat',i:'🔟',n:'Sumas con decimales',gen:'sumdec',p:{}},
{id:'p5_mat_frac',g:[5],a:'mat',i:'🍕',n:'Fracciones',gen:'fracpint',p:{d:[6,8,10,12]}},
{id:'p5_mat_area',g:[5],a:'mat',i:'📐',n:'Perímetro y área',gen:'perim',p:{t:['rect','tri','area','area']}},
{id:'p5_mat_prom',g:[5],a:'mat',i:'📊',n:'Promedio',gen:'promedio',p:{}},
{id:'p5_mat_porc',g:[5],a:'mat',i:'💯',n:'Porcentajes y proporciones',bank:[
'El 50 % de 80 es…|40|50|20','El 10 % de 200 es…|20|10|2','El 25 % de 100 es…|25|75|50','El 50 % equivale a la fracción…|1/2|1/4|2/3','¿Cuánto es 1/4 de 20?|5|4|10','Si 1 lápiz cuesta $500, 3 lápices cuestan…|$1.500|$1.000|$2.000#✏️','Si 2 cuadernos cuestan $6.000, 1 cuaderno cuesta…|$3.000|$12.000|$4.000#📒','En un grupo de 20 niños, 5 usan gafas. ¿Qué porcentaje usa gafas?|25 %|5 %|50 %']},
{id:'p5_len_texto',g:[5],a:'len',i:'📖',n:'Comprensión de lectura',bank:[
'Aunque llovía a cántaros, el equipo siguió jugando hasta ganar. ¿Qué demuestra el equipo?|perseverancia|pereza|miedo','El autor del texto escribe: «El agua es vital, pero la desperdiciamos». ¿Cuál es su intención?|invitar a cuidar el agua|vender agua|contar un chiste#💧','«Estaba tan hambriento que se comería un elefante.» Esa frase es una…|exageración (hipérbole)|rima|pregunta','«Sus ojos eran dos luceros.» Esa frase es una…|metáfora|pregunta|orden',
'«El sol nos abrazaba con su calor.» Es una figura llamada…|personificación|rima|dato','El tema principal de un texto es…|la idea central|el título solamente|el autor','Un texto argumentativo busca…|convencer|contar un chiste|cantar#','Una fábula tiene como personajes comunes a…|animales que hablan|robots|astronautas#🦊']},
{id:'p5_len_gramatica',g:[5],a:'len',i:'🔠',n:'Gramática',bank:[
'En "Los estudiantes leen en silencio", ¿cuál es el predicado?|leen en silencio|Los estudiantes|ninguno','¿Cuál es un pronombre?|ellos|casa|correr','¿Cuál oración es exclamativa?|¡Qué hermoso día!|Hoy llueve.|¿Quién vino?','El sinónimo de "enorme" es…|gigante|diminuto|angosto','Un prefijo se coloca al…|inicio de la palabra|final de la palabra|centro del texto','¿Qué tiempo verbal es "comimos"?|pasado|presente|futuro','La palabra "inútil" tiene el prefijo…|in-|útil|-il','Las palabras "campo" y "campesino" son…|de la misma familia|antónimas|sinónimas']},
{id:'p5_len_ortografia',g:[5],a:'len',i:'✍️',n:'Ortografía',bank:[
'¿Cuál está bien escrita?|abeja|abexa|avega','¿Cuál está bien escrita?|resbalar|resvalar|rezbalar','¿Cuál está bien escrita?|hallar (encontrar)|haya|allar','¿Cuál va con "h"?|hielo|ielo|jielo#🧊','¿Cuál está bien escrita?|cabeza|cabesa|kabeza#🙂','¿Cuál va con "ll"?|calle|caye|cajie#🛣️','Los verbos terminados en -bir se escriben con…|b (excepto hervir, servir, vivir)|v siempre|x','¿Cuál oración está bien escrita?|Mañana iré al médico.|mañana ire al medico|Mañana ire al medico.']},
{id:'p5_cie_ecosistema',g:[5],a:'cie',i:'🌎',n:'Ecosistemas y ambiente',bank:[
'Los seres vivos y los factores no vivos de un lugar forman un…|ecosistema|mapa|desierto#🌳','Los factores bióticos son los…|seres vivos|minerales|vientos#🐾','El agua, el suelo y la luz son factores…|abióticos|bióticos|animales#💧','La contaminación del aire se produce por…|el humo de fábricas y carros|sembrar árboles|reciclar#🏭',
'Sembrar árboles ayuda a…|limpiar el aire|contaminar el río|aumentar la basura#🌳','El efecto invernadero aumenta la…|temperatura del planeta|cantidad de peces|luz de la luna#🌡️','Las 3 R del ambiente son reducir, reutilizar y…|reciclar|romper|regalar#♻️','Una especie en peligro de extinción es el…|oso de anteojos|perro|gato#🐻']},
{id:'p5_cie_cuerpo',g:[5],a:'cie',i:'🫀',n:'Cuerpo y reproducción',bank:[
'El sistema encargado de enviar señales por el cuerpo es el…|nervioso|óseo|digestivo#🧠','Los glóbulos rojos transportan…|oxígeno|luz|calcio#🩸','La función de los riñones es…|filtrar la sangre|digerir|respirar#','La pubertad es una etapa de…|cambios del cuerpo|solo dormir|enfermedad#🧒','Las vacunas sirven para…|prevenir enfermedades|dar sueño|engordar#💉','Para cuidar el sistema digestivo debo…|masticar bien|comer rápido|no tomar agua#🍽️','El ADN contiene la información…|genética|del clima|del mapa#🧬','Las plantas se reproducen por…|semillas|huevos|leche#🌱']},
{id:'p5_cie_fisica',g:[5],a:'cie',i:'⚡',n:'Fuerza, energía y luz',bank:[
'Una fuerza puede cambiar el…|movimiento de un objeto|color del cielo|nombre del objeto#⚽','La fuerza que nos mantiene en el suelo es la…|gravedad|luz|electricidad#🌍','La unidad de la fuerza es el…|newton|litro|metro#⚖️','La energía no se crea ni se destruye, se…|transforma|termina|inventa#🔄',
'Un panel solar transforma la luz en…|electricidad|agua|alimento#☀️','Un circuito eléctrico necesita…|una fuente, cables y un receptor|solo agua|solo aire#🔌','El sonido se produce por…|vibraciones|colores|imanes#🔊','¿El sonido se propaga en el vacío (sin aire)?|no|sí|solo de día#🔇']},
{id:'p5_ing_vocab',g:[5],a:'ing',i:'🔤',n:'Vocabulary',lang:'en',bank:[
'Which word is a verb?|run|table|blue','Which word is an adjective?|beautiful|run|house','Which is a place in the city?|hospital|banana|happy#🏥','Which is a means of transport?|bus|apple|book#🚌',
'The opposite of "difficult" is…|easy|slow|short','The opposite of "early" is…|late|fast|cold','Which is a family member?|aunt|desk|green','Which is a school subject?|science|pizza|ball#🔬']},
{id:'p5_ing_grammar',g:[5],a:'ing',i:'💬',n:'Grammar',lang:'en',bank:[
'Yesterday I ___ to the park.|went|go|going','Tomorrow we ___ visit my grandmother.|will|did|are','She can ___ very well.|swim|swims|swimming','How ___ apples are there?|many|much|long','There isn’t ___ water in the bottle.|any|a|many#💧','My brother is ___ than me.|taller|tall|tallest','I have ___ eaten lunch.|already|tomorrow|yesterday','They ___ watching TV when I arrived.|were|are|is']},
{id:'p5_soc_colombia',g:[5],a:'soc',i:'🇨🇴',n:'Colombia y el mundo',bank:[
'Colombia está ubicada en…|América del Sur|Europa|Asia#🌎','El continente donde está Colombia es…|América|África|Oceanía#🌎','La línea imaginaria que divide la Tierra en norte y sur es el…|ecuador|meridiano de Greenwich|trópico de Cáncer#🌐','El río más caudaloso del mundo es el…|Amazonas|Magdalena|Cauca#🌊',
'Colombia es un país…|diverso en climas y culturas|sin montañas|sin costas#🏞️','El departamento más grande de Colombia es…|Amazonas|Quindío|Atlántico#🗺️','Colombia tiene costas en dos océanos: Atlántico y…|Pacífico|Índico|Ártico#🌊','La moneda de Colombia es el…|peso|dólar|euro#💰']},
{id:'p5_soc_historia',g:[5],a:'soc',i:'⏳',n:'Historia',bank:[
'La Gran Colombia fue fundada por…|Simón Bolívar|Cristóbal Colón|Napoleón#🐎','La Revolución Industrial transformó la…|producción con máquinas|forma de los continentes|música#🏭','La esclavitud en Colombia se abolió en…|1851|1500|1991#⛓️','Los derechos humanos son…|para todas las personas|solo para adultos|solo para ricos#🕊️',
'La Declaración Universal de los Derechos Humanos fue proclamada en…|1948|1810|2000#📜','Las tres ramas del poder público son ejecutiva, legislativa y…|judicial|militar|policial#⚖️','La Constitución Política de Colombia es de…|1991|1810|1950#📜','El Museo Nacional de Colombia está en…|Bogotá|Cartagena|Cali#🏛️']},
{id:'p5_soc_economia',g:[5],a:'soc',i:'💰',n:'Economía y convivencia',bank:[
'Las actividades del sector primario son la agricultura, la ganadería y la…|pesca|banca|televisión#🌾','Las fábricas pertenecen al sector…|secundario (industria)|primario|de servicios#🏭','Los bancos y colegios pertenecen al sector…|de servicios|primario|secundario#🏦','Ahorrar significa…|guardar dinero para el futuro|gastar todo|regalar todo#🐷',
'Un impuesto es un dinero que los ciudadanos aportan al…|Estado|vecino|banco privado#🏛️','El comercio consiste en…|comprar y vender|solo cultivar|solo cantar#🛒','Los medios de comunicación son…|radio, televisión y prensa|martillo y clavo|arroz y fríjol#📺','Resolver un conflicto con respeto se llama…|mediación|pelea|castigo#🤝']}
);
})();
