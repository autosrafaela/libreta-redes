// Muñequitos, autos y utilería en SVG. Todo es función del tiempo: mismo t => mismo cuadro.
const INK='#2b1c17',CREAM='#f8e8c6',AMB='#f5a524',TEAL='#2f8a8a',RED='#cf4a32',SKIN='#f2bd94',NAVY='#1d2440';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p;
const io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,seg=(t,a,b)=>io(clamp((t-a)/(b-a)));
const pop=(t,a,d=.38)=>{const p=clamp((t-a)/d);if(p<=0)return 0;const c=1.9;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const P=(d,f='none',w=7,s=INK,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const C=(x,y,r,f='none',w=7,s=INK)=>`<circle cx="${x}" cy="${y}" r="${Math.max(0,r)}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const E=(x,y,a,b,f='none',w=7,s=INK,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${Math.max(0,b)}" fill="${f}" stroke="${s}" stroke-width="${w}" ${e}/>`;
const R=(x,y,w,h,r,f='none',sw=7,s=INK,e='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const G=(x,y,o,...i)=>{const s=o.s??1;return `<g transform="translate(${x} ${y}) rotate(${o.r||0}) scale(${s*(o.sx||1)} ${s*(o.sy||1)})" opacity="${o.o??1}">${i.join('')}</g>`};
const T=(x,y,t,z,f=INK,o={})=>`<text x="${x}" y="${y}" font-family="${o.ff||'Archivo'}" font-weight="${o.w||900}" font-size="${z}" fill="${f}" text-anchor="${o.a||'middle'}" letter-spacing="${o.ls||0}" ${o.st?`stroke="${o.st}" stroke-width="${o.sw||14}" stroke-linejoin="round" paint-order="stroke"`:''}>${t}</text>`;
const limb=(d,c,w=34)=>P(d,'none',w+14)+P(d,'none',w,c);
const blink=(t,k=0)=>{const q=(t+k*1.37)%3.1;return q<.13?.12:1};

// cabeza: origen en el mentón, mira a la derecha (sx:-1 para la izquierda)
function head(o,t){
  const sk=o.skin||SKIN,h=o.hair||'#5b3522',b=blink(t,o.k||0)*(o.eye??1),lx=o.lx??4,ly=o.ly??0;let s='';
  if(o.style=='bun')s+=C(-62,-150,38,h)+P('M-88,-60 C-110,-170 -40,-205 20,-192 C70,-186 92,-150 84,-110 L-40,-40 Z',h);
  if(o.style=='short')s+=P('M-84,-58 C-104,-160 -50,-200 10,-194 C66,-192 92,-150 84,-112 L-50,-40 Z',h);
  s+=P('M-70,-84 C-72,-160 -28,-180 14,-178 C66,-176 88,-140 86,-88 C84,-28 50,4 10,4 C-36,4 -68,-28 -70,-84 Z',sk);
  if(o.style=='bun')s+=P('M-72,-78 C-84,-165 -20,-198 30,-186 C72,-178 90,-150 87,-116 C50,-116 10,-132 -8,-152 C-16,-116 -44,-88 -72,-78 Z',h);
  if(o.style=='short')s+=P('M-72,-90 C-84,-165 -20,-200 30,-188 C72,-180 90,-152 87,-126 C40,-122 -8,-136 -34,-150 C-34,-120 -48,-96 -72,-90 Z',h);
  if(o.style=='bald')s+=P('M-72,-60 C-92,-90 -84,-128 -58,-138 C-52,-110 -52,-84 -46,-62 Z',h);
  s+=E(-56,-74,15,19,sk);
  s+=E(-20,-44,15,9,'#e8826a',0)+E(70,-48,11,9,'#e8826a',0);
  s+=E(10,-88,17,20*b,'#fff',5)+E(58,-88,15,20*b,'#fff',5);
  if(b>.5)s+=C(10+lx,-86+ly,8.5,INK,0)+C(58+lx,-86+ly,8.5,INK,0);
  const br=o.brow??0;s+=P(`M-10,${-120-br} Q10,${-132-br*1.4} 28,${-120+br*.3}`,'none',9,o.browc||h)+P(`M46,${-120+br*.3} Q60,${-132-br*1.4} 76,${-120-br}`,'none',9,o.browc||h);
  if(o.lash)s+=P('M-8,-98 l-9,-6 M74,-98 l9,-6','none',5);
  s+=P('M34,-78 Q56,-60 36,-54','none',6);
  const m=o.mouth||'smile';
  if(m=='smile')s+=P('M10,-34 Q34,-14 56,-36','none',7);
  if(m=='grin')s+=P('M4,-38 Q32,-28 62,-40 Q54,-2 30,-4 Q10,-6 4,-38 Z','#7a2a22',6)+P('M10,-34 Q34,-26 56,-36 L52,-26 Q34,-18 14,-25 Z','#fff',0);
  if(m=='o')s+=E(34,-24,12,15,'#7a2a22',6);
  if(m=='flat')s+=P('M14,-28 L52,-32','none',7);
  if(m=='sad')s+=P('M12,-22 Q34,-40 56,-24','none',7);
  if(o.stache)s+=P('M34,-50 C14,-58 -10,-40 -24,-46 C-14,-22 14,-24 34,-38 C54,-24 78,-24 90,-46 C74,-40 54,-58 34,-50 Z',o.stache,6);
  if(o.glasses)s+=C(10,-88,26,'rgba(255,255,255,.25)',6)+C(60,-88,24,'rgba(255,255,255,.25)',6)+P('M36,-90 L37,-90 M-16,-90 L-52,-84','none',6);
  if(o.hat=='dama')s+=P('M-112,-150 C-60,-184 70,-196 122,-160 C96,-140 20,-150 -20,-140 C-60,-130 -96,-132 -112,-150 Z','#b33f62')+P('M-58,-162 C-62,-236 60,-250 72,-172 C30,-164 -14,-160 -58,-162 Z','#c94f74')+P('M-58,-166 C-14,-168 40,-176 71,-178 L70,-196 C30,-196 -20,-188 -58,-186 Z',AMB,6)+P(`M-40,-190 C-90,${-250+3*Math.sin(t*5)} -130,-240 -140,-200 C-110,-214 -76,-196 -44,-176 Z`,CREAM,6)+(o.pin===false?'':P('M20,-214 L112,-250','none',7,'#dfe6ea')+C(112,-250,11,'#fff',5));
  if(o.hat=='gorra')s+=P('M-80,-140 C-90,-216 60,-226 84,-150 Z',o.hatc||'#6b7a45')+P('M20,-150 C60,-160 110,-150 122,-134 C90,-132 50,-136 20,-150 Z',o.hatc||'#6b7a45');
  if(o.hat=='dormir')s+=P('M-78,-136 C-70,-210 40,-216 84,-140 Z','#7aa6c9')+P('M-70,-160 C-130,-190 -150,-140 -146,-100 C-130,-120 -96,-130 -60,-140 Z','#7aa6c9')+C(-146,-92,17,'#fff',6);
  return s}

// persona de pie: origen en el piso. hL/hR = manos [x,y] relativas al cuello
function person(o,t){
  const br=Math.sin(t*3+(o.k||0))*3,c=o.c||TEAL,ny=-330+br;let s='';
  const arm=(sx,h,back)=>{const mx=(sx+h[0])/2+(o.el??-14)*(back?-1:1),my=(20+h[1])/2+26;return limb(`M${sx},24 Q${mx},${my} ${h[0]},${h[1]}`,o.sl||c,34)+C(h[0],h[1],22,o.skin||SKIN,6)};
  if(o.skirt)s+=P(`M-62,-190 C-100,-120 -140,-40 -150,0 L140,0 C130,-60 90,-130 58,-190 Z`,o.skirt)+P('M-60,-10 C-54,-70 -36,-130 -20,-180 M44,-10 C40,-70 30,-130 18,-180','none',5);
  else s+=P('M-44,-170 L-52,-14 L-6,-14 L4,-120 L16,-14 L62,-14 L52,-170 Z',o.pants||'#4b4a5a')+P('M-60,0 L-60,-22 L0,-22 Q14,-10 14,0 Z',INK,4)+P('M8,0 L8,-22 L66,-22 Q84,-12 84,0 Z',INK,4);
  let u='';if(o.hL)u+=arm(-46,o.hL,true);
  u+=P('M-52,4 C-74,30 -72,130 -58,176 L58,176 C74,120 70,30 48,4 Z',c);
  if(o.vest)u+=P('M-50,8 L0,96 L46,8 L58,40 L58,172 L-58,172 L-62,40 Z',o.vest,6)+C(0,118,5,AMB,3)+C(0,146,5,AMB,3);
  if(o.apron)u+=P('M-34,30 L38,30 L50,172 L58,230 L-60,230 L-50,172 Z',o.apron,6);
  if(o.collar)u+=P('M-34,2 Q0,34 34,2 L26,-10 L-26,-10 Z',o.collar,5);
  if(o.tie)u+=P('M0,14 l-26,-12 v26 Z M0,14 l26,-12 v26 Z',o.tie,5);
  u+=G(0,2,{s:o.hs||.98,r:(o.hr||0)+Math.sin(t*2.2+(o.k||0))*1.5},head(o,t));
  if(o.hR)u+=arm(44,o.hR,false);
  return s+G(0,ny,{},u)}

const wheel=(x,y,r,a,n=12,c='#b9542f')=>{let s=C(x,y,r,'none',22)+C(x,y,r,'none',9,c);for(let i=0;i<n;i++){const q=a+i*Math.PI*2/n;s+=P(`M${x},${y} L${x+Math.cos(q)*(r-8)},${y+Math.sin(q)*(r-8)}`,'none',6,'#6b3420')}return s+C(x,y,r*.14,AMB,6)};
// el triciclo de Benz; origen = piso debajo del eje trasero. d = distancia recorrida en px
function benz(d,t,riders='',shake=1){
  const j=shake*Math.sin(t*42)*2.2;
  return wheel(24,-140,132,d/140,12)+G(0,j,{},
    P('M-150,-150 L200,-150 C250,-150 270,-190 300,-250','none',22)+P('M-150,-150 L200,-150 C250,-150 270,-190 300,-250','none',9,'#a33d25'),
    R(-196,-236,96,74,10,'#8d8f94')+R(-214,-222,22,46,6,'#c79a4a')+P('M-150,-236 v-44 h34','none',14)+P('M-150,-236 v-44 h34','none',5,'#c79a4a'),
    E(-120,-128,86,17,'#5d5f66'),
    riders,
    P('M-118,-262 C-140,-330 -132,-392 -112,-402 C-98,-392 -96,-330 -92,-272 Z','#7d2f22'),
    P('M-122,-276 L120,-276 C132,-276 134,-232 120,-226 L-104,-226 C-122,-230 -128,-262 -122,-276 Z','#9c3b29')+P('M-90,-226 L-90,-158 M96,-226 L96,-158','none',12),
    P('M130,-170 L236,-170 L262,-196','none',16)+P('M130,-170 L236,-170 L262,-196','none',5,'#c98a4b'),
    P('M300,-250 L262,-330 L206,-338','none',17)+P('M300,-250 L262,-330 L206,-338','none',6,'#c79a4a'))
   +P('M300,-250 L322,-92','none',20)+P('M300,-250 L322,-92','none',8,'#a33d25')+wheel(322,-92,86,d/92,10)+wheel(-6,-146,146,d/146,14)}
// ocupantes sentados
function riders(t,o={}){
  const b=k=>Math.sin(t*9+k)*4;
  const kid=(x,k,c,hc,hr)=>G(x,-372+b(k),{s:.62},P('M-52,4 C-74,30 -72,130 -58,190 L58,190 C74,120 70,30 48,4 Z',c)+(o.up&&k==2?limb('M-40,30 Q-90,-20 -96,-96',c,34)+C(-96,-104,22,SKIN,6):'')+G(0,2,{r:Math.sin(t*4+k)*4},head({style:'short',hair:hr,hat:'gorra',hatc:hc,mouth:'grin',k,brow:4},t)));
  return kid(-76,2,'#c8963e','#6b7a45','#7a4a28')+kid(-2,1,'#5f7fa8','#8a4b36','#a4683a')+
   G(74,-386+b(0),{s:.74},P('M-40,120 C-40,180 60,196 128,196 L150,290 L60,290 L-50,236 Z','#256f70')+P('M-52,4 C-74,30 -72,130 -58,180 L58,180 C74,120 70,30 48,4 Z',TEAL)+P('M-34,2 Q0,34 34,2 L26,-10 L-26,-10 Z','#fff',5)+G(0,2,{s:1.02,r:Math.sin(t*2.4)*2+(o.hr||0)},head({style:'bun',hair:'#4a2a1c',hat:'dama',lash:1,mouth:o.mouth||'grin',lx:5,brow:3},t))+limb('M30,34 Q70,110 172,58',TEAL,34)+C(176,57,21,SKIN,6))}
const smoke=(t,x,y,n=5,sp=.9)=>{let s='';for(let i=0;i<n;i++){const p=((t*sp+i/n)%1);s+=`<g opacity="${.8*(1-p)}">${C(x-170*p,y-70*p-10*Math.sin(p*9+i),14+34*p,'#fff',5)}</g>`}return s};
const cloud=(x,y,s,f='#fff')=>G(x,y,{s},P('M-120,30 C-170,30 -170,-30 -115,-32 C-110,-90 -30,-100 -8,-56 C30,-90 100,-70 98,-22 C150,-20 150,30 100,30 Z',f,0));
const house=(x,y,w,h,c,rc,o={})=>{let s=R(x,y-h,w,h,0,c)+P(`M${x-24},${y-h} L${x+w/2},${y-h-(o.rh||w*.5)} L${x+w+24},${y-h} Z`,rc);if(o.tim)s+=P(`M${x},${y-h*.55} H${x+w} M${x+w*.33},${y-h} V${y-h*.55} M${x+w*.67},${y-h} V${y-h*.55} M${x},${y-h*.55} L${x+w*.33},${y-h} M${x+w},${y-h*.55} L${x+w*.67},${y-h}`,'none',9,'#6b4027');for(const q of o.win||[])s+=R(x+q[0]-28,y-q[1]-36,56,72,6,o.lit||'#ffe39a')+P(`M${x+q[0]},${y-q[1]-36} v72 M${x+q[0]-28},${y-q[1]} h56`,'none',5);return s};
const ancho=(q,z)=>{const m=ancho.c||(ancho.c=document.createElement('canvas').getContext('2d'));m.font=`900 ${z}px Archivo`;return m.measureText(q).width};
const sign=(x,y,w,h,t,z,f,c,p,r=0)=>p<=0?'':(w=Math.max(...[].concat(t).map(q=>ancho(q,z)))+76,x=clamp(x,w/2+36,1044-w/2),0)||G(x,y,{s:p,r},R(-w/2+8,-h/2+10,w,h,16,'rgba(0,0,0,.35)',0)+R(-w/2,-h/2,w,h,16,f,8),...[].concat(t).map((q,i,a)=>T(0,z*.36+(i-(a.length-1)/2)*z*1.04,q,z,c)));
const burst=(x,y,p,c=AMB,n=10,r=150)=>{if(p<=0||p>=1)return'';let s='';for(let i=0;i<n;i++){const a=i*Math.PI*2/n+.2,q=r*(.35+.65*(1-Math.pow(1-p,3)));s+=P(`M${x+Math.cos(a)*q*.7},${y+Math.sin(a)*q*.7} L${x+Math.cos(a)*q},${y+Math.sin(a)*q}`,'none',12*(1-p),c)}return s};
// fondos
const hills=(y,c,off,a=60,l=520)=>{let d=`M-40,1920 L-40,${y}`;for(let x=-40;x<=1120;x+=40)d+=` L${x},${y-a*Math.sin((x+off)/l*6.283)-a*.4*Math.sin((x+off)/l*15)}`;return P(d+' L1120,1920 Z',c,0)};
const cobbles=(y,c1,c2,off=0)=>{let s=R(-20,y,1120,1000,0,c1);for(let r=0;r<11;r++)for(let i=-1;i<9;i++)s+=E(((i*150+(r%2)*75-off)%1350+1350)%1350-100,y+46+r*62,60,20,c2,0);return s+P(`M-20,${y} H1100`)};
const stars=(t)=>{let s='';for(let i=0;i<34;i++)s+=C((i*197)%1080,(i*131)%800+20,2.5+2*Math.abs(Math.sin(t*2+i)),'#fff4cf',0);return s};
const cobblesDark=()=>R(-20,1200,1120,900,0,'#15181f',0)+P('M-20,1200 H1100','none',6,'#3a404d');
// auto redondeado de los años 50 (genérico, sin marca); origen = piso en el centro. d = distancia recorrida (gira las ruedas)
// o: {c: color, shake, riders: svg dibujado dentro de las ventanillas (coordenadas del auto), id: único por escena}
function auto50(d,t,o={}){const c=o.c||'#5f8a6b',j=(o.shake??1)*Math.sin(t*30)*1.5,id=o.id||'a50';
 const wl=(x)=>{const a=d/62;return E(x,-66,74,40,'#1c1714',0)+C(x,-62,60,INK,0)+C(x,-62,34,'#f4f4f4',5)+C(x,-62,18,'#c9ccd1',5)+P(`M${x},-62 l${Math.cos(a)*30},${Math.sin(a)*30} M${x},-62 l${Math.cos(a+2.1)*30},${Math.sin(a+2.1)*30} M${x},-62 l${Math.cos(a+4.2)*30},${Math.sin(a+4.2)*30}`,'none',5)};
 const win='M-180,-172 C-150,-232 -100,-244 -14,-244 L-14,-172 Z M6,-244 C84,-244 132,-222 164,-172 L6,-172 Z';
 return G(0,j,{},
  P('M-310,-90 C-318,-148 -280,-166 -210,-170 C-170,-250 -100,-266 0,-266 C96,-266 150,-236 192,-172 C272,-166 312,-146 306,-90 C306,-72 292,-66 272,-66 L-290,-66 C-306,-66 -312,-76 -310,-90 Z',c),
  `<clipPath id="${id}"><path d="${win}"/></clipPath>`,P(win,'#bfe3e6',0),`<g clip-path="url(#${id})">${o.riders||''}</g>`,P(win,'none',7),
  P('M-296,-118 H298','none',6,'#eef3f5'),R(284,-104,36,40,12,'#dfe6ea',6),R(-334,-104,36,40,12,'#dfe6ea',6),C(290,-140,16,'#ffe39a',6),R(-306,-150,20,30,6,RED,5),P('M-14,-172 V-84 M20,-140 h34','none',6))
  +wl(-180)+wl(186)}
// persona sentada de perfil, mira a la derecha; origen = cadera sobre el asiento
// o: como head() + {c, pants, lean (grados), hand:[x,y], lap: 0..1 (cinturón de cadera), diag: 0..1 (banda cruzada), buckle: 1}
function seated(o,t){const c=o.c||TEAL,pa=o.pants||'#4b4a5a',hd=o.hand||[150,-92],BG='#8d8f94';
 let s=limb('M0,-6 L150,-6',pa,46)+limb('M150,-6 L172,150',pa,40)+P('M150,170 L150,146 L226,146 Q240,158 240,170 Z',INK,4);
 let u=P('M-58,10 C-74,-60 -64,-176 -42,-212 L40,-212 C58,-160 56,-60 52,10 Z',c);
 if(o.diag)u+=P('M-34,-196 L54,-28','none',30,INK,`pathLength="1" stroke-dasharray="${o.diag} 2"`)+P('M-34,-196 L54,-28','none',18,BG,`pathLength="1" stroke-dasharray="${o.diag} 2"`);
 u+=G(0,-208,{s:.9,r:Math.sin(t*2.2+(o.k||0))*1.5},head(o,t));
 u+=limb(`M6,-176 Q${(6+hd[0])/2+10},${(-176+hd[1])/2+40} ${hd[0]},${hd[1]}`,o.sl||c,30)+C(hd[0],hd[1],20,o.skin||SKIN,6);
 s+=G(0,0,{r:o.lean||0},u);
 if(o.lap)s+=P('M-62,-30 L60,-30','none',34,INK,`pathLength="1" stroke-dasharray="${o.lap} 2"`)+P('M-62,-30 L60,-30','none',22,BG,`pathLength="1" stroke-dasharray="${o.lap} 2"`);
 if(o.buckle)s+=R(o.buckle==2?30:22,-54,o.buckle==2?52:44,48,8,'#dfe6ea',6)+(o.buckle==2?R(40,-42,20,24,4,RED,0):'');
 return s}
