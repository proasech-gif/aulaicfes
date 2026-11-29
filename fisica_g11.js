/* AULA360 — Catálogo de Física · UNDÉCIMO (laboratorios 81–100 del inventario): oscilaciones, fluidos, electricidad, magnetismo y física moderna. */
window.FIS_G11=(function(){
const L=[];
const fm=(v,d)=>(+v).toFixed(d).replace('.',',');
const C1='Uso comprensivo del conocimiento científico',C2='Explicación de fenómenos',C3='Indagación';
const PV='Por verificar con los DBA oficiales del MEN (no se inventan códigos).',EST='Por verificar con los Estándares Básicos de Competencias del MEN.';
const MC=(q,o,ok,fb)=>({q,o,ok,fb});
const add=o=>{o.g=11;o.dba=PV;o.est=EST;o.area='Física';o.mot='banco';o.no=+o.c.slice(-3)+80;
 if(!o.proc){const k=(o.cfg.tareas||[]).length;o.proc=[{t:'Cambia los controles y observa el dibujo.',a:'cambia',n:3}];if(!o.cfg.sinMedir)o.proc.push({t:'Mide y registra al menos 5 datos en la tabla.',a:'mide',n:5});if(k)o.proc.push({t:'Completa las tareas (comprueba cada una).',a:'tarea_ok',n:k});o.proc.push({t:'Resuelve los retos.',a:'todo_ok'})}
 L.push(o)};
const sel=(id,n,opts)=>({id,n,tipo:'sel',opts});
const rg=(id,n,u,min,max,step,v)=>({id,n,u,min,max,step,v});
const R=(q,o,why)=>({q,o,ok:0,why});
const rad=a=>a*Math.PI/180,G=9.8,PI=Math.PI;
const RES=[[100,'100 Ω'],[220,'220 Ω'],[330,'330 Ω'],[470,'470 Ω']];

/* 81 */
add({c:'F11-001',n:'Péndulo simple: periodo, longitud y masa',tema:'Oscilaciones · péndulo',dif:2,
 obj:'Medir el periodo de un péndulo simple al variar longitud, masa y amplitud, y obtener la gravedad a partir de T² contra L.',comp:[C1,C2,C3],
 evid:['Identifica de qué variables depende el periodo.','Linealiza T² contra L.','Calcula g a partir de la pendiente.'],
 teo:'Para ángulos pequeños el <b>periodo</b> de un péndulo simple es <b>T = 2π·√(L/g)</b>: depende de la longitud y de g, <b>no de la masa</b> y casi no de la amplitud. Elevando al cuadrado: <b>T² = (4π²/g)·L</b>, una recta de pendiente 4π²/g ≈ 4,03 s²/m.',
 mat:['Hilo y soporte','Esfera con masa','Cronómetro','Cinta métrica'],
 cfg:{vis:'pendulo',vars:[rg('L','Longitud','m',0.2,1.5,0.1,0.5),rg('m','Masa','g',20,200,20,100),rg('amp','Amplitud','°',5,30,5,10)],anim:{v:'amp',dur:3000},
  outs:[{id:'T',n:'Periodo T',u:'s',d:3}],tabla:['L','m','amp','T'],
  fx:v=>({T:2*PI*Math.sqrt(v.L/G)*(1+Math.pow(rad(v.amp),2)/16),_res:{T:0.001},_sd:{T:0.004}}),
  graf:{x:'L',y:'T',fy:y=>y*y,nx:'L (m)',ny:'T² (s²)',origen:true,u:'s²/m'},
  tareas:[{t:'valor',txt:'Con L = 1,0 m y amplitud 10°, mide el periodo T.',ans:2.01,tolA:0.05,u:'s'},{t:'valor',txt:'Mide T para varias longitudes. La pendiente de T² contra L es 4π²/g. ¿Cuánto vale g (m/s²)?',ans:9.8,tol:0.08,u:'m/s²',pista:'g = 4π² / pendiente = 39,48 / pendiente'},{t:'valor',txt:'¿Qué longitud (m) debe tener el péndulo para un periodo de 2,0 s?',ans:0.99,tolA:0.06,u:'m',pista:'Prueba valores de L cerca de 1 m'}],
  retos:[R('Si se duplica la masa del péndulo, el periodo…',['No cambia','Se duplica','Se reduce a la mitad','Se cuadruplica'],'T no depende de la masa.'),R('Para duplicar el periodo hay que…',['Cuadruplicar la longitud','Duplicar la longitud','Duplicar la masa','Reducir la longitud a la mitad'],'T es proporcional a √L.'),R('La gráfica T² contra L es…',['Una recta','Una parábola','Una curva decreciente','Una constante'],'T² = (4π²/g)·L.')]},
 ana:['¿Por qué el periodo no depende de la masa?','¿Qué errores de medición tendría un cronómetro manual?'],
 ev:[MC('El periodo de un péndulo simple depende de…',['La longitud y la gravedad','La masa y la longitud','Solo la amplitud','La masa y la gravedad'],0,'T = 2π√(L/g).'),MC('Un péndulo de 1 m en la Luna (g menor) tendría un periodo…',['Mayor','Menor','Igual','Cero'],0,'Menor g implica mayor T.'),MC('La unidad del periodo es…',['Segundo','Hertz','Metro','Newton'],0,'Tiempo de una oscilación.')],
 conc:'Explica de qué depende el periodo del péndulo y qué valor de g obtuviste.',lim:'Ángulos pequeños; se ignora el rozamiento del aire y la masa del hilo.'});

/* 82 */
add({c:'F11-002',n:'Masa-resorte: movimiento armónico simple',tema:'Oscilaciones · MAS',dif:2,
 obj:'Medir el periodo de un sistema masa-resorte, comprobar que no depende de la amplitud y hallar la constante k.',comp:[C1,C2,C3],
 evid:['Relaciona T con m y k.','Obtiene k de la pendiente de T² contra m.','Reconoce que T no depende de la amplitud.'],
 teo:'En un <b>movimiento armónico simple</b> la fuerza restauradora es <b>F = −k·x</b> (ley de Hooke). El periodo es <b>T = 2π·√(m/k)</b>, por lo que <b>T² = (4π²/k)·m</b>. A mayor masa, más lento; a mayor constante k, más rápido. La amplitud no cambia el periodo.',
 mat:['Resorte','Masas de 50 g','Soporte','Cronómetro'],
 cfg:{vis:'masaresorte',vars:[rg('m','Masa','g',50,500,50,200),sel('k','Constante del resorte',[[10,'10 N/m'],[20,'20 N/m'],[40,'40 N/m']]),rg('amp','Amplitud','cm',2,8,2,4)],anim:{v:'amp',dur:3000},
  outs:[{id:'T',n:'Periodo T',u:'s',d:3}],tabla:['m','k','amp','T'],
  fx:v=>({T:2*PI*Math.sqrt(v.m/1000/v.k),_res:{T:0.001},_sd:{T:0.004}}),
  graf:{x:'m',y:'T',fx:x=>x/1000,fy:y=>y*y,nx:'m (kg)',ny:'T² (s²)',origen:true,u:'s²/kg'},
  tareas:[{t:'valor',txt:'Con k = 20 N/m mide T para varias masas. La pendiente de T² contra m (kg) es 4π²/k. ¿Cuánto vale k (N/m)?',ans:20,tol:0.08,u:'N/m',pista:'k = 39,48 / pendiente'},{t:'valor',txt:'Con m = 300 g y k = 40 N/m, ¿cuál es el periodo T?',ans:0.544,tolA:0.025,u:'s'},{t:'valor',txt:'Con m = 400 g y k = 10 N/m, ¿cuál es el periodo T?',ans:1.257,tolA:0.04,u:'s'}],
  retos:[R('Si se cuadruplica la masa, el periodo…',['Se duplica','Se cuadruplica','No cambia','Se reduce a la mitad'],'T es proporcional a √m.'),R('Si se usa un resorte más rígido (k mayor), el periodo…',['Disminuye','Aumenta','No cambia','Se duplica'],'T = 2π√(m/k).'),R('Al cambiar la amplitud de 2 a 8 cm, el periodo…',['No cambia','Aumenta mucho','Disminuye mucho','Se hace cero'],'En el MAS T es independiente de la amplitud.')]},
 ana:['¿Qué fuerza produce la oscilación?','¿En qué puntos del movimiento la velocidad es máxima?'],
 ev:[MC('La ley de Hooke dice que la fuerza del resorte es…',['Proporcional a la deformación','Constante','Proporcional al cuadrado de la deformación','Independiente de k'],0,'F = −k·x.'),MC('Si m = 1 kg y k = 4π² N/m, T vale…',['1 s','2 s','π s','4 s'],0,'T = 2π√(1/4π²) = 1 s.'),MC('En un MAS la energía total se reparte entre…',['Cinética y potencial elástica','Solo cinética','Solo potencial','Térmica y química'],0,'Se transforman una en otra.')],
 conc:'Explica cómo cambia el periodo con la masa y con k, y qué valor de k hallaste.',lim:'Resorte ideal sin masa y sin rozamiento.'});

/* 83 */
add({c:'F11-003',n:'Péndulo físico: varilla y momento de inercia',tema:'Oscilaciones · péndulo físico',dif:4,
 obj:'Medir el periodo de una varilla que oscila alrededor de distintos puntos de suspensión y compararlo con un péndulo simple equivalente.',comp:[C1,C2,C3],
 evid:['Reconoce que el periodo depende de la distribución de la masa.','Calcula la longitud del péndulo simple equivalente.','Halla el punto de periodo mínimo.'],
 teo:'Un <b>péndulo físico</b> es un cuerpo rígido que oscila alrededor de un eje. Su periodo es <b>T = 2π·√(I / (m·g·d))</b>, donde d es la distancia del eje al centro de masa. Para una varilla de longitud <b>ℓ</b>: <b>I = m·ℓ²/12 + m·d²</b> (teorema de Steiner). La <b>longitud equivalente</b> de un péndulo simple con el mismo periodo es <b>L_eq = (ℓ²/12 + d²)/d</b>. Con ℓ = 1 m.',
 mat:['Varilla de 1 m con orificios','Eje o clavo','Cronómetro'],
 cfg:{vis:'varilla',vars:[rg('d','Distancia del pivote al centro','m',0.1,0.5,0.05,0.3)],anim:{v:'d',dur:3000},
  outs:[{id:'T',n:'Periodo T',u:'s',d:3},{id:'Leq',n:'Longitud equivalente',u:'m',d:3}],tabla:['d','T','Leq'],
  fx:v=>{const k=(1/12+v.d*v.d)/v.d;return{T:2*PI*Math.sqrt(k/G),Leq:k,_res:{T:0.001,Leq:0.001},_sd:{T:0.004,Leq:0.003}}},
  tareas:[{t:'valor',txt:'Suspende la varilla de su extremo (d = 0,5 m). ¿Cuál es el periodo T?',ans:1.639,tolA:0.05,u:'s'},{t:'valor',txt:'Con d = 0,5 m, ¿cuál es la longitud equivalente L_eq del péndulo simple? (mírala en la tabla)',ans:0.667,tol:0.05,u:'m'},{t:'meta',txt:'Busca el punto de suspensión con el periodo MÍNIMO (prueba todos los valores de d).',check:(v,o)=>{const ok=Math.abs(v.d-0.3)<1e-6;return{ok,msg:ok?'Correcto: el mínimo está cerca de d = ℓ/√12 ≈ 0,29 m.':'Prueba varias posiciones y compara los periodos.'}}}],
  retos:[R('El centro de masa de una varilla uniforme está…',['En su punto medio','En un extremo','A un tercio','Fuera de ella'],'Por simetría.'),R('El teorema de Steiner dice que I = I_cm + …',['m·d²','m·d','m/d','d²'],'Se suma m·d².'),R('Un péndulo físico con el mismo periodo que un simple de longitud L_eq…',['Tiene la misma frecuencia','Tiene mayor masa','No oscila','Tiene menor energía'],'Es lo que significa «equivalente».')]},
 ana:['¿Por qué el periodo no crece siempre al alejar el pivote?','¿Qué pasaría si el pivote estuviera en el centro de masa?'],
 ev:[MC('El momento de inercia de una varilla de longitud ℓ respecto a su centro es…',['mℓ²/12','mℓ²/3','mℓ²','mℓ/2'],0,'Valor estándar.'),MC('Si el pivote coincide con el centro de masa (d → 0), el periodo…',['Tiende a infinito','Tiende a cero','Es 1 s','No cambia'],0,'No hay torque restaurador.'),MC('T = 2π√(I/(mgd)) se aplica a…',['Un péndulo físico','Un resorte','Un circuito RC','Una onda de luz'],0,'Cuerpo rígido que oscila.')],
 conc:'Explica cómo cambia el periodo según el punto de suspensión y dónde está el mínimo.',lim:'Pequeñas oscilaciones; sin rozamiento en el eje.'});

/* 84 */
add({c:'F11-004',n:'Torricelli: velocidad de salida de un líquido',tema:'Fluidos · Torricelli',dif:2,
 obj:'Medir la velocidad y el caudal de salida de agua por un orificio y comprobar v = √(2·g·h).',comp:[C1,C2,C3],
 evid:['Relaciona la velocidad de salida con la altura del agua.','Obtiene g de la pendiente de v contra √h.','Calcula el caudal Q = A·v.'],
 teo:'El teorema de <b>Torricelli</b> (caso de Bernoulli) dice que el agua sale por un orificio con <b>v = √(2·g·h)</b>, donde h es la altura del agua sobre el orificio. El <b>caudal</b> es <b>Q = A·v</b> con A el área del orificio. Al graficar v contra √h resulta una recta de pendiente √(2g) ≈ 4,43.',
 mat:['Botella o tanque con orificio','Regla','Probeta y cronómetro'],
 cfg:{vis:'torricelli',vars:[rg('h','Altura del agua','cm',10,60,10,40),sel('dia','Diámetro del orificio',[[4,'4 mm'],[6,'6 mm'],[8,'8 mm']])],anim:{v:'h',dur:3000},
  outs:[{id:'v',n:'Velocidad de salida',u:'m/s',d:2},{id:'Q',n:'Caudal',u:'cm³/s',d:1}],tabla:['h','dia','v','Q'],
  fx:v=>{const s=Math.sqrt(2*G*v.h/100),A=PI*Math.pow(v.dia/20,2);return{v:s,Q:A*s*100,_res:{v:0.01,Q:0.1},_sd:{v:0.025,Q:0.6}}},
  graf:{x:'h',y:'v',fx:x=>Math.sqrt(x/100),nx:'√h (m^½)',ny:'v (m/s)',origen:true,u:''},
  tareas:[{t:'valor',txt:'Con h = 40 cm, ¿cuál es la velocidad de salida v?',ans:2.8,tolA:0.12,u:'m/s'},{t:'valor',txt:'Con h = 40 cm y orificio de 8 mm, ¿cuál es el caudal Q?',ans:140.8,tolA:6,u:'cm³/s'},{t:'valor',txt:'Mide v para varias alturas. La pendiente de v contra √h es √(2g). ¿Cuánto vale g (m/s²)?',ans:9.8,tol:0.1,u:'m/s²',pista:'g = pendiente² / 2'}],
  retos:[R('Para duplicar la velocidad de salida, la altura debe…',['Cuadruplicarse','Duplicarse','Reducirse a la mitad','No cambiar'],'v es proporcional a √h.'),R('La velocidad de salida depende del diámetro del orificio?',['No, solo de la altura','Sí, mucho','Solo en el agua salada','Depende de la masa'],'v = √(2gh) no incluye el diámetro.'),R('El caudal Q es…',['Volumen por unidad de tiempo','Velocidad por masa','Presión por área','Altura por tiempo'],'Q = A·v.')]},
 ana:['¿Qué ocurre con el caudal si se duplica el diámetro del orificio?','¿Qué simplificaciones hace el modelo (viscosidad, nivel que baja)?'],
 ev:[MC('Con h = 20 cm, v es aproximadamente…',['2 m/s','20 m/s','0,2 m/s','9,8 m/s'],0,'√(2·9,8·0,2) ≈ 1,98.'),MC('Torricelli proviene de la conservación de…',['La energía','La carga','La masa atómica','El momento angular'],0,'Caso de Bernoulli.'),MC('Si el orificio se duplica en diámetro, el área se…',['Cuadruplica','Duplica','Reduce a la mitad','No cambia'],0,'A = πd²/4.')],
 conc:'Explica cómo depende la velocidad de salida de la altura y qué valor de g obtuviste.',lim:'Líquido ideal; el nivel se mantiene constante.'});

/* 85 */
add({c:'F11-005',n:'Venturi y principio de Bernoulli',tema:'Fluidos · Bernoulli',dif:3,
 obj:'Medir la diferencia de presión en un estrechamiento de un tubo y relacionarla con el cambio de velocidad del fluido.',comp:[C1,C2,C3],
 evid:['Aplica la ecuación de continuidad.','Relaciona presión y velocidad con Bernoulli.','Obtiene la densidad del fluido de una gráfica.'],
 teo:'Por <b>continuidad</b>, A₁·v₁ = A₂·v₂: donde el tubo se estrecha el fluido va más rápido. Por <b>Bernoulli</b> (sin cambio de altura): <b>P₁ − P₂ = ½·ρ·(v₂² − v₁²)</b>. Donde la velocidad es mayor, la presión es menor. El tubo principal tiene 40 mm de diámetro; el fluido es agua (ρ = 1000 kg/m³).',
 mat:['Tubo Venturi','Manómetros o tubos verticales','Bomba o caudal conocido'],
 cfg:{vis:'venturi',vars:[rg('v1','Velocidad en el tubo ancho','m/s',0.5,2,0.5,1),sel('D2','Diámetro de la garganta',[[20,'20 mm'],[25,'25 mm'],[30,'30 mm'],[35,'35 mm']])],anim:{v:'v1',dur:3000},
  outs:[{id:'v2',n:'Velocidad en la garganta',u:'m/s',d:2},{id:'dP',n:'Caída de presión',u:'Pa',d:0}],tabla:['v1','D2','v2','dP'],
  fx:v=>{const v2=v.v1*Math.pow(40/v.D2,2);return{v2,dP:0.5*1000*(v2*v2-v.v1*v.v1),_res:{v2:0.01,dP:10},_sd:{v2:0.02,dP:60}}},
  graf:{x:'v2',y:'dP',fx:(x,v)=>x*x-v.v1*v.v1,nx:'v₂² − v₁² (m²/s²)',ny:'ΔP (Pa)',origen:true,u:'Pa·s²/m²'},
  tareas:[{t:'valor',txt:'Con v₁ = 1 m/s y garganta de 20 mm, ¿cuál es la velocidad v₂?',ans:4,tolA:0.15,u:'m/s'},{t:'valor',txt:'Con v₁ = 1,5 m/s y garganta de 25 mm, ¿cuánto vale ΔP?',ans:6248,tolA:260,u:'Pa'},{t:'valor',txt:'Mide con varias gargantas. La pendiente de ΔP contra (v₂² − v₁²) es ½·ρ. ¿Cuánto vale la densidad ρ (kg/m³)?',ans:1000,tol:0.08,u:'kg/m³',pista:'ρ = 2 × pendiente'}],
  retos:[R('Donde el tubo se estrecha, la velocidad…',['Aumenta','Disminuye','No cambia','Se anula'],'Continuidad.'),R('Donde la velocidad es mayor, la presión es…',['Menor','Mayor','Igual','Infinita'],'Bernoulli.'),R('Si el diámetro de la garganta se reduce a la mitad, la velocidad allí se multiplica por…',['4','2','8','1/2'],'El área es proporcional a d².')]},
 ana:['¿Cómo explica Bernoulli que un avión se sostenga?','¿Qué efecto tendría la viscosidad en el experimento real?'],
 ev:[MC('La ecuación de continuidad expresa conservación de…',['La masa (caudal)','La carga','La energía térmica','El momento angular'],0,'A₁v₁ = A₂v₂.'),MC('En el estrechamiento la presión…',['Disminuye','Aumenta','Es la misma','Depende del color'],0,'Más velocidad, menos presión.'),MC('La unidad de presión en el SI es…',['Pascal','Newton','Joule','Watt'],0,'N/m².')],
 conc:'Explica la relación entre velocidad y presión que observaste y la densidad que obtuviste.',lim:'Fluido ideal, incompresible y sin viscosidad; mismo nivel.'});

/* 86 */
const FLU={gli:['Glicerina',1.0,1260],ace:['Aceite de motor',0.25,880],cha:['Champú',0.6,1030]};
add({c:'F11-006',n:'Viscosidad: ley de Stokes (esfera que cae)',tema:'Fluidos · viscosidad',dif:3,
 obj:'Medir el tiempo de caída de una esfera de acero en glicerina, aceite y champú y calcular la viscosidad de cada fluido.',comp:[C1,C2,C3],
 evid:['Calcula la velocidad límite.','Aplica la ley de Stokes para hallar η.','Compara fluidos y justifica con la viscosidad.'],
 teo:'Una esfera que cae en un fluido alcanza una <b>velocidad límite</b> cuando el peso se equilibra con el empuje y la fricción viscosa (<b>F = 6π·η·r·v</b>). Resulta <b>v = 2·r²·(ρ_esfera − ρ_fluido)·g / (9·η)</b>, o sea <b>η = 2·r²·(ρ_e − ρ_f)·g / (9·v)</b>. Datos: acero 7800 kg/m³; glicerina 1260, aceite 880, champú 1030 kg/m³. La caída medida es de 10 cm.',
 mat:['Probeta alta','Esferas de acero','Cronómetro','Glicerina, aceite, champú'],
 cfg:{vis:'stokes',vars:[sel('fl','Fluido',[['gli','Glicerina'],['ace','Aceite de motor'],['cha','Champú']]),sel('r','Radio de la esfera',[[1,'1 mm'],[1.5,'1,5 mm'],[2,'2 mm']])],anim:{v:'r',dur:3000},
  outs:[{id:'t',n:'Tiempo de caída (10 cm)',u:'s',d:2},{id:'vl',n:'Velocidad límite',u:'cm/s',d:2}],tabla:['fl','r','t','vl'],
  fx:v=>{const f=FLU[v.fl],r=v.r/1000,vv=2*r*r*(7800-f[2])*G/(9*f[1]);return{t:0.1/vv,vl:vv*100,_n:f[0],_res:{t:0.01,vl:0.01},_sd:{t:0.012,vl:0.03}}},
  tareas:[{t:'valor',txt:'Con glicerina y r = 2 mm, ¿cuál es la velocidad límite?',ans:5.7,tolA:0.3,u:'cm/s'},{t:'valor',txt:'Con aceite y r = 2 mm, mide la velocidad y calcula la viscosidad η del aceite.',ans:0.25,tol:0.12,u:'Pa·s',pista:'η = 2r²(ρe−ρf)g / (9v), con v en m/s'},{t:'valor',txt:'Con champú y r = 1,5 mm, mide la velocidad y calcula la viscosidad η del champú.',ans:0.6,tol:0.1,u:'Pa·s'}],
  retos:[R('Un fluido más viscoso hace que la esfera caiga…',['Más despacio','Más rápido','Igual','Hacia arriba'],'η grande, v pequeña.'),R('Si se duplica el radio de la esfera, la velocidad límite se…',['Cuadruplica','Duplica','Reduce a la mitad','No cambia'],'v es proporcional a r².'),R('La viscosidad se mide en…',['Pa·s','N','kg','m/s'],'Pascal-segundo.')]},
 ana:['¿Por qué la miel fluye más lento que el agua?','¿Qué pasa con la viscosidad de un aceite al calentarlo?'],
 ev:[MC('La fuerza de Stokes sobre una esfera es…',['6π·η·r·v','m·g','ρ·g·V','k·x'],0,'Fricción viscosa.'),MC('Al llegar a la velocidad límite, la aceleración es…',['Cero','g','Máxima','Negativa'],0,'Las fuerzas se equilibran.'),MC('De los tres fluidos, el más viscoso del modelo es…',['Glicerina','Aceite de motor','Champú','Todos iguales'],0,'η = 1,0 Pa·s.')],
 conc:'Explica cómo obtuviste la viscosidad y ordena los fluidos de menor a mayor.',lim:'Régimen laminar; se ignora el efecto de las paredes de la probeta.'});

/* 87 */
const COMP={r1:['Resistencia de 100 Ω',v=>v/100*1000],r2:['Resistencia de 330 Ω',v=>v/330*1000],bom:['Bombillo',v=>60*Math.pow(v,0.6)]};
add({c:'F11-007',n:'Ley de Ohm: resistencias y bombillo',tema:'Electricidad · Ohm',dif:2,
 obj:'Medir la corriente que circula por una resistencia y por un bombillo al variar el voltaje y reconocer qué elementos cumplen la ley de Ohm.',comp:[C1,C2,C3],
 evid:['Representa I contra V.','Obtiene R de la pendiente.','Distingue elementos óhmicos y no óhmicos.'],
 teo:'La <b>ley de Ohm</b> dice que <b>V = I·R</b>. En un elemento <b>óhmico</b> (una resistencia) la gráfica I contra V es una recta y la pendiente es 1/R. En un elemento <b>no óhmico</b> (un bombillo) el filamento se calienta, su resistencia aumenta y la gráfica se curva.',
 mat:['Fuente variable','Multímetro (amperímetro y voltímetro)','Resistencias','Bombillo'],
 cfg:{vis:'medidor',vars:[sel('comp','Elemento',[['r1','Resistencia de 100 Ω'],['r2','Resistencia de 330 Ω'],['bom','Bombillo']]),rg('V','Voltaje','V',1,12,1,6)],anim:{v:'V',dur:3000},
  outs:[{id:'I',n:'Corriente',u:'mA',d:1},{id:'Rm',n:'R = V/I',u:'Ω',d:1}],tabla:['comp','V','I','Rm'],
  fx:v=>{const I=COMP[v.comp][1](v.V);return{I,Rm:v.V/I*1000,_n:COMP[v.comp][0],_R:v.V/I*1000,_txt:COMP[v.comp][0],_res:{I:0.1,Rm:0.1},_sd:{I:0.25,Rm:0.5}}},
  graf:{x:'V',y:'I',nx:'V (V)',ny:'I (mA)',origen:true,u:'mA/V'},
  tareas:[{t:'valor',txt:'Con la resistencia de 100 Ω mide I para varios voltajes. La pendiente de I contra V es 1000/R. ¿Cuánto vale R (Ω)?',ans:100,tol:0.06,u:'Ω',pista:'R = 1000 / pendiente'},{t:'valor',txt:'Cambia a la resistencia de 330 Ω (borra la tabla antes) y halla R con la pendiente.',ans:330,tol:0.06,u:'Ω'},{t:'valor',txt:'Con el bombillo y V = 9 V, ¿cuánto vale R = V/I?',ans:40.1,tolA:2.5,u:'Ω'}],
  retos:[R('La gráfica I–V de una resistencia óhmica es…',['Una recta que pasa por el origen','Una curva','Una constante','Una parábola'],'I = V/R.'),R('Al aumentar el voltaje, la resistencia del bombillo…',['Aumenta','Disminuye','No cambia','Se hace cero'],'El filamento se calienta.'),R('Si V = 6 V y R = 100 Ω, la corriente es…',['60 mA','6 mA','600 mA','0,6 mA'],'I = V/R = 0,06 A.')]},
 ana:['¿Por qué el bombillo no cumple la ley de Ohm?','¿Cómo cambiaría la gráfica con una resistencia mayor?'],
 ev:[MC('La ley de Ohm es…',['V = I·R','V = I/R','R = V·I','I = V·R'],0,'Relación entre voltaje, corriente y resistencia.'),MC('La pendiente de I contra V es…',['1/R','R','V','I'],0,'I = V/R.'),MC('La unidad de resistencia es…',['Ohmio','Voltio','Amperio','Vatio'],0,'Símbolo Ω.')],
 conc:'Explica cómo distinguiste un elemento óhmico de uno que no lo es.',lim:'Modelo del bombillo simplificado (I = 60·V^0,6 mA).'});

/* 88 */
const MATR={nic:['Nicrom',1.1],cu:['Cobre',0.017],con:['Constantán',0.49]};
add({c:'F11-008',n:'Resistividad de un alambre: longitud, grosor y material',tema:'Electricidad · resistividad',dif:3,
 obj:'Medir la resistencia de alambres de distinto material, longitud y diámetro, y calcular la resistividad.',comp:[C1,C2,C3],
 evid:['Relaciona R con L y con el área.','Obtiene ρ de la pendiente de R contra L.','Compara materiales conductores.'],
 teo:'La <b>resistencia</b> de un alambre es <b>R = ρ·L / A</b>, con ρ la <b>resistividad</b> del material, L la longitud y A = π·d²/4 el área de la sección. Al duplicar la longitud, R se duplica; al duplicar el diámetro, R baja a la cuarta parte. En <b>Ω·mm²/m</b>: nicrom 1,10; constantán 0,49; cobre 0,017.',
 mat:['Alambres de nicrom, cobre y constantán','Multímetro','Cinta métrica','Calibrador'],
 cfg:{vis:'alambre',vars:[sel('mat','Material',[['nic','Nicrom'],['cu','Cobre'],['con','Constantán']]),rg('L','Longitud','m',0.5,2,0.5,1),rg('d','Diámetro','mm',0.2,0.6,0.1,0.4)],anim:{v:'L',dur:3000},
  outs:[{id:'R',n:'Resistencia',u:'Ω',d:3}],tabla:['mat','L','d','R'],
  fx:v=>({R:MATR[v.mat][1]*v.L/(PI*v.d*v.d/4),_res:{R:0.001},_sd:{R:0.01}}),
  graf:{x:'L',y:'R',nx:'L (m)',ny:'R (Ω)',origen:true,u:'Ω/m'},
  tareas:[{t:'valor',txt:'Con nicrom y d = 0,4 mm mide R para varias longitudes. ρ = pendiente × A, con A = 0,1257 mm². ¿Cuánto vale ρ (Ω·mm²/m)?',ans:1.1,tol:0.08,u:'Ω·mm²/m'},{t:'valor',txt:'Cambia a constantán con d = 0,4 mm (borra la tabla antes) y halla ρ de la misma manera.',ans:0.49,tol:0.08,u:'Ω·mm²/m'},{t:'valor',txt:'Con nicrom, L = 1,5 m y d = 0,2 mm, ¿cuál es R?',ans:52.5,tolA:2.5,u:'Ω'}],
  retos:[R('Si se duplica la longitud del alambre, la resistencia…',['Se duplica','Se reduce a la mitad','Se cuadruplica','No cambia'],'R es proporcional a L.'),R('Si se duplica el diámetro, la resistencia…',['Se reduce a la cuarta parte','Se reduce a la mitad','Se duplica','No cambia'],'A es proporcional a d².'),R('El material que mejor conduce de los tres es…',['Cobre','Nicrom','Constantán','Todos igual'],'Menor resistividad.')]},
 ana:['¿Por qué los cables de la casa son de cobre y las resistencias de calefacción de nicrom?','¿Qué efecto tiene la temperatura sobre la resistividad?'],
 ev:[MC('La resistencia de un alambre es proporcional a…',['La longitud','El diámetro','El voltaje','La corriente'],0,'R = ρL/A.'),MC('Si el área se duplica, R…',['Se reduce a la mitad','Se duplica','No cambia','Se cuadruplica'],0,'R es inversamente proporcional a A.'),MC('La resistividad depende de…',['El material','La longitud','El diámetro','La corriente'],0,'Es propiedad del material.')],
 conc:'Explica cómo depende R de L, de d y del material y qué resistividades obtuviste.',lim:'Temperatura constante de 20 °C.'});

/* 89 */
add({c:'F11-009',n:'Circuitos en serie y en paralelo',tema:'Electricidad · circuitos',dif:2,
 obj:'Medir la corriente y el voltaje en circuitos con dos resistencias en serie y en paralelo, y calcular la resistencia equivalente.',comp:[C1,C2,C3],
 evid:['Calcula la resistencia equivalente.','Compara la distribución de corriente y voltaje.','Justifica por qué las casas usan conexiones en paralelo.'],
 teo:'En <b>serie</b> la corriente es la misma y los voltajes se suman: <b>R_eq = R₁ + R₂</b>. En <b>paralelo</b> el voltaje es el mismo y las corrientes se suman: <b>1/R_eq = 1/R₁ + 1/R₂</b>. La fuente es de 12 V.',
 mat:['Fuente de 12 V','Dos resistencias','Multímetro','Cables'],
 cfg:{vis:'serpar',vars:[sel('cfg','Conexión',[['s','Serie'],['p','Paralelo']]),sel('R1','Resistencia R₁',RES),sel('R2','Resistencia R₂',RES)],anim:{v:'R1',dur:3000},
  outs:[{id:'I',n:'Corriente total',u:'mA',d:1},{id:'V1',n:'Voltaje en R₁',u:'V',d:2},{id:'Req',n:'Resistencia equivalente',u:'Ω',d:1}],tabla:['cfg','R1','R2','I','V1','Req'],
  fx:v=>{const s=v.cfg==='s',Req=s?v.R1+v.R2:v.R1*v.R2/(v.R1+v.R2),I=12/Req*1000;return{I,V1:s?I/1000*v.R1:12,Req,_res:{I:0.1,V1:0.01,Req:0.1},_sd:{I:0.3,V1:0.02,Req:0.5}}},
  tareas:[{t:'valor',txt:'En serie con R₁ = 100 Ω y R₂ = 220 Ω, ¿cuál es la corriente total?',ans:37.5,tolA:1.6,u:'mA'},{t:'valor',txt:'En paralelo con R₁ = 100 Ω y R₂ = 220 Ω, ¿cuál es la resistencia equivalente?',ans:68.75,tolA:3,u:'Ω'},{t:'valor',txt:'En serie con R₁ = 330 Ω y R₂ = 470 Ω, ¿cuánto vale el voltaje en R₁?',ans:4.95,tolA:0.25,u:'V'}],
  retos:[R('En un circuito en serie, la corriente en cada resistencia es…',['La misma','Distinta','Cero','Doble'],'Un solo camino.'),R('La resistencia equivalente en paralelo es…',['Menor que la menor de las dos','Mayor que la mayor','Igual a la suma','Siempre 100 Ω'],'Más caminos, menos resistencia.'),R('Las bombillas de una casa se conectan en…',['Paralelo','Serie','Ninguna','Cruz'],'Cada una recibe el voltaje completo y funciona sola.')]},
 ana:['¿Qué pasa en cada circuito si una resistencia se quema (se abre)?','¿Por qué en paralelo la corriente total es mayor?'],
 ev:[MC('En serie, R_eq =',['R₁ + R₂','R₁·R₂','1/R₁ + 1/R₂','R₁ − R₂'],0,'Se suman.'),MC('En paralelo, el voltaje en cada resistencia es…',['El mismo de la fuente','La mitad','Cero','Distinto'],0,'Están conectadas a los mismos puntos.'),MC('Dos resistencias iguales de 100 Ω en paralelo dan…',['50 Ω','200 Ω','100 Ω','25 Ω'],0,'R/2.')],
 conc:'Explica en qué se diferencian la corriente y el voltaje en serie y en paralelo.',lim:'Fuente ideal y cables sin resistencia.'});

/* 90 */
add({c:'F11-010',n:'Leyes de Kirchhoff: nodos y mallas',tema:'Electricidad · Kirchhoff',dif:3,
 obj:'Medir las corrientes de un circuito con una resistencia en serie y dos en paralelo y comprobar las leyes de los nodos y de las mallas.',comp:[C1,C2,C3],
 evid:['Verifica que I₁ = I₂ + I₃ en el nodo.','Verifica que la suma de caídas de voltaje en la malla es la fem.','Calcula corrientes con las leyes.'],
 teo:'<b>Ley de los nodos</b>: la suma de las corrientes que entran a un nodo es igual a la suma de las que salen (<b>I₁ = I₂ + I₃</b>). <b>Ley de las mallas</b>: en un camino cerrado, la suma de las caídas de voltaje es igual a la fem: <b>V = I₁·R₁ + I₂·R₂</b>. R₁ está en serie con la fuente; R₂ y R₃ están en paralelo.',
 mat:['Fuente','Tres resistencias','Multímetro'],
 cfg:{vis:'kirch',vars:[sel('V','Fuente',[[6,'6 V'],[9,'9 V'],[12,'12 V']]),sel('R1','R₁',RES),sel('R2','R₂',RES),sel('R3','R₃',RES)],anim:{v:'V',dur:3000},
  outs:[{id:'I1',n:'Corriente I₁',u:'mA',d:1},{id:'I2',n:'Corriente I₂',u:'mA',d:1},{id:'I3',n:'Corriente I₃',u:'mA',d:1}],tabla:['V','R1','R2','R3','I1','I2','I3'],
  fx:v=>{const R23=v.R2*v.R3/(v.R2+v.R3),I1=v.V/(v.R1+R23),Vn=v.V-I1*v.R1;return{I1:I1*1000,I2:Vn/v.R2*1000,I3:Vn/v.R3*1000,_res:{I1:0.1,I2:0.1,I3:0.1},_sd:{I1:0.25,I2:0.25,I3:0.25}}},
  tareas:[{t:'valor',txt:'Con V = 12 V, R₁ = 100, R₂ = 220 y R₃ = 330 Ω, ¿cuánto vale I₁?',ans:51.7,tolA:2.5,u:'mA'},{t:'valor',txt:'Con V = 12 V, R₁ = 100 y R₂ = R₃ = 220 Ω, ¿cuánto vale I₂?',ans:28.6,tolA:1.6,u:'mA'},{t:'valor',txt:'Con V = 9 V, R₁ = 330 y R₂ = R₃ = 470 Ω, calcula R₁·I₁ + R₂·I₂ (en voltios). ¿Cuánto da?',ans:9,tol:0.06,u:'V',pista:'Pasa las corrientes a amperios'}],
  retos:[R('La ley de los nodos expresa conservación de…',['La carga','La energía mecánica','La masa','La temperatura'],'No se acumula carga en un nodo.'),R('La ley de las mallas expresa conservación de…',['La energía','La carga','La masa','La presión'],'Sube y baja de potencial: suma cero.'),R('Si I₂ = 30 mA e I₃ = 20 mA, I₁ vale…',['50 mA','10 mA','600 mA','25 mA'],'I₁ = I₂ + I₃.')]},
 ana:['¿Se cumple la ley de los nodos con tus datos? ¿Qué diferencias hay y por qué?','¿Cómo usarías las leyes si el circuito tuviera dos fuentes?'],
 ev:[MC('En un nodo, I_entra =',['I_sale','0','V/R','R/V'],0,'Conservación de la carga.'),MC('La suma de caídas de voltaje en una malla cerrada es igual a…',['La fem de la fuente','Cero siempre','La corriente','La resistencia'],0,'Conservación de la energía.'),MC('Gustav Kirchhoff formuló…',['Dos leyes de circuitos','La ley de Ohm','La ley de Faraday','La ley de Coulomb'],0,'Nodos y mallas.')],
 conc:'Explica cómo verificaste las leyes de Kirchhoff con tus mediciones.',lim:'Fuente ideal y amperímetro ideal.'});

/* 91 */
const RX={1:220,2:470,3:680};
add({c:'F11-011',n:'Puente de Wheatstone: resistencia desconocida',tema:'Electricidad · Wheatstone',dif:3,
 obj:'Equilibrar un puente de Wheatstone para determinar el valor de resistencias desconocidas.',comp:[C1,C2,C3],
 evid:['Reconoce la condición de equilibrio (Vg = 0).','Calcula Rx con la proporción.','Evalúa la precisión del método.'],
 teo:'El <b>puente de Wheatstone</b> compara resistencias. Cuando el galvanómetro marca cero (<b>puente equilibrado</b>), no pasa corriente por él y se cumple <b>Rx / R₃ = R₂ / R₁</b>. Aquí R₁ = 100 Ω y R₂ = k·100 Ω, así que <b>Rx = k·R₃</b>. El método es muy preciso porque solo se busca el cero.',
 mat:['Cuatro resistencias','Resistencia variable','Galvanómetro','Fuente de 5 V'],
 cfg:{vis:'wheat',vars:[sel('x','Resistencia desconocida',[[1,'Resistencia A'],[2,'Resistencia B'],[3,'Resistencia C']]),sel('k','Razón k = R₂/R₁',[[0.5,'0,5'],[1,'1'],[2,'2'],[5,'5']]),rg('R3','Resistencia patrón R₃','Ω',10,1000,10,100)],anim:{v:'R3',dur:3000},
  outs:[{id:'Vg',n:'Tensión del galvanómetro',u:'mV',d:1}],tabla:['x','k','R3','Vg'],
  fx:v=>{const rx=RX[v.x];return{Vg:5000*(rx/(v.R3+rx)-v.k/(1+v.k)),_res:{Vg:0.1},_sd:{Vg:0.05}}},
  tareas:[{t:'meta',txt:'Equilibra el puente para la resistencia A con k = 1 (Vg = 0).',check:(v,o)=>{const ok=v.x===1&&v.k===1&&Math.abs(o.Vg)<0.5;return{ok,msg:ok?'Puente equilibrado: Rx = R₃.':'Elige A, k = 1 y mueve R₃ hasta que Vg sea cero.'}}},{t:'valor',txt:'Equilibra el puente para la resistencia B (con k = 1). ¿Cuánto vale Rx?',ans:470,tol:0.03,u:'Ω'},{t:'valor',txt:'Con la resistencia C y k = 2, equilibra el puente. ¿Cuánto vale Rx? (Rx = k·R₃)',ans:680,tol:0.03,u:'Ω'}],
  retos:[R('Cuando el puente está equilibrado, la corriente por el galvanómetro es…',['Cero','Máxima','La de la fuente','Negativa siempre'],'Los dos puntos están al mismo potencial.'),R('Si k = 2 y R₃ = 100 Ω en equilibrio, Rx vale…',['200 Ω','50 Ω','100 Ω','400 Ω'],'Rx = k·R₃.'),R('La ventaja del método de Wheatstone es que…',['Solo requiere detectar el cero','No usa resistencias','No necesita fuente','Mide corriente exacta'],'Es un método de cero.')]},
 ana:['¿Por qué es más preciso buscar el cero que medir directamente?','¿Qué errores tendría si las resistencias patrón no fueran exactas?'],
 ev:[MC('En equilibrio, la condición es…',['R₁·Rx = R₂·R₃ (invertida según el montaje)','Rx = 0','R₃ = 0','V = 0'],0,'Razones iguales.'),MC('El puente de Wheatstone sirve para…',['Medir resistencias','Medir temperatura','Medir masas','Generar luz'],0,'Resistencias desconocidas.'),MC('Un galvanómetro mide…',['Corrientes muy pequeñas','Masas','Distancias','Tiempos'],0,'Detecta paso de corriente.')],
 conc:'Explica cómo equilibraste el puente y qué valores de Rx obtuviste.',lim:'Resistencias ideales y fuente estable.'});

/* 92 */
add({c:'F11-012',n:'Carga y descarga de un capacitor (circuito RC)',tema:'Electricidad · circuito RC',dif:4,
 obj:'Medir el voltaje de un capacitor durante su carga y descarga y obtener la constante de tiempo τ = R·C.',comp:[C1,C2,C3],
 evid:['Reconoce el comportamiento exponencial.','Linealiza con logaritmo natural.','Obtiene τ de la pendiente.'],
 teo:'Un capacitor se carga y se descarga de forma <b>exponencial</b>. En la <b>descarga</b>: <b>V = V₀·e^(−t/τ)</b>; en la <b>carga</b>: <b>V = V₀·(1 − e^(−t/τ))</b>, con <b>τ = R·C</b> (la constante de tiempo). Al graficar ln(V/V₀) contra t en la descarga se obtiene una recta de pendiente −1/τ. V₀ = 5 V. (kΩ·µF = ms.)',
 mat:['Capacitor','Resistencia','Fuente de 5 V','Multímetro y cronómetro'],
 cfg:{vis:'rc',vars:[sel('modo','Proceso',[['carga','Carga'],['descarga','Descarga']]),sel('R','Resistencia',[[4.7,'4,7 kΩ'],[10,'10 kΩ'],[22,'22 kΩ']]),sel('C','Capacitor',[[47,'47 µF'],[100,'100 µF'],[220,'220 µF']]),rg('t','Tiempo','s',0,5,0.25,0)],anim:{v:'t',dur:4000},
  outs:[{id:'V',n:'Voltaje del capacitor',u:'V',d:2}],tabla:['modo','R','C','t','V'],
  fx:v=>{const tau=v.R*v.C/1000;return{V:v.modo==='carga'?5*(1-Math.exp(-v.t/tau)):5*Math.exp(-v.t/tau),_tau:tau,_res:{V:0.01},_sd:{V:0.02}}},
  graf:{x:'t',y:'V',fy:(y,v)=>v.modo==='descarga'?Math.log(y/5):Math.log(1-y/5),nx:'t (s)',ny:'ln(V/V₀) (descarga)',origen:true,u:'1/s'},
  tareas:[{t:'valor',txt:'Descarga con R = 10 kΩ y C = 100 µF. Mide V para t = 0,25 a 2 s. La pendiente de ln(V/V₀) es −1/τ. ¿Cuánto vale τ?',ans:1,tol:0.1,u:'s',pista:'τ = −1 / pendiente'},{t:'valor',txt:'Carga con R = 22 kΩ y C = 47 µF. ¿Cuál es el voltaje a t = 1 s?',ans:3.1,tolA:0.13,u:'V'},{t:'meta',txt:'Consigue una constante de tiempo τ = 0,47 s con los valores de R y C disponibles.',check:(v,o)=>{const ok=Math.abs(v.R*v.C/1000-0.47)<0.01;return{ok,msg:ok?'τ = R·C = 0,47 s.':'Recuerda: τ = R·C (kΩ·µF = ms).'}}}],
  retos:[R('Después de un tiempo igual a τ, en la carga el capacitor alcanza aproximadamente…',['63 % de V₀','37 % de V₀','100 % de V₀','50 % de V₀'],'1 − e⁻¹ ≈ 0,63.'),R('Si se duplica R, el capacitor se carga…',['Más despacio','Más rápido','Igual','Nunca'],'τ aumenta.'),R('La unidad de τ es…',['Segundo','Faradio','Ohmio','Voltio'],'R·C tiene unidades de tiempo.')]},
 ana:['¿Por qué la carga es rápida al comienzo y lenta al final?','¿Qué aplicaciones tiene un circuito RC (flash, temporizadores)?'],
 ev:[MC('La constante de tiempo de un circuito RC es…',['R·C','R/C','R + C','C/R'],0,'τ = R·C.'),MC('En la descarga, V disminuye…',['Exponencialmente','Linealmente','No cambia','Aumenta'],0,'V = V₀e^(−t/τ).'),MC('Con R = 10 kΩ y C = 100 µF, τ vale…',['1 s','10 s','0,1 s','1000 s'],0,'10 000 Ω × 0,0001 F = 1 s.')],
 conc:'Explica cómo obtuviste τ y cómo cambia con R y C.',lim:'Fuente ideal y capacitor sin fugas.'});

/* 93 */
const CAP={c1:[100,'Solo C₁'],c2:[220,'Solo C₂'],s:[68.75,'Serie'],p:[320,'Paralelo']};
add({c:'F11-013',n:'Capacitores en serie y en paralelo',tema:'Electricidad · capacitores',dif:3,
 obj:'Medir la carga almacenada por capacitores solos, en serie y en paralelo, y calcular la capacitancia equivalente.',comp:[C1,C2,C3],
 evid:['Obtiene C como pendiente de Q contra V.','Calcula C_eq en serie y en paralelo.','Compara con las resistencias.'],
 teo:'La <b>capacitancia</b> es <b>C = Q/V</b>: la carga almacenada por voltio. En <b>paralelo</b> las capacitancias se suman: <b>C_eq = C₁ + C₂</b>. En <b>serie</b>: <b>1/C_eq = 1/C₁ + 1/C₂</b> (al revés que las resistencias). C₁ = 100 µF y C₂ = 220 µF.',
 mat:['Capacitores de 100 µF y 220 µF','Fuente variable','Multímetro'],
 cfg:{vis:'capac',vars:[sel('cfg','Montaje',[['c1','Solo C₁'],['c2','Solo C₂'],['s','Serie'],['p','Paralelo']]),rg('V','Voltaje','V',2,12,2,6)],anim:{v:'V',dur:3000},
  outs:[{id:'C',n:'Capacitancia',u:'µF',d:1},{id:'Q',n:'Carga almacenada',u:'µC',d:0}],tabla:['cfg','V','C','Q'],
  fx:v=>{const c=CAP[v.cfg][0];return{C:c,Q:c*v.V,_res:{C:0.1,Q:1},_sd:{C:0.5,Q:3}}},
  graf:{x:'V',y:'Q',nx:'V (V)',ny:'Q (µC)',origen:true,u:'µF'},
  tareas:[{t:'valor',txt:'En serie, mide Q para varios voltajes. La pendiente de Q contra V es la capacitancia equivalente. ¿Cuánto vale?',ans:68.75,tol:0.07,u:'µF'},{t:'valor',txt:'En paralelo (borra la tabla antes), ¿cuánto vale la capacitancia equivalente por la pendiente?',ans:320,tol:0.07,u:'µF'},{t:'valor',txt:'En serie con V = 10 V, ¿qué carga Q almacena?',ans:687.5,tolA:20,u:'µC'}],
  retos:[R('En paralelo, la capacitancia equivalente es…',['La suma','Menor que la menor','El producto','Cero'],'C_eq = C₁ + C₂.'),R('En serie, la capacitancia equivalente es…',['Menor que la menor','Mayor que la mayor','La suma','Siempre 100 µF'],'Se suman los inversos.'),R('La unidad de capacitancia es…',['Faradio','Henrio','Ohmio','Tesla'],'1 F = 1 C/V.')]},
 ana:['¿Por qué los montajes de capacitores se comportan al revés que las resistencias?','¿Qué pasaría con la carga si se duplica el voltaje?'],
 ev:[MC('C = Q/V significa que…',['A igual voltaje, más C almacena más carga','C es el voltaje','C no depende de nada','Q es la energía'],0,'Es proporcional.'),MC('Dos capacitores iguales de 100 µF en serie dan…',['50 µF','200 µF','100 µF','25 µF'],0,'C/2.'),MC('Dos capacitores iguales de 100 µF en paralelo dan…',['200 µF','50 µF','100 µF','10 µF'],0,'Se suman.')],
 conc:'Explica cómo obtuviste cada capacitancia y la regla para serie y paralelo.',lim:'Capacitores ideales, sin fugas.'});

/* 94 */
add({c:'F11-014',n:'Fuerza magnética sobre un conductor con corriente',tema:'Magnetismo · fuerza de Lorentz',dif:3,
 obj:'Medir la fuerza que un campo magnético ejerce sobre un conductor con corriente y comprobar F = B·I·L.',comp:[C1,C2,C3],
 evid:['Relaciona F con I y B.','Obtiene B de la pendiente.','Aplica la regla de la mano derecha para la dirección.'],
 teo:'Un conductor de longitud L con corriente I en un campo magnético B recibe una fuerza <b>F = B·I·L·sen θ</b>; aquí el conductor es perpendicular al campo (sen θ = 1) y L = 5 cm. Su <b>dirección</b> se obtiene con la <b>regla de la mano derecha</b>: al invertir la corriente (o el campo), la fuerza cambia de sentido. Es el principio del motor eléctrico.',
 mat:['Imán de herradura','Varilla conductora','Fuente de corriente','Balanza o dinamómetro'],
 cfg:{vis:'lorentz',vars:[sel('B','Campo magnético',[[0.1,'0,1 T'],[0.2,'0,2 T'],[0.3,'0,3 T']]),rg('I','Corriente','A',0,5,0.5,2),sel('pol','Sentido de la corriente',[['n','Normal'],['i','Invertido']])],anim:{v:'I',dur:3000},
  outs:[{id:'F',n:'Fuerza',u:'mN',d:1}],tabla:['B','I','pol','F'],
  fx:v=>({F:(v.pol==='n'?1:-1)*50*v.B*v.I,_res:{F:0.1},_sd:{F:0.25}}),
  graf:{x:'I',y:'F',nx:'I (A)',ny:'F (mN)',origen:true,u:'mN/A'},
  tareas:[{t:'valor',txt:'Con B = 0,2 T mide F para varias corrientes. La pendiente de F contra I es B·L (en mN/A, con L = 0,05 m). ¿Cuánto vale B (T)?',ans:0.2,tol:0.08,u:'T',pista:'B = pendiente / 50'},{t:'valor',txt:'Con B = 0,3 T e I = 3,5 A, ¿cuál es la fuerza?',ans:52.5,tolA:2,u:'mN'},{t:'meta',txt:'Invierte la corriente para que la fuerza sea hacia abajo (F negativa) y de al menos 15 mN en valor absoluto.',check:(v,o)=>{const ok=o.F<=-15;return{ok,msg:ok?'La fuerza se invirtió con la corriente.':'Cambia el sentido y sube B o I.'}}}],
  retos:[R('Si se duplica la corriente, la fuerza…',['Se duplica','Se cuadruplica','No cambia','Se reduce a la mitad'],'F = B·I·L.'),R('Si se invierte el sentido de la corriente, la fuerza…',['Cambia de sentido','Se anula','Se duplica','No cambia'],'La dirección depende de I y B.'),R('La unidad del campo magnético es…',['Tesla','Weber','Faradio','Ohmio'],'1 T = N/(A·m).')]},
 ana:['¿Cómo usa un motor eléctrico esta fuerza?','¿Qué pasa si el conductor es paralelo al campo?'],
 ev:[MC('F = B·I·L·sen θ es máxima cuando θ =',['90°','0°','180°','45°'],0,'sen 90° = 1.'),MC('Con B = 0,2 T, I = 2 A y L = 0,05 m, F vale…',['0,02 N','0,2 N','2 N','0,002 N'],0,'0,2·2·0,05 = 0,02 N.'),MC('La regla de la mano derecha permite hallar…',['La dirección de la fuerza','La masa','La resistencia','La temperatura'],0,'Relaciona I, B y F.')],
 conc:'Explica cómo depende la fuerza de B, I y del sentido de la corriente.',lim:'Campo uniforme; conductor perpendicular al campo.'});

/* 95 */
add({c:'F11-015',n:'Campo magnético de una bobina (solenoide)',tema:'Magnetismo · Biot–Savart / Ampère',dif:3,
 obj:'Medir el campo magnético en el centro de una bobina al variar la corriente y el número de espiras.',comp:[C1,C2,C3],
 evid:['Relaciona B con I y N.','Obtiene N a partir de la pendiente.','Reconoce que el campo es casi uniforme dentro.'],
 teo:'Dentro de un <b>solenoide</b> largo el campo es casi uniforme: <b>B = μ₀·N·I / L</b>, con μ₀ = 4π×10⁻⁷ T·m/A y L la longitud de la bobina (aquí 10 cm). Más espiras o más corriente, más campo. Este campo proviene de sumar (Biot–Savart) el aporte de cada espira.',
 mat:['Bobina de alambre esmaltado','Fuente','Sonda de campo magnético o brújula'],
 cfg:{vis:'solenoide',vars:[rg('N','Espiras','',50,400,50,100),rg('I','Corriente','A',0,3,0.5,1)],anim:{v:'I',dur:3000},
  outs:[{id:'B',n:'Campo B en el centro',u:'mT',d:2}],tabla:['N','I','B'],
  fx:v=>({B:4*PI*1e-7*v.N*v.I/0.1*1000,_res:{B:0.01},_sd:{B:0.03}}),
  graf:{x:'I',y:'B',nx:'I (A)',ny:'B (mT)',origen:true,u:'mT/A'},
  tareas:[{t:'valor',txt:'Con N = 200 mide B para varias corrientes. N = pendiente (mT/A) × 79,6. ¿Cuántas espiras indica tu pendiente?',ans:200,tol:0.08,u:'espiras'},{t:'valor',txt:'Con N = 400 e I = 2,5 A, ¿cuánto vale B?',ans:12.57,tolA:0.5,u:'mT'},{t:'valor',txt:'¿Cuántas espiras (aprox.) se necesitan para B = 5 mT con I = 2 A? Compruébalo en la simulación.',ans:200,tol:0.1,u:'espiras'}],
  retos:[R('Si se duplica el número de espiras, B…',['Se duplica','Se cuadruplica','No cambia','Se reduce a la mitad'],'B es proporcional a N.'),R('Si no hay corriente, el campo es…',['Cero','Máximo','Constante','Negativo'],'Sin corriente no hay campo.'),R('Dentro de un solenoide largo el campo es…',['Casi uniforme','Nulo','Mayor en el borde','Aleatorio'],'Líneas paralelas y densas.')]},
 ana:['¿Qué pasaría si se introduce un núcleo de hierro?','¿Cómo se parece una bobina a un imán de barra?'],
 ev:[MC('μ₀ es…',['La permeabilidad del vacío','La carga del electrón','La velocidad de la luz','La constante de Planck'],0,'4π×10⁻⁷ T·m/A.'),MC('El campo del solenoide aumenta si aumenta…',['La corriente','La longitud','La temperatura del aire','El color del alambre'],0,'B = μ₀NI/L.'),MC('El campo de un solenoide se obtiene sumando el de cada espira según…',['Biot–Savart','Ohm','Snell','Newton'],0,'Ley de Biot–Savart.')],
 conc:'Explica cómo dependen B de la corriente y de las espiras y qué pendiente obtuviste.',lim:'Solenoide largo ideal; se ignora el efecto de los bordes.'});

/* 96 */
add({c:'F11-016',n:'Transformador: relación de espiras y voltaje',tema:'Electromagnetismo · transformadores',dif:3,
 obj:'Medir el voltaje del secundario de un transformador al variar el número de espiras y la tensión del primario.',comp:[C1,C2,C3],
 evid:['Relaciona Vs/Vp con Ns/Np.','Distingue transformador elevador y reductor.','Interpreta la eficiencia.'],
 teo:'Un <b>transformador</b> funciona por <b>inducción electromagnética</b> (solo con corriente alterna). En el caso ideal: <b>Vs / Vp = Ns / Np</b>. Si Ns > Np, <b>eleva</b> el voltaje; si Ns < Np, lo <b>reduce</b>. En este modelo la eficiencia es del 95 %: Vs = 0,95·Vp·Ns/Np. La potencia no se crea: si el voltaje sube, la corriente baja.',
 mat:['Núcleo de hierro','Dos bobinas','Fuente de corriente alterna','Multímetro'],
 cfg:{vis:'trafo',vars:[rg('Vp','Tensión del primario','V',2,12,2,6),rg('Np','Espiras del primario','',100,800,100,400),rg('Ns','Espiras del secundario','',100,800,100,200)],anim:{v:'Vp',dur:3000},
  outs:[{id:'Vs',n:'Tensión del secundario',u:'V',d:2}],tabla:['Vp','Np','Ns','Vs'],
  fx:v=>({Vs:0.95*v.Vp*v.Ns/v.Np,_res:{Vs:0.01},_sd:{Vs:0.03}}),
  graf:{x:'Ns',y:'Vs',fx:x=>x/100,nx:'Ns (centenas de espiras)',ny:'Vs (V)',origen:true,u:'V'},
  tareas:[{t:'valor',txt:'Con Vp = 12 V, Np = 400 y Ns = 200, ¿cuál es Vs?',ans:5.7,tolA:0.25,u:'V'},{t:'valor',txt:'Pon Np = 100 y Vp = 10 V. Mide Vs para varios Ns. ¿Cuánto vale la pendiente (V por cada 100 espiras del secundario)?',ans:9.5,tol:0.06,u:'V'},{t:'meta',txt:'Con Vp ≤ 12 V, consigue un voltaje secundario de al menos 20 V (transformador elevador).',check:(v,o)=>{const ok=o.Vs>=20&&v.Vp<=12&&v.Ns>v.Np;return{ok,msg:ok?'Ns > Np: el transformador eleva el voltaje.':'Aumenta Ns respecto a Np.'}}}],
  retos:[R('Un transformador funciona con…',['Corriente alterna','Corriente continua constante','Luz','Sonido'],'Se necesita flujo magnético variable.'),R('Si Ns = 2·Np, el voltaje del secundario es aproximadamente…',['El doble del primario','La mitad','Igual','Cero'],'Vs/Vp = Ns/Np.'),R('Si el voltaje sube en un transformador ideal, la corriente…',['Baja','Sube','Es igual','Se anula'],'P = V·I se conserva.')]},
 ana:['¿Por qué se transporta la energía eléctrica a alto voltaje?','¿Por qué un transformador no funciona con una pila?'],
 ev:[MC('Ns/Np = 10 indica un transformador…',['Elevador','Reductor','Que no funciona','De corriente continua'],0,'Más espiras en el secundario.'),MC('El principio físico del transformador es…',['La inducción electromagnética','El efecto fotoeléctrico','La reflexión','La conducción térmica'],0,'Ley de Faraday.'),MC('Con Vp = 100 V y relación Ns/Np = 0,1 (ideal), Vs vale…',['10 V','1000 V','100 V','1 V'],0,'Vs = Vp·Ns/Np.')],
 conc:'Explica cómo se relacionan voltajes y espiras y qué eficiencia observaste.',lim:'Modelo con eficiencia fija de 95 %; sin pérdidas por histéresis variables.'});

/* 97 */
add({c:'F11-017',n:'Doble rendija de Young: longitud de onda de la luz',tema:'Óptica ondulatoria · interferencia',dif:4,
 obj:'Medir la separación entre franjas brillantes y determinar la longitud de onda de un láser.',comp:[C1,C2,C3],
 evid:['Relaciona Δy con λ, L y d.','Obtiene λ a partir de la pendiente.','Compara colores.'],
 teo:'Al pasar luz coherente por <b>dos rendijas</b> muy cercanas se forma un patrón de <b>interferencia</b> de franjas brillantes y oscuras. La separación entre franjas es <b>Δy = λ·L / d</b>, con λ la longitud de onda, L la distancia a la pantalla y d la separación de las rendijas. Es la prueba clásica de que la luz es una <b>onda</b>.',
 mat:['Láser','Doble rendija','Pantalla','Cinta métrica'],
 cfg:{vis:'young',vars:[sel('laser','Color del láser',[[650,'Rojo (650 nm)'],[532,'Verde (532 nm)'],[450,'Azul (450 nm)']]),sel('d','Separación de las rendijas',[[0.2,'0,20 mm'],[0.25,'0,25 mm'],[0.3,'0,30 mm'],[0.5,'0,50 mm']]),rg('L','Distancia a la pantalla','m',1,4,1,2)],anim:{v:'L',dur:3000},
  outs:[{id:'dy',n:'Separación entre franjas Δy',u:'mm',d:2}],tabla:['laser','d','L','dy'],
  fx:v=>({dy:v.laser*1e-9*v.L/(v.d*1e-3)*1000,_lam:v.laser,_res:{dy:0.01},_sd:{dy:0.06}}),
  graf:{x:'L',y:'dy',nx:'L (m)',ny:'Δy (mm)',origen:true,u:'mm/m'},
  tareas:[{t:'valor',txt:'Con láser rojo y d = 0,25 mm, mide Δy para L = 1 a 4 m. λ(nm) = pendiente (mm/m) × d (mm) × 1000. ¿Cuánto vale λ?',ans:650,tol:0.07,u:'nm'},{t:'valor',txt:'Con láser azul, d = 0,2 mm y L = 3 m, ¿cuánto vale Δy?',ans:6.75,tolA:0.35,u:'mm'},{t:'valor',txt:'Con láser verde, d = 0,25 mm y L = 4 m, ¿cuánto vale Δy?',ans:8.51,tolA:0.4,u:'mm'}],
  retos:[R('Si se reduce la separación entre las rendijas, las franjas…',['Se separan más','Se juntan','No cambian','Desaparecen sin patrón'],'Δy es inversamente proporcional a d.'),R('La luz azul (menor λ) produce franjas…',['Más juntas que la roja','Más separadas que la roja','Iguales','Sin franjas'],'Δy es proporcional a λ.'),R('El experimento de Young demuestra que la luz…',['Se comporta como onda','Es solo partícula','No existe','Es sonido'],'Solo las ondas interfieren.')]},
 ana:['¿Qué pasaría si solo hubiera una rendija?','¿Cómo se podrían medir longitudes de onda con un CD?'],
 ev:[MC('Δy = λL/d. Si L se duplica, Δy…',['Se duplica','Se reduce a la mitad','No cambia','Se cuadruplica'],0,'Proporcional a L.'),MC('Las franjas brillantes son interferencia…',['Constructiva','Destructiva','Nula','Térmica'],0,'Las ondas llegan en fase.'),MC('Una longitud de onda típica de luz visible es…',['500 nm','5 m','5 mm','5 km'],0,'Entre 400 y 700 nm.')],
 conc:'Explica cómo obtuviste la longitud de onda y qué te dice sobre la naturaleza de la luz.',lim:'Rendijas ideales y luz perfectamente coherente.'});

/* 98 */
add({c:'F11-018',n:'Polarización de la luz: ley de Malus',tema:'Óptica ondulatoria · polarización',dif:3,
 obj:'Medir la intensidad de luz tras dos polarizadores con distinto ángulo y comprobar la ley de Malus.',comp:[C1,C2,C3],
 evid:['Relaciona I con cos²θ.','Obtiene I₀ de la pendiente.','Explica el efecto de un tercer polarizador.'],
 teo:'La luz es una onda <b>transversal</b> y se puede <b>polarizar</b>. Un polarizador deja pasar solo la componente del campo eléctrico en su dirección. La luz natural pierde la mitad al pasar por el primero. Entre dos polarizadores con ángulo θ: <b>I = I₀·cos²θ</b> (<b>ley de Malus</b>). Si se pone un tercer polarizador a 45° entre dos cruzados, ¡vuelve a pasar luz!',
 mat:['Luz','Tres filtros polarizadores','Medidor de luz (luxómetro)'],
 cfg:{vis:'malus',vars:[rg('th','Ángulo del analizador','°',0,90,5,0),sel('tres','Montaje',[['no','Dos polarizadores'],['si','Con un tercero a 45°']])],anim:{v:'th',dur:3000},
  outs:[{id:'I',n:'Intensidad',u:'lux',d:0}],tabla:['th','tres','I'],
  fx:v=>({I:v.tres==='si'?250*Math.pow(Math.cos(rad(v.th-45)),2):500*Math.pow(Math.cos(rad(v.th)),2),_res:{I:1},_sd:{I:2.5}}),
  graf:{x:'th',y:'I',fx:x=>Math.pow(Math.cos(rad(x)),2),nx:'cos²θ',ny:'I (lux)',origen:true,u:'lux'},
  tareas:[{t:'valor',txt:'Con dos polarizadores mide I para varios ángulos. La pendiente de I contra cos²θ es la intensidad I₀ tras el primer polarizador. ¿Cuánto vale?',ans:500,tol:0.06,u:'lux'},{t:'valor',txt:'Con dos polarizadores y θ = 60°, ¿cuál es la intensidad?',ans:125,tolA:8,u:'lux'},{t:'valor',txt:'Con el tercer polarizador a 45° y θ = 90°, ¿cuál es la intensidad? (con dos polarizadores cruzados sería casi 0)',ans:125,tolA:8,u:'lux'}],
  retos:[R('Con polarizadores cruzados (θ = 90°) la intensidad es…',['Casi cero','Máxima','La mitad','La misma'],'cos²90° = 0.'),R('Poner un tercer polarizador entre dos cruzados…',['Deja pasar algo de luz','Bloquea todo','Duplica la luz','No cambia nada'],'Cada filtro proyecta la polarización.'),R('La polarización demuestra que la luz es una onda…',['Transversal','Longitudinal','Sonora','Térmica'],'Solo las transversales se polarizan.')]},
 ana:['¿Por qué las gafas de sol polarizadas reducen el brillo del agua?','¿Qué pasa con la energía que bloquea el filtro?'],
 ev:[MC('La ley de Malus es…',['I = I₀·cos²θ','I = I₀·senθ','I = I₀/θ','I = I₀+θ'],0,'Proyección al cuadrado.'),MC('Con θ = 45° entre dos polarizadores, I vale…',['La mitad de I₀','Cero','I₀','El doble'],0,'cos²45° = 0,5.'),MC('Las ondas sonoras en el aire se pueden polarizar?',['No, son longitudinales','Sí','Solo de noche','Solo con filtros'],0,'La polarización exige ondas transversales.')],
 conc:'Explica cómo cambia la intensidad con el ángulo y qué hace el tercer polarizador.',lim:'Polarizadores ideales, sin absorción adicional.'});

/* 99 */
add({c:'F11-019',n:'Efecto fotoeléctrico con LED: constante de Planck',tema:'Física moderna · cuantización',dif:4,
 obj:'Medir el voltaje de umbral de LED de distintos colores y estimar la constante de Planck.',comp:[C1,C2,C3],
 evid:['Relaciona la energía del fotón con la frecuencia.','Linealiza V contra 1/λ.','Calcula h con su unidad.'],
 teo:'La luz está formada por <b>fotones</b> de energía <b>E = h·f = h·c/λ</b>. Un LED se enciende cuando cada electrón gana al menos esa energía: <b>e·V_umbral = h·c/λ</b>. Entonces <b>V_umbral = (h·c/e)·(1/λ)</b>: una recta cuya pendiente permite hallar la <b>constante de Planck h</b> (≈ 6,63×10⁻³⁴ J·s). Para h = pendiente × e/c con 1/λ en µm⁻¹: <b>h = pendiente × 5,344×10⁻³⁴</b>.',
 mat:['LED de seis colores','Fuente variable','Multímetro','Resistencia de protección'],
 cfg:{vis:'led',vars:[sel('led','LED',[[400,'Violeta (400 nm)'],[470,'Azul (470 nm)'],[525,'Verde (525 nm)'],[590,'Amarillo (590 nm)'],[630,'Rojo (630 nm)'],[700,'Rojo profundo (700 nm)']]),rg('V','Voltaje aplicado','V',0,3.5,0.05,2)],anim:{v:'V',dur:3000},
  outs:[{id:'I',n:'Corriente',u:'mA',d:1},{id:'Von',n:'Voltaje de umbral',u:'V',d:2}],tabla:['led','V','I','Von'],
  fx:v=>{const von=1239.84/v.led;return{I:Math.min(30,Math.max(0,(v.V-von)*40)),Von:von,_res:{I:0.1,Von:0.01},_sd:{I:0.1,Von:0.012}}},
  graf:{x:'led',y:'Von',fx:x=>1000/x,nx:'1/λ (µm⁻¹)',ny:'V umbral (V)',origen:true,u:'V·µm'},
  tareas:[{t:'valor',txt:'¿Cuál es el voltaje de umbral del LED verde (525 nm)?',ans:2.36,tolA:0.08,u:'V'},{t:'valor',txt:'Mide el umbral de los seis LED. h = pendiente × 5,344 ×10⁻³⁴. ¿Cuánto vale h (en unidades de 10⁻³⁴ J·s)?',ans:6.63,tol:0.08,u:'×10⁻³⁴ J·s',pista:'Multiplica la pendiente (V·µm) por 5,344'},{t:'meta',txt:'Con V = 2,0 V, elige un LED que SÍ encienda (I > 0).',check:(v,o)=>{const ok=Math.abs(v.V-2)<1e-6&&o.I>0;return{ok,msg:ok?'Su umbral es menor de 2 V: fotones menos energéticos (rojo).':'Prueba LED de longitud de onda larga.'}}}],
  retos:[R('Los fotones azules tienen, respecto a los rojos…',['Más energía','Menos energía','La misma','Ninguna'],'E = hc/λ, menor λ, mayor E.'),R('Los LED azules necesitan un voltaje de umbral…',['Mayor que los rojos','Menor que los rojos','Igual','Cero'],'Más energía por fotón.'),R('El efecto fotoeléctrico fue explicado por…',['Einstein (fotones)','Newton','Ohm','Torricelli'],'Cuantización de la luz, 1905.')]},
 ana:['¿Por qué un LED violeta necesita más voltaje que uno rojo?','¿Qué valor de h obtuviste y cuánto difiere del valor aceptado?'],
 ev:[MC('La energía de un fotón es…',['E = h·f','E = m·g·h','E = ½mv²','E = V·I'],0,'Planck–Einstein.'),MC('La constante de Planck vale aproximadamente…',['6,63×10⁻³⁴ J·s','9,8 m/s²','3×10⁸ m/s','1,6×10⁻¹⁹ C'],0,'Constante fundamental.'),MC('A menor longitud de onda, la energía del fotón…',['Es mayor','Es menor','Es igual','Es cero'],0,'E = hc/λ.')],
 conc:'Explica cómo obtuviste h y qué indica sobre la naturaleza cuántica de la luz.',lim:'Modelo ideal; en LED reales el umbral difiere unas décimas de voltio.'});

/* 100 */
const ESP={hg:{n:'Fluorescente (Hg)',l:[[405,30],[436,70],[546,100],[578,45]]},h:{n:'Hidrógeno',l:[[410,15],[434,25],[486,60],[656,100]]},na:{n:'Sodio',l:[[568,10],[589,100]]},sol:{n:'Luz solar',cont:true,dark:[393,397,431,486,527,589,656]}};
const DD=1600;
add({c:'F11-020',n:'Espectroscopía: huellas de la luz (CD como rejilla)',tema:'Física moderna · espectros atómicos',dif:4,
 obj:'Usar un CD como rejilla de difracción para localizar las líneas espectrales de distintas fuentes y calcular sus longitudes de onda.',comp:[C1,C2,C3],
 evid:['Calcula λ = d·senθ.','Identifica líneas brillantes y oscuras.','Relaciona cada elemento con su espectro.'],
 teo:'Una <b>rejilla de difracción</b> (un CD, con separación entre surcos d ≈ 1600 nm) separa la luz en sus colores: <b>λ = d·senθ</b> (primer orden). Los gases excitados emiten <b>espectros de líneas</b>: cada elemento tiene su <b>huella</b>, porque sus electrones solo pueden saltar entre niveles de energía definidos. La luz solar es un espectro continuo con <b>líneas oscuras</b> (absorción de los gases de la atmósfera solar).',
 mat:['CD','Lámpara fluorescente, tubo de hidrógeno y sodio','Linterna','Transportador'],
 cfg:{vis:'espectro',vars:[sel('fu','Fuente de luz',[['hg','Fluorescente (Hg)'],['h','Hidrógeno'],['na','Sodio'],['sol','Luz solar']]),rg('th','Ángulo de observación','°',14,27,0.1,20)],anim:{v:'th',dur:3000},
  outs:[{id:'lam',n:'Longitud de onda λ = d·senθ',u:'nm',d:0},{id:'I',n:'Intensidad de la línea',u:'%',d:0}],tabla:['fu','th','lam','I'],
  fx:v=>{const lam=DD*Math.sin(rad(v.th)),e=ESP[v.fu];let I=2;if(e.cont){I=85;e.dark.forEach(d=>{I-=60*Math.exp(-Math.pow((lam-d)/5,2))})}else e.l.forEach(([l,a])=>{I+=a*Math.exp(-Math.pow((lam-l)/5,2))});return{lam,I:Math.max(0,I),_lines:e.l,_cont:!!e.cont,_dark:e.dark,_lamc:lam,_res:{lam:1,I:1},_sd:{lam:0.1,I:0.8}}},
  tareas:[{t:'meta',txt:'Fluorescente (Hg): encuentra la línea verde más intensa (I ≥ 85 %).',check:(v,o)=>{const ok=v.fu==='hg'&&o.I>=85;return{ok,msg:ok?'La línea verde del mercurio está cerca de 546 nm.':'Elige Hg y recorre el ángulo hasta el verde (cerca de 20°).'}}},{t:'valor',txt:'Hidrógeno: ¿cuál es la longitud de onda de su línea roja (la más intensa)?',ans:656,tol:0.03,u:'nm',pista:'Barre el ángulo y busca el máximo de intensidad'},{t:'valor',txt:'Sodio: ¿cuál es la longitud de onda de su línea amarilla principal?',ans:589,tol:0.025,u:'nm'}],
  retos:[R('Cada elemento emite un espectro…',['Propio, como una huella','Igual al de los demás','Sin líneas','Siempre continuo'],'Niveles de energía distintos.'),R('La luz del Sol muestra líneas oscuras porque…',['Gases la absorben','Se apagó','Es un láser','No hay luz'],'Espectro de absorción.'),R('La rejilla de difracción separa los colores porque…',['λ distinta da ángulo distinto','Los colores pesan distinto','Calienta la luz','Absorbe el verde'],'λ = d·senθ.')]},
 ana:['¿Cómo saben los astrónomos de qué está hecha una estrella?','¿Por qué el hidrógeno muestra solo unas pocas líneas?'],
 ev:[MC('Un espectro de líneas brillantes proviene de…',['Un gas excitado','Una lámpara incandescente','El Sol directo','Un espejo'],0,'Emisión de fotones en saltos de nivel.'),MC('Con d = 1600 nm y θ = 20°, λ es aproximadamente…',['547 nm','1600 nm','320 nm','700 nm'],0,'1600·sen 20° = 547.'),MC('Las líneas oscuras del espectro solar indican…',['Elementos que absorben luz','Falta de luz','Errores del CD','Luz polarizada'],0,'Espectro de absorción.')],
 conc:'Explica cómo identificaste las líneas de cada fuente y qué te dicen sobre la estructura del átomo.',lim:'Solo primer orden; rejilla ideal con d = 1600 nm; intensidades relativas aproximadas.'});

return L})();
