/* AULA360 — Catálogo de Matemáticas · OCTAVO (laboratorios 35–51 del inventario): álgebra básica, polinomios, productos notables, función lineal, teorema de Pitágoras, congruencia, triángulos, estadística y notación científica. */
window.MAT_G8=(function(){
const L=[];
const fm=(v,d)=>(+v).toFixed(d).replace('.',',');
const C1='Razonamiento y argumentación',C2='Comunicación, representación y modelación',C3='Planteamiento y resolución de problemas';
const PV='Por verificar con los DBA oficiales del MEN (no se inventan códigos).',EST='Por verificar con los Estándares Básicos de Competencias del MEN.';
const MC=(q,o,ok,fb)=>({q,o,ok,fb});
const add=o=>{o.g=8;o.dba=PV;o.est=EST;o.area='Matemáticas';o.mot='banco';o.no=+o.c.slice(-3)+34;
 if(!o.proc){const k=(o.cfg.tareas||[]).length;o.proc=[{t:'Cambia los controles y observa el dibujo.',a:'cambia',n:3}];if(!o.cfg.sinMedir)o.proc.push({t:'Mide y registra al menos 5 datos en la tabla.',a:'mide',n:5});if(k)o.proc.push({t:'Completa las tareas (comprueba cada una).',a:'tarea_ok',n:k});o.proc.push({t:'Resuelve los retos.',a:'todo_ok'})}
 L.push(o)};
const sel=(id,n,opts,v)=>({id,n,tipo:'sel',opts,v});
const rg=(id,n,u,min,max,step,v)=>({id,n,u,min,max,step,v});
const R=(q,o,why)=>({q,o,ok:0,why});
const EX=(o,d)=>{o._res={};o._sd={};Object.keys(o).forEach(k=>{if(k[0]!=='_'&&typeof o[k]==='number'){o._res[k]=(d&&d[k])||1;o._sd[k]=0}});return o};
const med=a=>{const n=a.length,m=n>>1;return n%2?a[m]:(a[m-1]+a[m])/2};
const sup=e=>String(e).split('').map(c=>({'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'}[c]||c)).join('');

/* 35 */
add({c:'M08-001',n:'Algeblocks: fichas algebraicas',tema:'Polinomios · suma',dif:1,
 obj:'Representar polinomios con fichas (x², x y unidades) y sumarlos agrupando términos semejantes.',comp:[C1,C2,C3],
 evid:['Representa un polinomio con fichas.','Suma polinomios agrupando términos semejantes.','Calcula el valor numérico de un polinomio.'],
 teo:'Un <b>polinomio</b> es una suma de términos como 3x², 2x o 5. Las fichas ayudan a verlo: el <b>cuadrado grande</b> vale x², la <b>barra</b> vale x y el <b>cuadrito</b> vale 1. Para sumar, se juntan las fichas del mismo tipo (<b>términos semejantes</b>): (2x² + 3x + 1) + (x² + 2x + 4) = 3x² + 5x + 5. El <b>valor numérico</b> se obtiene reemplazando x por un número.',
 mat:['Fichas de cartulina: cuadrados, barras y cuadritos','Hojas y marcadores de colores','Calculadora (para comprobar)'],
 cfg:{vis:'algeb',alto:260,vars:[rg('a1','Fichas x² de P','',0,5,1,2),rg('b1','Barras x de P','',0,5,1,3),rg('c1','Unidades de P','',0,5,1,1),rg('a2','Fichas x² de Q','',0,5,1,1),rg('b2','Barras x de Q','',0,5,1,2),rg('c2','Unidades de Q','',0,5,1,4),rg('x','Valor de x','',1,6,1,2)],
  outs:[{id:'sa',n:'Coeficiente de x² en P + Q',d:0},{id:'sb',n:'Coeficiente de x en P + Q',d:0},{id:'sc',n:'Término independiente de P + Q',d:0},{id:'val',n:'Valor numérico de P + Q',d:0}],tabla:['a1','b1','c1','a2','b2','c2','sa','sb','sc'],
  fx:v=>{const sa=v.a1+v.a2,sb=v.b1+v.b2,sc=v.c1+v.c2;return EX({sa,sb,sc,val:sa*v.x*v.x+sb*v.x+sc})},
  tareas:[{t:'valor',txt:'Sumas (2x² + 3x + 1) + (x² + 2x + 4). ¿Cuál es el coeficiente de x² del resultado?',ans:3,tolA:0.01},{t:'valor',txt:'Con x = 3, ¿cuánto vale el polinomio 2x² + 3x + 1?',ans:28,tolA:0.01},{t:'meta',txt:'Arma dos polinomios P y Q cuya suma sea 4x² + 5x + 6.',check:(v,o)=>{const ok=o.sa===4&&o.sb===5&&o.sc===6;return{ok,msg:ok?'Muy bien: agrupaste bien los términos semejantes.':'Suma las fichas de cada tipo: x² = 4, x = 5 y unidades = 6.'}}}],
  retos:[R('(3x² + 2x) + (x² + 5x + 1) =',['4x² + 7x + 1','4x⁴ + 7x + 1','3x² + 7x + 1','4x² + 7x² + 1'],'Se suman solo los términos semejantes: 3x² + x² = 4x², 2x + 5x = 7x.'),R('Las fichas «barra» representan…',['términos en x','términos en x²','unidades','términos en x³'],'La barra vale x.'),R('El valor de 2x² + 1 cuando x = 3 es…',['19','13','10','37'],'2·9 + 1 = 19.')]},
 ana:['¿Por qué x² y x no se pueden sumar en una sola ficha?','Si P tiene 2 cuadrados y Q tiene 3, ¿cuántos tiene P + Q y por qué?'],
 ev:[MC('Son términos semejantes:',['3x y 5x','3x y 5x²','3 y 5x','x² y x'],0,'Tienen la misma parte literal.'),MC('(x² + 2x) + (3x² + x) =',['4x² + 3x','4x⁴ + 3x','3x² + 3x','4x² + 2x'],0,'x² + 3x² = 4x² y 2x + x = 3x.'),MC('Con x = 2, el valor de x² + 3x es…',['10','8','7','12'],0,'4 + 6.')],
 conc:'Explica cómo sumas polinomios usando fichas y qué significa «términos semejantes».',lim:'Coeficientes de 0 a 5 y x de 1 a 6; sin coeficientes negativos.'});

/* 36 */
add({c:'M08-002',n:'El cuadrado de un binomio',tema:'Productos notables',dif:1,
 obj:'Demostrar geométricamente que (a + b)² = a² + 2ab + b² con un cuadrado dividido en cuatro regiones.',comp:[C1,C2,C3],
 evid:['Descompone un cuadrado de lado a + b en cuatro regiones.','Expresa el área total como suma de áreas.','Aplica la fórmula en números.'],
 teo:'Un cuadrado de lado <b>a + b</b> se divide en un cuadrado de lado a (área a²), un cuadrado de lado b (área b²) y <b>dos rectángulos</b> de lados a y b (área ab cada uno). Por eso <b>(a + b)² = a² + 2ab + b²</b>. Error frecuente: creer que (a + b)² = a² + b²; se olvida el término 2ab.',
 mat:['Cartulina de dos colores','Regla y tijeras','Calculadora (para comprobar)'],
 cfg:{vis:'binomio',vars:[rg('a','Lado a','',1,9,1,5),rg('b','Lado b','',1,9,1,3)],
  outs:[{id:'total',n:'Área total (a + b)²',d:0},{id:'a2',n:'Área a²',d:0},{id:'ab2',n:'Áreas 2ab',d:0},{id:'b2',n:'Área b²',d:0}],tabla:['a','b','a2','ab2','b2','total'],
  fx:v=>EX({a2:v.a*v.a,b2:v.b*v.b,ab2:2*v.a*v.b,total:(v.a+v.b)*(v.a+v.b)}),
  tareas:[{t:'valor',txt:'Calcula (7 + 4)² usando a² + 2ab + b². ¿Cuánto da?',ans:121,tolA:0.01},{t:'valor',txt:'Con a = 6 y b = 2, ¿cuánto suman las áreas de los dos rectángulos (2ab)?',ans:24,tolA:0.01},{t:'meta',txt:'Elige a y b distintos para que el área total (a + b)² sea 144.',check:(v,o)=>{const ok=o.total===144&&v.a!==v.b;return{ok,msg:ok?'Correcto: a + b = 12.':'Busca a + b = 12 con a distinto de b.'}}}],
  retos:[R('(x + 5)² =',['x² + 10x + 25','x² + 25','x² + 5x + 25','x² + 10x + 10'],'x² + 2·x·5 + 5².'),R('(2a + 3)² =',['4a² + 12a + 9','4a² + 9','2a² + 12a + 9','4a² + 6a + 9'],'(2a)² + 2·2a·3 + 3².'),R('(a + b)² NO es igual a…',['a² + b²','a² + 2ab + b²','(a + b)(a + b)','a² + ab + ab + b²'],'Falta el término 2ab.')]},
 ana:['¿Qué parte del cuadrado representa el término 2ab?','¿Qué pasa con el área total si duplicas a y b?'],
 ev:[MC('(a + b)² =',['a² + 2ab + b²','a² + b²','a² + ab + b²','2a + 2b'],0,'Cuatro regiones: a², ab, ab y b².'),MC('(10 + 2)² =',['144','104','124','100'],0,'100 + 40 + 4.'),MC('El término 2ab corresponde a…',['dos rectángulos','dos cuadrados','un cuadrado','un triángulo'],0,'Dos rectángulos de lados a y b.')],
 conc:'Explica con el dibujo por qué (a + b)² tiene tres términos y no dos.',lim:'Lados enteros de 1 a 9.'});

/* 37 */
add({c:'M08-003',n:'Diferencia de cuadrados en cartulina',tema:'Productos notables · diferencia de cuadrados',dif:1,
 obj:'Visualizar que a² − b² = (a + b)(a − b) quitando un cuadrado pequeño de uno grande y reacomodando las piezas.',comp:[C1,C2,C3],
 evid:['Calcula el área restante tras quitar un cuadrado.','Reacomoda el área en un rectángulo.','Aplica a² − b² = (a+b)(a−b).'],
 teo:'Si a un cuadrado de lado a se le quita un cuadrado de lado b, queda un área <b>a² − b²</b>. Cortando la figura en forma de L y reacomodando las piezas se forma un <b>rectángulo de lados (a + b) y (a − b)</b>. Entonces <b>a² − b² = (a + b)(a − b)</b>. Sirve para calcular rápido: 25² − 24² = (25 + 24)(25 − 24) = 49.',
 mat:['Cartulina','Regla y tijeras','Pegante'],
 cfg:{vis:'difcuad',vars:[rg('a','Lado del cuadrado grande (a)','',2,12,1,8),rg('b','Lado del cuadrado que se quita (b)','',1,11,1,3)],
  outs:[{id:'d',n:'Área restante a² − b²',d:0},{id:'prod',n:'Producto (a + b)(a − b)',d:0}],tabla:['a','b','d','prod'],
  fx:v=>{const bb=Math.min(v.b,v.a-1);return EX({bb,d:v.a*v.a-bb*bb,prod:(v.a+bb)*(v.a-bb)})},
  tareas:[{t:'valor',txt:'Con a = 9 y b = 4, ¿cuánto vale a² − b²?',ans:65,tolA:0.01},{t:'valor',txt:'Con a = 12 y b = 5, ¿cuánto vale (a + b)(a − b)?',ans:119,tolA:0.01},{t:'meta',txt:'Elige a y b para que el área restante sea exactamente 75.',check:(v,o)=>{const ok=o.d===75;return{ok,msg:ok?'Muy bien: 10² − 5² = 75.':'Prueba con a = 10 y b = 5.'}}}],
  retos:[R('x² − 49 =',['(x + 7)(x − 7)','(x − 7)²','(x + 7)²','(x − 49)(x + 1)'],'49 = 7².'),R('(a + b)(a − b) =',['a² − b²','a² + b²','a² − 2ab + b²','a² + 2ab + b²'],'Se cancela el término ab.'),R('25² − 24² =',['49','1','625','7'],'(25 + 24)(25 − 24) = 49 · 1.')]},
 ana:['¿Por qué el rectángulo final tiene lados (a + b) y (a − b)?','¿Cómo usarías esta idea para calcular 101² − 99² sin calculadora?'],
 ev:[MC('a² − b² =',['(a + b)(a − b)','(a − b)²','(a + b)²','a − b'],0,'Diferencia de cuadrados.'),MC('(x + 3)(x − 3) =',['x² − 9','x² + 9','x² − 6x + 9','x² + 6x + 9'],0,'Se cancelan los términos del medio.'),MC('Si a = 10 y b = 6, a² − b² =',['64','16','4','136'],0,'100 − 36.')],
 conc:'Explica cómo se pasa del cuadrado con un hueco a un rectángulo del mismo tamaño.',lim:'Lados enteros de 1 a 12; b siempre menor que a.'});

/* 38 */
add({c:'M08-004',n:'Factorización como armado de rectángulos',tema:'Factorización de trinomios',dif:2,
 obj:'Factorizar trinomios x² + Bx + C armando rectángulos con fichas y encontrando sus lados.',comp:[C1,C2,C3],
 evid:['Arma un rectángulo con fichas algebraicas.','Lee los factores en los lados.','Relaciona suma y producto con B y C.'],
 teo:'Un trinomio x² + Bx + C se puede armar como un <b>rectángulo</b> de lados (x + p) y (x + q). El rectángulo contiene 1 cuadrado x², (p + q) barras x y (p·q) unidades. Por eso <b>B = p + q</b> y <b>C = p · q</b>, y el trinomio se factoriza como <b>(x + p)(x + q)</b>. Para factorizar, busca dos números que <b>sumen B</b> y <b>multipliquen C</b>.',
 mat:['Fichas algebraicas de cartulina','Hoja cuadriculada','Lápiz'],
 cfg:{vis:'factor',vars:[rg('p','Unidades en un lado (p)','',1,6,1,3),rg('q','Unidades en el otro lado (q)','',1,6,1,4)],
  outs:[{id:'B',n:'Coeficiente de x (B = p + q)',d:0},{id:'C',n:'Término independiente (C = p · q)',d:0}],tabla:['p','q','B','C'],
  fx:v=>EX({B:v.p+v.q,C:v.p*v.q}),
  tareas:[{t:'valor',txt:'x² + 7x + 12 = (x + m)(x + n) con m < n. ¿Cuánto vale m?',ans:3,tolA:0.01},{t:'valor',txt:'x² + 8x + 15 = (x + m)(x + n) con m < n. ¿Cuánto vale n?',ans:5,tolA:0.01},{t:'meta',txt:'Arma el rectángulo del trinomio x² + 9x + 20.',check:(v,o)=>{const ok=o.B===9&&o.C===20;return{ok,msg:ok?'Muy bien: (x + 4)(x + 5).':'Busca dos números que sumen 9 y multipliquen 20.'}}}],
  retos:[R('x² + 5x + 6 =',['(x + 2)(x + 3)','(x + 1)(x + 6)','(x + 5)(x + 1)','(x − 2)(x − 3)'],'2 + 3 = 5 y 2 · 3 = 6.'),R('Para factorizar x² + Bx + C busco dos números que sumen B y que multipliquen…',['C','B','B · C','C − B'],'Suma = B y producto = C.'),R('x² + 10x + 16 =',['(x + 2)(x + 8)','(x + 4)(x + 4)','(x + 1)(x + 16)','(x + 5)(x + 2)'],'2 + 8 = 10 y 2 · 8 = 16.')]},
 ana:['¿Qué parte del rectángulo representa el término C?','¿Por qué hay (p + q) barras en el rectángulo?'],
 ev:[MC('x² + 6x + 8 =',['(x + 2)(x + 4)','(x + 1)(x + 8)','(x + 3)(x + 3)','(x + 6)(x + 2)'],0,'2 + 4 = 6 y 2 · 4 = 8.'),MC('El rectángulo de (x + 2)(x + 5) tiene…',['7 barras x','5 barras x','10 barras x','2 barras x'],0,'p + q = 7.'),MC('(x + 3)(x + 3) =',['x² + 6x + 9','x² + 9','x² + 3x + 9','x² + 6x + 6'],0,'p + q = 6 y p · q = 9.')],
 conc:'Explica cómo encuentras los factores de un trinomio usando suma y producto.',lim:'Solo trinomios con p y q enteros positivos de 1 a 6.'});

/* 39 */
add({c:'M08-005',n:'La máquina de funciones',tema:'Función lineal · tabulación',dif:1,
 obj:'Entender una función como una regla que transforma cada entrada x en una salida y, y tabular y = mx + b.',comp:[C1,C2,C3],
 evid:['Aplica una regla a varias entradas.','Completa tablas de valores.','Identifica m y b a partir de la tabla.'],
 teo:'Una <b>función</b> es una regla que a cada entrada x le asigna <b>una sola</b> salida y. La función lineal <b>y = mx + b</b> multiplica la entrada por m (la <b>pendiente</b>) y suma b (el <b>valor inicial</b>: lo que sale cuando entra 0). En una tabla, cuando x aumenta de 1 en 1, y cambia siempre en m.',
 mat:['Caja de cartón con dos ranuras','Tarjetas con números','Cuaderno'],
 cfg:{vis:'maquina',vars:[rg('m','Multiplicador (m)','',-3,3,1,2),rg('b','Se suma (b)','',-5,5,1,3),rg('x','Número que entra (x)','',-5,5,1,2)],
  outs:[{id:'y',n:'Número que sale (y)',d:0}],tabla:['m','b','x','y'],
  fx:v=>EX({y:v.m*v.x+v.b}),
  tareas:[{t:'valor',txt:'La máquina es y = 2x + 3. Entra x = 5. ¿Qué sale?',ans:13,tolA:0.01},{t:'valor',txt:'Con m = 2, cuando entra 4 sale 11. ¿Cuánto vale b?',ans:3,tolA:0.01},{t:'meta',txt:'Configura la máquina para que cuando entre x = 2 salga y = 7.',check:(v,o)=>{const ok=v.x===2&&o.y===7;return{ok,msg:ok?'Correcto: 2m + b = 7.':'Pon x = 2 y busca m y b con 2m + b = 7.'}}}],
  retos:[R('Si y = 3x − 1 y x = 4, entonces y =',['11','13','12','−13'],'3·4 − 1 = 11.'),R('En y = mx + b, b es…',['lo que sale cuando entra 0','la pendiente','lo que entra','el doble de x'],'Con x = 0 queda y = b.'),R('Si entran 0, 1 y 2 y salen 5, 7 y 9, la regla es…',['y = 2x + 5','y = 5x + 2','y = x + 5','y = 2x + 7'],'Aumenta 2 por cada paso y empieza en 5.')]},
 ana:['¿Cómo saber m con solo mirar dos filas de la tabla?','¿Qué significa que a cada x le toque una sola y?'],
 ev:[MC('Si y = 4x + 1, con x = 3 sale…',['13','12','7','15'],0,'4·3 + 1.'),MC('En y = −2x + 5, la pendiente es…',['−2','5','2','−5'],0,'Es el número que multiplica a x.'),MC('Una función asigna a cada entrada…',['una sola salida','dos salidas','ninguna salida','siempre cero'],0,'Definición.')],
 conc:'Describe cómo averiguas la regla de una máquina mirando una tabla de entradas y salidas.',lim:'m, b y x enteros pequeños; solo funciones lineales.'});

/* 40 */
add({c:'M08-006',n:'Pendiente de una rampa',tema:'Pendiente · razón de cambio',dif:2,
 obj:'Calcular la pendiente de una rampa como la razón entre la altura y la base, y expresarla como decimal, porcentaje y ángulo.',comp:[C1,C2,C3],
 evid:['Mide altura y base.','Calcula m = altura ÷ base.','Interpreta la pendiente como porcentaje y ángulo.'],
 teo:'La <b>pendiente</b> mide qué tan inclinada está una rampa: <b>m = altura ÷ base</b>. Si m = 0,25, por cada 100 cm de avance horizontal se sube 25 cm; en porcentaje es <b>25 %</b>. El ángulo de inclinación cumple tan(α) = m. A mayor altura con la misma base, mayor pendiente.',
 mat:['Cinta métrica','Rampa o escalera del colegio','Calculadora'],
 cfg:{vis:'rampa',vars:[rg('h','Altura (cm)','cm',10,120,5,40),rg('base','Base (cm)','cm',40,300,10,200)],
  outs:[{id:'m',n:'Pendiente m',d:3},{id:'pct',n:'Pendiente en porcentaje',u:'%',d:1},{id:'ang',n:'Ángulo de inclinación',u:'°',d:1},{id:'lon',n:'Largo de la rampa',u:'cm',d:1}],tabla:['h','base','m','pct'],
  fx:v=>EX({m:v.h/v.base,pct:100*v.h/v.base,ang:Math.atan(v.h/v.base)*180/Math.PI,lon:Math.hypot(v.h,v.base)},{m:0.001,pct:0.1,ang:0.1,lon:0.1}),
  tareas:[{t:'valor',txt:'Una rampa tiene 30 cm de altura y 120 cm de base. ¿Cuánto vale su pendiente (decimal)?',ans:0.25,tolA:0.005},{t:'valor',txt:'Una rampa de 60 cm de altura y 240 cm de base. ¿Cuál es su ángulo de inclinación?',ans:14.04,tolA:0.2,u:'°'},{t:'meta',txt:'Diseña una rampa de al menos 30 cm de altura con pendiente de 10 % o menos.',check:(v,o)=>{const ok=o.pct<=10&&v.h>=30;return{ok,msg:ok?'Buen diseño: suave y suficientemente alta.':'Aumenta la base o baja la altura hasta que la pendiente sea 10 % o menos con h ≥ 30.'}}}],
  retos:[R('La pendiente es…',['altura ÷ base','base ÷ altura','altura × base','altura − base'],'Cuánto sube por cada unidad horizontal.'),R('Una rampa de 20 cm de altura y 100 cm de base tiene pendiente…',['0,2 (20 %)','5 (500 %)','0,5 (50 %)','2 (200 %)'],'20 ÷ 100.'),R('Si aumentas la altura y dejas la base igual, la pendiente…',['aumenta','disminuye','no cambia','es cero'],'Sube más por cada unidad horizontal.')]},
 ana:['¿Por qué una rampa para sillas de ruedas debe tener poca pendiente?','¿Qué relación hay entre la pendiente y el ángulo?'],
 ev:[MC('Altura 50 y base 200. Pendiente:',['0,25','4','0,5','250'],0,'50 ÷ 200.'),MC('Una pendiente de 0,10 equivale a…',['10 %','1 %','100 %','0,1 %'],0,'Se multiplica por 100.'),MC('Con la misma base, a mayor altura…',['mayor pendiente','menor pendiente','igual pendiente','pendiente negativa'],0,'La razón aumenta.')],
 conc:'Explica cómo calculas la pendiente de una rampa y qué significa un 10 %.',lim:'Alturas de 10 a 120 cm y bases de 40 a 300 cm; rampa recta.'});

/* 41 */
add({c:'M08-007',n:'Pitágoras con agua o arena',tema:'Teorema de Pitágoras',dif:2,
 obj:'Comprobar que en un triángulo rectángulo el área del cuadrado de la hipotenusa es la suma de las áreas de los cuadrados de los catetos.',comp:[C1,C2,C3],
 evid:['Calcula áreas de cuadrados sobre los lados.','Verifica a² + b² = c².','Reconoce ternas pitagóricas enteras.'],
 teo:'En un triángulo <b>rectángulo</b> con catetos a y b e hipotenusa c, el área del cuadrado de la hipotenusa es igual a la suma de las áreas de los cuadrados de los catetos: <b>a² + b² = c²</b>. De ahí, <b>c = √(a² + b²)</b>. Cuando a, b y c son enteros (como 3, 4, 5 o 5, 12, 13) se llaman <b>ternas pitagóricas</b>.',
 mat:['Maqueta con tres cuadrados y un triángulo rectángulo','Agua o arena','Regla'],
 cfg:{vis:'pitagoras',vars:[rg('a','Cateto a','',3,20,1,6),rg('b','Cateto b','',3,20,1,8)],
  outs:[{id:'c',n:'Hipotenusa c',d:2},{id:'c2',n:'Área del cuadrado de c (c²)',d:0}],tabla:['a','b','c'],
  fx:v=>{const c2=v.a*v.a+v.b*v.b,c=Math.sqrt(c2);return EX({a2:v.a*v.a,b2:v.b*v.b,c2,c,ent:Number.isInteger(c)?1:0},{c:0.01})},
  tareas:[{t:'valor',txt:'Un triángulo rectángulo tiene catetos 5 y 12. ¿Cuánto mide la hipotenusa?',ans:13,tolA:0.01},{t:'valor',txt:'La hipotenusa mide 10 y un cateto mide 6. ¿Cuánto mide el otro cateto?',ans:8,tolA:0.01},{t:'meta',txt:'Encuentra una terna pitagórica entera con hipotenusa mayor que 15.',check:(v,o)=>{const ok=o.ent===1&&o.c>15;return{ok,msg:ok?'Muy bien: los tres lados son enteros.':'Prueba con 12 y 16, o con 8 y 15.'}}}],
  retos:[R('Catetos 9 y 12. La hipotenusa mide…',['15','21','108','225'],'81 + 144 = 225 y √225 = 15.'),R('El teorema de Pitágoras se cumple solo en triángulos…',['rectángulos','equiláteros','isósceles','obtusángulos'],'Hace falta un ángulo recto.'),R('Un triángulo de lados 7, 24 y 25 es…',['rectángulo','acutángulo','obtusángulo','equilátero'],'49 + 576 = 625 = 25².')]},
 ana:['¿Por qué la hipotenusa es siempre el lado más largo?','¿Cómo comprobarías con papel cuadriculado que un triángulo de 3, 4 y 5 es rectángulo?'],
 ev:[MC('Catetos 6 y 8. Hipotenusa:',['10','14','48','100'],0,'36 + 64 = 100.'),MC('a² + b² = c² se llama…',['teorema de Pitágoras','ley de senos','teorema de Tales','regla de tres'],0,'Nombre del teorema.'),MC('La terna 5, 12, 13 es…',['pitagórica','no pitagórica','equilátera','imposible'],0,'25 + 144 = 169.')],
 conc:'Explica con las áreas de los cuadrados por qué se cumple a² + b² = c².',lim:'Catetos enteros de 3 a 20; triángulo siempre rectángulo.'});

/* 42 */
add({c:'M08-008',n:'Pitágoras con rompecabezas (Perigal)',tema:'Teorema de Pitágoras · disección',dif:3,
 obj:'Comprobar el teorema de Pitágoras cortando el cuadrado del cateto mayor en cuatro piezas que, junto con el cuadrado del cateto menor, cubren el cuadrado de la hipotenusa.',comp:[C1,C2,C3],
 evid:['Hace los cortes por el centro (paralelo y perpendicular a la hipotenusa).','Reacomoda las piezas sin huecos ni traslapes.','Concluye a² + b² = c².'],
 teo:'En la <b>disección de Perigal</b> se corta el cuadrado del cateto mayor por su centro con dos rectas: una <b>paralela</b> y otra <b>perpendicular</b> a la hipotenusa. Resultan <b>4 piezas iguales</b>. Si se trasladan, junto con el cuadrado del cateto menor, <b>cubren exactamente</b> el cuadrado de la hipotenusa. Eso muestra que <b>a² + b² = c²</b>, sin usar fórmulas.',
 mat:['Cartulina de colores','Regla, escuadra y tijeras','Lápiz'],
 cfg:{vis:'perigal',vars:[rg('a','Cateto menor','',3,10,1,3),rg('b','Cateto mayor','',4,13,1,4),sel('paso','Paso',[['cortes','1. Cortes'],['reacomodo','2. Reacomodo']],'cortes')],
  outs:[{id:'c',n:'Hipotenusa c',d:2},{id:'c2',n:'Área del cuadrado de la hipotenusa',d:0}],tabla:['a','b','c','c2'],
  fx:v=>{const lo=v.a,hi=Math.max(v.b,v.a+1),c2=lo*lo+hi*hi;return EX({lo,hi,c2,c:Math.sqrt(c2)},{c:0.01})},
  tareas:[{t:'valor',txt:'Con catetos 3 y 4, ¿cuánto vale el área del cuadrado de la hipotenusa?',ans:25,tolA:0.01},{t:'valor',txt:'¿En cuántas piezas iguales queda cortado el cuadrado del cateto mayor?',ans:4,tolA:0.01},{t:'meta',txt:'Muestra el reacomodo para un triángulo de catetos 5 y 12.',check:(v,o)=>{const ok=v.paso==='reacomodo'&&v.a===5&&v.b===12;return{ok,msg:ok?'Observa: las piezas y el cuadrado azul llenan el cuadrado de 13.':'Pon cateto menor 5, cateto mayor 12 y el paso «2. Reacomodo».'}}}],
  retos:[R('¿Por dónde se corta el cuadrado del cateto mayor?',['Por su centro, con una recta paralela y otra perpendicular a la hipotenusa','Por una diagonal','Por la mitad de un lado','Por un vértice'],'Así resultan 4 piezas iguales.'),R('Las 4 piezas y el cuadrado menor cubren…',['el cuadrado de la hipotenusa','el triángulo','el cuadrado del cateto mayor','un círculo'],'Esa es la prueba de Perigal.'),R('La disección demuestra que…',['a² + b² = c²','a + b = c','a · b = c','a² − b² = c²'],'Suma de áreas de los catetos = área de la hipotenusa.')]},
 ana:['¿Por qué las 4 piezas son iguales?','¿Qué ventaja tiene esta prueba frente a solo aplicar la fórmula?'],
 ev:[MC('En la disección de Perigal, ¿cuántas piezas salen del cuadrado mayor?',['4','2','3','5'],0,'Dos cortes que se cruzan en el centro.'),MC('El cuadrado que no se corta es el del cateto…',['menor','mayor','de la hipotenusa','ninguno'],0,'Se coloca entero en el centro.'),MC('Con catetos 6 y 8, el área del cuadrado de la hipotenusa es…',['100','48','14','64'],0,'36 + 64.')],
 conc:'Explica con tus palabras cómo las piezas recortadas llenan el cuadrado de la hipotenusa.',lim:'Catetos enteros; el cateto mayor se toma siempre mayor que el menor.'});

/* 43 */
add({c:'M08-009',n:'Criterios de congruencia de triángulos',tema:'Congruencia de triángulos · LLL, LAL, ALA',dif:2,
 obj:'Verificar cuándo dos triángulos son idénticos usando los criterios LLL, LAL y ALA.',comp:[C1,C2,C3],
 evid:['Construye un triángulo con los datos de un criterio.','Decide si es congruente con el de referencia.','Explica por qué AAA no basta.'],
 teo:'Dos triángulos son <b>congruentes</b> si tienen la misma forma y el mismo tamaño. Basta comprobar: <b>LLL</b> (tres lados iguales), <b>LAL</b> (dos lados y el ángulo entre ellos) o <b>ALA</b> (dos ángulos y el lado entre ellos). Tres ángulos iguales (AAA) <b>no bastan</b>: dan triángulos de la misma forma pero de distinto tamaño. El triángulo de referencia mide 6, 8 y 10 cm (con un ángulo recto). Por la precisión de la medida, los ángulos se comparan con una tolerancia de ±0,5°.',
 mat:['Pitillos de varios largos','Hilo','Transportador'],
 cfg:{vis:'congruencia',vars:[sel('crit','Criterio',[['LLL','LLL · tres lados'],['LAL','LAL · lado, ángulo, lado'],['ALA','ALA · ángulo, lado, ángulo']],'LLL'),rg('a','Lado a (cm)','cm',3,10,1,6),rg('b','Lado b (cm, LLL y LAL)','cm',3,10,1,8),rg('c','Lado c (cm, solo LLL)','cm',3,10,1,10),rg('p','Ángulo p (°) · LAL: entre a y b · ALA: junto al lado a','°',30,100,1,90),rg('q','Ángulo q (°, solo ALA)','°',30,100,1,53)],
  outs:[{id:'cong',n:'¿Congruente? (1 = sí, 0 = no)',d:0},{id:'area2',n:'Área de tu triángulo',u:'cm²',d:2},{id:'per2',n:'Perímetro de tu triángulo',u:'cm',d:2}],tabla:['crit','a','b','c','p','q','cong'],
  fx:v=>{const {crit,a,b,c,p,q}=v,RR=Math.PI/180,near=(x,y)=>Math.abs(x-y)<=0.5;let P=null,cong=0;
   if(crit==='LLL'){if(a+b>c&&a+c>b&&b+c>a){const x=(b*b+c*c-a*a)/(2*c),y=Math.sqrt(Math.max(0,b*b-x*x));P=[[0,0],[c,0],[x,y]];cong=[a,b,c].sort((m,n)=>m-n).join()==='6,8,10'?1:0}}
   else if(crit==='LAL'){P=[[0,0],[a,0],[b*Math.cos(p*RR),b*Math.sin(p*RR)]];const s=[a,b].sort((m,n)=>m-n);cong=[[6,8,90],[6,10,53.13],[8,10,36.87]].some(t=>t[0]===s[0]&&t[1]===s[1]&&near(p,t[2]))?1:0}
   else if(p+q<180){const r=a*Math.sin(q*RR)/Math.sin((p+q)*RR);P=[[0,0],[a,0],[r*Math.cos(p*RR),r*Math.sin(p*RR)]];cong=[[6,90,53.13],[8,90,36.87],[10,36.87,53.13]].some(t=>a===t[0]&&((near(p,t[1])&&near(q,t[2]))||(near(p,t[2])&&near(q,t[1]))))?1:0}
   const ar=P?Math.abs((P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(P[1][1]-P[0][1]))/2:0,pr=P?Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1])+Math.hypot(P[2][0]-P[1][0],P[2][1]-P[1][1])+Math.hypot(P[0][0]-P[2][0],P[0][1]-P[2][1]):0;
   const o={valid:P?1:0,cong,area2:ar,per2:pr};o._P=P;return EX(o,{area2:0.01,per2:0.01})},
  tareas:[{t:'valor',txt:'Un triángulo tiene lados de 6 cm y 8 cm con un ángulo de 90° entre ellos. ¿Cuánto mide el tercer lado?',ans:10,tolA:0.01,u:'cm'},{t:'meta',txt:'Con el criterio LLL, construye un triángulo congruente con el de referencia.',check:(v,o)=>{const ok=v.crit==='LLL'&&o.cong===1;return{ok,msg:ok?'Muy bien: 6, 8 y 10 cm.':'Elige LLL y pon los lados 6, 8 y 10.'}}},{t:'meta',txt:'Con el criterio ALA, construye un triángulo congruente con el de referencia.',check:(v,o)=>{const ok=v.crit==='ALA'&&o.cong===1;return{ok,msg:ok?'Muy bien: el lado de 10 cm entre ángulos de 37° y 53°.':'Prueba con el lado 10 y ángulos de 37° y 53°.'}}}],
  retos:[R('¿Qué criterio usa los tres lados?',['LLL','LAL','ALA','AAA'],'L de lado.'),R('AAA (tres ángulos) no basta porque…',['hay triángulos de la misma forma y distinto tamaño','los ángulos no se pueden medir','siempre dan triángulos distintos','solo sirve en rectángulos'],'Falta información sobre el tamaño.'),R('En LAL el ángulo debe estar…',['entre los dos lados','en cualquier vértice','fuera del triángulo','opuesto al lado mayor'],'Es el ángulo comprendido.')]},
 ana:['¿Qué información falta cuando solo conoces los tres ángulos?','¿Para qué sirve saber que dos triángulos son congruentes?'],
 ev:[MC('Los criterios de congruencia son…',['LLL, LAL y ALA','AAA, LLL y LAL','LLA y AAA','solo LLL'],0,'Los tres criterios clásicos.'),MC('Dos triángulos congruentes tienen…',['igual forma y tamaño','solo igual forma','solo igual tamaño','igual perímetro solamente'],0,'Son idénticos.'),MC('En ALA, el lado está…',['entre los dos ángulos','frente a un ángulo','fuera','no importa'],0,'Es el lado comprendido.')],
 conc:'Explica qué datos necesitas para estar seguro de que dos triángulos son idénticos.',lim:'Triángulo de referencia fijo (6, 8, 10 cm). Comparación de ángulos con tolerancia de 0,5°.'});

/* 44 */
add({c:'M08-010',n:'Puntos notables del triángulo',tema:'Baricentro, incentro, circuncentro y ortocentro',dif:3,
 obj:'Ubicar baricentro, incentro, circuncentro y ortocentro de un triángulo y reconocer la recta de Euler.',comp:[C1,C2,C3],
 evid:['Ubica cada punto notable.','Relaciona cada punto con su construcción (medianas, bisectrices, mediatrices, alturas).','Observa que O, G y H están alineados.'],
 teo:'El <b>baricentro G</b> es donde se cortan las <b>medianas</b> (es el punto de equilibrio). El <b>incentro I</b> es donde se cortan las <b>bisectrices</b> (centro de la circunferencia inscrita). El <b>circuncentro O</b> es donde se cortan las <b>mediatrices</b> (centro de la circunscrita). El <b>ortocentro H</b> es donde se cortan las <b>alturas</b>. O, G y H están alineados en la <b>recta de Euler</b>.',
 mat:['Papel para doblar (origami)','Regla y tijeras','Lápiz para equilibrar'],
 cfg:{vis:'notables',vars:[rg('b','Base AB (b)','',4,12,1,8),rg('px','Posición horizontal del vértice C','',0,12,1,4),rg('h','Altura del vértice C','',3,10,1,6)],
  outs:[{id:'Gx',n:'Baricentro G · x',d:2},{id:'Gy',n:'Baricentro G · y',d:2},{id:'Ix',n:'Incentro I · x',d:2},{id:'Iy',n:'Incentro I · y',d:2},{id:'Ox',n:'Circuncentro O · x',d:2},{id:'Oy',n:'Circuncentro O · y',d:2},{id:'Hx',n:'Ortocentro H · x',d:2},{id:'Hy',n:'Ortocentro H · y',d:2}],tabla:['b','px','h','Gx','Gy','Ox','Oy'],
  fx:v=>{const {b,px,h}=v,a=Math.hypot(b-px,h),bb=Math.hypot(px,h),per=a+bb+b;const Ox=b/2,Oy=(px*px-b*px+h*h)/(2*h);
   return EX({Gx:(b+px)/3,Gy:h/3,Ix:(a*0+bb*b+b*px)/per,Iy:(b*h)/per,Ox,Oy,Hx:px,Hy:px*(b-px)/h},{Gx:0.01,Gy:0.01,Ix:0.01,Iy:0.01,Ox:0.01,Oy:0.01,Hx:0.01,Hy:0.01})},
  tareas:[{t:'valor',txt:'Triángulo con A(0; 0), B(6; 0) y C(3; 6). ¿Cuál es la coordenada y del baricentro?',ans:2,tolA:0.01},{t:'valor',txt:'Triángulo rectángulo con A(0; 0), B(6; 0) y C(0; 8). ¿Cuál es la coordenada x del circuncentro?',ans:3,tolA:0.01},{t:'meta',txt:'Mueve los controles para que el baricentro quede en G(4; 2).',check:(v,o)=>{const ok=Math.abs(o.Gx-4)<0.005&&Math.abs(o.Gy-2)<0.005;return{ok,msg:ok?'Muy bien: el triángulo está en equilibrio sobre ese punto.':'Prueba con b = 8, vértice C en x = 4 y altura 6.'}}}],
  retos:[R('El baricentro es el punto donde se cortan las…',['medianas','alturas','mediatrices','bisectrices'],'Es el centro de equilibrio.'),R('El incentro es el centro de la circunferencia…',['inscrita','circunscrita','exterior','de nueve puntos'],'Toca los tres lados por dentro.'),R('En un triángulo rectángulo, el ortocentro está…',['en el vértice del ángulo recto','en el centro del triángulo','fuera del triángulo','en la hipotenusa'],'Los dos catetos ya son alturas.')]},
 ana:['¿Cuándo está el circuncentro fuera del triángulo?','¿Qué punto notable usarías para equilibrar una pieza triangular sobre un lápiz?'],
 ev:[MC('Las medianas se cortan en el…',['baricentro','incentro','circuncentro','ortocentro'],0,'Punto de equilibrio.'),MC('Las bisectrices se cortan en el…',['incentro','baricentro','circuncentro','ortocentro'],0,'Centro de la circunferencia inscrita.'),MC('O, G y H están sobre la recta de…',['Euler','Newton','Gauss','Tales'],0,'Recta de Euler.')],
 conc:'Explica qué construcción geométrica define cada punto notable.',lim:'Triángulo con base horizontal y vértice C ajustable; coordenadas con dos decimales.'});

/* 45 */
add({c:'M08-011',n:'Suma de ángulos internos del triángulo',tema:'Ángulos de un triángulo',dif:1,
 obj:'Comprobar que los tres ángulos interiores de cualquier triángulo suman 180° juntando las tres esquinas.',comp:[C1,C2,C3],
 evid:['Calcula el tercer ángulo.','Une las tres esquinas en un ángulo llano.','Clasifica triángulos por sus ángulos.'],
 teo:'Si recortas las tres esquinas de un triángulo y las juntas por el vértice, forman un <b>ángulo llano</b> (una línea recta): <b>A + B + C = 180°</b>. Por eso, conociendo dos ángulos, el tercero es 180° menos su suma. Un triángulo es <b>acutángulo</b> (tres ángulos menores de 90°), <b>rectángulo</b> (uno de 90°) u <b>obtusángulo</b> (uno mayor de 90°). Solo puede tener un ángulo recto u obtuso.',
 mat:['Hoja de papel','Tijeras','Transportador'],
 cfg:{vis:'angulos3',vars:[rg('A','Ángulo A (°)','°',20,100,5,60),rg('B','Ángulo B (°)','°',20,70,5,50)],
  outs:[{id:'C',n:'Ángulo C',u:'°',d:0},{id:'suma',n:'A + B + C',u:'°',d:0}],tabla:['A','B','C','suma'],
  fx:v=>{const C=180-v.A-v.B;return EX({C,suma:v.A+v.B+C})},
  tareas:[{t:'valor',txt:'Un triángulo tiene ángulos de 50° y 65°. ¿Cuánto mide el tercero?',ans:65,tolA:0.01,u:'°'},{t:'valor',txt:'Un triángulo rectángulo tiene un ángulo de 35°. ¿Cuánto mide el otro ángulo agudo?',ans:55,tolA:0.01,u:'°'},{t:'meta',txt:'Construye un triángulo obtusángulo (con un ángulo mayor de 90°).',check:(v,o)=>{const ok=v.A>90||o.C>90;return{ok,msg:ok?'Correcto: tiene un ángulo obtuso.':'Sube el ángulo A por encima de 90°.'}}}],
  retos:[R('Los ángulos interiores de un triángulo suman…',['180°','90°','360°','270°'],'Forman un ángulo llano.'),R('Un triángulo con ángulos de 40° y 75° tiene un tercero de…',['65°','75°','85°','55°'],'180 − 115.'),R('Un triángulo puede tener…',['a lo sumo un ángulo obtuso','dos ángulos rectos','tres ángulos obtusos','dos ángulos obtusos'],'La suma sería mayor de 180°.')]},
 ana:['¿Por qué un triángulo no puede tener dos ángulos rectos?','¿Cómo usarías esto para hallar el ángulo faltante en un diseño?'],
 ev:[MC('Dos ángulos de 70° y 60°. El tercero mide…',['50°','40°','60°','130°'],0,'180 − 130.'),MC('Un triángulo con un ángulo de 100° es…',['obtusángulo','acutángulo','rectángulo','equilátero'],0,'Tiene un ángulo mayor de 90°.'),MC('Las tres esquinas juntas forman…',['un ángulo llano','un ángulo recto','un giro completo','un ángulo agudo'],0,'180°.')],
 conc:'Explica cómo demuestras con recortes que los ángulos de un triángulo suman 180°.',lim:'Ángulo A de 20° a 100° y B de 20° a 70° (el tercero siempre es de 10° o más).'});

/* 46 */
add({c:'M08-012',n:'Superficie de cilindros',tema:'Área superficial del cilindro',dif:2,
 obj:'Calcular el área lateral, de las bases y total de un cilindro desarmándolo en un rectángulo y dos círculos.',comp:[C1,C2,C3],
 evid:['Identifica el rectángulo lateral y las dos bases.','Calcula 2πrh y 2πr².','Suma para obtener el área total.'],
 teo:'Al desarmar un cilindro (una lata) aparecen un <b>rectángulo</b> y <b>dos círculos</b>. El rectángulo tiene de largo la circunferencia de la base (2πr) y de alto la altura h: <b>A lateral = 2πrh</b>. Cada base mide πr², así que <b>A bases = 2πr²</b>. El <b>área total</b> es <b>2πr(h + r)</b>. Se mide en cm².',
 mat:['Lata o tubo de cartón','Tijeras','Regla y calculadora'],
 cfg:{vis:'cilindro',vars:[rg('r','Radio (cm)','cm',2,12,1,4),rg('h','Altura (cm)','cm',5,30,1,10)],
  outs:[{id:'lat',n:'Área lateral',u:'cm²',d:1},{id:'bas',n:'Área de las dos bases',u:'cm²',d:1},{id:'total',n:'Área total',u:'cm²',d:1},{id:'circ',n:'Largo del rectángulo (2πr)',u:'cm',d:2}],tabla:['r','h','lat','bas','total'],
  fx:v=>EX({lat:2*Math.PI*v.r*v.h,bas:2*Math.PI*v.r*v.r,total:2*Math.PI*v.r*(v.h+v.r),circ:2*Math.PI*v.r},{lat:0.1,bas:0.1,total:0.1,circ:0.01}),
  tareas:[{t:'valor',txt:'Un cilindro tiene radio 3 cm y altura 10 cm. ¿Cuál es su área lateral?',ans:188.5,tolA:0.2,u:'cm²'},{t:'valor',txt:'Un cilindro con r = 5 cm y h = 8 cm. ¿Cuál es su área total?',ans:408.4,tolA:0.3,u:'cm²'},{t:'meta',txt:'Diseña un cilindro de área total de al menos 500 cm² con una altura de 10 cm o menos.',check:(v,o)=>{const ok=o.total>=500&&v.h<=10;return{ok,msg:ok?'Buen diseño.':'Aumenta el radio: con r = 6 y h = 10 se logra.'}}}],
  retos:[R('El área lateral del cilindro es…',['2πrh','πr²h','2πr²','πrh'],'Rectángulo de 2πr por h.'),R('El área total del cilindro es…',['2πr(h + r)','πr²h','2πrh','πr(h + r)'],'Lateral más dos bases.'),R('Si duplicas r y h, el área total se…',['multiplica por 4','duplica','multiplica por 8','no cambia'],'Es una cantidad de dos dimensiones: se multiplica por 2².')]},
 ana:['¿Por qué el largo del rectángulo es igual a la circunferencia de la base?','¿Cuándo el área de las bases es mayor que la lateral?'],
 ev:[MC('Un cilindro se desarma en…',['un rectángulo y dos círculos','tres círculos','dos rectángulos','un triángulo y un círculo'],0,'Cara lateral más dos bases.'),MC('Área de un círculo de radio 5 (π ≈ 3,14):',['78,5','31,4','25','15,7'],0,'π·25.'),MC('El rectángulo lateral mide de largo…',['2πr','πr','r','πr²'],0,'La circunferencia.')],
 conc:'Explica cómo calculas la cantidad de material necesaria para fabricar una lata cerrada.',lim:'Radio de 2 a 12 cm y altura de 5 a 30 cm; cilindro recto cerrado.'});

/* 47 */
add({c:'M08-013',n:'Diagramas de caja y bigotes',tema:'Estadística · cuartiles y datos atípicos',dif:3,
 obj:'Construir e interpretar un diagrama de caja y bigotes, identificando cuartiles, rango intercuartílico y valores atípicos.',comp:[C1,C2,C3],
 evid:['Ordena datos y halla la mediana.','Calcula Q1, Q3 y el rango intercuartílico (RIC).','Detecta valores atípicos.'],
 teo:'Con los datos ordenados, la <b>mediana</b> divide el conjunto en dos mitades. <b>Q1</b> es la mediana de la mitad inferior y <b>Q3</b> la de la mitad superior (aquí se excluye la mediana). El <b>RIC = Q3 − Q1</b>. Un dato es <b>atípico</b> si está por debajo de <b>Q1 − 1,5·RIC</b> o por encima de <b>Q3 + 1,5·RIC</b>. Los «bigotes» llegan al menor y al mayor dato que no es atípico. Existen varios métodos para calcular cuartiles; este laboratorio usa el de las medianas de cada mitad.',
 mat:['Cronómetro','Lista de tiempos del grupo','Papel milimetrado'],
 cfg:{vis:'caja',vars:[rg('x','Tiempo de un estudiante (x)','',10,90,1,60),rg('y','Tiempo de otro estudiante (y)','',10,30,1,15)],
  outs:[{id:'min',n:'Menor dato no atípico',d:0},{id:'q1',n:'Primer cuartil Q1',d:0},{id:'med',n:'Mediana',d:0},{id:'q3',n:'Tercer cuartil Q3',d:0},{id:'max',n:'Mayor dato no atípico',d:0},{id:'iqr',n:'Rango intercuartílico (RIC)',d:0},{id:'nout',n:'Valores atípicos',d:0}],tabla:['x','y','q1','med','q3','nout'],
  fx:v=>{const d=[11,12,13,13,14,15,16,17,18,v.x,v.y].sort((a,b)=>a-b),q1=med(d.slice(0,5)),m=d[5],q3=med(d.slice(6)),iqr=q3-q1,lf=q1-1.5*iqr,uf=q3+1.5*iqr,ok=d.filter(t=>t>=lf&&t<=uf);
   const o={min:Math.min(...ok),q1,med:m,q3,max:Math.max(...ok),iqr,nout:d.length-ok.length,lf,uf};o._data=d;return EX(o,{lf:0.5,uf:0.5})},
  tareas:[{t:'valor',txt:'Datos: 4, 6, 7, 8, 9, 10, 12. ¿Cuánto vale el rango intercuartílico (Q3 − Q1)?',ans:4,tolA:0.01},{t:'valor',txt:'Datos: 2, 3, 3, 5, 7, 8, 9. ¿Cuál es la mediana?',ans:5,tolA:0.01},{t:'meta',txt:'Logra que el diagrama muestre exactamente 2 valores atípicos.',check:(v,o)=>{const ok=o.nout===2;return{ok,msg:ok?'Muy bien: dos puntos rojos quedaron fuera de los límites.':'Sube los dos tiempos (x y y) para que ambos superen el límite superior (prueba x = 80 y y = 30).'}}}],
  retos:[R('El rango intercuartílico (RIC) es…',['Q3 − Q1','máximo − mínimo','mediana − Q1','Q3 + Q1'],'Mide la dispersión del 50 % central.'),R('Un dato es atípico si queda por fuera de…',['Q1 − 1,5·RIC y Q3 + 1,5·RIC','la mediana ± 1','el mínimo y el máximo','Q1 y Q3'],'Regla de los 1,5 RIC.'),R('La línea dentro de la caja es…',['la mediana','el promedio','la moda','el máximo'],'Divide los datos en dos mitades iguales.')]},
 ana:['¿Qué información da la caja que no da el promedio?','¿Qué haría el valor atípico al promedio del grupo y qué a la mediana?'],
 ev:[MC('La caja va de…',['Q1 a Q3','mínimo a máximo','la mediana al máximo','Q1 a la mediana'],0,'Contiene el 50 % central.'),MC('Un punto fuera de los bigotes es…',['un dato atípico','la mediana','el promedio','un error seguro'],0,'Atípico no siempre es error.'),MC('Con Q1 = 12 y Q3 = 18, el RIC es…',['6','30','15','3'],0,'18 − 12.')],
 conc:'Explica cómo lees un diagrama de caja y cómo decides si un dato es atípico.',lim:'11 datos (9 fijos y 2 que tú eliges); cuartiles por el método de las medianas de cada mitad.'});

/* 48 */
add({c:'M08-014',n:'Crucigrama algebraico',tema:'Ecuaciones lineales',dif:2,
 obj:'Resolver ecuaciones lineales y usar sus resultados para completar un tablero de valores cruzados.',comp:[C1,C2,C3],
 evid:['Despeja una incógnita.','Verifica una solución reemplazando.','Usa varias ecuaciones que comparten variables.'],
 teo:'Para resolver una ecuación lineal se aplica la misma operación a los dos lados hasta dejar la incógnita sola. Si <b>2x − 3 = 11</b>, se suma 3 (2x = 14) y se divide entre 2 (x = 7). Se <b>verifica</b> reemplazando: 2·7 − 3 = 11. En el crucigrama, las variables se comparten entre ecuaciones: un mismo valor debe cumplir todas a la vez.',
 mat:['Cuadrícula en papel','Lápiz y borrador','Calculadora (para comprobar)'],
 cfg:{vis:'crucigrama',vars:[rg('x','Valor de x','',0,9,1,0),rg('y','Valor de y','',0,9,1,0),rg('z','Valor de z','',0,9,1,0),rg('w','Valor de w','',0,9,1,0)],
  outs:[{id:'nok',n:'Ecuaciones correctas (de 4)',d:0}],tabla:['x','y','z','w','nok'],
  fx:v=>{const e1=v.x+v.y,e2=2*v.x-v.z,e3=v.y+v.z+v.w,e4=v.w-v.x;return EX({e1,e2,e3,e4,nok:(e1===9?1:0)+(e2===7?1:0)+(e3===14?1:0)+(e4===2?1:0)})},
  tareas:[{t:'valor',txt:'Resuelve 3x + 2 = 14. ¿Cuánto vale x?',ans:4,tolA:0.01},{t:'valor',txt:'Si x + y = 9 y x − y = 1, ¿cuánto vale x?',ans:5,tolA:0.01},{t:'meta',txt:'Completa el crucigrama: logra que las 4 ecuaciones sean correctas.',check:(v,o)=>{const ok=o.nok===4;return{ok,msg:ok?'Muy bien: x = 5, y = 4, z = 3 y w = 7.':'Empieza por x + y = 9 y w − x = 2.'}}}],
  retos:[R('Si 2x − 3 = 11, entonces x =',['7','4','14','8'],'2x = 14.'),R('Si x + 4 = 10 y y = x − 2, entonces y =',['4','6','2','8'],'x = 6, así que y = 4.'),R('Para despejar x en x + 7 = 12 se…',['resta 7 en ambos lados','suma 7 en ambos lados','multiplica por 7','divide entre 7'],'Se hace la operación inversa.')]},
 ana:['¿Qué ecuación te dio la pista para empezar?','¿Cómo compruebas que tu solución es correcta?'],
 ev:[MC('x + 8 = 15, entonces x =',['7','23','8','15'],0,'15 − 8.'),MC('3x = 21, entonces x =',['7','18','24','63'],0,'21 ÷ 3.'),MC('Verificar una solución es…',['reemplazarla en la ecuación','volver a copiar la ecuación','sumar los dos lados','cambiar de variable'],0,'Se comprueba que se cumple la igualdad.')],
 conc:'Explica los pasos que seguiste para encontrar los valores que cumplen todas las ecuaciones.',lim:'Cuatro variables enteras de 0 a 9 y cuatro ecuaciones con una única solución.'});

/* 49 */
add({c:'M08-015',n:'Graficación humana de rectas',tema:'Función lineal · gráfica de y = mx + b',dif:2,
 obj:'Ubicar puntos en el plano cartesiano siguiendo ecuaciones y = mx + b e interpretar la pendiente y el corte con el eje y.',comp:[C1,C2,C3],
 evid:['Calcula y para cada x.','Ubica puntos y traza la recta.','Interpreta m y b en la gráfica.'],
 teo:'La gráfica de <b>y = mx + b</b> es una <b>recta</b>. <b>m</b> es la pendiente: cuánto sube (m > 0) o baja (m < 0) y por cada paso a la derecha. <b>b</b> es el punto donde la recta corta el eje y (cuando x = 0). Con una cuadrícula gigante, cada estudiante se ubica en el punto (x; y) que le toca según la ecuación, y todos forman la recta.',
 mat:['Cuadrícula gigante en el piso (tiza o cinta)','Tarjetas con ecuaciones','Cinta métrica'],
 cfg:{vis:'rectaxy',vars:[rg('m','Pendiente (m)','',-3,3,0.5,1),rg('b','Corte con el eje y (b)','',-4,4,1,1),rg('px','Posición x del estudiante','',-5,5,1,2)],
  outs:[{id:'ypx',n:'Valor de y para ese estudiante',d:1},{id:'pend',n:'Pendiente m',d:1}],tabla:['m','b','px','ypx'],
  fx:v=>EX({ypx:v.m*v.px+v.b,pend:v.m},{ypx:0.5,pend:0.5}),
  tareas:[{t:'valor',txt:'Para la recta y = 2x − 1, ¿cuánto vale y cuando x = 3?',ans:5,tolA:0.01},{t:'valor',txt:'La recta y = −x + 4 corta el eje x cuando y = 0. ¿En qué valor de x?',ans:4,tolA:0.01},{t:'meta',txt:'Configura la recta que pasa por (0; 2) y por (2; 6).',check:(v,o)=>{const ok=v.m===2&&v.b===2;return{ok,msg:ok?'Muy bien: y = 2x + 2.':'Corta el eje y en 2 (b = 2) y sube 4 cada 2 pasos (m = 2).'}}}],
  retos:[R('En y = mx + b, m es…',['la pendiente','el punto de corte con y','el valor de x','siempre 1'],'Indica la inclinación.'),R('La recta y = 3x − 2 corta el eje y en…',['−2','3','2','−3'],'Es el valor de b.'),R('Una recta con m < 0…',['baja de izquierda a derecha','sube de izquierda a derecha','es vertical','es horizontal'],'Pendiente negativa.')]},
 ana:['¿Cómo cambia la recta cuando solo cambias b?','¿Qué recta se forma cuando m = 0?'],
 ev:[MC('Si y = 2x + 1, con x = 4 se obtiene y =',['9','8','6','12'],0,'2·4 + 1.'),MC('El corte con el eje y de y = 5x − 3 es…',['−3','5','3','−5'],0,'Es b.'),MC('La gráfica de y = mx + b es…',['una recta','una parábola','un círculo','un punto'],0,'Función lineal.')],
 conc:'Explica cómo m y b determinan la recta que dibujan los estudiantes en la cuadrícula.',lim:'Pendiente de −3 a 3 (pasos de 0,5), b de −4 a 4 y x de −5 a 5.'});

/* 50 */
add({c:'M08-016',n:'El puente de palitos',tema:'Rigidez del triángulo',dif:1,
 obj:'Comprobar que el triángulo es una figura rígida y el cuadrilátero no, construyendo puentes con palitos y contando los palos necesarios.',comp:[C1,C2,C3],
 evid:['Cuenta los palitos de un puente de n módulos.','Compara la deformación de triángulos y cuadrados.','Propone cómo rigidizar una estructura.'],
 teo:'Un <b>triángulo</b> es <b>rígido</b>: con tres lados dados, sus ángulos ya no pueden cambiar. Un <b>cuadrilátero</b> con uniones articuladas <b>se deforma</b> (se vuelve paralelogramo). Por eso los puentes y las torres usan <b>triángulos</b> (cerchas). Un puente de n triángulos usa <b>2n + 1</b> palitos; uno de n cuadrados usa <b>3n + 1</b>. Agregar una diagonal a un cuadrado lo rigidiza.',
 mat:['Palitos de helado','Plastilina o pegante para las uniones','Pesas pequeñas'],
 cfg:{vis:'puente',vars:[sel('tipo','Tipo de módulo',[['tri','Triángulos'],['rect','Cuadrados']],'tri'),rg('n','Número de módulos','',1,6,1,3),rg('carga','Carga sobre el puente','',0,10,1,0)],
  outs:[{id:'palitos',n:'Palitos usados',d:0},{id:'des',n:'Deformación',u:'°',d:0}],tabla:['tipo','n','carga','palitos','des'],
  fx:v=>EX({palitos:v.tipo==='tri'?2*v.n+1:3*v.n+1,des:v.tipo==='rect'?Math.min(45,v.carga*4):0}),
  tareas:[{t:'valor',txt:'Un puente de 5 triángulos. ¿Cuántos palitos necesita?',ans:11,tolA:0.01},{t:'valor',txt:'Un puente de 4 cuadrados. ¿Cuántos palitos necesita?',ans:13,tolA:0.01},{t:'meta',txt:'Con carga 8, logra un puente que no se deforme (0°).',check:(v,o)=>{const ok=v.carga===8&&o.des===0;return{ok,msg:ok?'Correcto: el triángulo no se deforma.':'Pon carga 8 y usa módulos triangulares.'}}}],
  retos:[R('El triángulo es rígido porque…',['sus lados fijan sus ángulos','tiene tres vértices','es el polígono más pequeño','tiene lados curvos'],'Con tres lados dados solo hay un triángulo posible.'),R('Un marco cuadrado de palitos con carga…',['se deforma en paralelogramo','no cambia','se vuelve triángulo','siempre se rompe'],'Las uniones articuladas permiten el giro.'),R('Para rigidizar un cuadrado se agrega…',['una diagonal','otro lado paralelo','un vértice más','un círculo'],'La diagonal lo divide en dos triángulos.')]},
 ana:['¿Dónde has visto triángulos en puentes, torres o techos?','¿Cuántos palitos más necesita un puente de 6 cuadrados que uno de 6 triángulos?'],
 ev:[MC('Un puente de 3 triángulos usa…',['7 palitos','9 palitos','6 palitos','10 palitos'],0,'2·3 + 1.'),MC('La figura rígida es el…',['triángulo','cuadrado','rectángulo','rombo'],0,'Fija sus ángulos.'),MC('Una cercha de puente usa…',['triángulos','solo cuadrados','círculos','ninguna figura'],0,'Rigidez.')],
 conc:'Explica por qué los puentes se construyen con triángulos y no solo con cuadrados.',lim:'De 1 a 6 módulos; modelo plano y uniones articuladas; deformación hasta 40°.'});

/* 51 */
const ESC=[{id:'atomo',n:'Átomo de hidrógeno',s:'átomo',m:1,e:-10,u:'m'},{id:'globulo',n:'Glóbulo rojo',s:'glóbulo',m:8,e:-6,u:'m'},{id:'hormiga',n:'Hormiga',s:'hormiga',m:5,e:-3,u:'m'},{id:'persona',n:'Persona',s:'persona',m:1.7,e:0,u:'m'},{id:'everest',n:'Monte Everest',s:'Everest',m:8.8,e:3,u:'m'},{id:'luna',n:'Distancia Tierra–Luna',s:'Luna',m:3.84,e:8,u:'m'},{id:'sol',n:'Distancia Tierra–Sol',s:'Sol',m:1.5,e:11,u:'m'},{id:'via',n:'Diámetro de la Vía Láctea',s:'Vía Láctea',m:9.5,e:20,u:'m'}];
const opE=ESC.map(i=>[i.id,i.n+' (≈ '+String(i.m).replace('.',',')+' × 10'+sup(i.e)+' m)']);
add({c:'M08-017',n:'Notación científica en el universo',tema:'Notación científica · potencias de 10',dif:2,
 obj:'Comparar escalas microscópicas y astronómicas usando la notación científica y las potencias de 10.',comp:[C1,C2,C3],
 evid:['Escribe cantidades como m × 10ⁿ.','Compara órdenes de magnitud.','Ubica objetos en una escala logarítmica.'],
 teo:'La <b>notación científica</b> escribe un número como <b>m × 10ⁿ</b>, con 1 ≤ m < 10 (la <b>mantisa</b>) y n entero (el <b>exponente</b>). Un exponente positivo indica números grandes (45 000 000 = 4,5 × 10⁷) y uno negativo, números pequeños (0,00032 = 3,2 × 10⁻⁴). La diferencia entre dos exponentes indica cuántas veces 10 hay entre las cantidades (<b>orden de magnitud</b>). Las medidas del laboratorio son aproximadas.',
 mat:['Cinta o cuerda larga como recta numérica','Tarjetas con medidas','Calculadora científica'],
 cfg:{vis:'escala',vars:[sel('o1','Objeto A',opE,'sol'),sel('o2','Objeto B',opE,'persona')],
  outs:[{id:'dif',n:'Diferencia de exponentes (A − B)',d:0},{id:'razon',n:'Cociente de mantisas (A ÷ B)',d:2}],tabla:['o1','o2','dif','razon'],
  fx:v=>{const a=ESC.find(i=>i.id===v.o1)||ESC[0],b=ESC.find(i=>i.id===v.o2)||ESC[0];const o=EX({dif:a.e-b.e,razon:a.m/b.m},{razon:0.01});o._a=a;o._b=b;o._items=ESC;return o},
  tareas:[{t:'valor',txt:'Escribe 45 000 000 como 4,5 × 10ⁿ. ¿Cuánto vale n?',ans:7,tolA:0.01},{t:'valor',txt:'Escribe 0,00032 como 3,2 × 10ⁿ. ¿Cuánto vale n?',ans:-4,tolA:0.01},{t:'meta',txt:'Elige dos objetos cuyos exponentes difieran en 10 (diez órdenes de magnitud).',check:(v,o)=>{const ok=Math.abs(o.dif)===10;return{ok,msg:ok?'Correcto: hay diez potencias de 10 entre ellos.':'Prueba con el átomo y la persona.'}}}],
  retos:[R('En 3,5 × 10⁴, el exponente 4 indica…',['que el punto decimal se corre cuatro lugares a la derecha','que se suma 4','que se divide entre 4','que hay cuatro decimales'],'35 000.'),R('2,5 × 10⁻³ es igual a…',['0,0025','2500','0,025','0,00025'],'El punto se corre 3 lugares a la izquierda.'),R('La mantisa en notación científica es…',['un número entre 1 y 10','siempre un entero','mayor que 10','siempre menor que 1'],'1 ≤ m < 10.')]},
 ana:['¿Por qué se necesita una escala logarítmica para ubicar el átomo y la galaxia en la misma recta?','¿Cuántas veces es mayor el Sol–Tierra que la Luna–Tierra, aproximadamente?'],
 ev:[MC('6 000 000 =',['6 × 10⁶','6 × 10⁵','60 × 10⁷','0,6 × 10⁶'],0,'Seis millones.'),MC('0,0004 =',['4 × 10⁻⁴','4 × 10⁴','4 × 10⁻³','0,4 × 10⁻⁴'],0,'El punto se corre 4 lugares.'),MC('Entre 10³ y 10⁷ hay una diferencia de…',['4 órdenes de magnitud','7 órdenes de magnitud','3 órdenes de magnitud','10 órdenes de magnitud'],0,'7 − 3.')],
 conc:'Explica por qué la notación científica es útil para comparar objetos muy pequeños y muy grandes.',lim:'Ocho objetos con medidas aproximadas; potencias de 10 entre −10 y 20.'});

return L})();
