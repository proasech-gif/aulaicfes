/* AULA360 — Catálogo de Matemáticas · SEXTO (laboratorios 1–17 del inventario): enteros, fracciones, decimales, geometría básica, medición y estadística. */
window.MAT_G6=(function(){
const L=[];
const fm=(v,d)=>(+v).toFixed(d).replace('.',',');
const C1='Razonamiento y argumentación',C2='Comunicación, representación y modelación',C3='Planteamiento y resolución de problemas';
const PV='Por verificar con los DBA oficiales del MEN (no se inventan códigos).',EST='Por verificar con los Estándares Básicos de Competencias del MEN.';
const MC=(q,o,ok,fb)=>({q,o,ok,fb});
const add=o=>{o.g=6;o.dba=PV;o.est=EST;o.area='Matemáticas';o.mot='banco';o.no=+o.c.slice(-3)+0;
 if(!o.proc){const k=(o.cfg.tareas||[]).length;o.proc=[{t:'Cambia los controles y observa el dibujo.',a:'cambia',n:3}];if(!o.cfg.sinMedir)o.proc.push({t:'Mide y registra al menos 5 datos en la tabla.',a:'mide',n:5});if(k)o.proc.push({t:'Completa las tareas (comprueba cada una).',a:'tarea_ok',n:k});o.proc.push({t:'Resuelve los retos.',a:'todo_ok'})}
 L.push(o)};
const sel=(id,n,opts)=>({id,n,tipo:'sel',opts});
const rg=(id,n,u,min,max,step,v)=>({id,n,u,min,max,step,v});
const R=(q,o,why)=>({q,o,ok:0,why});
const EX=(o,d)=>{o._res={};o._sd={};Object.keys(o).forEach(k=>{if(k[0]!=='_'&&typeof o[k]==='number'){o._res[k]=(d&&d[k])||1;o._sd[k]=0}});return o};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const E0=0.01;
const MAT=['Cuaderno','Lápiz','Regla'];

/* 1 */
add({c:'M06-001',n:'La recta numérica humana',tema:'Números enteros',dif:1,
 obj:'Representar sumas y restas de números enteros caminando sobre una recta numérica: positivo hacia la derecha, negativo hacia la izquierda.',comp:[C1,C2,C3],
 evid:['Ubica enteros en la recta.','Interpreta el signo como sentido del movimiento.','Calcula sumas con enteros de distinto signo.'],
 teo:'Los <b>números enteros</b> incluyen los positivos, los negativos y el cero. En la recta numérica, los positivos están a la derecha del cero y los negativos a la izquierda. <b>Sumar un positivo</b> es caminar a la derecha; <b>sumar un negativo</b> es caminar a la izquierda. Restar es sumar el opuesto: <b>a − b = a + (−b)</b>.',
 mat:['Cinta o tiza para marcar la recta en el suelo','Tarjetas con números','Cuaderno'],
 cfg:{vis:'recta',vars:[rg('a','Número de salida (a)','',-10,10,1,3),rg('b','Pasos que caminas (b)','',-10,10,1,4)],
  outs:[{id:'r',n:'Posición final',d:0}],tabla:['a','b','r'],
  fx:v=>EX({r:v.a+v.b}),
  tareas:[{t:'valor',txt:'Sales en −4 y caminas 7 pasos a la derecha (b = 7). ¿En qué número terminas?',ans:3,tolA:0.01},{t:'valor',txt:'Sales en 5 y caminas 9 pasos a la izquierda (b = −9). ¿En qué número terminas?',ans:-4,tolA:0.01},{t:'meta',txt:'Sal de un número positivo y camina a la izquierda hasta terminar exactamente en −6.',check:(v,o)=>{const ok=o.r===-6&&v.a>0&&v.b<0;return{ok,msg:ok?'Muy bien: pasaste el cero hacia los negativos.':'Pon a > 0, b < 0 y que a + b dé −6.'}}}],
  retos:[R('El resultado de (−3) + (−5) es…',['−8','8','−2','2'],'Dos pasos a la izquierda seguidos.'),R('Restar 4 equivale a sumar…',['−4','4','0','1/4'],'a − b = a + (−b).'),R('(−6) + 6 =',['0','12','−12','6'],'Cada número es el opuesto del otro.')]},
 ana:['¿Qué ocurre cuando caminas más pasos a la izquierda que los que hay hasta el cero?','¿Cómo explicas con la recta que (−3) + 3 = 0?'],
 ev:[MC('Un número negativo está en la recta…',['A la izquierda del cero','A la derecha del cero','En el cero','Sobre el 1'],0,'Los negativos son menores que cero.'),MC('2 + (−5) =',['−3','3','−7','7'],0,'Desde 2 caminas 5 a la izquierda.'),MC('El opuesto de −7 es…',['7','−7','0','1/7'],0,'Está a la misma distancia del cero, al otro lado.')],
 conc:'Explica con tus palabras cómo se suman enteros usando la recta numérica.',lim:'Se usan enteros de −10 a 10 para que el dibujo quepa en pantalla.'});

/* 2 */
const MEZ={hielo:['Hielo solo',t=>0],sal1:['Hielo con poca sal',t=>-6*(1-Math.exp(-t/2))],sal2:['Hielo con mucha sal',t=>-18*(1-Math.exp(-t/2))],tib:['Agua tibia',t=>22+18*Math.exp(-t/5)],amb:['Agua del grifo',t=>20]};
add({c:'M06-002',n:'Termómetro de temperaturas extremas',tema:'Números enteros · temperatura',dif:1,
 obj:'Registrar y comparar temperaturas sobre y bajo cero en mezclas de hielo, sal y agua tibia, usando los números enteros.',comp:[C1,C2,C3],
 evid:['Lee temperaturas negativas.','Compara enteros.','Calcula diferencias de temperatura.'],
 teo:'La temperatura se mide en grados Celsius y puede ser <b>negativa</b> (bajo cero). Entre dos temperaturas, la <b>diferencia</b> es la mayor menos la menor. El hielo con <b>sal</b> baja de 0 °C porque la sal impide que el agua se congele a 0 °C; con más sal baja más. Entre −18 °C y 40 °C la diferencia es 40 − (−18) = 58 °C.',
 mat:['Termómetro','Hielo','Sal','Agua tibia','Vasos'],
 cfg:{vis:'term',vars:[sel('mez','Mezcla',[['hielo','Hielo solo'],['sal1','Hielo con poca sal'],['sal2','Hielo con mucha sal'],['tib','Agua tibia (40 °C al inicio)'],['amb','Agua del grifo (20 °C)']]),rg('t','Minutos transcurridos','min',0,10,1,0)],
  outs:[{id:'T',n:'Temperatura',u:'°C',d:1}],tabla:['mez','t','T'],
  fx:v=>EX({T:MEZ[v.mez][1](v.t),_n:MEZ[v.mez][0]},{T:0.1}),
  tareas:[{t:'valor',txt:'Hielo con mucha sal a los 10 minutos. ¿Qué temperatura marca?',ans:-17.9,tolA:0.3,u:'°C'},{t:'valor',txt:'Calcula la diferencia entre el agua tibia al inicio (minuto 0) y el hielo con mucha sal a los 10 min.',ans:57.9,tolA:0.5,u:'°C',pista:'mayor − menor'},{t:'meta',txt:'Consigue una mezcla con temperatura menor que −5 °C.',check:(v,o)=>{const ok=o.T<-5;return{ok,msg:ok?'Bajo cero: la sal hizo su trabajo.':'Usa hielo con sal y espera varios minutos.'}}}],
  retos:[R('¿Cuál temperatura es menor?',['−12 °C','−3 °C','0 °C','5 °C'],'Mientras más negativo, menor.'),R('Si pasas de −8 °C a 5 °C, la temperatura subió…',['13 °C','3 °C','−3 °C','−13 °C'],'5 − (−8) = 13.'),R('El hielo con más sal alcanza…',['Una temperatura más baja','Una temperatura más alta','La misma de siempre','El agua hierve'],'Más sal, menor punto de congelación.')]},
 ana:['¿Por qué se echa sal a las carreteras cuando hay hielo?','¿Qué significa que la temperatura sea negativa?'],
 ev:[MC('−10 °C comparado con −2 °C es…',['Menor','Mayor','Igual','No se puede comparar'],0,'−10 está más a la izquierda en la recta.'),MC('La diferencia entre 20 °C y −5 °C es…',['25 °C','15 °C','−25 °C','−15 °C'],0,'20 − (−5) = 25.'),MC('El agua pura se congela a…',['0 °C','10 °C','−10 °C','100 °C'],0,'Punto de congelación del agua.')],
 conc:'Explica cómo comparaste las temperaturas y cómo calculaste la diferencia.',lim:'Modelo de enfriamiento simplificado; las cifras son aproximadas.'});

/* 3 */
add({c:'M06-003',n:'Fracciones con regletas de Cuisenaire',tema:'Fracciones',dif:2,
 obj:'Construir con regletas fracciones equivalentes y realizar sumas y restas de fracciones con distinto denominador.',comp:[C1,C2,C3],
 evid:['Representa fracciones con regletas.','Suma y resta con distinto denominador.','Simplifica resultados.'],
 teo:'Una <b>fracción</b> a/b indica que una unidad se divide en b partes iguales y se toman a. Para sumar o restar con distinto denominador se buscan <b>fracciones equivalentes</b> con un denominador común: <b>a/b ± c/d = (a·d ± c·b) / (b·d)</b>, y luego se <b>simplifica</b> dividiendo por el máximo común divisor. Ejemplo: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.',
 mat:['Regletas de colores','Papel','Lápiz'],
 cfg:{vis:'regletas',vars:[rg('n1','Numerador de la 1.ª fracción','',1,6,1,1),sel('d1','Denominador de la 1.ª',[[2,'2'],[3,'3'],[4,'4'],[6,'6']]),sel('op','Operación',[['+','Sumar'],['-','Restar']]),rg('n2','Numerador de la 2.ª fracción','',1,6,1,1),sel('d2','Denominador de la 2.ª',[[2,'2'],[3,'3'],[4,'4'],[6,'6']])],
  outs:[{id:'p',n:'Numerador del resultado',d:0},{id:'q',n:'Denominador del resultado',d:0},{id:'dec',n:'Resultado en decimal',d:3}],tabla:['n1','d1','op','n2','d2','p','q','dec'],
  fx:v=>{let p=v.n1*v.d2+(v.op==='+'?1:-1)*v.n2*v.d1,q=v.d1*v.d2;const k=gcd(p,q)||1;p/=k;q/=k;return EX({p,q,dec:p/q},{dec:0.001})},
  tareas:[{t:'valor',txt:'Calcula 1/2 + 1/3. Escribe el resultado en decimal (3 cifras).',ans:0.833,tolA:0.002},{t:'valor',txt:'Calcula 3/4 − 1/6. Escribe el resultado en decimal (3 cifras).',ans:0.583,tolA:0.002},{t:'meta',txt:'Encuentra dos fracciones DISTINTAS que sumen exactamente 1.',check:(v,o)=>{const ok=v.op==='+'&&o.p===o.q&&v.n1*v.d2!==v.n2*v.d1;return{ok,msg:ok?'¡Sí! Son fracciones complementarias.':'Prueba con 1/3 + 2/3 o 1/4 + 3/4.'}}}],
  retos:[R('1/2 es equivalente a…',['2/4','1/4','2/3','3/4'],'Se multiplican numerador y denominador por 2.'),R('1/4 + 1/4 =',['1/2','2/8','1/8','2/4 de 1/2'],'Dos cuartos = 2/4 = 1/2.'),R('Para sumar 1/3 + 1/6, el denominador común es…',['6','3','9','2'],'6 es múltiplo de 3 y de 6.')]},
 ana:['¿Por qué no se pueden sumar los denominadores?','¿Cómo ayuda una regleta a ver que dos fracciones son equivalentes?'],
 ev:[MC('2/6 simplificada es…',['1/3','1/2','2/3','3/6'],0,'Se divide entre 2.'),MC('1/2 + 1/4 =',['3/4','2/6','1/6','2/4 de 1/8'],0,'2/4 + 1/4 = 3/4.'),MC('¿Cuál fracción es mayor?',['3/4','2/3','1/2','1/3'],0,'0,75 es la mayor.')],
 conc:'Explica cómo sumas o restas fracciones con distinto denominador y cómo simplificas.',lim:'Denominadores 2, 3, 4 y 6; se muestran hasta dos unidades.'});

/* 4 */
add({c:'M06-004',n:'El mercado de los decimales',tema:'Números decimales',dif:2,
 obj:'Simular compras con precios decimales para sumar, multiplicar y calcular el cambio de un pago.',comp:[C1,C2,C3],
 evid:['Multiplica decimales por cantidades.','Suma decimales.','Calcula el cambio y toma decisiones con un presupuesto.'],
 teo:'Los <b>números decimales</b> representan partes de la unidad. Para calcular el valor de una compra: <b>valor = cantidad × precio</b> y el <b>total</b> es la suma de los valores. El <b>cambio</b> es lo que pagas menos el total. Hay que alinear las comas al sumar y restar. Precios del mercado (mil pesos por kilo): manzanas 4,8; queso 12,5; panela 3,6.',
 mat:['Dinero didáctico','Lista de precios','Calculadora (solo para verificar)'],
 cfg:{vis:'mercado',vars:[rg('k1','Kilos de manzanas','kg',0,3,0.5,1),rg('k2','Kilos de queso','kg',0,3,0.5,1),rg('k3','Kilos de panela','kg',0,3,0.5,1)],
  outs:[{id:'tot',n:'Total de la compra',u:'mil $',d:2},{id:'cam',n:'Cambio de un billete de 50 mil',u:'mil $',d:2}],tabla:['k1','k2','k3','tot','cam'],
  fx:v=>{const tot=Math.round((4.8*v.k1+12.5*v.k2+3.6*v.k3)*100)/100;return EX({tot,cam:Math.round((50-tot)*100)/100},{tot:E0,cam:E0})},
  tareas:[{t:'valor',txt:'Compra 2 kg de manzanas, 1,5 kg de queso y 0,5 kg de panela. ¿Cuál es el total (en miles de pesos)?',ans:30.15,tolA:0.01,u:'mil $'},{t:'valor',txt:'Con esa misma compra, ¿cuánto te devuelven de un billete de 50 mil?',ans:19.85,tolA:0.01,u:'mil $'},{t:'meta',txt:'Arma una compra cuyo total esté entre 35 y 40 mil pesos.',check:(v,o)=>{const ok=o.tot>=35&&o.tot<=40;return{ok,msg:ok?'Compra dentro del presupuesto.':'Total actual: '+fm(o.tot,2)+' mil. Ajusta los kilos.'}}}],
  retos:[R('2,5 × 4,8 =',['12','7,3','10','9,6'],'2 × 4,8 = 9,6 y 0,5 × 4,8 = 2,4.'),R('0,5 + 0,25 =',['0,75','0,30','0,525','0,3'],'Alinea las comas.'),R('Si pagas 50 y gastas 37,3, el cambio es…',['12,7','13,7','12,3','87,3'],'50 − 37,3.')]},
 ana:['¿Cómo decides qué comprar si tienes un presupuesto?','¿Por qué es importante alinear las comas?'],
 ev:[MC('3 kg a 4,8 mil por kilo cuestan…',['14,4 mil','12,8 mil','7,8 mil','15 mil'],0,'3 × 4,8.'),MC('0,6 + 0,4 =',['1','0,10','0,64','10'],0,'Seis décimas más cuatro décimas.'),MC('El cambio se calcula…',['Pagado − total','Total − pagado','Total × pagado','Total ÷ pagado'],0,'Lo que da menos lo que cuesta.')],
 conc:'Describe cómo calculaste el total y el cambio de tu compra.',lim:'Precios simulados; cantidades en múltiplos de 0,5 kg.'});

/* 5 */
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
add({c:'M06-005',n:'Criba de Eratóstenes gigante',tema:'Números primos',dif:1,
 obj:'Descubrir los números primos del 1 al 100 tachando los múltiplos de cada primo, paso a paso.',comp:[C1,C2,C3],
 evid:['Distingue primos y compuestos.','Aplica el método de la criba.','Cuenta los primos hasta 100.'],
 teo:'Un <b>número primo</b> solo tiene dos divisores: 1 y él mismo. El 1 no es primo. Eratóstenes ideó una <b>criba</b>: se toma el primer número sin tachar (2), se tachan sus múltiplos; luego el siguiente sin tachar (3), y así. Para llegar a 100 basta con usar los primos hasta 7, porque 11² = 121 ya supera 100. Hay <b>25 primos</b> menores que 100.',
 mat:['Tablero de 1 a 100','Lápices de colores'],
 cfg:{vis:'criba',vars:[sel('p','Primos ya usados para tachar',[[0,'Todavía ninguno'],[2,'Hasta el 2'],[3,'Hasta el 3'],[5,'Hasta el 5'],[7,'Hasta el 7']])],
  outs:[{id:'quedan',n:'Números que quedan sin tachar (sin contar el 1)',d:0},{id:'tach',n:'Números tachados',d:0}],tabla:['p','quedan','tach'],
  fx:v=>{const pr=[2,3,5,7].filter(q=>q<=v.p),tach=n=>pr.some(q=>q<n&&n%q===0);let c=0;for(let n=2;n<=100;n++)if(tach(n))c++;return Object.assign(EX({quedan:99-c,tach:c}),{_tach:tach,_prim:isP,_usados:pr.join(', ')})},
  tareas:[{t:'valor',txt:'Tacha los múltiplos del 2 (usa «Hasta el 2»). ¿Cuántos números quedan sin tachar, sin contar el 1?',ans:50,tolA:0.01},{t:'valor',txt:'Completa la criba hasta el 7. ¿Cuántos números primos hay entre 1 y 100?',ans:25,tolA:0.01},{t:'meta',txt:'Deja la criba completa (usa los primos hasta el 7).',check:(v,o)=>{const ok=v.p===7;return{ok,msg:ok?'Criba completa: los que quedan son primos.':'Elige «Hasta el 7».'}}}],
  retos:[R('¿Cuál es el único primo par?',['2','4','6','8'],'Todo otro par es múltiplo de 2.'),R('¿Cuál de estos NO es primo?',['51','47','53','59'],'51 = 3 × 17.'),R('¿Por qué no hace falta tachar múltiplos de 11 para llegar a 100?',['Los compuestos menores de 100 ya fueron tachados','11 no es primo','Porque 100 es par','Porque 11 es grande'],'Todo compuesto ≤ 100 tiene un factor primo ≤ 7.')]},
 ana:['¿Por qué después de tachar los múltiplos de 2, 3, 5 y 7 los que quedan son primos?','¿Qué patrón observas en la distribución de los primos?'],
 ev:[MC('Un número primo tiene…',['Exactamente dos divisores','Tres divisores','Un solo divisor','Infinitos divisores'],0,'El 1 y él mismo.'),MC('¿Cuántos primos hay menores que 100?',['25','20','30','50'],0,'Resultado de la criba.'),MC('El número 1 es…',['Ni primo ni compuesto','Primo','Compuesto','Par'],0,'Solo tiene un divisor.')],
 conc:'Explica cómo funciona la criba y cuántos primos encontraste.',lim:'Se usan los primos 2, 3, 5 y 7, suficientes hasta 100.'});

/* 6 */
const divs=n=>{const a=[];for(let i=1;i<=n;i++)if(n%i===0)a.push(i);return a.join(', ')};
add({c:'M06-006',n:'Cajas de divisibilidad, MCD y mcm',tema:'Divisibilidad · MCD y mcm',dif:2,
 obj:'Comprobar los criterios de divisibilidad (2, 3, 5, 10) y calcular el máximo común divisor y el mínimo común múltiplo de dos números.',comp:[C1,C2,C3],
 evid:['Aplica criterios de divisibilidad.','Halla el MCD y el mcm.','Resuelve problemas de agrupación.'],
 teo:'<b>Criterios</b>: un número es divisible por 2 si termina en cifra par; por 3 si la suma de sus cifras es múltiplo de 3; por 5 si termina en 0 o 5; por 10 si termina en 0. El <b>MCD</b> de dos números es el mayor divisor que tienen en común (sirve para repartir en grupos iguales). El <b>mcm</b> es el menor múltiplo común (sirve para sincronizar eventos). Además: <b>MCD × mcm = a × b</b>.',
 mat:['Semillas o fichas','Cajas o vasos','Cuaderno'],
 cfg:{vis:'cajas',vars:[rg('a','Número a','',10,120,5,60),rg('b','Número b','',6,72,6,48)],
  outs:[{id:'mcd',n:'MCD(a, b)',d:0},{id:'mcm',n:'mcm(a, b)',d:0},{id:'d2',n:'a divisible por 2 (1 = sí)',d:0},{id:'d3',n:'a divisible por 3 (1 = sí)',d:0},{id:'d5',n:'a divisible por 5 (1 = sí)',d:0}],tabla:['a','b','mcd','mcm'],
  fx:v=>{const m=gcd(v.a,v.b);return Object.assign(EX({mcd:m,mcm:v.a*v.b/m,d2:v.a%2===0?1:0,d3:v.a%3===0?1:0,d5:v.a%5===0?1:0,d10:v.a%10===0?1:0}),{_fa:divs(v.a),_fb:divs(v.b)})},
  tareas:[{t:'valor',txt:'Con a = 60 y b = 48, ¿cuál es el MCD?',ans:12,tolA:0.01},{t:'valor',txt:'Con a = 45 y b = 30, ¿cuál es el mcm?',ans:90,tolA:0.01},{t:'meta',txt:'Elige un número a divisible por 3 y por 5, pero NO por 2.',check:(v,o)=>{const ok=o.d3===1&&o.d5===1&&o.d2===0;return{ok,msg:ok?'Cumple los tres criterios (por ejemplo 15, 45, 75…).':'Debe terminar en 5 y tener suma de cifras múltiplo de 3.'}}}],
  retos:[R('¿Cuál número es divisible por 3?',['4 + 5 + 3 = 12 → 453','452','455','457'],'La suma de cifras debe ser múltiplo de 3.'),R('Si tienes 24 y 36 objetos y quieres grupos iguales lo más grandes posible, usas el…',['MCD','mcm','Producto','Suma'],'El mayor divisor común.'),R('Dos luces parpadean cada 4 y cada 6 segundos. Vuelven a coincidir a los…',['12 s','24 s','2 s','10 s'],'mcm(4, 6) = 12.')]},
 ana:['¿Cómo usas el MCD para repartir 60 y 48 objetos en cajas iguales?','¿Qué relación observas entre MCD, mcm y el producto a × b?'],
 ev:[MC('Un número es divisible por 5 si termina en…',['0 o 5','Cifra par','1','9'],0,'Criterio del 5.'),MC('MCD(12, 18) =',['6','36','3','2'],0,'6 es el mayor divisor de ambos.'),MC('mcm(6, 8) =',['24','48','2','14'],0,'El menor múltiplo común.')],
 conc:'Explica cómo hallas el MCD y el mcm y para qué sirven.',lim:'Números entre 10 y 120.'});

/* 7 */
const NAV=[[3,2],[-4,5],[-6,-3],[5,-5],[-2,-6]];
const cuad=(x,y)=>x>0&&y>0?1:x<0&&y>0?2:x<0&&y<0?3:x>0&&y<0?4:0;
add({c:'M06-007',n:'Exploradores del plano cartesiano (Batalla Naval)',tema:'Plano cartesiano',dif:2,
 obj:'Ubicar pares ordenados en los cuatro cuadrantes del plano cartesiano jugando a la Batalla Naval.',comp:[C1,C2,C3],
 evid:['Ubica (x, y) en el plano.','Identifica el cuadrante.','Usa coordenadas para comunicar posiciones.'],
 teo:'El <b>plano cartesiano</b> tiene dos rectas perpendiculares: el eje x (horizontal) y el eje y (vertical), que se cortan en el origen (0, 0). Un punto se describe con un <b>par ordenado (x, y)</b>: primero se avanza en x y luego en y. Los ejes forman cuatro <b>cuadrantes</b>: I (+, +), II (−, +), III (−, −), IV (+, −).',
 mat:['Cuadrícula grande','Marcadores','Tarjetas de coordenadas'],
 cfg:{vis:'cartesiano',vars:[rg('x','Coordenada x','',-8,8,1,0),rg('y','Coordenada y','',-8,8,1,0)],
  outs:[{id:'res',n:'Resultado del disparo (1 = tocado)',d:0},{id:'cuad',n:'Cuadrante (0 = sobre un eje)',d:0}],tabla:['x','y','res','cuad'],
  fx:v=>EX({res:NAV.some(b=>b[0]===v.x&&b[1]===v.y)?1:0,cuad:cuad(v.x,v.y)}),
  tareas:[{t:'valor',txt:'Ubica el punto (−4, 5). ¿En qué cuadrante está? (escribe 1, 2, 3 o 4)',ans:2,tolA:0.01},{t:'valor',txt:'Ubica el punto (−6, −3). ¿En qué cuadrante está?',ans:3,tolA:0.01},{t:'meta',txt:'Hunde un barco que esté en el cuadrante IV (x positivo, y negativo).',check:(v,o)=>{const ok=o.res===1&&o.cuad===4;return{ok,msg:ok?'¡Barco hundido en el cuadrante IV!':'Pista: busca con x entre 4 y 6, y entre −4 y −6.'}}}],
  retos:[R('En el par ordenado (3, −2), la coordenada y es…',['−2','3','1','−3'],'El segundo número es y.'),R('El punto (0, 0) se llama…',['Origen','Cuadrante','Abscisa','Eje'],'Cruce de los ejes.'),R('Un punto con x < 0 e y > 0 está en el cuadrante…',['II','I','III','IV'],'Izquierda y arriba.')]},
 ana:['¿Por qué importa el orden de las coordenadas?','¿Cómo usarías coordenadas para describir un lugar de tu colegio?'],
 ev:[MC('El punto (2, 5) está en el cuadrante…',['I','II','III','IV'],0,'Ambos positivos.'),MC('Las coordenadas del origen son…',['(0, 0)','(1, 1)','(0, 1)','(1, 0)'],0,'Cruce de los ejes.'),MC('Para ubicar (−3, 4) avanzas…',['3 a la izquierda y 4 arriba','3 a la derecha y 4 arriba','4 a la izquierda y 3 arriba','3 abajo y 4 a la izquierda'],0,'Signo − en x: izquierda; + en y: arriba.')],
 conc:'Explica cómo se ubica un punto en el plano y cómo reconoces el cuadrante.',lim:'Cuadrícula de −8 a 8; hay 5 barcos escondidos.'});

/* 8 */
const GEO={cuad:'Cuadrado',rect:'Rectángulo',tri:'Triángulo rectángulo',par:'Paralelogramo'};
add({c:'M06-008',n:'Construcción de polígonos con geoplano',tema:'Geometría · perímetro y área',dif:2,
 obj:'Construir polígonos en un geoplano para calcular su perímetro y su área.',comp:[C1,C2,C3],
 evid:['Calcula perímetros y áreas de figuras sencillas.','Relaciona fórmulas con la cuadrícula.','Argumenta por qué figuras distintas pueden tener igual área.'],
 teo:'El <b>perímetro</b> es la longitud del contorno y el <b>área</b> es la superficie que cubre. Cuadrado de lado a: P = 4a, A = a². Rectángulo: P = 2(a+b), A = a·b. Triángulo: A = base·altura/2. Paralelogramo: A = base·altura. En el geoplano, 1 unidad es la distancia entre dos clavos vecinos.',
 mat:['Geoplano','Bandas elásticas','Hoja cuadriculada'],
 cfg:{vis:'geoplano',vars:[sel('fig','Figura',[['cuad','Cuadrado'],['rect','Rectángulo'],['tri','Triángulo rectángulo'],['par','Paralelogramo']]),rg('a','Base o lado (a)','u',1,6,1,3),rg('b','Altura (b)','u',1,6,1,2)],
  outs:[{id:'per',n:'Perímetro',u:'u',d:2},{id:'area',n:'Área',u:'u²',d:2}],tabla:['fig','a','b','per','area'],
  fx:v=>{const a=v.a,b=v.fig==='cuad'?v.a:v.b;let pts,per,area;if(v.fig==='cuad'||v.fig==='rect'){pts=[[1,1],[1+a,1],[1+a,1+b],[1,1+b]];per=2*(a+b);area=a*b}else if(v.fig==='tri'){pts=[[1,1],[1+a,1],[1,1+b]];per=a+b+Math.hypot(a,b);area=a*b/2}else{pts=[[1,1],[1+a,1],[2+a,1+b],[2,1+b]];per=2*a+2*Math.hypot(1,b);area=a*b}return Object.assign(EX({per,area},{per:E0,area:E0}),{_pts:pts,_n:GEO[v.fig]})},
  tareas:[{t:'valor',txt:'Rectángulo con a = 3 y b = 5. ¿Cuál es su perímetro?',ans:16,tolA:0.01,u:'u'},{t:'valor',txt:'Triángulo rectángulo con a = 3 y b = 4. ¿Cuál es su área?',ans:6,tolA:0.01,u:'u²'},{t:'meta',txt:'Construye un cuadrado de área 16 u².',check:(v,o)=>{const ok=v.fig==='cuad'&&o.area===16;return{ok,msg:ok?'Lado 4: 4 × 4 = 16.':'¿Qué número multiplicado por sí mismo da 16?'}}}],
  retos:[R('Un rectángulo de 2 × 7 tiene área…',['14','9','18','28'],'A = a·b.'),R('Un cuadrado de lado 5 tiene perímetro…',['20','25','10','15'],'4 × 5.'),R('El área de un triángulo es…',['La mitad de base × altura','Base × altura','Base + altura','El doble de la base'],'Es la mitad de un rectángulo.')]},
 ana:['¿Pueden dos figuras tener el mismo perímetro y distinta área?','¿Por qué el paralelogramo y el rectángulo de igual base y altura tienen la misma área?'],
 ev:[MC('El perímetro mide…',['El contorno','La superficie','El volumen','El ángulo'],0,'Longitud alrededor.'),MC('Un rectángulo de 4 × 6 tiene perímetro…',['20','24','10','48'],0,'2(4+6).'),MC('Un triángulo de base 8 y altura 3 tiene área…',['12','24','11','6'],0,'8 × 3 / 2.')],
 conc:'Explica la diferencia entre perímetro y área y cómo los calculaste.',lim:'Figuras sobre un geoplano de 8 × 7 clavos.'});

/* 9 */
add({c:'M06-009',n:'Clasificación de ángulos con relojes',tema:'Geometría · ángulos',dif:1,
 obj:'Medir el ángulo que forman las manecillas de un reloj y clasificarlo como agudo, recto, obtuso o llano.',comp:[C1,C2,C3],
 evid:['Mide ángulos en grados.','Clasifica ángulos.','Relaciona hora y ángulo.'],
 teo:'Un <b>ángulo</b> mide la abertura entre dos rayos con el mismo origen. Se clasifica: <b>agudo</b> (menor de 90°), <b>recto</b> (90°), <b>obtuso</b> (entre 90° y 180°) y <b>llano</b> (180°). En el reloj, la manecilla de los minutos gira 6° por minuto y la de las horas 30° por hora (0,5° por minuto). A las 3:00 el ángulo es 90°.',
 mat:['Reloj de cartón con manecillas','Transportador'],
 cfg:{vis:'reloj',vars:[rg('h','Hora','',1,12,1,3),rg('m','Minutos','min',0,55,5,0)],
  outs:[{id:'ang',n:'Ángulo menor entre manecillas',u:'°',d:1},{id:'cls',n:'Tipo (1 agudo, 2 recto, 3 obtuso, 4 llano)',d:0}],tabla:['h','m','ang','cls'],
  fx:v=>{const d=Math.abs(30*v.h-5.5*v.m)%360,ang=Math.min(d,360-d),cls=ang===0?0:ang<90?1:ang===90?2:ang<180?3:4;return EX({ang,cls},{ang:0.1})},
  tareas:[{t:'valor',txt:'¿Qué ángulo forman las manecillas a las 3:00?',ans:90,tolA:0.1,u:'°'},{t:'valor',txt:'¿Qué ángulo forman las manecillas a las 2:30?',ans:105,tolA:0.1,u:'°'},{t:'meta',txt:'Encuentra una hora en que el ángulo sea obtuso y menor de 120°.',check:(v,o)=>{const ok=o.cls===3&&o.ang<120;return{ok,msg:ok?'Ángulo obtuso de '+fm(o.ang,1)+'°.':'Debe estar entre 90° y 120°.'}}}],
  retos:[R('Un ángulo de 90° es…',['Recto','Agudo','Obtuso','Llano'],'Forma una esquina.'),R('A las 6:00 el ángulo es…',['180° (llano)','90°','0°','120°'],'Las manecillas apuntan en sentidos opuestos.'),R('Un ángulo de 130° es…',['Obtuso','Agudo','Recto','Llano'],'Entre 90° y 180°.')]},
 ana:['¿Por qué a las 2:30 el ángulo no es 90°, aunque la manecilla larga esté en el 6?','¿En qué horas exactas las manecillas forman un ángulo recto?'],
 ev:[MC('Un ángulo agudo mide…',['Menos de 90°','Más de 90°','Exactamente 180°','360°'],0,'Menor que un recto.'),MC('La manecilla de los minutos avanza por minuto…',['6°','30°','12°','1°'],0,'360° / 60.'),MC('Un ángulo llano mide…',['180°','90°','360°','45°'],0,'Media vuelta.')],
 conc:'Explica cómo clasificas un ángulo y cómo se relaciona con la hora.',lim:'Minutos de 5 en 5; se muestra el ángulo menor entre las manecillas.'});

/* 10 */
const REG=n=>Array.from({length:n},(_,k)=>{const a=rad90(k,n);return[Math.cos(a),Math.sin(a)]});
function rad90(k,n){return(90+360*k/n)*Math.PI/180}
const SIM={tri:{n:'Triángulo equilátero',pts:REG(3),ej:[90,150,30]},cua:{n:'Cuadrado',pts:[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]],ej:[0,90,45,135]},rec:{n:'Rectángulo',pts:[[-1,-.6],[1,-.6],[1,.6],[-1,.6]],ej:[0,90]},rom:{n:'Rombo',pts:[[0,1],[.7,0],[0,-1],[-.7,0]],ej:[90,0]},pen:{n:'Pentágono regular',pts:REG(5),ej:[90,126,162,18,54]},hex:{n:'Hexágono regular',pts:REG(6),ej:[90,150,30,0,60,120]},par:{n:'Paralelogramo',pts:[[-1,-.5],[.4,-.5],[1,.5],[-.4,.5]],ej:[]},tra:{n:'Trapecio isósceles',pts:[[-1,-.5],[1,-.5],[.55,.5],[-.55,.5]],ej:[90]}};
add({c:'M06-010',n:'Cazadores de simetría',tema:'Geometría · simetría',dif:1,
 obj:'Identificar los ejes de simetría de distintas figuras planas doblando papel o usando un espejo.',comp:[C1,C2,C3],
 evid:['Reconoce ejes de simetría.','Cuenta los ejes de polígonos regulares.','Distingue figuras simétricas y asimétricas.'],
 teo:'Una figura tiene <b>simetría axial</b> si existe una recta, el <b>eje de simetría</b>, que la divide en dos mitades que coinciden al doblar (o que son reflejo una de la otra en un espejo). Un polígono regular de n lados tiene <b>n ejes</b>. El rectángulo y el rombo tienen 2; el trapecio isósceles, 1; el paralelogramo (no rectángulo) no tiene ejes.',
 mat:['Espejo pequeño','Papel para doblar','Tijeras'],
 cfg:{vis:'poligono',vars:[sel('fig','Figura',Object.keys(SIM).map(k=>[k,SIM[k].n])),sel('ver','Ejes de simetría',[['no','Ocultos'],['si','Mostrar']])],
  outs:[{id:'ejes',n:'Número de ejes de simetría',d:0}],tabla:['fig','ejes'],
  fx:v=>Object.assign(EX({ejes:SIM[v.fig].ej.length}),{_pts:SIM[v.fig].pts,_ejes:v.ver==='si'?SIM[v.fig].ej:[],_n:SIM[v.fig].n,_extra:'Líneas rojas = ejes'}),
  tareas:[{t:'valor',txt:'¿Cuántos ejes de simetría tiene el cuadrado?',ans:4,tolA:0.01},{t:'valor',txt:'¿Cuántos ejes de simetría tiene el hexágono regular?',ans:6,tolA:0.01},{t:'meta',txt:'Encuentra una figura con exactamente 2 ejes de simetría.',check:(v,o)=>{const ok=o.ejes===2;return{ok,msg:ok?'Dos ejes: rectángulo o rombo.':'Prueba con las figuras alargadas.'}}}],
  retos:[R('Un triángulo equilátero tiene…',['3 ejes','1 eje','2 ejes','Ningún eje'],'Un eje por cada vértice.'),R('El paralelogramo común tiene…',['Ningún eje de simetría','2 ejes','4 ejes','1 eje'],'No coincide al doblar.'),R('La letra A (mayúscula) tiene…',['Un eje vertical','Ningún eje','Dos ejes','Cuatro ejes'],'Se refleja de izquierda a derecha.')]},
 ana:['¿Qué relación hay entre los lados de un polígono regular y su número de ejes?','Busca en tu casa o colegio tres objetos simétricos y describe sus ejes.'],
 ev:[MC('Un eje de simetría…',['Divide la figura en dos mitades que coinciden','Es un lado de la figura','Es la diagonal siempre','Mide el área'],0,'Al doblar coinciden.'),MC('El pentágono regular tiene…',['5 ejes','1 eje','10 ejes','2 ejes'],0,'n ejes para n lados.'),MC('El rectángulo tiene…',['2 ejes','4 ejes','1 eje','Ninguno'],0,'Vertical y horizontal.')],
 conc:'Explica cómo encuentras los ejes de simetría de una figura.',lim:'Se muestran ejes de simetría axial; no se trata la simetría rotacional.'});

/* 11 */
const OBJ={tapa:['Tapa de frasco',7.2],mon:['Moneda',2.4],cd:['CD',12],plato:['Plato',24],bici:['Llanta de bicicleta',66]};
add({c:'M06-011',n:'El misterio del número Pi',tema:'Geometría · circunferencia',dif:2,
 obj:'Medir el contorno y el diámetro de objetos circulares con hilo para descubrir que su cociente es siempre cercano a 3,14.',comp:[C1,C2,C3],
 evid:['Mide la circunferencia y el diámetro.','Calcula el cociente C/d.','Interpreta π como constante.'],
 teo:'La <b>circunferencia</b> (longitud del contorno) y el <b>diámetro</b> de cualquier círculo guardan siempre la misma razón: <b>C ÷ d = π ≈ 3,14</b>. Por eso <b>C = π·d</b> = 2π·r. Un círculo es la región que encierra la circunferencia. El hilo cabe en el contorno poco más de 3 veces el diámetro: «tres diámetros y un poquito».',
 mat:['Objetos circulares','Hilo','Regla o cinta métrica'],
 cfg:{vis:'hilo',vars:[sel('obj','Objeto',Object.keys(OBJ).map(k=>[k,OBJ[k][0]]))],
  outs:[{id:'d',n:'Diámetro',u:'cm',d:1,res:0.1,sd:0.05},{id:'C',n:'Contorno (circunferencia)',u:'cm',d:1,res:0.1,sd:0.2}],tabla:['obj','d','C'],
  fx:v=>{const d=OBJ[v.obj][1];return{d,C:Math.PI*d,q:Math.PI,_n:OBJ[v.obj][0]}},
  graf:{x:'d',y:'C',nx:'d (cm)',ny:'C (cm)',origen:true,u:''},
  tareas:[{t:'valor',txt:'Mide varios objetos. La pendiente de la gráfica de C contra d es el cociente C ÷ d. ¿Cuánto vale (aprox.)?',ans:3.14,tol:0.03},{t:'valor',txt:'Un plato tiene diámetro 24 cm. ¿Cuánto mide su contorno?',ans:75.4,tolA:1,u:'cm'},{t:'valor',txt:'Con la llanta de bicicleta, calcula C ÷ d con tus medidas.',ans:3.14,tol:0.03}],
  retos:[R('El cociente C ÷ d es…',['Siempre igual a π','Distinto en cada círculo','Igual a 2','Igual al radio'],'Es una constante.'),R('Si el diámetro es 10 cm, el contorno es aproximadamente…',['31,4 cm','10 cm','20 cm','62,8 cm'],'C = π·d.'),R('El diámetro es…',['El doble del radio','La mitad del radio','Igual a π','El área'],'d = 2r.')]},
 ana:['¿Por qué, aunque los objetos tengan tamaños tan distintos, el cociente es casi el mismo?','¿Qué errores de medición tiene el método del hilo?'],
 ev:[MC('π vale aproximadamente…',['3,14','1,41','2,71','9,8'],0,'Constante de la circunferencia.'),MC('C = …',['π·d','π·d²','d/π','2d'],0,'Contorno.'),MC('Si el radio es 5 cm, la circunferencia mide aprox.…',['31,4 cm','15,7 cm','78,5 cm','10 cm'],0,'2π·5.')],
 conc:'Explica cómo descubriste el valor de π con tus medidas.',lim:'Medidas con pequeño error aleatorio, como con un hilo real.'});

/* 12 */
add({c:'M06-012',n:'Taller de tangram',tema:'Geometría · área',dif:2,
 obj:'Usar las siete piezas del tangram para comprender que el área se conserva al descomponer y recomponer figuras.',comp:[C1,C2,C3],
 evid:['Calcula el área de las piezas.','Descompone figuras.','Comprueba la conservación del área.'],
 teo:'El <b>tangram</b> tiene 7 piezas: 2 triángulos grandes, 1 mediano, 2 pequeños, 1 cuadrado y 1 romboide. Si el triángulo pequeño mide <b>1 unidad de área</b>, entonces: mediano = 2, cuadrado = 2, romboide = 2 y cada grande = 4. Las 7 piezas suman <b>16 u²</b>. Con ellas se arman figuras muy distintas que tienen <b>la misma área</b> (se conserva).',
 mat:['Tangram de cartulina','Tijeras','Regla'],
 cfg:{vis:'tangram',vars:[rg('g','Triángulos grandes','',0,2,1,0),rg('m','Triángulo mediano','',0,1,1,0),rg('p','Triángulos pequeños','',0,2,1,0),rg('c','Cuadrado','',0,1,1,0),rg('r','Romboide','',0,1,1,0)],
  outs:[{id:'area',n:'Área de las piezas elegidas',u:'u²',d:0}],tabla:['g','m','p','c','r','area'],
  fx:v=>EX({area:4*v.g+2*v.m+v.p+2*v.c+2*v.r}),
  tareas:[{t:'valor',txt:'Elige los 2 triángulos grandes. ¿Qué área tienen en total?',ans:8,tolA:0.01,u:'u²'},{t:'valor',txt:'Elige las 7 piezas. ¿Cuál es el área total?',ans:16,tolA:0.01,u:'u²'},{t:'meta',txt:'Forma un área de exactamente 10 u² usando 5 piezas.',check:(v,o)=>{const ok=o.area===10&&v.g+v.m+v.p+v.c+v.r===5;return{ok,msg:ok?'Área 10 con 5 piezas.':'Piezas: '+(v.g+v.m+v.p+v.c+v.r)+', área: '+o.area+'.'}}}],
  retos:[R('El área del triángulo grande es…',['4 veces la del pequeño','2 veces la del pequeño','Igual a la del pequeño','8 veces la del pequeño'],'Cuatro triángulos pequeños lo cubren.'),R('Si reordenas las piezas para armar otra silueta, el área…',['Se conserva','Aumenta','Disminuye','Se duplica'],'Son las mismas piezas.'),R('El cuadrado equivale a…',['2 triángulos pequeños','1 triángulo pequeño','4 triángulos pequeños','3 triángulos pequeños'],'Su área es 2.')]},
 ana:['¿Cómo demuestras que dos siluetas distintas tienen igual área?','¿Puede una figura con el mismo área tener distinto perímetro?'],
 ev:[MC('Las 7 piezas del tangram suman…',['16 u²','7 u²','8 u²','32 u²'],0,'4+4+2+1+1+2+2.'),MC('El triángulo mediano equivale a…',['2 pequeños','1 pequeño','4 pequeños','3 pequeños'],0,'Área 2.'),MC('Conservar el área significa que…',['No cambia al reacomodar','Siempre crece','Se reduce a la mitad','Depende del color'],0,'Las piezas son las mismas.')],
 conc:'Explica qué aprendiste sobre el área al armar figuras con el tangram.',lim:'Se trabaja con el área de las piezas; las siluetas se arman físicamente.'});

/* 13 */
const ING={har:['Harina de trigo',120,'#fde68a'],azu:['Azúcar',200,'#fff7ed'],lec:['Leche',247,'#e0f2fe'],ace:['Aceite',221,'#fef08a']};
add({c:'M06-013',n:'Conversión de unidades en la cocina',tema:'Medición · unidades',dif:1,
 obj:'Convertir entre tazas, gramos, mililitros y cucharadas al preparar una receta.',comp:[C1,C2,C3],
 evid:['Convierte unidades de masa y capacidad.','Usa factores de conversión.','Resuelve problemas de recetas.'],
 teo:'Para <b>convertir</b> unidades se multiplica por un factor de conversión. Una taza = 240 mL ≈ 16 cucharadas (1 cucharada = 15 mL). La masa de una taza depende del ingrediente: harina ≈ 120 g, azúcar ≈ 200 g, leche ≈ 247 g, aceite ≈ 221 g. 1 kg = 1000 g y 1 L = 1000 mL.',
 mat:['Taza medidora','Balanza de cocina','Cucharas'],
 cfg:{vis:'taza',vars:[sel('ing','Ingrediente',Object.keys(ING).map(k=>[k,ING[k][0]])),rg('t','Cantidad','tazas',0.25,4,0.25,1)],
  outs:[{id:'g',n:'Masa',u:'g',d:0},{id:'ml',n:'Volumen',u:'mL',d:0},{id:'cuch',n:'Cucharadas',d:1}],tabla:['ing','t','g','ml','cuch'],
  fx:v=>Object.assign(EX({g:ING[v.ing][1]*v.t,ml:240*v.t,cuch:16*v.t},{cuch:0.1}),{_c:ING[v.ing][2],_n:ING[v.ing][0]}),
  tareas:[{t:'valor',txt:'¿Cuántos gramos son 2 tazas de harina?',ans:240,tolA:0.5,u:'g'},{t:'valor',txt:'¿Cuántos mililitros son 1,5 tazas de leche?',ans:360,tolA:0.5,u:'mL'},{t:'valor',txt:'Una receta pide 300 g de azúcar. ¿Cuántas tazas necesitas?',ans:1.5,tolA:0.01,u:'tazas'}],
  retos:[R('1 litro equivale a…',['1000 mL','100 mL','10 mL','10000 mL'],'Kilo, hecto… 1 L = 1000 mL.'),R('2 tazas de 240 mL son…',['480 mL','240 mL','120 mL','960 mL'],'2 × 240.'),R('¿Por qué una taza de harina y una de azúcar no pesan igual?',['Tienen distinta densidad','Son de distinto color','La taza cambia','No es verdad'],'Cada ingrediente ocupa el espacio de forma distinta.')]},
 ana:['¿Qué ventaja tiene pesar en gramos en vez de medir en tazas?','¿Cómo duplicarías una receta?'],
 ev:[MC('1 kg son…',['1000 g','100 g','10 g','10000 g'],0,'Factor 1000.'),MC('Una cucharada son aproximadamente…',['15 mL','150 mL','1,5 mL','1500 mL'],0,'Tres cucharaditas.'),MC('Para convertir tazas a mL multiplicas por…',['240','24','2,4','1000'],0,'1 taza = 240 mL.')],
 conc:'Explica cómo conviertes unidades en una receta.',lim:'Equivalencias aproximadas de cocina.'});

/* 14 */
const CEN={e10:['Edad 10 años',4,'e'],e11:['Edad 11 años',12,'e'],e12:['Edad 12 años',9,'e'],e13:['Edad 13 años',5,'e'],pp:['Perro',12,'p'],pg:['Gato',8,'p'],pf:['Pez',3,'p'],pn:['Ninguna',5,'p'],po:['Otra',2,'p']};
add({c:'M06-014',n:'Censo escolar en el aula',tema:'Estadística · tablas de frecuencia',dif:1,
 obj:'Organizar los datos de un censo de 30 estudiantes (edad y mascota) en tablas de frecuencia.',comp:[C1,C2,C3],
 evid:['Calcula frecuencias absolutas y relativas.','Identifica la moda.','Lee tablas y gráficos de barras.'],
 teo:'La <b>frecuencia absoluta (f)</b> es el número de veces que aparece un dato. La <b>frecuencia relativa</b> es f ÷ N (se expresa en %). La <b>moda</b> es el dato con mayor frecuencia. Una <b>tabla de frecuencia</b> organiza los datos y el <b>gráfico de barras</b> los muestra. En este curso hay N = 30 estudiantes.',
 mat:['Encuesta','Tabla de conteo','Papel cuadriculado'],
 cfg:{vis:'freq',vars:[sel('cat','Categoría',Object.keys(CEN).map(k=>[k,CEN[k][0]]))],
  outs:[{id:'f',n:'Frecuencia absoluta (f)',d:0},{id:'fr',n:'Frecuencia relativa',u:'%',d:1}],tabla:['cat','f','fr'],
  fx:v=>{const f=CEN[v.cat][1],grp=CEN[v.cat][2];return Object.assign(EX({f,fr:f/30*100,N:30},{fr:0.1}),{_cats:Object.keys(CEN).filter(k=>CEN[k][2]===grp).map(k=>({id:k,n:CEN[k][0].replace('Edad ','').replace(' años',' años'),f:CEN[k][1]}))})},
  tareas:[{t:'valor',txt:'¿Cuántos estudiantes tienen 11 años?',ans:12,tolA:0.01},{t:'valor',txt:'¿Qué porcentaje de estudiantes tiene perro?',ans:40,tolA:0.1,u:'%'},{t:'meta',txt:'Selecciona la categoría que es la moda de la edad.',check:(v,o)=>{const ok=v.cat==='e11';return{ok,msg:ok?'La moda es 11 años (12 estudiantes).':'Compara las frecuencias de las cuatro edades.'}}}],
  retos:[R('La moda es…',['El dato que más se repite','El promedio','El dato menor','La suma'],'Mayor frecuencia.'),R('Si 6 de 30 estudiantes tienen gato, la frecuencia relativa es…',['20 %','6 %','30 %','60 %'],'6 ÷ 30 = 0,2.'),R('La suma de todas las frecuencias absolutas es…',['N (el total)','100','1','0'],'Cuenta todos los datos.')]},
 ana:['¿Qué dato te sorprendió más en el censo?','¿Cómo cambiaría la tabla si se encuestara otro curso?'],
 ev:[MC('La frecuencia absoluta es…',['El número de veces que se repite un dato','La suma de datos','El dato mayor','El promedio'],0,'Conteo.'),MC('Si f = 9 y N = 30, la frecuencia relativa es…',['30 %','9 %','3 %','90 %'],0,'9/30.'),MC('Un gráfico de barras sirve para…',['Comparar frecuencias','Medir ángulos','Calcular áreas','Contar divisores'],0,'Cada barra es una categoría.')],
 conc:'Explica cómo organizaste los datos y cuál fue la moda en cada variable.',lim:'Datos simulados de un curso de 30 estudiantes.'});

/* 15 */
add({c:'M06-015',n:'Gráficos de barras con bloques',tema:'Estadística · gráficos de barras',dif:1,
 obj:'Construir un diagrama de barras con bloques apilables y leer total, diferencia y promedio.',comp:[C1,C2,C3],
 evid:['Construye gráficos de barras.','Calcula total y promedio.','Compara categorías.'],
 teo:'En un <b>diagrama de barras</b> cada categoría tiene una barra cuya altura indica la frecuencia (aquí, el número de bloques). El <b>total</b> es la suma de las alturas, la <b>diferencia</b> entre la barra mayor y la menor se llama <b>rango</b> y el <b>promedio</b> es el total dividido entre el número de barras.',
 mat:['Bloques apilables (tipo Lego)','Cinta de papel para el eje'],
 cfg:{vis:'bloques',vars:[rg('a','Columna A','bloques',0,10,1,3),rg('b','Columna B','bloques',0,10,1,5),rg('c','Columna C','bloques',0,10,1,2),rg('d','Columna D','bloques',0,10,1,4)],
  outs:[{id:'tot',n:'Total de bloques',d:0},{id:'dif',n:'Diferencia entre la mayor y la menor',d:0},{id:'media',n:'Promedio por columna',d:2}],tabla:['a','b','c','d','tot','dif','media'],
  fx:v=>{const x=[v.a,v.b,v.c,v.d],t=x.reduce((s,y)=>s+y,0);return EX({tot:t,dif:Math.max(...x)-Math.min(...x),media:t/4},{media:E0})},
  tareas:[{t:'valor',txt:'Construye A = 6, B = 2, C = 8, D = 4. ¿Cuántos bloques hay en total?',ans:20,tolA:0.01},{t:'valor',txt:'Con A = 3, B = 7, C = 5, D = 2, ¿cuál es el promedio de bloques por columna?',ans:4.25,tolA:0.01},{t:'meta',txt:'Construye el gráfico A = 3, B = 7, C = 5, D = 2.',check:(v,o)=>{const ok=v.a===3&&v.b===7&&v.c===5&&v.d===2;return{ok,msg:ok?'Gráfico construido: la barra más alta es B.':'Ajusta cada columna al dato indicado.'}}}],
  retos:[R('La barra más alta indica…',['La categoría con mayor frecuencia','La menor frecuencia','El promedio','El total'],'Mayor número de datos.'),R('Si hay columnas de 2, 4, 6 y 8 bloques, el total es…',['20','10','8','24'],'2+4+6+8.'),R('El promedio de 2, 4, 6 y 8 es…',['5','4','6','20'],'20 ÷ 4.')]},
 ana:['¿Qué ventajas tiene un gráfico frente a una lista de números?','¿Qué pasaría con el promedio si agregas una columna muy alta?'],
 ev:[MC('El total de un gráfico de barras es…',['La suma de las alturas','La barra mayor','El promedio','La barra menor'],0,'Suma de frecuencias.'),MC('Columnas de 3, 5 y 4: el promedio es…',['4','12','5','3'],0,'12 ÷ 3.'),MC('Para comparar categorías se usa…',['Un diagrama de barras','Un transportador','Una balanza','Un reloj'],0,'Cada barra es una categoría.')],
 conc:'Explica cómo construiste el gráfico y qué conclusiones sacaste.',lim:'Hasta 10 bloques por columna y 4 columnas.'});

/* 16 */
const RUL={rojo:['Rojo',6,'#ef4444'],azul:['Azul',3,'#3b82f6'],verde:['Verde',2,'#22c55e'],amar:['Amarillo',1,'#facc15']};
add({c:'M06-016',n:'La ruleta de la probabilidad',tema:'Probabilidad',dif:2,
 obj:'Experimentar con una ruleta para clasificar sucesos como seguros, posibles o imposibles y comparar la frecuencia experimental con la probabilidad teórica.',comp:[C1,C2,C3],
 evid:['Clasifica sucesos.','Calcula probabilidades simples.','Reconoce que la frecuencia se acerca a la probabilidad con muchos giros.'],
 teo:'Un suceso es <b>seguro</b> si siempre ocurre (probabilidad 100 %), <b>imposible</b> si nunca ocurre (0 %) y <b>posible</b> si a veces ocurre. La <b>probabilidad teórica</b> es <b>casos favorables ÷ casos posibles</b>. La ruleta tiene 12 sectores iguales: 6 rojos, 3 azules, 2 verdes y 1 amarillo. Con <b>muchos giros</b>, la frecuencia relativa se acerca a la probabilidad (ley de los grandes números).',
 mat:['Ruleta casera','Dados','Tabla de conteo'],
 cfg:{vis:'ruleta',vars:[sel('color','Suceso: sale…',[['rojo','Rojo'],['azul','Azul'],['verde','Verde'],['amar','Amarillo'],['negro','Negro'],['alguno','Cualquier color']]),sel('n','Número de giros',[[10,'10'],[100,'100'],[1000,'1000'],[10000,'10 000']])],
  outs:[{id:'p',n:'Probabilidad teórica',u:'%',d:1},{id:'fr',n:'Frecuencia experimental',u:'%',d:1}],tabla:['color','n','p','fr'],
  fx:v=>{const k=v.color==='alguno'?12:v.color==='negro'?0:RUL[v.color][1],p=k/12,sd=Math.sqrt(p*(1-p)/v.n)*100;return{p:p*100,fr:p*100,_res:{p:0.1,fr:0.1},_sd:{p:0,fr:sd},_seg:Object.keys(RUL).map(k=>({id:k,n:RUL[k][1],c:RUL[k][2]})),_sn:v.color==='alguno'?'Cualquier color':v.color==='negro'?'Negro':RUL[v.color][0],_tipo:k===0?'imposible':k===12?'seguro':'posible'}},
  tareas:[{t:'valor',txt:'¿Cuál es la probabilidad teórica (en %) de que salga verde?',ans:16.7,tolA:0.2,u:'%'},{t:'valor',txt:'Con rojo y 10 000 giros, ¿qué frecuencia experimental obtienes (en %)? Mide varias veces.',ans:50,tolA:2,u:'%'},{t:'meta',txt:'Elige un suceso IMPOSIBLE.',check:(v,o)=>{const ok=o.p===0;return{ok,msg:ok?'Imposible: no hay sectores negros.':'¿Qué color no está en la ruleta?'}}}],
  retos:[R('Un suceso con probabilidad 100 % es…',['Seguro','Imposible','Poco probable','Dudoso'],'Siempre ocurre.'),R('Con pocos giros, la frecuencia experimental…',['Puede variar mucho','Siempre es exacta','Es cero','Es 100 %'],'Hay mucho azar.'),R('Si 3 de 12 sectores son azules, P(azul) =',['25 %','3 %','12 %','75 %'],'3/12 = 0,25.')]},
 ana:['¿Por qué al aumentar los giros los resultados se parecen más a la probabilidad teórica?','Da un ejemplo de suceso seguro y uno imposible de tu vida diaria.'],
 ev:[MC('Un suceso imposible tiene probabilidad…',['0','1/2','1','100 %'],0,'Nunca ocurre.'),MC('Al lanzar un dado, P(sacar 7) es…',['0','1/6','1/2','1'],0,'No hay cara con 7.'),MC('P = casos favorables ÷ …',['Casos posibles','Casos imposibles','Giros por minuto','El color'],0,'Definición clásica.')],
 conc:'Explica la diferencia entre probabilidad teórica y frecuencia experimental.',lim:'Resultados simulados con azar real; pueden cambiar en cada medición.'});

/* 17 */
const TES={3:'Triángulo equilátero',4:'Cuadrado',5:'Pentágono regular',6:'Hexágono regular',8:'Octágono regular',12:'Dodecágono regular'};
add({c:'M06-017',n:'Mosaicos y teselados',tema:'Geometría · teselaciones',dif:3,
 obj:'Descubrir qué polígonos regulares cubren el plano sin dejar huecos y por qué, usando el ángulo interior.',comp:[C1,C2,C3],
 evid:['Calcula ángulos interiores.','Explica cuándo un polígono tesela.','Diseña mosaicos con traslaciones y rotaciones.'],
 teo:'Una <b>teselación</b> cubre el plano con figuras iguales sin huecos ni superposiciones. El <b>ángulo interior</b> de un polígono regular de n lados es <b>(n − 2)·180° / n</b>. Para que tesele, alrededor de un vértice deben caber figuras completas: <b>360° ÷ ángulo</b> debe ser un número entero. Solo teselan solos el triángulo equilátero (6), el cuadrado (4) y el hexágono regular (3). Los mosaicos se construyen con <b>traslaciones</b> (deslizar) y <b>rotaciones</b> (girar).',
 mat:['Cartulina','Plantillas de polígonos','Tijeras','Colores'],
 cfg:{vis:'tesela',vars:[sel('fig','Polígono regular',Object.keys(TES).map(k=>[+k,TES[k]]))],
  outs:[{id:'ang',n:'Ángulo interior',u:'°',d:1},{id:'alr',n:'Cuántos caben alrededor de un vértice',d:2},{id:'tes',n:'¿Tesela solo? (1 = sí)',d:0}],tabla:['fig','ang','alr','tes'],
  fx:v=>{const ang=(v.fig-2)*180/v.fig,alr=360/ang,tes=Math.abs(alr-Math.round(alr))<1e-9?1:0;return Object.assign(EX({ang,alr,tes},{ang:0.1,alr:0.01}),{n:v.fig,_n:TES[v.fig]})},
  tareas:[{t:'valor',txt:'¿Cuánto mide el ángulo interior del hexágono regular?',ans:120,tolA:0.1,u:'°'},{t:'valor',txt:'¿Cuántos triángulos equilátero caben alrededor de un vértice?',ans:6,tolA:0.01},{t:'meta',txt:'Encuentra un polígono regular que NO cubra el plano solo, sin huecos.',check:(v,o)=>{const ok=o.tes===0;return{ok,msg:ok?'Deja huecos: 360° no es múltiplo de su ángulo.':'Prueba con pentágono, octágono o dodecágono.'}}}],
  retos:[R('El ángulo interior de un cuadrado es…',['90°','60°','120°','45°'],'Es un ángulo recto.'),R('¿Cuál NO tesela por sí solo?',['Pentágono regular','Triángulo equilátero','Cuadrado','Hexágono regular'],'360° ÷ 108° no es entero.'),R('Para cubrir sin huecos, la suma de los ángulos alrededor de un vértice debe ser…',['360°','180°','90°','720°'],'Una vuelta completa.')]},
 ana:['¿Por qué las abejas usan hexágonos en sus panales?','Diseña un mosaico y explica qué movimientos (traslación, rotación) usaste.'],
 ev:[MC('El ángulo interior del triángulo equilátero es…',['60°','90°','120°','30°'],0,'180° ÷ 3.'),MC('El hexágono regular tesela porque 360° ÷ 120° =',['3','2,5','3,3','4'],0,'Es un número entero.'),MC('Una rotación es…',['Girar una figura','Deslizarla','Reflejarla','Estirarla'],0,'Movimiento de giro.')],
 conc:'Explica qué condición cumple un polígono regular para teselar.',lim:'Solo polígonos regulares con el mismo polígono repetido.'});

return L})();
