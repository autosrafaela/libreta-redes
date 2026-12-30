// El cinturón de tres puntos. (t = segundos en la escena, D = duración, w = momento en que se dice una palabra)
const rays=(x,y,c,sp=.1,t=0)=>[...Array(16)].map((_,i)=>{const q=i*.3927+t*sp;return P(`M${x},${y} L${x+1600*Math.cos(q)},${y+1600*Math.sin(q)} L${x+1600*Math.cos(q+.19)},${y+1600*Math.sin(q+.19)} Z`,c,0)}).join('');
const grid=(c)=>[...Array(20)].map((_,i)=>P(`M${i*60},0 V1920`,'none',2,c)).join('')+[...Array(33)].map((_,i)=>P(`M0,${i*60} H1080`,'none',2,c)).join('');
const GRIS='#6f7480',NILS={style:'short',hair:'#d9b46a',glasses:1,browc:'#b8923e'};
// hebilla grande: p = cuánto entró la lengüeta (0..1)
const hebilla=(x,y,p,s=1)=>G(x,y,{s},
 G(lerp(560,20,p),0,{},R(140,-60,1100,120,0,GRIS,8)+R(-20,-70,180,140,18,'#e3e8ec',9)+R(30,-28,70,56,10,GRIS,6)),
 R(-900,-60,710,120,0,GRIS,8)+R(-210,-110,240,220,32,'#c9ccd1',9)+R(-170,-62,110,124,18,RED,7)+R(0,-50,30,100,6,INK,0));
const moño=(x,y,p)=>p<=0?'':G(x,y,{s:p},P('M0,0 C-120,-110 -170,10 0,0 C120,-110 170,10 0,0 Z','#e94b6a',8)+P('M0,0 L-60,90 M0,0 L60,90','none',22,'#e94b6a')+C(0,0,24,'#c73a57',7));
const ESC={
gancho(t,D,w){const c=.8,r=w('regaló'),ins=seg(t,.05,c),z=1+.04*t/D;
 return R(0,0,1080,1920,0,'#3b2d5e',0)+rays(540,800,'#45366b',.12,t)+
 G(540,800,{s:z},G(-540,-800,{},
  hebilla(560,800,ins,1.25),
  t>r-.35?R(470,640,70,320,0,'#e94b6a',8)+moño(505,640,pop(t,r-.3)):'',
  burst(560,800,(t-c)/.5,AMB,12,300),
  t>c&&t<r-.4?G(600,600,{s:pop(t,c)},T(0,0,'¡CLIC!',110,AMB,{st:INK,sw:18})):''))+
 sign(540,300,800,190,['SALVA VIDAS','TODOS LOS DÍAS'],72,CREAM,INK,pop(t,.05),-2)+
 sign(640,1120,520,124,'Y LO REGALARON',62,AMB,INK,pop(t,r-.15),3)},
antes(t,D,w){const h=w('hebilla'),k=w('choque'),l=w('lastimaba'),dk=t-k;
 const lean=dk>0?44*Math.exp(-dk*2.6)*Math.sin(Math.min(dk*6,Math.PI*.5+dk*3)):0,sh=dk>0&&dk<.6?16*Math.sin(t*70)*(1-dk/.6):0,st=t<h-.1?0:t<l-.15?1:2;
 return R(0,0,1080,1920,0,'#f1c27d',0)+
 G(sh,0,{},
  R(620,240,520,520,40,'#bfe3e6',10)+hills(640,'#a9bd6a',t*260,30,500)+R(620,640,520,140,0,'#a9bd6a',0)+[0,1,2].map(i=>P(`M${1100-((t*700+i*240)%600)},${700+i*24} h90`,'none',8,'#fff')).join('')+R(620,240,520,520,40,'none',10)+
  P('M560,780 C700,740 900,740 1120,760 L1120,860 L560,880 Z','#7a3b22')+
  P('M120,1160 L96,620 C96,570 200,560 222,610 L262,1060 Z','#9c3b29')+R(130,1040,460,96,34,'#9c3b29',8)+
  G(400,1036,{s:1.25},seated(Object.assign({c:'#e9b04a',pants:'#3f4c6b',style:'short',hair:'#5b3522',mouth:dk>0&&dk<1.6?'o':'smile',brow:dk>0?12:3,eye:dk>0&&dk<1.4?1.15:1,lean,hand:[150+lean*1.2,-92+lean*.4],lap:1,buckle:1}),t))+
  P('M840,700 L720,880','none',20)+C(840,700,92,'none',24)+C(840,700,92,'none',10,'#5d3a24'),
  t>h?C(400+45*1.25,1036-30*1.25,72+6*Math.sin(t*9),'none',10,dk>0?RED:AMB):'',
  burst(456,1000,dk/.55,RED,12,230),
  dk>0&&dk<1.5?G(820,1100,{s:pop(t,k),r:-8},T(0,0,'¡PUM!',120,RED,{st:CREAM,sw:20})):'')+
 (st==0?sign(330,330,400,124,'AÑOS 50',66,CREAM,INK,pop(t,.1),-3):st==1?sign(540,330,760,124,'HEBILLA SOBRE LA PANZA',50,AMB,INK,pop(t,h-.1),-2):sign(540,330,720,124,'LASTIMABA POR DENTRO',54,RED,'#fff',pop(t,l-.15),2))},
avion(t,D,w){const n=w('Nils'),e=w('eyectables'),px=lerp(-320,1120,t/D),ex=lerp(-320,1120,e/D)+110,pe=t-e;
 const plane=(x)=>G(x,520,{r:-3},P('M-30,-6 h-260','none',8,'rgba(255,255,255,.7)')+P('M-200,0 C-150,-44 100,-44 206,-8 C214,2 200,12 180,16 L-190,22 Z','#c9ccd1')+P('M-40,2 L-140,94 L-76,94 L46,6 Z','#9aa1aa')+P('M-196,0 L-232,-84 L-180,-84 L-136,-10 Z','#9aa1aa')+(pe<0?E(110,-22,44,18,'#7fb4c9',6):E(110,-22,44,18,'#2b2f38',6)));
 const ey=pe<0?0:lerp(500,380,seg(pe,0,.35))+Math.max(0,pe-.6)*40;
 const pilot=pe<0?'':G(ex,ey,{},pe>.35?G(0,0,{s:pop(t,e+.35)},P('M-95,-110 C-95,-200 95,-200 95,-110 Z',RED)+P('M-30,-110 C-30,-196 30,-196 30,-110','none',6)+P('M-95,-110 L-20,0 M95,-110 L20,0 M0,-110 V0','none',4)):'',
  R(-26,-10,52,60,10,'#6b7a45',6)+G(0,-6,{s:.3},head({style:'short',hair:'#7a4a28',hat:'gorra',hatc:'#6b7a45',mouth:'o'},t)))+burst(ex,520,pe/.4,AMB,10,140);
 return R(0,0,1080,1920,0,'#8fc8e8',0)+cloud((260-t*60+1400)%1400-100,760,1)+cloud((900-t*40+1400)%1400-100,880,.7)+cloud((640-t*90+1400)%1400-100,420,.6)+
 hills(1080,'#9cc27a',t*30,40,640)+R(0,1160,1080,800,0,'#7bb562',0)+P('M0,1160 H1080')+
 plane(px)+pilot+
 G(lerp(-260,250,seg(t,n-.8,n-.2)),1250,{s:1.12},person(Object.assign({},NILS,{c:'#f3f3f3',sl:'#f3f3f3',pants:'#4b4a5a',tie:TEAL,mouth:pe>0?'o':'smile',brow:pe>0?10:4,ly:-6,lx:6,hL:[-70,140],hR:[96,-40],k:2}),t))+
 sign(330,250,380,124,'SUECIA',72,CREAM,INK,pop(t,.1),-3)+(t>.1?G(620,252,{s:pop(t,.2),r:-3},R(-66,-46,132,92,6,'#2a5da8',7)+R(-30,-42,22,84,0,'#f5c518',0)+R(-62,-11,124,22,0,'#f5c518',0)):'')+
 (t<e-.1?sign(560,1120,500,110,'NILS BOHLIN',58,AMB,INK,pop(t,n-.05),2):sign(560,1120,720,110,'ASIENTOS EYECTABLES',52,AMB,INK,pop(t,e-.1),-2))},
desafio(t,D,w){const pe=w('pecho'),ca=w('cadera'),so=w('sola');
 const ring=(x,y,a)=>t>a?C(x,y,62+5*Math.sin(t*8),'none',10,AMB):'';
 const item=(i,txt,a)=>{const p=pop(t,a-.1);return p?G(780,560+i*170,{s:p},R(-230,-62,460,124,22,'#fff',7)+C(-170,0,36,'#2f9e62',0)+P('M-188,0 l13,14 l24,-28','none',9,'#fff')+T(-118,16,txt,44,INK,{a:'start'})):''};
 return R(0,0,1080,1920,0,'#1f4e8c',0)+grid('#2b5f9e')+R(60,1080,440,80,26,'#3a6db0',6,'#bcd3f0')+
 G(250,1080,{s:1.3},seated(Object.assign({},NILS,{c:'#e9e4d8',pants:'#3f4c6b',mouth:'smile',brow:4}),t))+
 ring(250,1080-130*1.3,pe-.1)+ring(250,1080-24*1.3,ca-.1)+ring(250+150*1.3,1080-92*1.3,so-.1)+
 item(0,'PECHO',pe)+item(1,'CADERA',ca)+item(2,'UNA MANO',so)+
 sign(540,300,640,130,'EL DESAFÍO',70,CREAM,INK,pop(t,.05),-2)},
idea(t,D,w){const cr=w('cruzada'),ca=w('cadera'),cl=w('clic');const ms=['ENE','MAR','MAY','JUL','SEP','NOV','DIC'],mi=Math.min(6,Math.floor(seg(t,.1,1.3)*7));
 const X=330,Y=1090,S=1.35,pt=(x,y)=>[X+x*S,Y+y*S],dots=[pt(-34,-196),pt(-62,-30),pt(56,-30)];
 return R(0,0,1080,1920,0,'#22577a',0)+grid('#2c6a90')+R(130,1074,470,84,26,'#3a7aa0',6,'#bcd3f0')+
 (t<cl-.2?G(810,640,{s:pop(t,.05),r:4},R(-150,-150,300,300,22,'#fff',8)+R(-150,-150,300,80,20,RED,8)+P('M-90,-170 v40 M90,-170 v40','none',14)+T(0,40,ms[mi],96,INK)+T(0,110,'1958',40,'#7a7f8a',{w:600,ff:'Barlow'})):'')+
 G(X,Y,{s:S},seated(Object.assign({},NILS,{c:'#e9e4d8',pants:'#3f4c6b',mouth:t>cl?'grin':'smile',brow:t>cl?8:4,diag:seg(t,cr-.5,cr+.3),lap:seg(t,ca-.4,ca+.3),buckle:t>cl-.05?2:0}),t))+
 (t>cl-.05?dots.map((d,i)=>C(d[0],d[1],22+4*Math.sin(t*9+i),AMB,6)).join('')+burst(X+50*S,Y-30*S,(t-cl)/.5,AMB,12,220)+G(760,720,{s:pop(t,cl)},T(0,0,'¡CLIC!',110,AMB,{st:INK,sw:20})):'')+
 (t<cl-.1?sign(540,300,700,130,'CERCA DE UN AÑO',64,CREAM,INK,pop(t,.05),-2):sign(540,300,640,130,'TRES PUNTOS',70,AMB,INK,pop(t,cl-.05),-3))},
salida(t,D,w){const y=w('1959'),m=w('muchos'),cx=lerp(-420,290,seg(t,.2,1.8)),mv=seg(t,.2,1.8)<1;
 const snow=[...Array(40)].map((_,i)=>{const sx=(i*173)%1080,sy=((i*97)+t*(60+i%5*20))%1300;return C(sx+20*Math.sin(t+i),sy,4+i%3*2,'#fff',0)}).join('');
 const roof=(x,y,w,h)=>P(`M${x-24},${y-h} L${x+w/2},${y-h-w*.5} L${x+w+24},${y-h} L${x+w},${y-h+18} L${x+w/2},${y-h-w*.5+22} L${x},${y-h+18} Z`,'#fff',6);
 const grump=(x,k,c,hr,b)=>G(x,1215,{s:.82,sx:-1},person({c,sl:c,pants:'#3f4c6b',style:k%2?'bun':'short',hair:hr,lash:k%2,mouth:'flat',brow:-7,hL:[54,96],hR:[-50,104],el:30,k},t));
 return R(0,0,1080,1920,0,'#cfe3ef',0)+
 house(40,1180,240,360,'#a8322a','#3a3f4a',{win:[[70,220],[170,220]],lit:'#fff1c0'})+roof(40,1180,240,360)+house(330,1180,300,460,'#c9a74a','#3a3f4a',{win:[[80,300],[220,300],[150,140]],lit:'#fff1c0'})+roof(330,1180,300,460)+house(690,1180,260,380,'#a8322a','#3a3f4a',{win:[[130,240]],lit:'#fff1c0'})+roof(690,1180,260,380)+
 R(-20,1170,1120,800,0,'#f4f7fa',6)+snow+
 G(cx,1215,{s:.98},auto50(cx,t,{c:'#5f8a6b',shake:mv?1:0,id:'s1'}))+
 (t>m-.2?[grump(660,0,'#7d4a8a','#5b3522'),grump(800,1,'#c8963e','#d9b46a'),grump(930,2,'#3e6b5c','#2b2018')].map((g,i)=>G(0,lerp(500,0,seg(t,m-.2+i*.12,m+.2+i*.12)),{},g)).join(''):'')+
 (t>m+.3?sign(800,660,400,110,'¡NI LOCO!',60,'#fff',INK,pop(t,m+.3),4):'')+
 (t<m-.2?sign(540,320,460,190,'1959',140,AMB,INK,pop(t,y-.1),-3):sign(540,320,800,124,'NO SE LO QUERÍAN PONER',46,RED,'#fff',pop(t,m-.2),2))},
regalo(t,D,w){const L=w('libre'),q=w('cualquier'),pr=w('Por'),xs=[160,400,640,880],cs=[RED,'#2f8a8a','#c8963e','#7d4a8a'];
 const doc=G(540,680,{s:.92*pop(t,.02),r:-3},R(-230,-300,460,600,14,'#fffaf0',9)+T(0,-200,'PATENTE',66)+P('M-170,-140 H170','none',6,'#c9a25a')+
  G(-40,140,{s:.55},seated({c:'#bfc6d2',pants:'#8d93a0',style:'short',hair:'#8d93a0',mouth:'smile',diag:1,lap:1,buckle:2},0))+P('M60,-60 H170 M60,-10 H170 M60,40 H150','none',8,'#c9ccd1'));
 const stamp=t>L-.15?G(560,820,{s:lerp(2.4,1,seg(t,L-.15,L)),r:-14,o:seg(t,L-.15,L-.05)},R(-200,-74,400,148,18,'rgba(255,255,255,.6)',12,'#1f8a4c')+T(0,34,'LIBRE',104,'#1f8a4c')):'';
 const fly=xs.map((x,i)=>{const p=seg(t,q+i*.1,q+.6+i*.1);return p>0&&t<pr+i*.15?G(lerp(540,x,p),lerp(680,960,p)-200*Math.sin(p*Math.PI),{r:p*360,s:.5},R(-60,-80,120,160,8,'#fffaf0',6)+P('M-36,-40 H36 M-36,-10 H36 M-36,20 H20','none',6,'#c9ccd1')):''}).join('');
 const cars=xs.map((x,i)=>{const p=pop(t,pr+i*.15);return p?G(x,1150,{s:.36*p},auto50(0,t,{c:cs[i],shake:0,id:'r'+i}))+G(x,1010,{s:p},C(0,0,30,'#2f9e62',5,'#fff')+P('M-14,0 l9,10 l18,-20','none',7,'#fff')):''}).join('');
 return R(0,0,1080,1920,0,'#f2c14e',0)+rays(540,760,'#f6cd6c',.1,t)+doc+stamp+burst(560,820,(t-L)/.5,'#1f8a4c',12,320)+fly+cars+
 (t<L-.15?sign(540,290,640,124,'¿Y LA PATENTE?',62,CREAM,INK,pop(t,.1),-2):t<pr-.1?sign(540,290,640,124,'PARA TODOS',66,AMB,INK,pop(t,L-.1),-2):sign(540,290,800,124,'HOY: EN CUALQUIER AUTO',52,AMB,INK,pop(t,pr-.1),-2))},
dato(t,D,w){const m=w('mitad'),ad=w('Adelante'),at=w('atrás.'),v=t*520,bar=lerp(1,.55,seg(t,m-.7,m+.1));
 const ride=(x,hr,st,k)=>G(x,-196,{s:.42},head({style:st,hair:hr,mouth:'grin',lash:st=='bun',k},t))+P(`M${x-44},-204 L${x+36},-166`,'none',30,INK)+P(`M${x-44},-204 L${x+36},-166`,'none',18,'#8d8f94');
 const ok=(x,a)=>t>a?G(x,-320,{s:pop(t,a)},C(0,0,30,'#2f9e62',5,'#fff')+P('M-14,0 l9,10 l18,-20','none',7,'#fff')):'';
 const rid=ride(-100,'#4a2a1c','bun',2)+ride(84,'#5b3522','short',1),chk=ok(84,ad-.1)+ok(-100,at-.1);
 return R(0,0,1080,1920,0,'#ffcf8f',0)+C(860,880,100,'#fff0bd',0)+C(860,880,70,'#ffb94a',0)+hills(960,'#e0a76a',v*.12,46,700)+hills(1040,'#a9bd6a',v*.3,40,560)+
 R(-20,1090,1120,900,0,'#5d5f66',6)+[0,1,2,3].map(i=>R(((i*320-v)%1280+1280)%1280-200,1196,150,16,6,'#fff',0)).join('')+
 G(500,1235,{s:1.3},auto50(v,t,{c:'#2f6fa8',riders:rid,id:'d1'}))+G(500,1235,{s:1.3},chk)+
 [0,1,2].map(i=>P(`M${140-((t*900+i*300)%500)},${1040+i*40} h120`,'none',8,'#fff')).join('')+
 G(540,600,{s:pop(t,.05)},R(-400,-120,800,240,28,INK,8)+T(-350,-40,'RIESGO EN UN CHOQUE',38,CREAM,{a:'start'})+R(-350,6,700,64,16,'#3a3f4a',0)+R(-350,6,700*bar,64,16,bar<.7?AMB:RED,0))+
 (t<ad-.15?sign(540,300,620,124,'CASI LA MITAD',66,AMB,INK,pop(t,m-.1),-2):sign(540,300,700,124,'ADELANTE Y ATRÁS',62,CREAM,INK,pop(t,ad-.1),-2))},
cierre(t,D,w){const v=w('Vos'),l=w('Libreta'),g=w('Gratis'),u=w('libretaapp');const sl=seg(t,v-.15,v+.3),fin=pop(t,u-.1);
 const A=G(-1080*sl,0,{},R(0,0,1082,1920,0,'#2f8a8a',0)+rays(540,800,'#389999',.1,t)+G(300,1500,{s:1.6},person(Object.assign({},NILS,{c:'#f3f3f3',sl:'#f3f3f3',pants:'#4b4a5a',tie:TEAL,mouth:'grin',brow:6,hL:[-90,130],hR:[110,-50]}),t))+hebilla(790,520,seg(t,.1,.6),.55)+burst(800,520,(t-.6)/.5,AMB,10,170));
 const row=(i,a,b,ts,col,ic)=>G(0,-60+i*118,{s:pop(t,ts)},R(-168,-48,336,100,16,'#2b2f38',4,'#454b57')+C(-126,2,25,col,0)+(ic=='!'?T(-126,14,'!',34,'#fff'):P('M-138,2 l9,10 l16,-20','none',7,'#fff'))+T(-88,-3,a,29,'#fff',{a:'start'})+T(-88,31,b,21,'#aab1bd',{a:'start',w:600,ff:'Barlow'}));
 const B=G(1080*(1-sl),0,{},R(-2,0,1084,1920,0,'#20242d',0)+[...Array(24)].map((_,i)=>P(`M${i*54},0 V1920 M0,${i*84} H1080`,'none',2,'#2a2f3a')).join('')+C(700,800,420,'rgba(245,165,36,.14)',0)+cobblesDark()+G(250,1290,{s:.62},auto50(0,t,{c:'#5f8a6b',shake:0,id:'c1'}))+
  G(745,800,{s:1.18*(.6+.4*pop(t,l-.15)),r:3+1.5*Math.sin(t*1.6)},R(-205,-400,410,800,54,'#0f1116',10,'#4b5160')+R(-184,-378,368,756,38,'#171a21',0)+`<image href="${LOGO}" x="-162" y="-348" width="48" height="48"/>`+T(-104,-312,'LIBRETA',32,'#fff',{a:'start'})+R(-150,-270,300,120,14,'#f7f9fc',5)+R(-150,-270,300,32,10,'#2b50b8',0)+T(0,-177,'AB 123 CD',50,INK,{ff:'JetBrains Mono',w:700})+T(-168,-122,'TU AUTO',23,AMB,{a:'start'}),
   row(0,'VTV','Te aviso antes',w('VTV')-.1,AMB,'!'),row(1,'Seguro','Te aviso antes',w('seguro'),AMB,'!'),row(2,'Aceite y filtro','Lo cargó el taller',w('taller')-.1,'#2f9e62'),row(3,'Frenos','118.300 km',w('hace'),'#2f9e62')));
 return A+(sl>0?B:'')+(sl<.5?sign(400,300,560,124,'ÉL: EL CLIC',62,CREAM,INK,pop(t,.05),-3):'')+
  (fin?'':sign(330,330,520,130,'VOS: LIBRETA',62,AMB,INK,pop(t,l-.1),-3))+
  (fin?G(0,0,{o:clamp((t-u+.1)*4)},R(0,0,1080,1920,0,'rgba(20,22,28,.86)',0))+G(540,640,{s:fin},R(-90,-250,180,180,40,AMB,0)+`<image href="${LOGO}" x="-90" y="-250" width="180" height="180"/>`+T(0,30,'¿TE LO ABROCHÁS',66,'#fff')+T(0,108,'TAMBIÉN ATRÁS?',66,'#fff')+T(0,172,'Contame en los comentarios',40,'#c9ced8',{w:600,ff:'Barlow'})+G(0,310,{s:1+.025*Math.sin(t*7)},R(-390,-72,780,144,40,AMB,0)+T(0,24,'libretaapp.com',84,INK))):'')}
};
