/* Hoja de respuestas de AulaICFES (estilo ICFES: una hoja por sesión, burbujas A B C D): se adapta al número de preguntas (hasta 134).
   La misma función dibuja la hoja para imprimir y entrega las posiciones que usa el lector de fotos. */
const HOJA=(function(){
const PX=8,PW=210,PH=297;           // 8 píxeles por mm, hoja A4
const NDIG=11,NVER=6,MAXQ=134;
function layout(nq,opts){
  nq=Math.max(1,Math.min(MAXQ,nq|0));opts=opts||[];
  const cols=nq>120?4:Math.ceil(nq/30),no_=q=>Math.max(2,Math.min(7,opts[q-1]|0||4));
  // casillas: cada pregunta ocupa una fila; antes de un bloque de 5 a 7 opciones se deja una fila con las letras (A, B, C...) para que se sepa cuál es cuál
  const slots=[];for(let q=1;q<=nq;q++){if(no_(q)>4&&(q===1||no_(q-1)!==no_(q)))slots.push({r:no_(q)});slots.push({q})}
  const rows=Math.ceil(slots.length/cols),top=102,bottom=274,pitch=Math.min(7,(bottom-top)/rows),d=4.0;
  const o=(cx,cy,dd)=>[cx*PX,cy*PX,dd*PX,dd*PX];
  const marks=[[16,16],[194,16],[16,280],[194,280]].map(p=>[p[0]*PX,p[1]*PX,8*PX,8*PX]);
  const preguntas=[],nums=[],heads=[],rulers=[];
  const pos=[];{let idx=0;for(const sl of slots){if(sl.r&&idx%rows===rows-1)idx++;pos.push(idx++)}}
  for(let c=0;c<cols;c++)heads.push({x0:14+c*46.5,y:top-3.5});
  slots.forEach((sl,i)=>{const idx=pos[i],c=Math.floor(idx/rows),r=idx%rows;if(c>=cols)return;const x0=14+c*46.5,cy=top+pitch*(r+0.5);
    if(sl.r){rulers.push({x0,y:cy,n:sl.r,xs:Array.from({length:sl.r},(_,k)=>x0+10.5+k*5.0)});return}
    const q=sl.q;nums.push({q,x:x0,y:cy});
    const no=no_(q),row=[q];
    if(no<=4){for(let k=0;k<no;k++)row.push(o(x0+13.5+k*8.5,cy,d))}
    else{for(let k=0;k<no;k++)row.push(o(x0+10.5+k*5.0,cy,3.4))}   // 5 a 7 opciones (p. ej. Inglés parte 1, A a G): óvalos más juntos
    preguntas.push(row)});
  const idcols=[],idlabels=[];
  for(let i=0;i<NDIG;i++){const cx=26+i*6.2,col=[];for(let r=0;r<10;r++)col.push(o(cx,53+r*4.4,3.4));idcols.push(col)}
  for(let r=0;r<10;r++)idlabels.push({d:r,x:19,y:53+r*4.4});
  const ver=[];for(let i=0;i<NVER;i++)ver.push(o(122,55+i*7.5,d));
  return{W:PW*PX,H:PH*PX,px:PX,nq,cols,rows,rulers,marks,preguntas,idcols,ver,nums,heads,idlabels,pitch}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
/* info: {titulo, colegio, nombre, documento, curso, version (0-5), codigo, fecha, logo} */
function html(L,info){
  const m=v=>(v/PX).toFixed(2)+'mm',P=L.px;
  const box=(x,y,w,h,st)=>`<div style="position:absolute;left:${m(x)};top:${m(y)};width:${m(w)};height:${m(h)};${st||''}"></div>`;
  const txt=(x,y,t,st)=>`<div style="position:absolute;left:${(x).toFixed(2)}mm;top:${(y).toFixed(2)}mm;white-space:nowrap;${st||''}">${t}</div>`;
  const bub=(o,fill)=>`<div style="position:absolute;left:${m(o[0]-o[2]/2)};top:${m(o[1]-o[3]/2)};width:${m(o[2])};height:${m(o[3])};box-sizing:border-box;border:0.3mm solid #000;border-radius:50%;${fill?'background:#000;':''}-webkit-print-color-adjust:exact;print-color-adjust:exact"></div>`;
  let h=`<div class="pg hoja" style="position:relative;width:186mm;height:272mm;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#000;background:#fff"><div style="position:absolute;left:-12mm;top:-12mm;width:210mm;height:297mm">`;
  L.marks.forEach(k=>{h+=box(k[0]-k[2]/2,k[1]-k[3]/2,k[2],k[3],'background:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact')});
  const pc='-webkit-print-color-adjust:exact;print-color-adjust:exact;';
  const frame=(x,y,w,hh,t)=>box(x*P,y*P,w*P,hh*P,'border:0.4mm solid #000;box-sizing:border-box;')+(t?`<div style="position:absolute;left:${x}mm;top:${y}mm;width:${w}mm;height:4.2mm;background:#222;color:#fff;font:bold 6.5pt Arial;line-height:4.2mm;text-align:center;box-sizing:border-box;${pc}">${t}</div>`:'');
  h+=`<div style="position:absolute;left:26mm;top:10.5mm;width:158mm;height:17mm;background:#111;${pc}"></div>`;
  if(info.logo)h+=`<div style="position:absolute;left:27mm;top:11.5mm;width:15mm;height:15mm;background:#fff;display:flex;align-items:center;justify-content:center"><img src="${esc(info.logo)}" style="max-width:14mm;max-height:14mm" alt=""></div>`;
  const tx0=info.logo?45:30;
  h+=txt(tx0,12,`<b style="font-size:13pt;color:#fff;letter-spacing:.5px;${pc}">SABER 11.° · HOJA DE RESPUESTAS</b>`);
  h+=txt(tx0,18.6,`<span style="font-size:8.5pt;color:#fff;${pc}">${esc(info.titulo||'')}</span>`);
  h+=txt(tx0,22.6,`<span style="font-size:7pt;color:#ddd;${pc}">${esc(info.colegio||'')}</span>`);
  h+=frame(26,29.5,158,16.5);
  const ses=info.sesion||((String(info.titulo||'').match(/(Primera|Segunda|Sesi[oó]n \d|Cuadernillo \d)[^·]*/i)||[''])[0]).trim();
  const fl=(x,y,l,v,w)=>txt(x,y,`<span style="font-size:5.6pt;color:#444;letter-spacing:.3px">${l}</span><br><b style="font-size:8.4pt">${esc(v||'')}</b>`);
  h+=fl(28,30.2,'APELLIDOS Y NOMBRES',info.nombre);
  h+=fl(110,30.2,'CURSO · FECHA',(info.curso||'')+' · '+(info.fecha||''));
  h+=fl(28,36.2,'No. REGISTRO',info.documento);h+=fl(68,36.2,'No. CUADERNILLO',String((info.version|0)+1));h+=fl(108,36.2,'SESIÓN',ses||'—');h+=fl(145,36.2,'CÓDIGO',info.codigo);
  h+=txt(28,42.6,`<span style="font-size:5.2pt;color:#222"><b>PARA DILIGENCIAR DURANTE EL EXAMEN</b> · Juro ser quien afirmo ser y quien se inscribió · Firma (solo cuando se le indique): ____________ · Documento: __________</span>`);
  h+=frame(15,47,79,48.5,'No. REGISTRO (documento) · ya marcado');h+=frame(108,47,22,48.5,info.verLabel||'No. CUADERNILLO');h+=frame(132,47,53,48.5,'¡RECUERDE!');
  L.idlabels.forEach(l=>{h+=txt(l.x-1.2,l.y-1.6,`<span style="font-size:6pt">${l.d}</span>`)});
  const doc=String(info.documento||'').replace(/\D/g,'').padStart(L.idcols.length,'0').slice(-L.idcols.length);
  L.idcols.forEach((col,i)=>col.forEach((o,r)=>{h+=bub(o,String(r)===doc[i])}));
  L.ver.forEach((o,i)=>{h+=txt(o[0]/P-9,o[1]/P-1.7,`<span style="font-size:8pt">${'ABCDEF'[i]}</span>`);h+=bub(o,i===(info.version|0))});
  h+=txt(134,52.6,`<span style="font-size:6pt"><b>MARQUE ASÍ</b> (si la opción correcta es B):</span>`);
  ['A','B','C','D'].forEach((t,k)=>{const cx=150+k*6;h+=txt(cx-0.9,55.2,`<span style="font-size:5.5pt">${t}</span>`);h+=bub([cx*P,60*P,3.4*P,3.4*P],k===1)});
  h+=txt(134,63.4,`<div style="font-size:5.4pt;line-height:1.25;width:49mm;white-space:normal">• Lápiz No. 2 negro; rellene todo el óvalo.<br>• Sin marcas adicionales; no doble la hoja.<br>• Dos marcas en una pregunta la anulan.<br>• El número de la respuesta debe coincidir con el de la pregunta.<br>• Para cambiar, borre completamente.<br>• Firme solo cuando se le indique.</div>`);
  if(info.areas&&info.areas.length){h+=txt(134,82.2,`<div style="font-size:5.3pt;line-height:1.2;width:49mm;white-space:normal"><b>Preguntas de esta hoja:</b>${info.areas.slice(0,5).map(x=>'<br>'+esc(x.n)+': <b>'+x.d+' a '+x.h+'</b>'+(x.det?'<br><span style="font-size:4.6pt;line-height:1.15;color:#333;display:block">'+esc(x.det)+'</span>':'')).join('')}</div>`)}
  L.heads.forEach(hd=>{const fy=96.5,fb=102+L.pitch*L.rows+1;h+=frame(hd.x0-2,fy,45.5,fb-fy);h+=box(0,0,0,0);for(let k=5;k<L.rows;k+=5)h+=box((hd.x0-2)*L.px,(102+L.pitch*k)*L.px,45.5*L.px,0,'border-top:0.15mm solid #888;');h+=`<div style="position:absolute;left:${hd.x0-2}mm;top:${fy}mm;width:45.5mm;height:4.2mm;background:#222;${pc}"></div>`;['A','B','C','D'].forEach((t,k)=>{h+=txt(hd.x0+13.5+k*8.5-0.9,hd.y-1.6,`<b style="font-size:8pt;color:#fff;${pc}">${t}</b>`)})});
  L.nums.forEach(n=>{h+=txt(n.x+(n.q>99?0:n.q>9?1.5:3),n.y-1.8,`<b style="font-size:8pt">${n.q}</b>`)});
  L.preguntas.forEach(row=>{for(let k=1;k<row.length;k++)h+=bub(row[k],false)});
  (L.rulers||[]).forEach(ru=>ru.xs.forEach((x,k)=>{h+=txt(x-0.9,ru.y-1.6,`<b style="font-size:7pt;color:#222">${'ABCDEFG'[k]}</b>`)}));
  return h+'</div></div>'}
return{layout,html,PX,NDIG,NVER,MAXQ}})();
if(typeof module!=='undefined')module.exports=HOJA;
