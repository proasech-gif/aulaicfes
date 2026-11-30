/* AULA360 — Catálogo de Matemáticas · SÉPTIMO (laboratorios 18–34 del inventario): racionales, potenciación, proporcionalidad, ecuaciones, áreas, volúmenes, estadística y probabilidad. */
window.MAT_G7=(function(){
const L=[];
const fm=(v,d)=>(+v).toFixed(d).replace('.',',');
const C1='Razonamiento y argumentación',C2='Comunicación, representación y modelación',C3='Planteamiento y resolución de problemas';
const PV='Por verificar con los DBA oficiales del MEN (no se inventan códigos).',EST='Por verificar con los Estándares Básicos de Competencias del MEN.';
const MC=(q,o,ok,fb)=>({q,o,ok,fb});
const add=o=>{o.g=7;o.dba=PV;o.est=EST;o.area='Matemáticas';o.mot='banco';o.no=+o.c.slice(-3)+17;
 if(!o.proc){const k=(o.cfg.tareas||[]).length;o.proc=[{t:'Cambia los controles y observa el dibujo.',a:'cambia',n:3}];if(!o.cfg.sinMedir)o.proc.push({t:'Mide y registra al menos 5 datos en la tabla.',a:'mide',n:5});if(k)o.proc.push({t:'Completa las tareas (comprueba cada una).',a:'tarea_ok',n:k});o.proc.push({t:'Resuelve los retos.',a:'todo_ok'})}
 L.push(o)};
const sel=(id,n,opts)=>({id,n,tipo:'sel',opts});
const rg=(id,n,u,min,max,step,v)=>({id,n,u,min,max,step,v});
const R=(q,o,why)=>({q,o,ok:0,why});
const EX=(o,d)=>{o._res={};o._sd={};Object.keys(o).forEach(k=>{if(k[0]!=='_'&&typeof o[k]==='number'){o._res[k]=(d&&d[k])||1;o._sd[k]=0}});return o};

/* 18 */
add({c:'M07-001',n:'El ascensor de los racionales',tema:'Números racionales',dif:1,
 obj:'Sumar y restar números racionales (fracciones y decimales) simulando los desplazamientos de un ascensor sobre pisos y sótanos.',comp:[C1,C2,C3],
 evid:['Ubica racionales en la recta vertical.','Suma y resta fracciones y decimales con signo.','Interpreta el signo como subir o bajar.'],
 teo:'Los <b>números racionales</b> son los que se escriben como fracción a/b con b ≠ 0 (enteros, fracciones y decimales exactos o periódicos). En la recta vertical del ascensor, <b>subir</b> es sumar un positivo y <b>bajar</b> es sumar un negativo. Posición final = <b>salida + desplazamiento</b>. Así, 1,5 + (−2,25) = −0,75: terminas tres cuartos de piso por debajo de la calle (en el sótano).',
 mat:['Hoja con un edificio dibujado','Fichas o un muñeco','Calculadora (para comprobar)'],
 cfg:{vis:'ascensor',vars:[rg('a','Piso de salida (a)','',-4,4,0.25,1.5),rg('b','Desplazamiento (b)','',-6,6,0.25,2.5)],
  outs:[{id:'r',n:'Piso de llegada',d:2}],tabla:['a','b','r'],
  fx:v=>EX({r:v.a+v.b},{r:0.01}),
  tareas:[{t:'valor',txt:'Sales del piso 2,5 (a = 2,5) y bajas 4,75 pisos (b = −4,75). ¿En qué piso terminas?',ans:-2.25,tolA:0.01},{t:'valor',txt:'Sales del sótano −1,5 y subes 3,25 pisos. ¿En qué piso quedas?',ans:1.75,tolA:0.01},{t:'meta',txt:'Sal de un piso positivo y baja hasta quedar exactamente en −3,5 (sótano 3 y medio).',check:(v,o)=>{const ok=Math.abs(o.r+3.5)<0.005&&v.a>0&&v.b<0;return{ok,msg:ok?'Muy bien: cruzaste la calle hacia los sótanos.':'Pon a > 0, b < 0 y que a + b dé −3,5.'}}}],
  retos:[R('Sales del piso −2 y subes 3,5. Llegas al piso…',['1,5','5,5','−5,5','−1,5'],'−2 + 3,5 = 1,5.'),R('Restar −2,5 equivale a…',['sumar 2,5','restar 2,5','sumar −2,5','multiplicar por 2,5'],'a − (−b) = a + b.'),R('−3/4 + 1/4 =',['−1/2','1','−1','1/2'],'Los denominadores son iguales: −3 + 1 = −2 → −2/4.')]},
 ana:['¿Cómo sabes, sin calcular, si el ascensor termina en un piso o en un sótano?','¿Qué diferencia hay entre bajar 2,25 y sumar −2,25?'],
 ev:[MC('(−1/2) + (3/4) =',['1/4','−1/4','5/4','−5/4'],0,'−2/4 + 3/4 = 1/4.'),MC('Sales de 3 y bajas 5,5. Llegas a…',['−2,5','2,5','8,5','−8,5'],0,'3 − 5,5 = −2,5.'),MC('El número −0,75 es…',['Un racional','Solo un entero','Irracional','Natural'],0,'Se escribe como −3/4.')],
 conc:'Explica cómo sumas racionales de distinto signo usando el ascensor.',lim:'Pasos de un cuarto de piso (0,25).'});

/* 19 */
add({c:'M07-002',n:'Potenciación con doblado de papel',tema:'Potenciación',dif:2,
 obj:'Comprobar el crecimiento exponencial doblando una hoja sucesivamente y contando las capas como potencias de 2 o de 3.',comp:[C1,C2,C3],
 evid:['Relaciona el número de dobleces con el exponente.','Calcula potencias de base 2 y 3.','Reconoce que el crecimiento exponencial es muy rápido.'],
 teo:'Una <b>potencia</b> aᵐ es multiplicar a por sí mismo m veces: 2⁵ = 2·2·2·2·2 = 32. Si doblas una hoja <b>por la mitad</b>, cada doblez <b>duplica</b> las capas: después de n dobleces hay <b>2ⁿ capas</b>. Si la doblas <b>en tres</b>, hay <b>3ⁿ capas</b>. A ese crecimiento tan rápido se le llama <b>exponencial</b>.',
 mat:['Hojas de papel','Regla','Cuaderno'],
 cfg:{vis:'papel',vars:[rg('n','Número de dobleces (n)','',0,15,1,3),rg('base','Hojas por doblez (2 = mitad, 3 = en tres)','',2,3,1,2)],
  outs:[{id:'cap',n:'Capas',d:0},{id:'alt',n:'Altura de la pila',u:'mm',d:1}],tabla:['n','base','cap','alt'],
  fx:v=>EX({cap:Math.pow(v.base,v.n),alt:Math.pow(v.base,v.n)*0.1},{alt:0.1}),
  graf:{x:'n',y:'cap',nx:'dobleces n',ny:'capas',origen:false,u:''},
  tareas:[{t:'valor',txt:'Doblando por la mitad (base 2), ¿cuántas capas hay con 6 dobleces?',ans:64,tolA:0.01},{t:'valor',txt:'Doblando en tres (base 3), ¿cuántas capas hay con 4 dobleces?',ans:81,tolA:0.01},{t:'valor',txt:'Con base 2, ¿cuántos dobleces hacen falta para que la pila supere 1 metro (1000 mm)?',ans:14,tolA:0.01}],
  retos:[R('2⁵ =',['32','10','25','7'],'2·2·2·2·2 = 32.'),R('Cada doblez por la mitad…',['duplica las capas','suma 2 capas','resta 1 capa','no cambia las capas'],'Se multiplican por 2.'),R('3³ =',['27','9','6','33'],'3·3·3 = 27.')]},
 ana:['¿Por qué es tan difícil doblar una hoja más de 7 u 8 veces en la vida real?','Compara el crecimiento de 2ⁿ con el de 2·n: ¿cuál crece más rápido?'],
 ev:[MC('2⁴ =',['16','8','6','24'],0,'2·2·2·2.'),MC('Después de 10 dobleces por la mitad hay…',['1024 capas','20 capas','100 capas','512 capas'],0,'2¹⁰ = 1024.'),MC('En 5³ la base es…',['5','3','15','125'],0,'La base es el número que se multiplica.')],
 conc:'Explica qué significa un exponente y por qué el crecimiento exponencial es tan rápido.',lim:'Modelo ideal: cada capa mide 0,1 mm.'});

/* 20 */
add({c:'M07-003',n:'Raíces cuadradas geométricas',tema:'Radicación',dif:1,
 obj:'Construir cuadrados con fichas para visualizar la raíz cuadrada exacta como el lado del cuadrado.',comp:[C1,C2,C3],
 evid:['Identifica cuadrados perfectos.','Relaciona √N con el lado de un cuadrado de N fichas.','Estima raíces no exactas.'],
 teo:'Un <b>cuadrado perfecto</b> es un número N que se puede acomodar en un cuadrado completo de l × l fichas: N = l². Entonces la <b>raíz cuadrada</b> de N es el lado: <b>√N = l</b>. Por ejemplo, √49 = 7 porque 7 × 7 = 49. Si N no es cuadrado perfecto, su raíz queda entre dos enteros.',
 mat:['Fichas, tapas o semillas','Hoja cuadriculada','Cuaderno'],
 cfg:{vis:'fichas',vars:[rg('N','Fichas disponibles (N)','',1,169,1,36),rg('l','Lado del cuadrado (l)','fichas',1,13,1,5)],
  outs:[{id:'a',n:'Fichas que usa el cuadrado (l²)',d:0},{id:'dif',n:'Sobran (+) o faltan (−)',d:0},{id:'r',n:'Raíz √N',d:2}],tabla:['N','l','dif','r'],
  fx:v=>Object.assign(EX({a:v.l*v.l,dif:v.N-v.l*v.l,r:Math.sqrt(v.N)},{r:0.01}),{_perf:Number.isInteger(Math.sqrt(v.N))}),
  tareas:[{t:'valor',txt:'Con N = 81 fichas, ¿cuánto vale √81?',ans:9,tolA:0.01},{t:'valor',txt:'Con N = 50 fichas, ¿cuál es el lado del mayor cuadrado completo que puedes formar?',ans:7,tolA:0.01},{t:'meta',txt:'Encuentra un número de fichas N que forme un cuadrado perfecto de lado 12, sin que sobre ni falte ninguna.',check:(v,o)=>{const ok=v.l===12&&o.dif===0;return{ok,msg:ok?'¡Exacto! 12 × 12 = 144.':'Pon l = 12 y ajusta N hasta que la diferencia sea 0.'}}}],
  retos:[R('√64 =',['8','32','6','4'],'8 × 8 = 64.'),R('Un cuadrado de lado 7 usa…',['49 fichas','14 fichas','28 fichas','7 fichas'],'7 × 7.'),R('¿Cuál de estos es cuadrado perfecto?',['121','120','122','123'],'11 × 11 = 121.')]},
 ana:['¿Cómo reconoces con las fichas que un número NO es cuadrado perfecto?','¿Entre qué dos enteros está √50? Justifícalo con el dibujo.'],
 ev:[MC('√100 =',['10','50','20','1000'],0,'10 × 10.'),MC('√36 + √4 =',['8','6','40','10'],0,'6 + 2.'),MC('√30 está entre…',['5 y 6','4 y 5','6 y 7','3 y 4'],0,'25 < 30 < 36.')],
 conc:'Explica qué es una raíz cuadrada usando la imagen del cuadrado de fichas.',lim:'Hasta 169 fichas (lado máximo 13).'});

/* 21 */
add({c:'M07-004',n:'Recetas proporcionales',tema:'Proporcionalidad directa · regla de tres',dif:1,
 obj:'Ajustar los ingredientes de una receta para distinto número de personas usando proporcionalidad directa y regla de tres simple.',comp:[C1,C2,C3],
 evid:['Calcula el factor de proporcionalidad.','Aplica la regla de tres simple directa.','Reconoce la gráfica de una proporcionalidad directa.'],
 teo:'Dos magnitudes son <b>directamente proporcionales</b> si al multiplicar una por k la otra también se multiplica por k; su cociente es constante (<b>constante de proporcionalidad</b>). La <b>regla de tres simple</b> sirve para hallar el cuarto valor: si 4 personas necesitan 200 g, 10 personas necesitan 200 × 10 ÷ 4 = 500 g. Su gráfica es una <b>recta que pasa por el origen</b>.',
 mat:['Receta impresa','Balanza de cocina o tazas medidoras','Calculadora'],
 cfg:{vis:'receta',vars:[rg('p','Personas a servir','',1,24,1,4)],
  outs:[{id:'k',n:'Factor (personas ÷ 4)',d:2},{id:'arroz',n:'Arroz',u:'g',d:0},{id:'leche',n:'Leche',u:'mL',d:0},{id:'azu',n:'Azúcar',u:'g',d:0},{id:'can',n:'Canela',u:'ramas',d:1}],tabla:['p','arroz','leche'],
  fx:v=>{const k=v.p/4;return EX({k,arroz:200*k,leche:800*k,azu:100*k,can:2*k},{k:0.01,can:0.1})},
  graf:{x:'p',y:'arroz',nx:'personas',ny:'arroz (g)',origen:true,u:'g'},
  tareas:[{t:'valor',txt:'¿Cuántos gramos de arroz se necesitan para 10 personas?',ans:500,tolA:1,u:'g'},{t:'valor',txt:'¿Cuántos mL de leche se necesitan para 7 personas?',ans:1400,tolA:1,u:'mL'},{t:'valor',txt:'Registra varios datos. La gráfica de arroz contra personas es una recta: ¿cuántos gramos de arroz por persona indica la pendiente?',ans:50,tolA:1,u:'g'}],
  retos:[R('Si 4 personas necesitan 800 mL, 12 personas necesitan…',['2400 mL','1600 mL','3200 mL','800 mL'],'12 es el triple de 4.'),R('En una proporcionalidad directa, si una cantidad se duplica, la otra…',['se duplica','se reduce a la mitad','queda igual','aumenta 2 unidades'],'Su cociente es constante.'),R('3 kg cuestan $12 mil. 5 kg cuestan…',['$20 mil','$15 mil','$18 mil','$60 mil'],'12 × 5 ÷ 3 = 20.')]},
 ana:['¿Qué pasaría con los ingredientes si la receta fuera para 2 personas?','¿Por qué la gráfica pasa por el origen (0, 0)?'],
 ev:[MC('Regla de tres: 2 panes cuestan $3, 6 panes cuestan…',['$9','$6','$12','$18'],0,'Triple de panes → triple de precio.'),MC('La constante de proporcionalidad es el…',['Cociente entre las dos magnitudes','Producto de las dos','Doble de la primera','Resta'],0,'y ÷ x constante.'),MC('La gráfica de una proporcionalidad directa es…',['Una recta por el origen','Una curva cerrada','Una recta horizontal','Una parábola'],0,'y = kx.')],
 conc:'Explica cómo aplicas la regla de tres para cambiar una receta.',lim:'Receta base para 4 personas.'});

/* 22 */
add({c:'M07-005',n:'Maqueta a escala del salón',tema:'Razones, proporciones y escalas',dif:2,
 obj:'Elaborar un plano a escala del salón aplicando razones y proporciones entre medidas reales y medidas del dibujo.',comp:[C1,C2,C3],
 evid:['Interpreta una escala 1 : k.','Convierte medidas reales en medidas de plano.','Relaciona escala y tamaño del dibujo.'],
 teo:'Una <b>escala 1 : k</b> significa que 1 cm del plano equivale a k cm de la realidad. La <b>medida en el plano</b> = medida real ÷ k. Por ejemplo, un salón de 8 m = 800 cm a escala 1 : 50 mide 800 ÷ 50 = 16 cm en el plano. <b>Cuanto mayor es k, más pequeño es el dibujo.</b> Las <b>áreas</b> cambian por el cuadrado de la escala (k²).',
 mat:['Metro o cinta métrica','Papel milimetrado','Regla','Lápiz'],
 cfg:{vis:'plano',vars:[rg('L','Largo real del salón','m',3,12,0.5,8),rg('A','Ancho real del salón','m',3,10,0.5,6),rg('k','Escala 1 : k','',20,200,10,50)],
  outs:[{id:'l',n:'Largo en el plano',u:'cm',d:1},{id:'w',n:'Ancho en el plano',u:'cm',d:1},{id:'ap',n:'Área en el plano',u:'cm²',d:1},{id:'ar',n:'Área real',u:'m²',d:1}],tabla:['L','A','k','l','w'],
  fx:v=>{const l=v.L*100/v.k,w=v.A*100/v.k;return EX({l,w,ap:l*w,ar:v.L*v.A},{l:0.01,w:0.01,ap:0.01,ar:0.01})},
  tareas:[{t:'valor',txt:'Con L = 8 m y escala 1 : 50, ¿cuántos cm mide el largo en el plano?',ans:16,tolA:0.05,u:'cm'},{t:'valor',txt:'Con ancho real A = 6 m y escala 1 : 100, ¿cuántos cm mide el ancho en el plano?',ans:6,tolA:0.05,u:'cm'},{t:'meta',txt:'Con L = 10 m, elige una escala para que el largo del plano mida entre 10 y 20 cm.',check:(v,o)=>{const ok=v.L===10&&o.l>=10&&o.l<=20;return{ok,msg:ok?'Cabe en una hoja: escalas 1:50 a 1:100.':'Pon L = 10 m y prueba escalas entre 1:50 y 1:100.'}}}],
  retos:[R('Escala 1 : 50 significa que 1 cm del plano equivale a…',['50 cm reales','50 m reales','5 cm reales','1/50 cm'],'Cada cm del plano son 50 cm reales.'),R('Un lado real de 4 m a escala 1 : 20 mide en el plano…',['20 cm','80 cm','5 cm','2 cm'],'400 ÷ 20 = 20.'),R('Si pasas de 1 : 50 a 1 : 100, el dibujo…',['se hace más pequeño','se hace más grande','no cambia','se invierte'],'Mayor denominador, menor dibujo.')]},
 ana:['¿Qué escala usarías para dibujar tu salón en una hoja carta? Justifica.','¿Por qué el área del plano no se reduce a la mitad cuando la escala se duplica?'],
 ev:[MC('Una distancia de 3 m a escala 1 : 100 mide en el plano…',['3 cm','30 cm','0,3 cm','300 cm'],0,'300 ÷ 100 = 3.'),MC('En un plano a escala 1 : 200, 5 cm equivalen a…',['10 m','1 m','100 m','2,5 m'],0,'5 × 200 = 1000 cm = 10 m.'),MC('Una escala es una…',['Razón entre medida del dibujo y medida real','Suma de medidas','Resta de medidas','Medida de ángulos'],0,'Dibujo : realidad.')],
 conc:'Explica cómo conviertes una medida real en una del plano y viceversa.',lim:'Salones rectangulares.'});

/* 23 */
add({c:'M07-006',n:'Simulador de descuentos e IVA',tema:'Porcentajes · interés simple',dif:2,
 obj:'Calcular descuentos, IVA e interés simple sobre precios de productos como en una tienda real.',comp:[C1,C2,C3],
 evid:['Calcula porcentajes de una cantidad.','Encadena descuento e IVA.','Calcula interés simple.'],
 teo:'El <b>porcentaje</b> p % de una cantidad C es C × p ÷ 100. Un <b>descuento</b> d % deja el precio en <b>P × (1 − d/100)</b>. El <b>IVA</b> (impuesto al valor agregado) se suma: <b>precio × (1 + IVA/100)</b>. El <b>interés simple</b> sobre un capital C a una tasa i % por mes durante m meses es <b>I = C × i/100 × m</b>.',
 mat:['Etiquetas de precios','Calculadora','Cuaderno'],
 cfg:{vis:'etiqueta',vars:[rg('pr','Precio de lista','$',10000,200000,5000,80000),rg('d','Descuento','%',0,60,5,25),rg('iva','IVA','%',0,19,1,19),rg('i','Interés simple mensual','%',0,5,0.5,0),rg('m','Meses de crédito','meses',0,12,1,0)],
  outs:[{id:'pd',n:'Precio con descuento',u:'$',d:0},{id:'pf',n:'Precio con IVA',u:'$',d:0},{id:'int',n:'Interés',u:'$',d:0},{id:'tot',n:'Total a pagar',u:'$',d:0}],tabla:['pr','d','pf','tot'],
  fx:v=>{const pd=v.pr*(1-v.d/100),pf=pd*(1+v.iva/100),it=pf*v.i/100*v.m;return EX({pd,pf,int:it,tot:pf+it})},
  tareas:[{t:'valor',txt:'Precio de lista $80.000, descuento 25 % e IVA 19 %. ¿Cuánto es el precio con IVA?',ans:71400,tolA:1,u:'$'},{t:'valor',txt:'Precio de lista $120.000, descuento 10 % y sin IVA (IVA = 0). ¿Cuál es el precio final?',ans:108000,tolA:1,u:'$'},{t:'meta',txt:'Interés simple: precio $100.000, sin descuento ni IVA, interés 2 % mensual durante 6 meses. El interés debe ser $12.000.',check:(v,o)=>{const ok=v.pr===100000&&v.d===0&&v.iva===0&&Math.abs(o.int-12000)<1;return{ok,msg:ok?'I = 100.000 × 0,02 × 6 = 12.000.':'Pon precio 100.000, descuento 0, IVA 0, interés 2 y 6 meses.'}}}],
  retos:[R('20 % de descuento sobre $50.000 es…',['$10.000','$20.000','$5.000','$40.000'],'50.000 × 0,20.'),R('El IVA de 19 % sobre $100.000 agrega…',['$19.000','$1.900','$119.000','$81.000'],'100.000 × 0,19.'),R('El interés simple se calcula siempre sobre…',['el capital inicial','el total acumulado','el IVA','el descuento'],'No se capitalizan los intereses.')]},
 ana:['¿Es lo mismo aplicar primero el descuento y luego el IVA que al revés? Pruébalo con números.','¿Cuándo conviene pagar de contado en vez de a crédito?'],
 ev:[MC('Un descuento de 30 % sobre $200.000 deja un precio de…',['$140.000','$60.000','$170.000','$230.000'],0,'200.000 × 0,70.'),MC('El 5 % de 400 es…',['20','80','5','200'],0,'400 × 0,05.'),MC('I = C · i · t describe el interés…',['simple','compuesto','de descuento','del IVA'],0,'Crece linealmente.')],
 conc:'Explica cómo calculas un precio final con descuento, IVA y crédito.',lim:'IVA de 0 a 19 % (en Colombia el general es 19 %).'});

/* 24 */
add({c:'M07-007',n:'La balanza algebraica',tema:'Ecuaciones de primer grado',dif:2,
 obj:'Resolver ecuaciones de la forma ax + b = c con una balanza de dos platillos, pesas y bolsas con peso desconocido.',comp:[C1,C2,C3],
 evid:['Interpreta una ecuación como equilibrio.','Aplica operaciones iguales en ambos lados.','Verifica la solución reemplazando.'],
 teo:'Una <b>ecuación</b> es una igualdad con un valor desconocido x. La balanza en equilibrio representa la igualdad: <b>lo que haces a un lado, debes hacerlo al otro</b>. Para resolver <b>ax + b = c</b>: 1) resta b en ambos lados: ax = c − b; 2) divide entre a: <b>x = (c − b) ÷ a</b>. Se comprueba reemplazando x en la ecuación.',
 mat:['Balanza de dos platillos (o regla y fulcro)','Bolsas opacas con tornillos','Pesas iguales'],
 cfg:{vis:'balanza',vars:[rg('a','Bolsas con x (a)','',1,4,1,3),rg('b','Pesas sueltas a la izquierda (b)','',0,10,1,4),rg('c','Pesas a la derecha (c)','',0,30,1,19),rg('x','Peso de prueba por bolsa (x)','',0,15,1,0)],
  outs:[{id:'izq',n:'Lado izquierdo (a·x + b)',d:0},{id:'der',n:'Lado derecho (c)',d:0},{id:'dif',n:'Diferencia',d:0},{id:'bal',n:'Equilibrio (1 = sí)',d:0}],tabla:['a','b','c','x','dif'],
  fx:v=>{const i=v.a*v.x+v.b;return EX({izq:i,der:v.c,dif:i-v.c,bal:i===v.c?1:0})},
  tareas:[{t:'valor',txt:'Resuelve 3x + 4 = 19 con la balanza. ¿Cuánto vale x?',ans:5,tolA:0.01},{t:'valor',txt:'Resuelve 2x + 5 = 17. ¿Cuánto vale x?',ans:6,tolA:0.01},{t:'meta',txt:'Equilibra la ecuación 3x + 4 = 19: pon a = 3, b = 4, c = 19 y busca el valor de x que la deja en equilibrio.',check:(v,o)=>{const ok=v.a===3&&v.b===4&&v.c===19&&o.bal===1;return{ok,msg:ok?'¡Equilibrio! x = 5.':'Pon a = 3, b = 4, c = 19 y prueba x hasta que la diferencia sea 0.'}}}],
  retos:[R('Para resolver x + 7 = 12 restas 7…',['en ambos lados','solo en el izquierdo','solo en el derecho','en ninguno'],'Lo que haces a un lado lo haces al otro.'),R('Si 2x = 14, entonces x =',['7','12','28','16'],'Divide entre 2.'),R('Si la balanza está en equilibrio y quitas 3 pesas de un lado, para mantenerla debes…',['quitar 3 pesas del otro lado','agregar 3 pesas al otro','no hacer nada','duplicar un lado'],'Igualdad: la misma operación en ambos lados.')]},
 ana:['¿Por qué dividir entre a en los dos lados mantiene el equilibrio?','Inventa una ecuación de primer grado con solución x = 4 y comprueba con la balanza.'],
 ev:[MC('Si 5x = 35, entonces x =',['7','30','40','175'],0,'35 ÷ 5.'),MC('x + 9 = 15 → x =',['6','24','−6','9'],0,'15 − 9.'),MC('Resolver una ecuación es hallar…',['El valor que cumple la igualdad','El mayor número','El lado izquierdo','El doble de x'],0,'La solución.')],
 conc:'Explica cómo resuelves una ecuación de primer grado usando la idea de equilibrio.',lim:'Ecuaciones ax + b = c con soluciones de 0 a 15.'});

/* 25 */
add({c:'M07-008',n:'Descomposición de áreas',tema:'Área de figuras compuestas',dif:2,
 obj:'Calcular el área de figuras compuestas descomponiéndolas en rectángulos y comprobando que el área no depende de cómo se corte.',comp:[C1,C2,C3],
 evid:['Descompone una figura en rectángulos.','Suma áreas parciales.','Comprueba que dos cortes distintos dan la misma área.'],
 teo:'El <b>área</b> de una figura compuesta se halla <b>descomponiéndola</b> en figuras conocidas y sumando sus áreas. Para una figura en L se puede cortar <b>horizontalmente</b>: A = a·d + c·(b − d); o <b>verticalmente</b>: A = c·b + (a − c)·d. <b>Ambos cortes dan el mismo área.</b> El área de un rectángulo es base × altura.',
 mat:['Cartulina','Tijeras','Regla','Lápiz'],
 cfg:{vis:'lforma',vars:[rg('a','Ancho de la base (a)','cm',4,14,1,10),rg('b','Altura total (b)','cm',4,14,1,8),rg('c','Ancho del brazo (c)','cm',1,8,1,4),rg('d','Grosor de la base (d)','cm',1,8,1,3),sel('cut','Cortar la figura',[['h','Corte horizontal'],['v','Corte vertical']])],
  outs:[{id:'A1',n:'Área (corte horizontal)',u:'cm²',d:0},{id:'A2',n:'Área (corte vertical)',u:'cm²',d:0},{id:'per',n:'Perímetro',u:'cm',d:0}],tabla:['a','b','c','d','A1','A2'],
  fx:v=>{const c=Math.min(v.c,v.a),d=Math.min(v.d,v.b);return Object.assign(EX({A1:v.a*d+c*(v.b-d),A2:c*v.b+(v.a-c)*d,per:2*(v.a+v.b)}),{cc:c,dd:d})},
  tareas:[{t:'valor',txt:'Con a = 10, b = 8, c = 4 y d = 3, ¿cuál es el área de la L?',ans:50,tolA:0.01,u:'cm²'},{t:'valor',txt:'Con a = 12, b = 10, c = 5 y d = 2, ¿cuál es el área de la L?',ans:64,tolA:0.01,u:'cm²'},{t:'meta',txt:'Forma una figura en L de área exactamente 60 cm² (con c < a y d < b).',check:(v,o)=>{const ok=o.A1===60&&v.c<v.a&&v.d<v.b;return{ok,msg:ok?'¡Área 60! Por ejemplo a = 10, d = 4, c = 4, b = 9.':'Prueba a = 10, d = 4, c = 4 y b = 9.'}}}],
  retos:[R('El área de una figura compuesta se halla…',['sumando las áreas de sus partes','multiplicando los lados mayores','sumando los perímetros','restando los lados'],'Descomposición.'),R('Un rectángulo de 6 × 3 más otro de 2 × 4 (sin traslapes) tienen área total…',['26','24','18','20'],'18 + 8.'),R('Si cortas la figura de otra forma, el área total…',['no cambia','cambia','se duplica','se reduce a la mitad'],'El área es la misma.')]},
 ana:['¿Qué corte te pareció más fácil y por qué?','¿Cómo calcularías el área de una figura en T? Hazlo en tu cuaderno.'],
 ev:[MC('Área de un rectángulo de 7 × 5:',['35','12','24','70'],0,'Base × altura.'),MC('Una L formada por rectángulos de 20 cm² y 12 cm² tiene área…',['32 cm²','8 cm²','240 cm²','64 cm²'],0,'20 + 12.'),MC('Para el área de figuras compuestas conviene…',['Dividirlas en figuras conocidas','Medir solo el perímetro','Usar solo la base','Contar los lados'],0,'Descomponer.')],
 conc:'Explica cómo descompones una figura compuesta y por qué no importa cómo la cortes.',lim:'Figuras en forma de L.'});

/* 26 */
add({c:'M07-009',n:'Desarrollo plano de poliedros',tema:'Área superficial de sólidos',dif:2,
 obj:'Construir cubos, prismas y pirámides a partir de plantillas planas y calcular su área superficial.',comp:[C1,C2,C3],
 evid:['Relaciona un sólido con su desarrollo plano.','Calcula el área superficial de cubos, prismas y pirámides.','Distingue caras, aristas y vértices.'],
 teo:'El <b>desarrollo plano</b> de un sólido es la figura que resulta al abrirlo sobre una mesa. El <b>área superficial</b> es la suma de las áreas de todas sus caras. <b>Cubo</b>: A = 6a². <b>Prisma rectangular</b>: A = 2(ab + ah + bh). <b>Pirámide cuadrada</b>: A = a² + 4·(a·ap ÷ 2), con ap = √(h² + (a/2)²) la altura de cada cara triangular (apotema).',
 mat:['Cartulina','Tijeras','Pegante','Regla'],
 cfg:{vis:'desarrollo',vars:[sel('sol','Sólido',[['cubo','Cubo'],['prisma','Prisma rectangular'],['pir','Pirámide cuadrada']]),rg('a','Lado a','cm',2,10,1,5),rg('b','Lado b (prisma)','cm',2,10,1,3),rg('h','Altura h','cm',2,10,1,4)],
  outs:[{id:'A',n:'Área superficial',u:'cm²',d:1},{id:'V',n:'Volumen',u:'cm³',d:1}],tabla:['sol','a','b','h','A'],
  fx:v=>{let A,V,ap=0;if(v.sol==='cubo'){A=6*v.a*v.a;V=v.a**3}else if(v.sol==='prisma'){A=2*(v.a*v.b+v.a*v.h+v.b*v.h);V=v.a*v.b*v.h}else{ap=Math.sqrt(v.h*v.h+v.a*v.a/4);A=v.a*v.a+2*v.a*ap;V=v.a*v.a*v.h/3}return Object.assign(EX({A,V},{A:0.01,V:0.01}),{_ap:ap})},
  tareas:[{t:'valor',txt:'Cubo de arista a = 5 cm. ¿Cuál es su área superficial?',ans:150,tolA:0.1,u:'cm²'},{t:'valor',txt:'Prisma rectangular con a = 4, b = 3 y h = 5 cm. ¿Cuál es su área superficial?',ans:94,tolA:0.1,u:'cm²'},{t:'valor',txt:'Pirámide cuadrada con a = 6 y h = 4 cm. ¿Cuál es su área superficial?',ans:96,tolA:0.1,u:'cm²'}],
  retos:[R('El desarrollo plano de un cubo tiene…',['6 cuadrados','4 cuadrados','8 cuadrados','12 cuadrados'],'Un cuadrado por cara.'),R('El área superficial es la suma de…',['las áreas de todas las caras','las aristas','el volumen y la base','solo la base'],'Todas las caras.'),R('Un prisma de 2 × 3 × 4 cm tiene área superficial…',['52 cm²','24 cm²','26 cm²','48 cm²'],'2(6 + 8 + 12) = 52.')]},
 ana:['¿Hay un solo desarrollo plano posible para un cubo? Dibuja dos distintos.','¿Por qué el área superficial se mide en cm² y el volumen en cm³?'],
 ev:[MC('Un cubo de arista 2 cm tiene área superficial…',['24 cm²','8 cm²','12 cm²','16 cm²'],0,'6 × 4.'),MC('Una pirámide cuadrada tiene…',['5 caras','6 caras','4 caras','8 caras'],0,'Base + 4 triángulos.'),MC('El prisma rectangular tiene caras en…',['3 pares de rectángulos iguales','6 cuadrados','4 triángulos','2 círculos'],0,'Caras opuestas iguales.')],
 conc:'Explica cómo usas el desarrollo plano para calcular el área superficial.',lim:'Sólidos con medidas enteras de 2 a 10 cm.'});

/* 27 */
add({c:'M07-010',n:'Llenado de sólidos',tema:'Volumen de prismas y pirámides',dif:2,
 obj:'Comparar volúmenes llenando prismas con pirámides de igual base y altura para descubrir que el volumen de la pirámide es la tercera parte.',comp:[C1,C2,C3],
 evid:['Calcula volúmenes de prismas y pirámides.','Comprueba que se necesitan 3 pirámides para llenar un prisma.','Usa la relación V = (1/3)·Abase·h.'],
 teo:'El volumen de un <b>prisma</b> es <b>V = Abase × h</b>. Una <b>pirámide</b> con la misma base y la misma altura tiene <b>V = (1/3) × Abase × h</b>. Por eso, para llenar un prisma hacen falta <b>3 pirámides</b> llenas de arena o arroz: la razón entre volúmenes es 3 : 1.',
 mat:['Prisma y pirámide huecos de igual base y altura','Arena o arroz','Embudo'],
 cfg:{vis:'llenado',vars:[rg('a','Lado de la base (a)','cm',2,10,1,6),rg('h','Altura (h)','cm',2,12,1,9),rg('n','Pirámides vertidas en el prisma','',0,3,1,0)],
  outs:[{id:'Vp',n:'Volumen del prisma',u:'cm³',d:0},{id:'Vq',n:'Volumen de la pirámide',u:'cm³',d:1},{id:'raz',n:'Razón prisma ÷ pirámide',d:2},{id:'pct',n:'Prisma lleno',u:'%',d:1}],tabla:['a','h','Vq','n','pct'],
  fx:v=>EX({Vp:v.a*v.a*v.h,Vq:v.a*v.a*v.h/3,raz:3,pct:Math.min(100,v.n*100/3)},{Vq:0.01,raz:0.01,pct:0.1}),
  tareas:[{t:'valor',txt:'Con a = 6 y h = 9, ¿cuál es el volumen de la pirámide?',ans:108,tolA:0.1,u:'cm³'},{t:'valor',txt:'¿Cuántas veces cabe el volumen de la pirámide en el del prisma (razón prisma ÷ pirámide)?',ans:3,tolA:0.01},{t:'meta',txt:'Vierte pirámides en el prisma hasta llenarlo por completo.',check:(v,o)=>{const ok=o.pct>=99.9;return{ok,msg:ok?'¡Lleno con 3 pirámides!':'Sube el número de pirámides vertidas hasta que el prisma esté al 100 %.'}}}],
  retos:[R('El volumen de una pirámide con igual base y altura que un prisma es…',['1/3 del volumen del prisma','la mitad','el doble','igual'],'Se necesitan 3 pirámides.'),R('Prisma de base 4 × 4 y altura 6: volumen…',['96 cm³','24 cm³','48 cm³','32 cm³'],'16 × 6.'),R('Pirámide de base 3 × 3 y altura 5: volumen…',['15 cm³','45 cm³','30 cm³','5 cm³'],'9 × 5 ÷ 3.')]},
 ana:['¿Qué ocurriría con la razón 3 : 1 si la base fuera un triángulo?','¿Por qué se necesita exactamente un tercio?'],
 ev:[MC('Para llenar un prisma con pirámides de igual base y altura se necesitan…',['3','2','4','6'],0,'La razón es 3 : 1.'),MC('V de una pirámide =',['(1/3)·Abase·h','Abase·h','2·Abase·h','Abase + h'],0,'Un tercio del prisma.'),MC('Prisma de 5 × 5 × 4: volumen',['100','80','20','50'],0,'25 × 4.')],
 conc:'Explica cómo comprobaste con el llenado que el volumen de la pirámide es un tercio del del prisma.',lim:'Bases cuadradas.'});

/* 28 */
add({c:'M07-011',n:'Capacidad y volumen',tema:'Relación capacidad – volumen',dif:1,
 obj:'Comprobar que 1 litro equivale a 1.000 cm³ midiendo recipientes y comparando su volumen con su capacidad.',comp:[C1,C2,C3],
 evid:['Calcula el volumen de un recipiente en cm³.','Convierte cm³ a mL y a litros.','Estima capacidades.'],
 teo:'El <b>volumen</b> es el espacio que ocupa un cuerpo; la <b>capacidad</b> es lo que cabe dentro de un recipiente. Un cubo de 10 cm de arista tiene V = 10 × 10 × 10 = 1.000 cm³ y cabe <b>1 litro</b>. Por tanto: <b>1 L = 1.000 mL = 1.000 cm³</b> y <b>1 mL = 1 cm³</b>. Para un recipiente rectangular: V = largo × ancho × alto.',
 mat:['Recipientes de plástico','Jeringa o probeta graduada','Regla'],
 cfg:{vis:'recipiente',vars:[rg('a','Largo','cm',2,30,1,10),rg('b','Ancho','cm',2,30,1,10),rg('c','Alto','cm',2,30,1,10)],
  outs:[{id:'V',n:'Volumen',u:'cm³',d:0},{id:'mL',n:'Capacidad',u:'mL',d:0},{id:'L',n:'Capacidad',u:'L',d:3}],tabla:['a','b','c','V','L'],
  fx:v=>{const V=v.a*v.b*v.c;return EX({V,mL:V,L:V/1000},{L:0.001})},
  tareas:[{t:'valor',txt:'Un recipiente de 10 × 10 × 20 cm, ¿cuántos litros guarda?',ans:2,tolA:0.001,u:'L'},{t:'valor',txt:'Un recipiente de 25 × 20 × 10 cm, ¿cuántos litros guarda?',ans:5,tolA:0.001,u:'L'},{t:'meta',txt:'Forma un recipiente que guarde exactamente 1,5 litros.',check:(v,o)=>{const ok=Math.abs(o.L-1.5)<0.0005;return{ok,msg:ok?'1.500 cm³ = 1,5 L (por ejemplo 10 × 10 × 15).':'Busca largo × ancho × alto = 1.500 cm³.'}}}],
  retos:[R('1 litro equivale a…',['1.000 cm³','100 cm³','10 cm³','10.000 cm³'],'Cubo de 10 cm de arista.'),R('1 cm³ equivale a…',['1 mL','1 L','10 mL','100 mL'],'1 mL = 1 cm³.'),R('Un cubo de 20 cm de arista tiene capacidad de…',['8 L','4 L','2 L','80 L'],'8.000 cm³ = 8 L.')]},
 ana:['¿Por qué una botella de 2 L no tiene el doble de arista que una de 1 L?','Mide un recipiente de tu casa y estima su capacidad.'],
 ev:[MC('2,5 L equivalen a…',['2.500 cm³','250 cm³','25 cm³','25.000 cm³'],0,'× 1.000.'),MC('Un recipiente de 5 × 4 × 10 cm tiene capacidad…',['200 mL','20 mL','2 L','2.000 mL'],0,'200 cm³.'),MC('El volumen se mide en…',['cm³','cm²','cm','kg'],0,'Unidades cúbicas.')],
 conc:'Explica por qué 1 litro equivale a 1.000 cm³.',lim:'Recipientes en forma de caja.'});

/* 29 */
add({c:'M07-012',n:'El juego de los signos',tema:'Multiplicación y división de enteros',dif:1,
 obj:'Descubrir la ley de los signos para multiplicar y dividir enteros con cartas rojas (negativas) y negras (positivas).',comp:[C1,C2,C3],
 evid:['Aplica la ley de los signos.','Multiplica y divide enteros.','Explica por qué (−)×(−) es positivo.'],
 teo:'<b>Ley de los signos</b>: signos iguales dan resultado <b>positivo</b> (+ · + = +, − · − = +) y signos distintos dan <b>negativo</b> (+ · − = −, − · + = −). Lo mismo para la división. Con las cartas: cuenta las cartas <b>rojas</b>; si son un número <b>par</b> (0 o 2), el resultado es <b>negro (positivo)</b>; si es <b>impar</b>, es <b>rojo (negativo)</b>. Dividir entre 0 no está definido.',
 mat:['Baraja con cartas rojas y negras','Cuaderno'],
 cfg:{vis:'cartas',vars:[rg('a','Primera carta (a)','',-12,12,1,-4),rg('b','Segunda carta (b)','',-12,12,1,3),sel('op','Operación',[['x','Multiplicar'],['d','Dividir']])],
  outs:[{id:'r',n:'Resultado',d:2},{id:'sg',n:'Signo (1 +, −1 −, 0 cero)',d:0}],tabla:['a','b','op','r'],
  fx:v=>{const nd=v.op==='d'&&v.b===0,r=nd?0:v.op==='x'?v.a*v.b:v.a/v.b;return Object.assign(EX({r,sg:Math.sign(r)},{r:0.01}),{_nd:nd})},
  tareas:[{t:'valor',txt:'Multiplica (−6) × (−7). ¿Cuánto da?',ans:42,tolA:0.01},{t:'valor',txt:'Divide (−12) ÷ (−3). ¿Cuánto da?',ans:4,tolA:0.01},{t:'meta',txt:'Multiplicando, encuentra dos cartas cuyo producto sea negativo y menor o igual que −50.',check:(v,o)=>{const ok=v.op==='x'&&o.r<=-50;return{ok,msg:ok?'Signos distintos y valores grandes: ¡negativo!':'Usa multiplicar con una carta roja y una negra de valores grandes.'}}}],
  retos:[R('(−) × (−) da…',['positivo','negativo','cero','depende del número'],'Signos iguales.'),R('(−) × (+) da…',['negativo','positivo','cero','depende del número'],'Signos distintos.'),R('(−20) ÷ 4 =',['−5','5','−16','80'],'Signos distintos: −.')]},
 ana:['¿Por qué (−3) × (−2) es positivo? Explícalo con las cartas.','¿Qué pasa si multiplicas tres números negativos?'],
 ev:[MC('(−8) × (−2) =',['16','−16','10','−10'],0,'Signos iguales.'),MC('(−18) ÷ 3 =',['−6','6','−15','15'],0,'Signos distintos.'),MC('(−1) × (−1) × (−1) =',['−1','1','3','0'],0,'Tres negativos: impar.')],
 conc:'Explica la ley de los signos con tus propias palabras.',lim:'Enteros de −12 a 12; la división puede dar decimales.'});

/* 30 */
add({c:'M07-013',n:'Homotecias con linterna',tema:'Homotecias · ampliaciones y reducciones',dif:3,
 obj:'Proyectar la sombra de una figura con una linterna para analizar ampliaciones y reducciones a través de la razón de homotecia.',comp:[C1,C2,C3],
 evid:['Relaciona distancias con la razón de ampliación.','Calcula el tamaño de la imagen.','Reconoce que el área cambia por k².'],
 teo:'Una <b>homotecia</b> con centro en la linterna transforma una figura en otra semejante. La <b>razón de ampliación</b> es <b>k = d ÷ d₁</b> (distancia a la pared ÷ distancia a la figura). Los <b>lados</b> se multiplican por k y las <b>áreas</b> por <b>k²</b>. Si k &gt; 1 hay <b>ampliación</b>; si k &lt; 1 hay <b>reducción</b> (se obtiene al ir de la sombra hacia la figura: k = d₁ ÷ d).',
 mat:['Linterna','Figura de cartón','Pared lisa','Cinta métrica'],
 cfg:{vis:'sombra',vars:[rg('s','Lado de la figura (s)','cm',5,20,5,10),rg('d1','Distancia linterna–figura (d₁)','cm',20,40,10,40),rg('d','Distancia linterna–pared (d)','cm',40,200,20,80)],
  outs:[{id:'k',n:'Razón de ampliación k',d:2},{id:'sl',n:'Lado de la sombra',u:'cm',d:1},{id:'ar',n:'Área de la sombra',u:'cm²',d:0}],tabla:['s','d1','d','k','sl'],
  fx:v=>{const k=v.d/v.d1;return EX({k,sl:v.s*k,ar:v.s*v.s*k*k},{k:0.01,sl:0.01})},
  graf:{x:'d',y:'sl',nx:'d (cm)',ny:'lado de la sombra (cm)',origen:true,u:'cm'},
  tareas:[{t:'valor',txt:'Con s = 10, d₁ = 40 y d = 120, ¿cuánto mide el lado de la sombra?',ans:30,tolA:0.1,u:'cm'},{t:'valor',txt:'Con s = 10, d₁ = 40 y d = 120, ¿cuántas veces es mayor el área de la sombra que el área de la figura?',ans:9,tolA:0.01},{t:'meta',txt:'Con s = 10, logra una sombra de 40 cm de lado.',check:(v,o)=>{const ok=v.s===10&&Math.abs(o.sl-40)<0.05;return{ok,msg:ok?'k = 4: ¡ampliación de razón 4!':'Necesitas k = 4: por ejemplo d₁ = 40 y d = 160.'}}}],
  retos:[R('Si la razón de ampliación es 3, el lado de la sombra es…',['3 veces el lado','9 veces el lado','la tercera parte','igual'],'Los lados se multiplican por k.'),R('Si k = 3, el área de la sombra es…',['9 veces el área','3 veces el área','6 veces el área','igual'],'Las áreas se multiplican por k².'),R('Para una reducción, la razón k debe ser…',['menor que 1','mayor que 1','igual a 1','negativa'],'k < 1.')]},
 ana:['¿Qué pasa con el tamaño de la sombra si acercas la linterna a la figura?','¿Por qué la sombra es semejante a la figura (misma forma, distinto tamaño)?'],
 ev:[MC('Una homotecia de razón 2 duplica…',['los lados','las áreas','los ángulos','las formas'],0,'Los ángulos no cambian; el área se cuadruplica.'),MC('Si k = 5, el área se multiplica por…',['25','5','10','2,5'],0,'k².'),MC('Los ángulos de una figura y su homotecia son…',['iguales','dobles','mitad','distintos'],0,'Figuras semejantes.')],
 conc:'Explica cómo cambian lados y áreas en una ampliación de razón k.',lim:'Linterna puntual, figura cuadrada; k ≥ 1.'});

/* 31 */
const SER={agua:{nm:'Agua',u:'m³',tar:3200,d:[18,20,17,25,22,19]},luz:{nm:'Energía',u:'kWh',tar:780,d:[120,135,128,160,150,142]}};
add({c:'M07-014',n:'Análisis de recibos públicos',tema:'Estadística · lectura de gráficos y promedios',dif:2,
 obj:'Leer el historial de consumo de recibos de agua y energía para interpretar gráficos de barras y calcular promedios.',comp:[C1,C2,C3],
 evid:['Lee un gráfico de barras.','Calcula el promedio.','Compara un valor con el promedio.'],
 teo:'Los recibos de servicios públicos muestran el <b>consumo histórico</b> en un gráfico de barras. El <b>promedio</b> (media aritmética) es la suma de los datos dividida entre cuántos son. Un mes por encima del promedio indica un consumo mayor que el habitual. El <b>valor a pagar</b> = consumo × tarifa por unidad. En agua se mide en <b>m³</b> y en energía en <b>kWh</b>.',
 mat:['Recibos reales (o copias)','Calculadora','Hoja cuadriculada'],
 cfg:{vis:'consumo',vars:[sel('ser','Recibo',[['agua','Agua (m³ al mes)'],['luz','Energía (kWh al mes)']]),rg('mes','Mes que miras','',1,6,1,1)],
  outs:[{id:'val',n:'Consumo del mes',d:0},{id:'prom',n:'Promedio de 6 meses',d:2},{id:'mx',n:'Mayor consumo',d:0},{id:'pago',n:'Valor a pagar',u:'$',d:0}],tabla:['ser','mes','val','prom'],
  fx:v=>{const S=SER[v.ser],d=S.d,pr=d.reduce((a,b)=>a+b,0)/d.length;return Object.assign(EX({val:d[v.mes-1],prom:pr,mx:Math.max(...d),pago:d[v.mes-1]*S.tar},{prom:0.01}),{_ser:d,_u:S.u,_nm:S.nm,_tar:S.tar})},
  tareas:[{t:'valor',txt:'En el recibo de AGUA, ¿cuál es el promedio de consumo de los 6 meses (en m³)?',ans:20.17,tolA:0.05,u:'m³'},{t:'valor',txt:'En el recibo de ENERGÍA, ¿cuál es el promedio de los 6 meses (en kWh)?',ans:139.17,tolA:0.05,u:'kWh'},{t:'valor',txt:'En energía, ¿cuánto se paga en el mes 4 (en pesos)?',ans:124800,tolA:1,u:'$'},{t:'meta',txt:'Señala el mes de MAYOR consumo de energía.',check:(v,o)=>{const ok=v.ser==='luz'&&v.mes===4;return{ok,msg:ok?'El mes 4 (septiembre) gastó 160 kWh.':'Elige energía y busca la barra más alta.'}}}],
  retos:[R('El promedio de 10, 20 y 30 es…',['20','30','60','10'],'60 ÷ 3.'),R('Un consumo mayor que el promedio significa que ese mes gastaste…',['más que lo habitual','menos que lo habitual','exactamente lo habitual','nada'],'Está por encima de la línea.'),R('Si 1 kWh cuesta $780, 100 kWh cuestan…',['$78.000','$7.800','$780.000','$800'],'780 × 100.')]},
 ana:['¿Qué hábitos te ayudarían a bajar el consumo en el mes más alto?','¿Qué información adicional trae un recibo real además del consumo?'],
 ev:[MC('El promedio de 4, 6 y 8 es…',['6','18','4','8'],0,'18 ÷ 3.'),MC('Una barra más alta que la línea del promedio indica…',['consumo mayor al promedio','consumo menor','error','tarifa más baja'],0,'Está arriba.'),MC('El agua del recibo se mide en…',['m³','kg','°C','V'],0,'Metros cúbicos.')],
 conc:'Explica cómo lees un gráfico de consumo y cómo calculas el promedio.',lim:'Datos de ejemplo; con recibos reales de tu casa el resultado cambia.'});

/* 32 */
const EST7={est:{u:'cm',d:[152,148,160,153,156,150,152,158,155],ext:190},cal:{u:'',d:[36,38,34,36,40,37,35,36,39],ext:46}};
add({c:'M07-015',n:'Media, mediana y moda en vivo',tema:'Medidas de tendencia central',dif:2,
 obj:'Calcular media, mediana y moda ordenando una fila de estudiantes por estatura o talla de calzado, y observar el efecto de un dato atípico.',comp:[C1,C2,C3],
 evid:['Ordena datos.','Calcula media, mediana y moda.','Explica el efecto de un dato extremo.'],
 teo:'La <b>media</b> es la suma de los datos dividida entre cuántos son. La <b>mediana</b> es el dato del centro cuando están ordenados (si son pares, el promedio de los dos centrales). La <b>moda</b> es el dato que más se repite. Un <b>dato atípico</b> (muy lejano) cambia mucho la media, pero casi no mueve la mediana ni la moda.',
 mat:['Cinta métrica','Lista de tallas de calzado','Cuaderno'],
 cfg:{vis:'estatura',vars:[sel('set','Datos',[['est','Estatura (cm)'],['cal','Talla de calzado']]),rg('n','Estudiantes en la fila','',5,9,1,9),sel('ext','Añadir un compañero atípico',[['no','No'],['si','Sí (muy alto / talla muy grande)']])],
  outs:[{id:'media',n:'Media',d:2},{id:'mediana',n:'Mediana',d:1},{id:'moda',n:'Moda',d:0}],tabla:['set','n','ext','media','mediana','moda'],
  fx:v=>{const S=EST7[v.set];let d=S.d.slice(0,v.n);if(v.ext==='si')d=d.concat([S.ext]);const s=d.slice().sort((a,b)=>a-b),n=s.length,me=s.reduce((a,b)=>a+b,0)/n,md=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,cnt={};s.forEach(x=>cnt[x]=(cnt[x]||0)+1);let mo=s[0],mc=0;s.forEach(x=>{if(cnt[x]>mc){mc=cnt[x];mo=x}});return Object.assign(EX({media:me,mediana:md,moda:mo},{media:0.01,mediana:0.1}),{_sorted:s})},
  tareas:[{t:'valor',txt:'Con ESTATURA, 9 estudiantes y sin dato atípico, ¿cuál es la media?',ans:153.78,tolA:0.05,u:'cm'},{t:'valor',txt:'Con los mismos datos, ¿cuál es la mediana?',ans:153,tolA:0.01,u:'cm'},{t:'valor',txt:'Con los mismos datos, ¿cuál es la moda?',ans:152,tolA:0.01,u:'cm'},{t:'meta',txt:'Añade al compañero atípico en ESTATURA con 9 estudiantes y observa: la media debe quedar más de 2 cm por encima de la mediana.',check:(v,o)=>{const ok=v.set==='est'&&v.ext==='si'&&v.n===9&&o.media-o.mediana>2;return{ok,msg:ok?'La media se dejó arrastrar por el dato extremo.':'Elige estatura, 9 estudiantes y añade al compañero atípico.'}}}],
  retos:[R('La mediana de 3, 5 y 9 es…',['5','9','3','17/3'],'El dato del centro.'),R('La moda de 2, 3, 3, 4, 3 es…',['3','2','4','15'],'Es el que más se repite.'),R('Un dato muy alejado de los demás afecta más a…',['la media','la mediana','la moda','a ninguna'],'La media usa todos los valores.')]},
 ana:['¿Por qué la mediana representa mejor al grupo cuando hay un dato muy extremo?','¿Hay casos en que una distribución tenga más de una moda?'],
 ev:[MC('La media de 2, 4, 6, 8 es…',['5','4','6','20'],0,'20 ÷ 4.'),MC('La mediana de 1, 2, 3, 4 es…',['2,5','2','3','10'],0,'(2 + 3) ÷ 2.'),MC('La moda de 5, 5, 6, 7 es…',['5','6','7','23'],0,'Se repite dos veces.')],
 conc:'Explica la diferencia entre media, mediana y moda.',lim:'Hasta 9 estudiantes más un dato atípico.'});

/* 33 */
add({c:'M07-016',n:'Urna de extracciones',tema:'Probabilidad con y sin reemplazo',dif:3,
 obj:'Calcular la probabilidad de sacar canicas de colores con y sin reemplazo y compararla con la frecuencia experimental.',comp:[C1,C2,C3],
 evid:['Calcula P(roja) en una urna.','Distingue eventos independientes (con reemplazo) y dependientes (sin reemplazo).','Compara teoría y experimento.'],
 teo:'<b>Probabilidad</b> = casos favorables ÷ casos posibles. <b>Con reemplazo</b>, la canica vuelve a la urna: las extracciones son <b>independientes</b> y P(dos rojas) = (r/N) × (r/N). <b>Sin reemplazo</b>, la canica no vuelve: la segunda extracción <b>depende</b> de la primera y P(dos rojas) = (r/N) × ((r−1)/(N−1)). Con muchas repeticiones, la <b>frecuencia experimental</b> se acerca a la teórica.',
 mat:['Bolsa opaca','Canicas de 3 colores','Tabla de conteo'],
 cfg:{vis:'urna',vars:[rg('r','Canicas rojas','',1,8,1,5),rg('az','Canicas azules','',1,8,1,3),rg('v','Canicas verdes','',0,5,1,2),sel('rep','Extracción',[['con','Con reemplazo'],['sin','Sin reemplazo']]),sel('n','Repeticiones del experimento',[[20,'20'],[100,'100'],[1000,'1000'],[10000,'10 000']])],
  outs:[{id:'p1',n:'P(1.ª roja)',u:'%',d:1},{id:'p2',n:'P(dos rojas seguidas)',u:'%',d:1},{id:'fr',n:'Frecuencia experimental de dos rojas',u:'%',d:1}],tabla:['r','rep','n','p2','fr'],
  fx:v=>{const N=v.r+v.az+v.v,p1=v.r/N,p2=v.rep==='con'?p1*p1:(v.r>1?p1*((v.r-1)/(N-1)):0),sd=Math.sqrt(p2*(1-p2)/(+v.n))*100;return{p1:p1*100,p2:p2*100,fr:p2*100,_res:{p1:0.1,p2:0.1,fr:0.1},_sd:{p1:0,p2:0,fr:sd},_N:N}},
  tareas:[{t:'valor',txt:'Con 5 rojas, 3 azules y 2 verdes, SIN reemplazo, ¿cuál es la probabilidad (en %) de sacar dos rojas seguidas?',ans:22.2,tolA:0.3,u:'%'},{t:'valor',txt:'Con las mismas canicas pero CON reemplazo, ¿cuál es la probabilidad (en %) de dos rojas seguidas?',ans:25,tolA:0.3,u:'%'},{t:'meta',txt:'Sin reemplazo, logra que sacar dos rojas seguidas sea IMPOSIBLE (0 %).',check:(v,o)=>{const ok=v.rep==='sin'&&o.p2===0;return{ok,msg:ok?'Con una sola roja, no puede salir otra después.':'Elige «sin reemplazo» y deja solo 1 canica roja.'}}}],
  retos:[R('Con reemplazo, la probabilidad de la 2.ª extracción…',['no cambia','aumenta','disminuye','es cero'],'La urna queda igual.'),R('En una urna con 4 rojas y 6 azules, P(roja) =',['40 %','4 %','60 %','10 %'],'4 ÷ 10.'),R('Sin reemplazo, tras sacar una roja, la probabilidad de otra roja…',['disminuye','aumenta','no cambia','es 100 %'],'Quedan menos rojas.')]},
 ana:['¿Cuándo son iguales P(dos rojas) con y sin reemplazo?','¿Cómo cambia la diferencia entre teoría y experimento cuando repites 10 000 veces?'],
 ev:[MC('P(sacar roja) en una urna con 3 rojas y 7 azules:',['30 %','3 %','70 %','10 %'],0,'3 ÷ 10.'),MC('Eventos independientes: ocurren…',['sin que uno cambie al otro','siempre juntos','nunca','solo sin reemplazo'],0,'Con reemplazo.'),MC('P(dos rojas) con reemplazo, P(roja) = 1/2:',['1/4','1/2','1','1/3'],0,'1/2 × 1/2.')],
 conc:'Explica la diferencia entre extraer con y sin reemplazo.',lim:'Resultados con azar real; cambian en cada medición.'});

/* 34 */
add({c:'M07-017',n:'Construcción de cometas geométricas',tema:'Cuadriláteros · diagonales y perímetro',dif:3,
 obj:'Diseñar cometas romboidales o rombos aplicando las propiedades de sus diagonales para calcular lados, perímetro y área.',comp:[C1,C2,C3],
 evid:['Relaciona diagonales y lados.','Calcula perímetro y área.','Distingue cometa y rombo.'],
 teo:'Un <b>cometa</b> (romboide) tiene dos pares de lados consecutivos iguales y <b>diagonales perpendiculares</b>. Si la diagonal horizontal D se cruza con la vertical (partes p y q), los lados miden <b>a = √((D/2)² + p²)</b> y <b>b = √((D/2)² + q²)</b>. <b>Perímetro = 2(a + b)</b> y <b>Área = D·(p + q) ÷ 2</b>. Si p = q, es un <b>rombo</b> (cuatro lados iguales).',
 mat:['Palos de balso o pitillos','Papel de seda','Hilo','Regla'],
 cfg:{vis:'cometa',vars:[sel('tipo','Figura',[['cometa','Cometa romboidal (p ≠ q)'],['rombo','Rombo (p = q)']]),rg('D','Diagonal horizontal (D)','cm',10,40,2,24),rg('p','Parte superior de la diagonal vertical (p)','cm',6,30,2,12),rg('q','Parte inferior (q)','cm',6,40,2,24)],
  outs:[{id:'a',n:'Lado corto a',u:'cm',d:2},{id:'b',n:'Lado largo b',u:'cm',d:2},{id:'per',n:'Perímetro',u:'cm',d:2},{id:'ar',n:'Área',u:'cm²',d:1}],tabla:['tipo','D','p','q','per','ar'],
  fx:v=>{const q=v.tipo==='rombo'?v.p:v.q,a=Math.sqrt(v.D*v.D/4+v.p*v.p),b=Math.sqrt(v.D*v.D/4+q*q);return Object.assign(EX({a,b,per:2*(a+b),ar:v.D*(v.p+q)/2},{a:0.01,b:0.01,per:0.01,ar:0.01}),{_qq:q})},
  tareas:[{t:'valor',txt:'Cometa con D = 24, p = 12 y q = 24 cm. ¿Cuál es el área?',ans:432,tolA:0.5,u:'cm²'},{t:'valor',txt:'Rombo con D = 24 y p = 12 cm. ¿Cuál es el perímetro?',ans:67.9,tolA:0.3,u:'cm'},{t:'meta',txt:'Diseña una cometa de área de al menos 600 cm² y perímetro de a lo sumo 150 cm.',check:(v,o)=>{const ok=o.ar>=600&&o.per<=150;return{ok,msg:ok?'Buen diseño: mucha tela, poco marco.':'Prueba D = 30, p = 20 y q = 30.'}}}],
  retos:[R('El área de un cometa o un rombo es…',['(D × d) ÷ 2','D × d','D + d','(D + d) ÷ 2'],'Mitad del producto de las diagonales.'),R('En un rombo las diagonales…',['se cortan en su punto medio y son perpendiculares','son iguales','no se cortan','son paralelas'],'Propiedad del rombo.'),R('Un rombo de lado 7 cm tiene perímetro…',['28 cm','14 cm','49 cm','21 cm'],'4 × 7.')]},
 ana:['¿Qué diferencia hay entre una cometa y un rombo en sus diagonales?','Si tu cometa debe usar 150 cm de varilla, ¿qué medidas elegirías?'],
 ev:[MC('Las diagonales de un cometa son…',['perpendiculares','paralelas','iguales siempre','curvas'],0,'Se cruzan a 90°.'),MC('Diagonales de 10 y 8 cm. Área:',['40 cm²','80 cm²','18 cm²','20 cm²'],0,'10·8 ÷ 2.'),MC('Un rombo tiene…',['4 lados iguales','2 lados iguales','ningún lado igual','3 lados iguales'],0,'Definición.')],
 conc:'Explica cómo usas las diagonales para calcular el área y el perímetro de una cometa.',lim:'Diagonales perpendiculares; medidas pares de 6 a 40 cm.'});

return L})();
