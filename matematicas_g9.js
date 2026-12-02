/* AULA360 — Catálogo de Matemáticas · NOVENO (laboratorios 52–68 del inventario): sistemas de ecuaciones, función cuadrática, exponencial y logarítmica, semejanza, progresiones y probabilidad. */
window.MAT_G9=(function(){
const L=[];
const fm=(v,d)=>(+v).toFixed(d).replace('.',',');
const C1='Razonamiento y argumentación',C2='Comunicación, representación y modelación',C3='Planteamiento y resolución de problemas';
const PV='Por verificar con los DBA oficiales del MEN (no se inventan códigos).',EST='Por verificar con los Estándares Básicos de Competencias del MEN.';
const MC=(q,o,ok,fb)=>({q,o,ok,fb});
const add=o=>{o.g=9;o.dba=PV;o.est=EST;o.area='Matemáticas';o.mot='banco';o.no=+o.c.slice(-3)+51;
 if(!o.proc){const k=(o.cfg.tareas||[]).length;o.proc=[{t:'Cambia los controles y observa el dibujo.',a:'cambia',n:3}];if(!o.cfg.sinMedir)o.proc.push({t:'Mide y registra al menos 5 datos en la tabla.',a:'mide',n:5});if(k)o.proc.push({t:'Completa las tareas (comprueba cada una).',a:'tarea_ok',n:k});o.proc.push({t:'Resuelve los retos.',a:'todo_ok'})}
 L.push(o)};
const sel=(id,n,opts,v)=>({id,n,tipo:'sel',opts,v});
const rg=(id,n,u,min,max,step,v)=>({id,n,u,min,max,step,v});
const R=(q,o,why)=>({q,o,ok:0,why});
const EX=(o,d)=>{o._res={};o._sd={};Object.keys(o).forEach(k=>{if(k[0]!=='_'&&typeof o[k]==='number'){o._res[k]=(d&&d[k])||1;o._sd[k]=0}});return o};
const FIBO=n=>{let a=1,b=1;for(let i=2;i<n;i++){const t=a+b;a=b;b=t}return n<1?0:b};

/* 52 */
add({c:'M09-001',n:'Intersección de caminos',tema:'Sistemas de ecuaciones 2×2 · método gráfico',dif:2,
 obj:'Resolver gráficamente un sistema de dos ecuaciones lineales como el punto donde se cruzan dos caminos (rectas).',comp:[C1,C2,C3],
 evid:['Representa cada ecuación como una recta.','Lee la solución como el punto de cruce.','Distingue sistemas con una solución, sin solución o con infinitas soluciones.'],
 teo:'Un <b>sistema 2×2</b> son dos ecuaciones con dos incógnitas, por ejemplo y = x + 2 y y = −x + 4. Cada ecuación es una <b>recta</b>. La <b>solución</b> es el punto (x; y) donde las rectas se cruzan, porque cumple las dos ecuaciones a la vez. Si las rectas son <b>paralelas</b> (misma pendiente, distinto corte) no hay solución; si son la <b>misma recta</b>, hay infinitas soluciones.',
 mat:['Papel cuadriculado','Regla y lápices de dos colores','Calculadora (para comprobar)'],
 cfg:{vis:'sist2',alto:260,vars:[rg('m1','Pendiente del camino 1','',-3,3,1,1),rg('b1','Corte del camino 1 (y cuando x = 0)','',-6,6,1,2),rg('m2','Pendiente del camino 2','',-3,3,1,-1),rg('b2','Corte del camino 2 (y cuando x = 0)','',-6,6,1,4)],
  outs:[{id:'xi',n:'x del cruce',d:2},{id:'yi',n:'y del cruce',d:2},{id:'tipo',n:'Tipo (1 = un cruce, 2 = misma recta, 3 = paralelas)',d:0}],tabla:['m1','b1','m2','b2','xi','yi'],
  fx:v=>{let tipo,xi=0,yi=0;if(v.m1===v.m2){tipo=v.b1===v.b2?2:3}else{tipo=1;xi=(v.b2-v.b1)/(v.m1-v.m2);yi=v.m1*xi+v.b1}return EX({xi,yi,tipo},{xi:0.01,yi:0.01})},
  tareas:[{t:'valor',txt:'Pon y = x + 1 (pendiente 1, corte 1) y y = −x + 5 (pendiente −1, corte 5). ¿Cuánto vale x en el cruce?',ans:2,tolA:0.01},{t:'valor',txt:'Pon y = 2x − 1 y y = −x + 5. ¿Cuánto vale y en el cruce?',ans:3,tolA:0.01},{t:'meta',txt:'Arma dos caminos que se crucen exactamente en el punto (1; 3).',check:(v,o)=>{const ok=o.tipo===1&&Math.abs(o.xi-1)<0.01&&Math.abs(o.yi-3)<0.01;return{ok,msg:ok?'Muy bien: ese punto cumple las dos ecuaciones.':'Pista: y = x + 2 y y = −x + 4 se cruzan en (1; 3).'}}}],
  retos:[R('Dos rectas con la misma pendiente y distinto corte...',['no se cruzan: el sistema no tiene solución','se cruzan en un punto','son la misma recta','se cruzan en dos puntos'],'Son paralelas: nunca se encuentran.'),R('La solución de un sistema 2×2 es...',['el punto donde se cruzan las dos rectas','el corte con el eje y','la pendiente mayor','el origen (0; 0)'],'Es el único punto que cumple las dos ecuaciones.'),R('y = 2x + 1 y y = 2x + 5 tienen...',['ninguna solución','una solución','dos soluciones','infinitas soluciones'],'Misma pendiente 2 y distinto corte: paralelas.')]},
 ana:['¿Cómo compruebas que el punto de cruce cumple las dos ecuaciones?','¿Qué pasa con la solución si cambias solo el corte de un camino?'],
 ev:[MC('Para y = x + 2 y y = −x + 4 el cruce es...',['(1; 3)','(2; 4)','(0; 2)','(3; 1)'],0,'1 + 2 = 3 y −1 + 4 = 3.'),MC('Rectas que coinciden en todos sus puntos dan...',['infinitas soluciones','ninguna solución','una solución','dos soluciones'],0,'Cada punto de la recta es solución.'),MC('Si las pendientes son distintas, las rectas...',['se cruzan en un único punto','son paralelas','no existen','coinciden'],0,'Con pendientes distintas siempre hay un único cruce.')],
 conc:'Explica por qué la solución de un sistema es el punto de cruce de las rectas.',lim:'Pendientes y cortes enteros; el cruce puede quedar fuera del dibujo (se avisa).'});

/* 53 */
add({c:'M09-002',n:'El problema de las mezclas',tema:'Sistemas lineales · concentraciones',dif:2,
 obj:'Plantear un sistema de dos ecuaciones para mezclar dos líquidos de distinta concentración y obtener la concentración deseada.',comp:[C1,C2,C3],
 evid:['Plantea x + y = V.','Plantea la ecuación de la sustancia pura.','Calcula cuántos ml se necesitan de cada líquido.'],
 teo:'Si mezclas <b>x</b> ml de una solución al c₁ % con <b>y</b> ml de otra al c₂ %, para obtener V ml al c %, se cumplen dos ecuaciones: <b>x + y = V</b> (el volumen total) y <b>c₁·x + c₂·y = c·V</b> (la cantidad de sustancia). Resolviendo: x = V·(c − c₂) ÷ (c₁ − c₂) y y = V − x. La mezcla solo es posible si c queda <b>entre</b> c₂ y c₁.',
 mat:['Dos vasos con agua y colorante (uno fuerte y otro suave)','Jeringa o cuchara medidora','Calculadora'],
 cfg:{vis:'mezcla',alto:260,vars:[rg('c1','Concentración de A','%',40,100,5,80),rg('c2','Concentración de B','%',0,30,5,10),rg('c','Concentración deseada','%',10,90,5,40),rg('V','Volumen total','ml',100,500,50,200)],
  outs:[{id:'v1',n:'ml de A',d:1},{id:'v2',n:'ml de B',d:1},{id:'valid',n:'¿Es posible? (1 = sí, 0 = no)',d:0}],tabla:['c1','c2','c','V','v1','v2'],
  fx:v=>{const valid=(v.c>v.c2&&v.c<v.c1)?1:0;const v1=valid?v.V*(v.c-v.c2)/(v.c1-v.c2):0;return EX({v1,v2:valid?v.V-v1:0,valid},{v1:0.1,v2:0.1})},
  tareas:[{t:'valor',txt:'A = 80 %, B = 20 %, quieres 100 ml al 50 %. ¿Cuántos ml de A necesitas?',ans:50,tolA:0.2},{t:'valor',txt:'A = 100 %, B = 0 %, quieres 400 ml al 25 %. ¿Cuántos ml de A necesitas?',ans:100,tolA:0.2},{t:'meta',txt:'Arma una mezcla posible de 300 ml que necesite exactamente 120 ml de A.',check:(v,o)=>{const ok=o.valid===1&&v.V===300&&Math.abs(o.v1-120)<0.05;return{ok,msg:ok?'Muy bien: planteaste bien las dos ecuaciones.':'Pista: con A = 100 %, B = 0 % y c = 40 % salen 120 ml de A.'}}}],
  retos:[R('Mezclas 100 ml al 80 % con 100 ml al 20 %. La mezcla queda al...',['50 %','100 %','60 %','40 %'],'Mismos volúmenes: es el promedio, 50 %.'),R('Se puede lograr 90 % mezclando soluciones de 40 % y 80 %?',['No: 90 % queda fuera del intervalo','Sí, con más de la de 80 %','Sí, mezclando mitad y mitad','Depende del volumen'],'La mezcla siempre queda entre las dos concentraciones.'),R('La ecuación x + y = V dice que...',['los volúmenes suman el total','las concentraciones suman 100','x es mayor que y','y es el doble de x'],'Es la ecuación del volumen total.')]},
 ana:['¿Por qué la concentración final nunca puede ser mayor que la de A?','Si c queda más cerca de c₁, ¿se necesita más de A o más de B?'],
 ev:[MC('x + y = 200 y 0,8x + 0,2y = 100. ¿Cuánto vale x?',['100','50','150','200'],0,'x = 100 e y = 100.'),MC('Si mezclas 20 % y 60 %, la mezcla puede ser...',['35 %','10 %','75 %','65 %'],0,'Debe quedar entre 20 y 60.'),MC('La segunda ecuación del sistema expresa...',['la cantidad de sustancia pura','el volumen total','la temperatura','la densidad'],0,'c₁x + c₂y = cV.')],
 conc:'Explica cómo plantear las dos ecuaciones de una mezcla y por qué la concentración debe quedar entre las dos.',lim:'Concentraciones en pasos de 5 %; volúmenes de 100 a 500 ml.'});

/* 54 */
add({c:'M09-003',n:'Lanzamiento parabólico con cámara lenta',tema:'Función cuadrática · trayectoria',dif:3,
 obj:'Relacionar los puntos de una trayectoria con una ecuación cuadrática y estudiar alcance, altura máxima y tiempo de vuelo.',comp:[C1,C2,C3],
 evid:['Reconoce la trayectoria como una parábola.','Calcula alcance y altura máxima.','Relaciona el ángulo con el alcance.'],
 teo:'Un objeto lanzado con rapidez v₀ y ángulo θ describe una <b>parábola</b>. Sus componentes son vₓ = v₀·cos θ y v_y = v₀·sen θ. Con g = 9,8 m/s² (sin roce): <b>tiempo de vuelo</b> T = 2v_y ÷ g, <b>alcance</b> R = vₓ·T y <b>altura máxima</b> = v_y² ÷ 2g. La ecuación de la trayectoria es y = −(g ÷ 2vₓ²)·x² + (tan θ)·x, una <b>función cuadrática</b> con a negativo.',
 mat:['Video en cámara lenta de un balón (celular)','Regla o cinta métrica','Calculadora'],
 cfg:{vis:'parab',alto:260,vars:[rg('v0','Rapidez inicial','m/s',5,30,1,15),rg('ang','Ángulo de lanzamiento','°',15,75,5,45)],
  outs:[{id:'T',n:'Tiempo de vuelo (s)',d:2},{id:'R',n:'Alcance (m)',d:2},{id:'hm',n:'Altura máxima (m)',d:2}],tabla:['v0','ang','T','R','hm'],
  fx:v=>{const t=v.ang*Math.PI/180,vx=v.v0*Math.cos(t),vy=v.v0*Math.sin(t),T=2*vy/9.8;return EX({T,R:vx*T,hm:vy*vy/19.6,a:-4.9/(vx*vx),b:Math.tan(t)},{T:0.01,R:0.01,hm:0.01,a:0.0001,b:0.001})},
  tareas:[{t:'valor',txt:'Lanza a 20 m/s con 30°. ¿Cuál es el alcance en metros?',ans:35.35,tolA:0.2},{t:'valor',txt:'Con 20 m/s y 30°, ¿cuál es la altura máxima en metros?',ans:5.1,tolA:0.1},{t:'meta',txt:'Consigue un alcance mayor que 40 m.',check:(v,o)=>{const ok=o.R>40;return{ok,msg:ok?'Muy bien: más rapidez o un ángulo cercano a 45° dan más alcance.':'Prueba con más rapidez y un ángulo cercano a 45°.'}}}],
  retos:[R('Sin roce, el ángulo que da mayor alcance es...',['45°','15°','75°','90°'],'Con 45° el alcance es máximo.'),R('La trayectoria del balón tiene forma de...',['parábola','recta','círculo','espiral'],'Es una función cuadrática.'),R('Los ángulos 30° y 60° (misma rapidez) dan...',['el mismo alcance','alcance 0','mayor alcance con 30°','mayor alcance con 60°'],'Son ángulos complementarios: mismo alcance.')]},
 ana:['¿Por qué el balón sube y baja formando una parábola?','¿Qué ángulo da más altura y cuál más alcance?'],
 ev:[MC('El coeficiente a de la parábola del lanzamiento es...',['negativo','positivo','cero','infinito'],0,'La parábola abre hacia abajo.'),MC('Al duplicar la rapidez, el alcance se...',['cuadruplica','duplica','mantiene','reduce'],0,'R depende de v₀².'),MC('El punto más alto de la trayectoria es el...',['vértice','corte con x','origen','foco'],0,'El vértice es el máximo.')],
 conc:'Explica cómo cambian el alcance y la altura máxima cuando cambias el ángulo y la rapidez.',lim:'Modelo ideal: sin roce del aire y lanzamiento desde el suelo.'});

/* 55 */
add({c:'M09-004',n:'Antena parabólica casera',tema:'Parábola · foco',dif:3,
 obj:'Relacionar la forma de una parábola y la posición de su foco con el diseño de una antena.',comp:[C1,C2,C3],
 evid:['Usa y = x² ÷ 4p.','Calcula la profundidad de una antena.','Explica por qué los rayos llegan al foco.'],
 teo:'Una <b>parábola</b> con vértice en el origen y foco a p cm del vértice tiene ecuación <b>y = x² ÷ (4p)</b>. Los rayos que llegan <b>paralelos al eje</b> rebotan en la parábola y pasan todos por el <b>foco</b>. Por eso una antena parabólica coloca el receptor en el foco. La <b>profundidad</b> d de un plato de ancho W es d = (W ÷ 2)² ÷ 4p.',
 mat:['Un wok o cuenco hondo','Papel aluminio','Linterna o rayo de sol y cartulina'],
 cfg:{vis:'antena',alto:260,vars:[rg('p','Distancia al foco p','cm',5,30,1,12),rg('W','Ancho del plato','cm',40,100,10,60)],
  outs:[{id:'d',n:'Profundidad (cm)',d:2},{id:'a',n:'Coeficiente a = 1 ÷ 4p',d:4}],tabla:['p','W','d','a'],
  fx:v=>EX({d:(v.W/2)*(v.W/2)/(4*v.p),a:1/(4*v.p)},{d:0.01,a:0.0001}),
  tareas:[{t:'valor',txt:'Con p = 12 cm y ancho 60 cm, ¿cuál es la profundidad en cm?',ans:18.75,tolA:0.05},{t:'valor',txt:'Con p = 20 cm y ancho 80 cm, ¿cuál es la profundidad en cm?',ans:20,tolA:0.05},{t:'meta',txt:'Arma una antena cuyo foco quede DENTRO del plato (p menor que la profundidad).',check:(v,o)=>{const ok=v.p<o.d;return{ok,msg:ok?'Muy bien: es un plato hondo.':'Pista: un foco corto con plato ancho, por ejemplo p = 5 y ancho 100.'}}}],
  retos:[R('Los rayos paralelos al eje, al rebotar en la parábola, pasan por...',['el foco','el vértice','el borde','el centro del plato'],'Esa es la propiedad reflectora.'),R('Si p aumenta (foco más lejos), el plato es...',['más plano','más hondo','igual','cerrado'],'a = 1 ÷ 4p disminuye.'),R('La ecuación de la parábola con foco p es...',['y = x² ÷ 4p','y = 4px','y = x + p','y = p ÷ x'],'Es la forma estándar.')]},
 ana:['¿Por qué el receptor se coloca en el foco y no en el centro?','¿Qué pasa con la profundidad si el plato se hace más ancho?'],
 ev:[MC('Con p = 5, la ecuación es...',['y = x² ÷ 20','y = x² ÷ 5','y = 5x²','y = x ÷ 20'],0,'4p = 20.'),MC('Un plato más ancho con el mismo p es...',['más hondo','más plano','igual','imposible'],0,'d crece con W².'),MC('El foco está sobre...',['el eje de simetría','el borde','la base','el suelo'],0,'Está en el eje, a p del vértice.')],
 conc:'Explica por qué una antena parabólica concentra la señal en un solo punto.',lim:'Modelo plano (corte transversal) de la antena.'});

/* 56 */
add({c:'M09-005',n:'Exploración de parámetros cuadráticos',tema:'f(x) = ax² + bx + c',dif:3,
 obj:'Explorar cómo a, b y c cambian la parábola: apertura, vértice, eje de simetría y cortes con el eje x.',comp:[C1,C2,C3],
 evid:['Relaciona el signo de a con la apertura.','Calcula el vértice.','Usa el discriminante para contar raíces.'],
 teo:'La gráfica de <b>f(x) = ax² + bx + c</b> es una parábola. Si <b>a &gt; 0</b> abre hacia arriba; si <b>a &lt; 0</b>, hacia abajo. El <b>vértice</b> está en x = −b ÷ 2a. El <b>discriminante</b> Δ = b² − 4ac dice cuántos cortes tiene con el eje x: Δ &gt; 0 dos, Δ = 0 uno y Δ &lt; 0 ninguno. El parámetro c es el corte con el eje y.',
 mat:['Papel cuadriculado','Regla','Calculadora'],
 cfg:{vis:'cuad',alto:260,vars:[rg('k','Tamaño de a (sin signo)','',0.5,3,0.5,1),sel('sg','Signo de a',[['positivo','Positivo (abre hacia arriba)'],['negativo','Negativo (abre hacia abajo)']],'positivo'),rg('b','Parámetro b','',-6,6,1,-4),rg('c','Parámetro c','',-6,6,1,3)],
  outs:[{id:'xv',n:'x del vértice',d:2},{id:'yv',n:'y del vértice',d:2},{id:'disc',n:'Discriminante',d:2},{id:'nraiz',n:'Cortes con el eje x',d:0}],tabla:['k','sg','b','c','xv','yv','disc'],
  fx:v=>{const A=(v.sg==='negativo'?-1:1)*v.k,xv=-v.b/(2*A),disc=v.b*v.b-4*A*v.c;return EX({A,xv,yv:A*xv*xv+v.b*xv+v.c,disc,nraiz:disc>0?2:disc===0?1:0},{A:0.1,xv:0.01,yv:0.01,disc:0.01})},
  tareas:[{t:'valor',txt:'Con a = 1 (positivo), b = −4 y c = 3, ¿cuánto vale x en el vértice?',ans:2,tolA:0.01},{t:'valor',txt:'Con a = 1, b = −4 y c = 3, ¿cuánto vale y en el vértice?',ans:-1,tolA:0.01},{t:'meta',txt:'Arma una parábola que NO corte el eje x.',check:(v,o)=>{const ok=o.nraiz===0;return{ok,msg:ok?'Muy bien: el discriminante es negativo.':'Pista: con a positivo, sube c hasta que Δ sea negativo.'}}}],
  retos:[R('Si a es negativo, la parábola...',['abre hacia abajo','abre hacia arriba','es una recta','abre a la derecha'],'El signo de a decide la apertura.'),R('Si Δ = 0, la parábola...',['toca el eje x en un punto','corta el eje x en dos puntos','no toca el eje x','es una recta'],'Tiene una raíz doble.'),R('El vértice de x² − 6x + 5 está en x =',['3','−3','6','5'],'−b ÷ 2a = 6 ÷ 2 = 3.')]},
 ana:['¿Qué cambia en la parábola cuando solo cambias c?','¿Cómo usas el discriminante sin graficar?'],
 ev:[MC('El eje de simetría pasa por...',['el vértice','el origen','el corte con y','la raíz menor'],0,'Es la recta x = −b ÷ 2a.'),MC('Δ = b² − 4ac &lt; 0 significa...',['ninguna raíz real','dos raíces','una raíz','infinitas raíces'],0,'No corta el eje x.'),MC('c es el corte con el eje...',['y','x','z','ninguno'],0,'f(0) = c.')],
 conc:'Explica qué hace cada parámetro a, b y c en la gráfica de una función cuadrática.',lim:'a entre 0,5 y 3 en pasos de 0,5, con signo elegido; b y c enteros de −6 a 6.'});

/* 57 */
add({c:'M09-006',n:'Crecimiento bacteriano con lentejas',tema:'Función exponencial',dif:2,
 obj:'Comparar el crecimiento exponencial (multiplicar por turno) con el lineal (sumar lo mismo por turno).',comp:[C1,C2,C3],
 evid:['Calcula N = N₀·rⁿ.','Compara con un crecimiento lineal.','Explica por qué el exponencial se dispara.'],
 teo:'En un <b>crecimiento exponencial</b> la cantidad se multiplica por el mismo factor r en cada turno: <b>N = N₀ · rⁿ</b>. Con lentejas: empiezas con N₀ y en cada turno cada lenteja «se duplica» (r = 2). En un <b>crecimiento lineal</b> se suma siempre lo mismo. Al principio parecen parecidos, pero el exponencial termina muchísimo más arriba.',
 mat:['Lentejas o fríjoles (unas 200)','Un vaso','Hoja para anotar los turnos'],
 cfg:{vis:'expo',alto:260,vars:[rg('N0','Cantidad inicial N₀','',1,5,1,1),rg('r','Factor por turno r','',2,4,1,2),rg('n','Turnos','',1,8,1,5)],
  outs:[{id:'N',n:'Exponencial N',d:0},{id:'lin',n:'Lineal (suma N₀·(r − 1) cada turno)',d:0}],tabla:['N0','r','n','N','lin'],
  fx:v=>EX({r:v.r,N:v.N0*Math.pow(v.r,v.n),lin:v.N0*(1+v.n*(v.r-1))}),
  tareas:[{t:'valor',txt:'Con N₀ = 1, r = 2 y 6 turnos, ¿cuántas lentejas hay?',ans:64,tolA:0.01},{t:'valor',txt:'Con N₀ = 3, r = 2 y 5 turnos, ¿cuántas lentejas hay?',ans:96,tolA:0.01},{t:'meta',txt:'Consigue más de 1000 lentejas.',check:(v,o)=>{const ok=o.N>1000;return{ok,msg:ok?'Muy bien: así crecen las poblaciones de bacterias.':'Sube los turnos o el factor r.'}}}],
  retos:[R('Si N₀ = 1 y r = 2, en 10 turnos hay...',['1024','20','100','512'],'2¹⁰ = 1024.'),R('En el crecimiento exponencial, cada turno la cantidad...',['se multiplica por r','se suma r','se resta r','no cambia'],'Es multiplicativo.'),R('Con el tiempo, el exponencial frente al lineal queda...',['muy por encima','igual','por debajo','a la par'],'Crece cada vez más rápido.')]},
 ana:['¿Por qué cuesta tanto controlar una bacteria si no se actúa a tiempo?','¿En qué turno el exponencial supera por primera vez al lineal?'],
 ev:[MC('N = 5 · 2³ vale...',['40','30','15','125'],0,'5 · 8.'),MC('El factor r en N = N₀·rⁿ es...',['lo que multiplica cada turno','el número de turnos','la cantidad inicial','el total'],0,'r es el factor de crecimiento.'),MC('Cuál crece más rápido a largo plazo?',['exponencial','lineal','constante','ninguna'],0,'El exponencial supera a cualquier lineal.')],
 conc:'Explica la diferencia entre sumar lo mismo cada turno y multiplicar por lo mismo cada turno.',lim:'Modelo ideal: sin muertes ni límite de espacio; hasta 8 turnos.'});

/* 58 */
add({c:'M09-007',n:'Escala de pH y terremotos',tema:'Logaritmos · escalas logarítmicas',dif:3,
 obj:'Entender que una escala logarítmica comprime números enormes: cada unidad equivale a multiplicar por 10.',comp:[C1,C2,C3],
 evid:['Interpreta log₁₀(10ⁿ) = n.','Calcula cuántas veces mayor es una cantidad que otra.','Explica por qué se usan escalas logarítmicas.'],
 teo:'El <b>logaritmo</b> en base 10 responde: «¿a qué exponente elevo 10?». Así, log 1000 = 3 porque 10³ = 1000. En la <b>escala de pH</b> y en la <b>escala de Richter</b>, cada unidad más equivale a una cantidad <b>10 veces mayor</b> (de concentración de H⁺ o de amplitud de la onda). Si dos valores difieren en d unidades, uno es <b>10ᵈ veces</b> mayor que el otro.',
 mat:['Papel y regla','Tiras de papel para marcar la escala','Calculadora'],
 cfg:{vis:'logsc',alto:260,vars:[sel('modo','Situación',[['ph','pH (acidez)'],['sismo','Terremoto (Richter)']],'sismo'),rg('a','Exponente de A (A = 10ᵃ)','',0,9,1,7),rg('b','Exponente de B (B = 10ᵇ)','',0,9,1,5)],
  outs:[{id:'dif',n:'Diferencia en la escala',d:0},{id:'ratio',n:'Veces mayor',d:0}],tabla:['modo','a','b','dif','ratio'],
  fx:v=>{const dif=Math.abs(v.a-v.b);return EX({dif,ratio:Math.pow(10,dif)})},
  tareas:[{t:'valor',txt:'Pon a = 7 y b = 4. ¿Cuántas veces mayor es A que B?',ans:1000,tolA:0.01},{t:'valor',txt:'Pon a = 2 y b = 8. ¿Cuántas veces mayor es una que otra?',ans:1000000,tolA:0.01},{t:'meta',txt:'Consigue que una cantidad sea exactamente 100 veces la otra.',check:(v,o)=>{const ok=o.ratio===100;return{ok,msg:ok?'Muy bien: 2 unidades de diferencia = 10² = 100 veces.':'Pista: la diferencia debe ser de 2 unidades.'}}}],
  retos:[R('Un sismo de magnitud 7 libera una amplitud ___ veces la de uno de magnitud 5.',['100','2','10','1000'],'Dos unidades = 10² = 100.'),R('log₁₀(1000) =',['3','10','100','1000'],'10³ = 1000.'),R('Se usan escalas logarítmicas porque...',['comprimen números muy grandes','hacen los números más grandes','son más caras','no usan números'],'Permiten leer cantidades enormes en una escala corta.')]},
 ana:['¿Por qué un pH de 3 es mucho más ácido que uno de 5?','¿Qué ventaja tiene graficar con escala logarítmica?'],
 ev:[MC('log₁₀(100) =',['2','10','100','20'],0,'10² = 100.'),MC('Una diferencia de 3 unidades equivale a...',['1000 veces','30 veces','3 veces','300 veces'],0,'10³.'),MC('La escala de Richter es...',['logarítmica','lineal','cuadrática','constante'],0,'Cada unidad multiplica por 10.')],
 conc:'Explica por qué cada unidad de una escala logarítmica vale diez veces más que la anterior.',lim:'Exponentes de 0 a 9; base 10.'});

/* 59 */
add({c:'M09-008',n:'Teorema de Tales con sombras',tema:'Semejanza · proporcionalidad',dif:2,
 obj:'Medir la altura de un árbol o edificio comparando su sombra con la de un palo, usando triángulos semejantes.',comp:[C1,C2,C3],
 evid:['Reconoce triángulos semejantes en las sombras.','Plantea una proporción.','Calcula una altura inaccesible.'],
 teo:'A la misma hora, los rayos del sol son paralelos, y el objeto con su sombra forma un triángulo <b>semejante</b> al del palo con su sombra. Por el <b>teorema de Tales</b>: <b>H ÷ sombra = palo ÷ sombra del palo</b>. Despejando: <b>H = palo × sombra ÷ sombra del palo</b>.',
 mat:['Un palo o regla larga','Cinta métrica','Un día soleado'],
 cfg:{vis:'tales',alto:260,vars:[rg('hr','Altura del palo','cm',100,200,10,150),rg('sr','Sombra del palo','cm',50,300,10,100),rg('S','Sombra del árbol','cm',300,2000,50,800)],
  outs:[{id:'Hm',n:'Altura del árbol (m)',d:2},{id:'k',n:'Razón sombra árbol ÷ sombra palo',d:2}],tabla:['hr','sr','S','Hm','k'],
  fx:v=>{const H=v.hr*v.S/v.sr;return EX({H,Hm:H/100,k:v.S/v.sr},{H:0.01,Hm:0.01,k:0.01})},
  tareas:[{t:'valor',txt:'Palo 150 cm con sombra 100 cm; sombra del árbol 800 cm. ¿Cuántos metros mide el árbol?',ans:12,tolA:0.02},{t:'valor',txt:'Palo 100 cm con sombra 50 cm; sombra del edificio 500 cm. ¿Cuántos metros mide?',ans:10,tolA:0.02},{t:'meta',txt:'Consigue un árbol entre 20 y 25 m.',check:(v,o)=>{const ok=o.Hm>=20&&o.Hm<=25;return{ok,msg:ok?'Muy bien: la proporción da esa altura.':'Prueba con una sombra de árbol más larga o una del palo más corta.'}}}],
  retos:[R('Los triángulos del palo y del árbol son semejantes porque...',['los rayos del sol son paralelos y tienen los mismos ángulos','miden lo mismo','el árbol es más grande','el palo es recto'],'Mismos ángulos: semejantes.'),R('Si la sombra del árbol es el doble de larga que la de otro igual de alto...',['es otra hora del día','el árbol creció','el palo cambió','es imposible'],'La sombra cambia con la altura del sol.'),R('H = palo × sombra árbol ÷ sombra palo. Si todo se duplica...',['H queda igual: depende solo de la razón','H se duplica','H se cuadruplica','H se reduce'],'La razón entre sombras no cambia.')]},
 ana:['¿Por qué hay que medir las sombras a la misma hora?','¿Qué error aparece si el suelo está inclinado?'],
 ev:[MC('El teorema de Tales trata de...',['segmentos proporcionales','ángulos rectos','áreas de círculos','raíces'],0,'Paralelas que cortan lados dan proporciones.'),MC('Palo 2 m, sombra 1 m. Edificio con sombra 10 m mide...',['20 m','10 m','12 m','5 m'],0,'2 × 10 ÷ 1.'),MC('Triángulos semejantes tienen...',['ángulos iguales y lados proporcionales','lados iguales','áreas iguales','el mismo perímetro'],0,'Esa es la definición.')],
 conc:'Explica cómo calculas una altura inaccesible usando sombras y proporciones.',lim:'Modelo con suelo plano y rayos paralelos.'});

/* 60 */
add({c:'M09-009',n:'Pantógrafo casero',tema:'Semejanza · razón de ampliación',dif:2,
 obj:'Ampliar una figura manteniendo su forma y comprobar que las longitudes se multiplican por k y las áreas por k².',comp:[C1,C2,C3],
 evid:['Usa la razón de semejanza k.','Calcula lados ampliados.','Relaciona áreas con k².'],
 teo:'Un <b>pantógrafo</b> amplía dibujos con una <b>razón k</b>: cada longitud se multiplica por k, pero los ángulos no cambian (figuras <b>semejantes</b>). El <b>área</b> se multiplica por <b>k²</b>: si k = 3, el área es 9 veces mayor. Ejemplo: un cuadrado de lado 4 cm con k = 3 pasa a lado 12 cm y de 16 cm² a 144 cm².',
 mat:['Tiras de cartón o regla de madera','Chinches o tornillos','Papel, lápiz y cinta'],
 cfg:{vis:'panto',alto:260,vars:[rg('L','Lado original','cm',2,8,1,4),rg('k','Razón de ampliación k','',1,4,0.5,2)],
  outs:[{id:'lk',n:'Lado de la copia (cm)',d:1},{id:'Ak',n:'Área de la copia (cm²)',d:2},{id:'razA',n:'Área copia ÷ área original',d:2}],tabla:['L','k','lk','Ak','razA'],
  fx:v=>EX({lk:v.L*v.k,Ao:v.L*v.L,Ak:v.L*v.k*v.L*v.k,razA:v.k*v.k},{lk:0.1,Ak:0.01,razA:0.01}),
  tareas:[{t:'valor',txt:'Con lado 4 cm y k = 3, ¿cuánto mide el lado de la copia (cm)?',ans:12,tolA:0.05},{t:'valor',txt:'Con lado 3 cm y k = 2, ¿cuál es el área de la copia (cm²)?',ans:36,tolA:0.05},{t:'meta',txt:'Consigue que el área de la copia sea 4 veces la original.',check:(v,o)=>{const ok=Math.abs(o.razA-4)<0.01;return{ok,msg:ok?'Muy bien: k = 2 da área × 4.':'Pista: k² debe ser 4.'}}}],
  retos:[R('Si k = 3, el área se multiplica por...',['9','3','6','27'],'k² = 9.'),R('Al ampliar con un pantógrafo, los ángulos...',['no cambian','se duplican','se reducen','desaparecen'],'Son figuras semejantes.'),R('Para que el área sea 16 veces mayor, k debe ser...',['4','8','16','2'],'k² = 16 → k = 4.')]},
 ana:['¿Por qué el área crece más rápido que el lado?','¿Qué pasa si k es menor que 1?'],
 ev:[MC('Con k = 2, el perímetro se multiplica por...',['2','4','8','1'],0,'Las longitudes se multiplican por k.'),MC('Con k = 2, el área se multiplica por...',['4','2','8','6'],0,'k² = 4.'),MC('Figuras semejantes tienen...',['ángulos iguales','lados iguales','áreas iguales','el mismo color'],0,'Misma forma, distinto tamaño.')],
 conc:'Explica la relación entre la razón k de ampliación, las longitudes y las áreas.',lim:'k de 1 a 4 en pasos de 0,5; figura base ilustrativa.'});

/* 61 */
add({c:'M09-010',n:'Espiral de Teodoro',tema:'Números irracionales · raíces cuadradas',dif:3,
 obj:'Construir raíces cuadradas √2, √3, √4… con triángulos rectángulos encadenados usando el teorema de Pitágoras.',comp:[C1,C2,C3],
 evid:['Aplica Pitágoras en cada triángulo.','Reconoce que √n con n no cuadrado es irracional.','Ubica raíces en una construcción geométrica.'],
 teo:'Se empieza con un triángulo rectángulo de catetos 1 y 1: su hipotenusa es √2. Sobre esa hipotenusa se pone un cateto de 1, y la nueva hipotenusa es √3, y así sigue. Siempre: <b>hipotenusa² = anterior² + 1</b>. Resultan √2, √3, √4 = 2, √5… Los que no son cuadrados perfectos son <b>irracionales</b>: sus decimales no terminan ni se repiten.',
 mat:['Hoja grande','Regla y escuadra','Compás o transportador'],
 cfg:{vis:'teodoro',alto:260,vars:[rg('n','Triángulos','',1,16,1,7)],
  outs:[{id:'rad',n:'Radicando de la última hipotenusa',d:0},{id:'hip',n:'Última hipotenusa',d:3},{id:'ang',n:'Giro total (°)',d:1}],tabla:['n','rad','hip','ang'],
  fx:v=>{let a=0;for(let k=1;k<=v.n;k++)a+=Math.atan(1/Math.sqrt(k))*180/Math.PI;return EX({rad:v.n+1,hip:Math.sqrt(v.n+1),ang:a},{hip:0.001,ang:0.1})},
  tareas:[{t:'valor',txt:'Con 3 triángulos, ¿cuánto mide la última hipotenusa?',ans:2,tolA:0.01},{t:'valor',txt:'Con 8 triángulos, ¿cuánto mide la última hipotenusa?',ans:3,tolA:0.01},{t:'meta',txt:'Construye una hipotenusa de √10.',check:(v,o)=>{const ok=o.rad===10;return{ok,msg:ok?'Muy bien: √10 ≈ 3,162.':'Pista: el radicando es los triángulos + 1.'}}}],
  retos:[R('La hipotenusa del primer triángulo (catetos 1 y 1) es...',['√2','2','1','√3'],'1² + 1² = 2.'),R('Cuál de estos NO es irracional?',['√9','√2','√5','√7'],'√9 = 3.'),R('Cada nueva hipotenusa al cuadrado es la anterior al cuadrado...',['más 1','por 2','menos 1','dividida por 2'],'Pitágoras con cateto 1.')]},
 ana:['¿Por qué no podemos escribir √2 como fracción exacta?','¿En qué triángulos la hipotenusa es un número entero?'],
 ev:[MC('La hipotenusa del segundo triángulo es...',['√3','3','√4','2'],0,'(√2)² + 1² = 3.'),MC('√2 es...',['irracional','racional','entero','negativo'],0,'No es una fracción de enteros.'),MC('Pitágoras dice que c² =',['a² + b²','a + b','2ab','a² − b²'],0,'Hipotenusa al cuadrado.')],
 conc:'Explica cómo la espiral de Teodoro construye raíces cuadradas con segmentos.',lim:'Hasta 16 triángulos; dibujo a escala.'});

/* 62 */
add({c:'M09-011',n:'Proporción áurea en cuerpo y naturaleza',tema:'Razón áurea φ',dif:2,
 obj:'Medir razones entre longitudes y compararlas con la proporción áurea φ ≈ 1,618.',comp:[C1,C2,C3],
 evid:['Calcula la razón a ÷ b.','Compara con φ.','Reconoce el rectángulo áureo.'],
 teo:'Dos longitudes a &gt; b están en <b>proporción áurea</b> si (a + b) ÷ a = a ÷ b. Ese valor es <b>φ = (1 + √5) ÷ 2 ≈ 1,618</b>. En muchas medidas del cuerpo (altura ÷ altura del ombligo, antebrazo ÷ mano) y en la naturaleza se aproximan a φ. Un <b>rectángulo áureo</b> tiene lados en razón φ.',
 mat:['Cinta métrica','Calculadora','Hoja para anotar medidas de compañeros'],
 cfg:{vis:'aureo',alto:260,vars:[rg('a','Longitud mayor a','mm',105,200,5,160),rg('b','Longitud menor b','mm',50,100,5,100)],
  outs:[{id:'r',n:'Razón a ÷ b',d:3},{id:'err',n:'Diferencia con φ',d:3}],tabla:['a','b','r','err'],
  fx:v=>EX({r:v.a/v.b,err:Math.abs(v.a/v.b-1.618034)},{r:0.001,err:0.001}),
  tareas:[{t:'valor',txt:'Con a = 160 mm y b = 100 mm, ¿cuánto vale a ÷ b?',ans:1.6,tolA:0.005},{t:'valor',txt:'Con a = 165 mm y b = 100 mm, ¿cuánto vale a ÷ b?',ans:1.65,tolA:0.005},{t:'meta',txt:'Aproxima φ con una diferencia de 0,02 o menos.',check:(v,o)=>{const ok=o.err<=0.02;return{ok,msg:ok?'Muy bien: casi una proporción áurea.':'Prueba a = 160 y b = 100.'}}}],
  retos:[R('El valor aproximado de φ es...',['1,618','3,14','1,414','2,718'],'φ = (1 + √5) ÷ 2.'),R('Un rectángulo áureo tiene lados en razón...',['φ','1','2','π'],'Esa es su definición.'),R('Si a ÷ b = 1,6, entonces a y b están...',['cerca de la proporción áurea','lejos de ella','en razón 1','en razón 2'],'1,6 es cercano a 1,618.')]},
 ana:['¿Es exacta la proporción áurea en el cuerpo humano? ¿Por qué?','¿Dónde más has visto rectángulos parecidos a φ?'],
 ev:[MC('φ es un número...',['irracional','entero','negativo','racional'],0,'Contiene √5.'),MC('(1 + √5) ÷ 2 ≈',['1,618','2,236','1,236','3,236'],0,'(1 + 2,236) ÷ 2.'),MC('Si a ÷ b = 2, la proporción es...',['mayor que φ','igual a φ','menor que φ','imposible'],0,'2 &gt; 1,618.')],
 conc:'Explica qué es la proporción áurea y cómo la comparas con medidas reales.',lim:'a entre 105 y 200 mm y b entre 50 y 100 mm; medidas del cuerpo son aproximadas.'});

/* 63 */
add({c:'M09-012',n:'Torre de Hanói',tema:'Progresiones · 2ⁿ − 1',dif:3,
 obj:'Descubrir que el mínimo de movimientos para n discos es 2ⁿ − 1.',comp:[C1,C2,C3],
 evid:['Cuenta movimientos mínimos.','Reconoce la relación T(n) = 2·T(n−1) + 1.','Generaliza la fórmula 2ⁿ − 1.'],
 teo:'En la <b>Torre de Hanói</b> hay que pasar n discos del poste A al C, moviendo uno por vez y sin poner uno grande sobre uno pequeño. El mínimo de movimientos cumple <b>T(n) = 2·T(n − 1) + 1</b>: se pasan n − 1 discos al poste de apoyo, se mueve el grande y se pasan de nuevo n − 1. Así, <b>T(n) = 2ⁿ − 1</b>: 1, 3, 7, 15, 31…',
 mat:['Cuatro o cinco monedas de distinto tamaño','Tres platos o papeles marcados A, B y C'],
 cfg:{vis:'hanoi',alto:260,vars:[rg('n','Discos','',1,6,1,3),rg('paso','Movimiento actual','',0,63,1,0)],
  outs:[{id:'minmov',n:'Mínimo de movimientos 2ⁿ − 1',d:0},{id:'hecho',n:'Movimientos hechos',d:0}],tabla:['n','paso','minmov','hecho'],
  fx:v=>{const m=Math.pow(2,v.n)-1;return EX({minmov:m,hecho:Math.min(v.paso,m)})},
  tareas:[{t:'valor',txt:'Con 3 discos, ¿cuántos movimientos mínimos hay?',ans:7,tolA:0.01},{t:'valor',txt:'Con 5 discos, ¿cuántos movimientos mínimos hay?',ans:31,tolA:0.01},{t:'meta',txt:'Resuelve la torre de 4 discos completa (movimiento 15).',check:(v,o)=>{const ok=v.n===4&&o.hecho===o.minmov;return{ok,msg:ok?'Muy bien: 15 movimientos.':'Pon 4 discos y mueve el control hasta el último movimiento.'}}}],
  retos:[R('Con 10 discos, el mínimo es...',['1023','100','512','2000'],'2¹⁰ − 1.'),R('La regla T(n) = 2·T(n−1) + 1 dice que...',['pasas n−1 discos, mueves el grande y los pasas otra vez','pasas todos de golpe','solo mueves el pequeño','duplicas los postes'],'Es la idea recursiva.'),R('Cada vez que se agrega un disco, los movimientos...',['más del doble','se suman 2','se mantienen','disminuyen'],'T(n) = 2T(n−1) + 1.')]},
 ana:['¿Por qué agregar un disco casi duplica el trabajo?','¿Cuántos movimientos harías con 7 discos?'],
 ev:[MC('Movimientos mínimos con 4 discos:',['15','8','16','12'],0,'2⁴ − 1.'),MC('Reglas del juego:',['un disco por vez y nunca grande sobre pequeño','todos a la vez','cualquier orden','solo el menor se mueve'],0,'Esas son las reglas.'),MC('T(2) =',['3','2','4','1'],0,'2·1 + 1.')],
 conc:'Explica cómo se obtiene 2ⁿ − 1 y por qué cada disco nuevo casi duplica los movimientos.',lim:'Hasta 6 discos; el control de movimiento muestra la solución óptima.'});

/* 64 */
add({c:'M09-013',n:'Fibonacci en piñas y girasoles',tema:'Sucesión de Fibonacci',dif:2,
 obj:'Generar la sucesión de Fibonacci y comprobar que el cociente de términos consecutivos se acerca a φ.',comp:[C1,C2,C3],
 evid:['Calcula términos de Fibonacci.','Forma cocientes F(n+1) ÷ F(n).','Relaciona la sucesión con φ.'],
 teo:'La <b>sucesión de Fibonacci</b> es 1, 1, 2, 3, 5, 8, 13, 21… Cada término es la suma de los dos anteriores: <b>F(n+1) = F(n) + F(n−1)</b>. Los cocientes F(n+1) ÷ F(n) se acercan a <b>φ ≈ 1,618</b>. En piñas, girasoles y piñones aparecen espirales cuyos números suelen ser términos consecutivos de Fibonacci.',
 mat:['Una piña o girasol (o fotos)','Lápiz de color para marcar espirales','Calculadora'],
 cfg:{vis:'fibo',alto:260,vars:[rg('n','Posición n','',1,20,1,8)],
  outs:[{id:'F',n:'F(n)',d:0},{id:'F1',n:'F(n + 1)',d:0},{id:'razon',n:'F(n+1) ÷ F(n)',d:4},{id:'err',n:'Diferencia con φ',d:4}],tabla:['n','F','F1','razon','err'],
  fx:v=>{const F=FIBO(v.n),F1=FIBO(v.n+1);return EX({F,F1,razon:F1/F,err:Math.abs(F1/F-1.618034)},{razon:0.0001,err:0.0001})},
  tareas:[{t:'valor',txt:'¿Cuánto vale F(6)?',ans:8,tolA:0.01},{t:'valor',txt:'¿Cuánto vale F(10)?',ans:55,tolA:0.01},{t:'meta',txt:'Consigue un cociente que difiera de φ en menos de 0,001.',check:(v,o)=>{const ok=o.err<0.001;return{ok,msg:ok?'Muy bien: cada vez se acerca más a φ.':'Sube n: los cocientes se acercan a φ.'}}}],
  retos:[R('Después de 8 y 13 sigue...',['21','20','26','18'],'8 + 13 = 21.'),R('Los cocientes F(n+1) ÷ F(n) se acercan a...',['1,618','2','1','3,14'],'Tienden a φ.'),R('Si una piña tiene 8 espirales a un lado y 13 al otro...',['son términos consecutivos de Fibonacci','es casualidad pura','suman 20','son iguales'],'Es muy común en la naturaleza.')]},
 ana:['¿Por qué las plantas usan estos números para ordenar semillas?','¿Qué pasa con los cocientes cuando n es pequeño?'],
 ev:[MC('Fibonacci: 1, 1, 2, 3, 5, ...',['8','7','6','9'],0,'3 + 5.'),MC('El cociente 34 ÷ 21 es cercano a...',['1,619','2','1','1,5'],0,'≈ 1,619.'),MC('La regla de Fibonacci es...',['sumar los dos anteriores','sumar 2','multiplicar por 2','restar 1'],0,'F(n+1) = F(n) + F(n−1).')],
 conc:'Explica cómo se forma la sucesión de Fibonacci y su relación con φ.',lim:'n de 1 a 20; el dibujo muestra hasta 10 cuadrados.'});

/* 65 */
add({c:'M09-014',n:'Diagramas de árbol con combinaciones de ropa',tema:'Espacio muestral · principio multiplicativo',dif:2,
 obj:'Contar combinaciones con un diagrama de árbol y calcular la probabilidad de una combinación específica.',comp:[C1,C2,C3],
 evid:['Construye un diagrama de árbol.','Aplica el principio multiplicativo.','Calcula la probabilidad de un evento compuesto.'],
 teo:'Un <b>diagrama de árbol</b> muestra todas las posibilidades paso a paso. Si hay c camisetas, p pantalones y z pares de zapatos, el número de combinaciones es <b>c × p × z</b> (principio multiplicativo). Si eliges al azar, cada combinación tiene probabilidad <b>1 ÷ (c·p·z)</b>. El conjunto de todas las combinaciones es el <b>espacio muestral</b>.',
 mat:['Prendas reales o dibujadas en tarjetas','Hojas y colores'],
 cfg:{vis:'arbol',alto:260,vars:[rg('c','Camisetas','',1,4,1,3),rg('p','Pantalones','',1,4,1,2),rg('z','Pares de zapatos','',1,4,1,2)],
  outs:[{id:'total',n:'Combinaciones',d:0},{id:'pct',n:'Probabilidad de una combinación (%)',d:2}],tabla:['c','p','z','total','pct'],
  fx:v=>{const t=v.c*v.p*v.z;return EX({total:t,pct:100/t},{pct:0.01})},
  tareas:[{t:'valor',txt:'Con 3 camisetas, 2 pantalones y 1 par de zapatos, ¿cuántas combinaciones hay?',ans:6,tolA:0.01},{t:'valor',txt:'Con 3 camisetas, 4 pantalones y 2 pares de zapatos, ¿cuántas combinaciones hay?',ans:24,tolA:0.01},{t:'meta',txt:'Arma un guardarropa de exactamente 12 combinaciones.',check:(v,o)=>{const ok=o.total===12;return{ok,msg:ok?'Muy bien: por ejemplo 3 × 2 × 2.':'Busca tres números entre 1 y 4 cuyo producto sea 12.'}}}],
  retos:[R('3 camisetas y 4 pantalones dan...',['12 combinaciones','7 combinaciones','1 combinación','34 combinaciones'],'3 × 4.'),R('Si hay 10 combinaciones igual de probables, cada una tiene probabilidad...',['1/10','1/2','10','1/100'],'Casos iguales: 1 ÷ total.'),R('El espacio muestral es...',['el conjunto de todos los resultados posibles','solo un resultado','la probabilidad','el promedio'],'Son todos los resultados.')]},
 ana:['¿Por qué se multiplica y no se suma?','¿Qué pasa con el total si agregas un par de zapatos?'],
 ev:[MC('2 camisetas, 3 pantalones, 2 zapatos:',['12','7','6','10'],0,'2 × 3 × 2.'),MC('Probabilidad de una combinación entre 20:',['1/20','20','1/2','2/20'],0,'1 ÷ 20.'),MC('El diagrama de árbol sirve para...',['listar todas las posibilidades','sumar fracciones','medir ángulos','graficar rectas'],0,'Muestra el espacio muestral.')],
 conc:'Explica cómo cuentas combinaciones con un árbol y con el principio multiplicativo.',lim:'Hasta 4 opciones por prenda.'});

/* 66 */
add({c:'M09-015',n:'Juego de Monty Hall',tema:'Probabilidad condicional',dif:3,
 obj:'Comparar las estrategias de cambiar o quedarse y comprobar con simulación que cambiar gana 2/3 de las veces.',comp:[C1,C2,C3],
 evid:['Calcula probabilidades teóricas.','Compara frecuencia con probabilidad.','Explica la ventaja de cambiar.'],
 teo:'Hay 3 puertas: una con carro y dos con cabras. Eliges una; el presentador, que sabe dónde está el carro, abre otra con cabra y te ofrece cambiar. Al inicio tu puerta tiene probabilidad <b>1/3</b>; las otras dos juntas, <b>2/3</b>. Al abrir una cabra, ese 2/3 pasa a la puerta que queda. Por eso <b>cambiar gana 2/3</b> y <b>quedarse gana 1/3</b>. En una simulación, la <b>frecuencia</b> se acerca a estos valores al repetir muchas veces.',
 mat:['Tres tarjetas (una con una estrella)','Un compañero que haga de presentador','Hoja para anotar resultados'],
 cfg:{vis:'monty',alto:260,vars:[sel('estr','Estrategia',[['cambiar','Cambiar de puerta'],['quedarse','Quedarse con la puerta']],'cambiar'),rg('n','Juegos simulados','',10,500,10,100)],
  outs:[{id:'wins',n:'Victorias',d:0},{id:'fr',n:'Frecuencia de victorias',d:3},{id:'teo',n:'Probabilidad teórica',d:3}],tabla:['estr','n','wins','fr','teo'],
  fx:v=>{let s=20261202;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};let w=0;const cum=[];const step=Math.max(1,Math.ceil(v.n/60));for(let i=1;i<=v.n;i++){const car=Math.floor(rnd()*3),pick=Math.floor(rnd()*3);const gana=v.estr==='cambiar'?car!==pick:car===pick;if(gana)w++;if(i%step===0||i===v.n)cum.push(w/i)}
   const o=EX({wins:w,fr:w/v.n,teo:v.estr==='cambiar'?2/3:1/3},{fr:0.001,teo:0.001});o._cum=cum;return o},
  tareas:[{t:'valor',txt:'¿Cuál es la probabilidad teórica de ganar CAMBIANDO de puerta? (decimal con dos cifras)',ans:0.67,tolA:0.01},{t:'valor',txt:'¿Cuál es la probabilidad teórica de ganar QUEDÁNDOTE? (decimal con dos cifras)',ans:0.33,tolA:0.01},{t:'meta',txt:'Con estrategia «cambiar» y al menos 200 juegos, logra una frecuencia entre 0,58 y 0,75.',check:(v,o)=>{const ok=v.estr==='cambiar'&&v.n>=200&&o.fr>=0.58&&o.fr<=0.75;return{ok,msg:ok?'Muy bien: la frecuencia se acerca a 2/3.':'Elige cambiar y sube el número de juegos.'}}}],
  retos:[R('Conviene cambiar de puerta porque...',['la otra puerta tiene probabilidad 2/3','ambas tienen 1/2','tu puerta tiene 2/3','da lo mismo'],'El 2/3 se concentra en la puerta que queda.'),R('Si repites el juego muchas veces, la frecuencia...',['se acerca a la probabilidad teórica','se aleja','siempre es 1/2','siempre es 0'],'Ley de los grandes números.'),R('Al inicio, tu puerta tiene probabilidad...',['1/3','1/2','2/3','1'],'Hay tres puertas igualmente probables.')]},
 ana:['¿Por qué el presentador no abre una puerta al azar?','¿Qué cambia si hay 100 puertas y abre 98 cabras?'],
 ev:[MC('Probabilidad de ganar cambiando:',['2/3','1/3','1/2','1'],0,'Es el complemento de quedarse.'),MC('Al repetir muchas veces, la frecuencia se acerca a...',['la probabilidad','cero','uno','la mitad siempre'],0,'Ley de los grandes números.'),MC('El presentador siempre abre una puerta con...',['cabra','carro','la tuya','ninguna'],0,'Sabe dónde está el carro.')],
 conc:'Explica por qué cambiar de puerta duplica tus probabilidades de ganar.',lim:'Simulación reproducible (misma serie de juegos); el azar real puede variar.'});

/* 67 */
add({c:'M09-016',n:'Volumen de la esfera con plastilina',tema:'Volumen de sólidos · Arquímedes',dif:3,
 obj:'Comprobar que el volumen de una esfera es 2/3 del cilindro que la envuelve y que cono : esfera : cilindro = 1 : 2 : 3.',comp:[C1,C2,C3],
 evid:['Calcula volúmenes de cilindro, cono y esfera.','Compara razones.','Explica el descubrimiento de Arquímedes.'],
 teo:'Con radio r, un <b>cilindro</b> de altura 2r tiene V = 2πr³. El <b>cono</b> de igual base y altura 2r tiene V = 2πr³ ÷ 3. La <b>esfera</b> tiene V = 4πr³ ÷ 3. Así: <b>cono : esfera : cilindro = 1 : 2 : 3</b>, y la esfera ocupa <b>2/3</b> del cilindro. Arquímedes pidió que esta figura se grabara en su tumba.',
 mat:['Plastilina','Un vaso cilíndrico o lata','Regla y calculadora'],
 cfg:{vis:'arquimedes',alto:260,vars:[rg('r','Radio','cm',2,10,1,5)],
  outs:[{id:'Vk',n:'Cono (cm³)',d:1},{id:'Ve',n:'Esfera (cm³)',d:1},{id:'Vc',n:'Cilindro (cm³)',d:1},{id:'razon',n:'Esfera ÷ cilindro',d:4}],tabla:['r','Vk','Ve','Vc','razon'],
  fx:v=>{const r3=v.r*v.r*v.r;return EX({Vk:2*Math.PI*r3/3,Ve:4*Math.PI*r3/3,Vc:2*Math.PI*r3,razon:2/3},{Vk:0.1,Ve:0.1,Vc:0.1,razon:0.0001})},
  tareas:[{t:'valor',txt:'Con r = 3 cm, ¿cuál es el volumen de la esfera (cm³)?',ans:113.1,tolA:0.3},{t:'valor',txt:'Con r = 5 cm, ¿cuál es el volumen del cilindro (cm³)?',ans:785.4,tolA:0.5},{t:'meta',txt:'Consigue una esfera de más de 1000 cm³.',check:(v,o)=>{const ok=o.Ve>1000;return{ok,msg:ok?'Muy bien: r = 7 da unos 1437 cm³.':'Sube el radio.'}}}],
  retos:[R('La esfera ocupa del cilindro que la envuelve...',['2/3','1/3','1/2','3/4'],'V esfera ÷ V cilindro = 2/3.'),R('La razón cono : esfera : cilindro es...',['1 : 2 : 3','1 : 1 : 1','3 : 2 : 1','1 : 3 : 2'],'Arquímedes lo descubrió.'),R('Si duplicas el radio, el volumen de la esfera se multiplica por...',['8','2','4','6'],'Depende de r³.')]},
 ana:['¿Cómo comprobarías con plastilina que la esfera es 2/3 del cilindro?','¿Por qué el volumen crece con r³?'],
 ev:[MC('V esfera =',['4πr³ ÷ 3','πr²','2πr','4πr²'],0,'Fórmula clásica.'),MC('El cono ocupa del cilindro de igual base y altura...',['1/3','1/2','2/3','1/4'],0,'Cono = cilindro ÷ 3.'),MC('Arquímedes comparó esfera, cilindro y...',['cono','pirámide','prisma','cubo'],0,'1 : 2 : 3.')],
 conc:'Explica por qué la esfera es 2/3 del cilindro que la envuelve.',lim:'Radio de 2 a 10 cm; cilindro de altura 2r.'});

/* 68 */
add({c:'M09-017',n:'Racionalización geométrica',tema:'Radicales · racionalizar denominadores',dif:3,
 obj:'Comprobar con longitudes y áreas que a ÷ √b = a·√b ÷ b y entender por qué se racionaliza.',comp:[C1,C2,C3],
 evid:['Calcula a ÷ √b.','Racionaliza multiplicando por √b ÷ √b.','Interpreta como lado de un rectángulo de área a.'],
 teo:'Para <b>racionalizar</b> a ÷ √b se multiplica arriba y abajo por √b: <b>a ÷ √b = a·√b ÷ b</b>. Los dos valores son iguales; la segunda forma no deja una raíz en el denominador. Geométricamente, a ÷ √b es la altura de un rectángulo de base √b y área a.',
 mat:['Papel cuadriculado','Regla','Calculadora'],
 cfg:{vis:'racion',alto:260,vars:[rg('a','Numerador a','',1,12,1,6),rg('b','Radicando b','',2,10,1,3)],
  outs:[{id:'val',n:'a ÷ √b',d:3},{id:'rac',n:'a·√b ÷ b',d:3}],tabla:['a','b','val','rac'],
  fx:v=>EX({val:v.a/Math.sqrt(v.b),rac:v.a*Math.sqrt(v.b)/v.b},{val:0.001,rac:0.001}),
  tareas:[{t:'valor',txt:'Con a = 6 y b = 3, ¿cuánto vale 6 ÷ √3?',ans:3.464,tolA:0.005},{t:'valor',txt:'Con a = 10 y b = 5, ¿cuánto vale 10 ÷ √5?',ans:4.472,tolA:0.005},{t:'meta',txt:'Consigue que el valor sea exactamente 3.',check:(v,o)=>{const ok=Math.abs(o.val-3)<0.0005;return{ok,msg:ok?'Muy bien: por ejemplo 6 ÷ √4 = 3.':'Pista: prueba con b = 4 (raíz exacta) y a = 6.'}}}],
  retos:[R('6 ÷ √3 racionalizado es...',['2√3','6√3','3√2','√3'],'6√3 ÷ 3 = 2√3.'),R('Racionalizar sirve para...',['quitar la raíz del denominador','quitar el numerador','hacer números mayores','cambiar el resultado'],'El valor no cambia.'),R('Multiplicar por √b ÷ √b es multiplicar por...',['1','b','0','√b'],'El valor no cambia.')]},
 ana:['¿Por qué el valor no cambia al racionalizar?','¿Qué pasa si b es un cuadrado perfecto, como 4 o 9?'],
 ev:[MC('1 ÷ √2 =',['√2 ÷ 2','2√2','1 ÷ 2','√2'],0,'Se multiplica por √2 ÷ √2.'),MC('10 ÷ √5 =',['2√5','5√2','10√5','√5'],0,'10√5 ÷ 5.'),MC('El resultado de racionalizar tiene el mismo...',['valor','denominador','radicando','signo de raíz'],0,'Solo cambia la forma.')],
 conc:'Explica por qué racionalizar no cambia el valor de una expresión.',lim:'a de 1 a 12 y b de 2 a 10; incluye cuadrados perfectos.'});

return L})();
