// cada escena: (t = segundos dentro de la escena, D = duración, w = momento en que se dice una palabra)
const ESC={
gancho(t,D,w){const m=w('mujer'),e=w('escondidas'),z=1+.05*t/D;
 const zz=[0,1,2].map(i=>{const p=(t*.5+i/3)%1;return `<g opacity="${1-p}">${T(800+70*p+i*8,690-170*p,'Z',46+40*p,CREAM)}</g>`}).join('');
 return R(0,0,1080,1920,0,'#1f2a55',0)+stars(t)+C(180,560,74,'#fbe9b0',0)+C(212,540,66,'#1f2a55',0)+
 G(540,900,{s:z},G(-540,-900,{},
  house(560,1230,470,720,'#6d5a74','#3d2c47',{rh:190,tim:1,win:[[90,150]],lit:'#2b2f55'}),
  R(660,640,300,230,14,'#ffd873')+'<clipPath id="v"><rect x="664" y="644" width="292" height="222" rx="12"/></clipPath><g clip-path="url(#v)">'+R(640,800,340,90,20,'#f3f0ea')+G(800,846+4*Math.sin(t*2.5),{s:.92,r:-14},head({style:'short',hat:'dormir',stache:'#4a2f20',eye:.12,mouth:'o',browc:'#4a2f20'},0))+R(640,828,340,70,30,'#cf4a32')+'</g>'+P('M640,872 H980','none',22)+zz,
  cobbles(1230,'#3a3f66','#474d78'),
  G(310+lerp(-330,0,seg(t,-.25,.7)),1300,{s:1.42},person({c:TEAL,sl:TEAL,skirt:'#256f70',collar:'#fff',hL:[-96,150],hR:t>e-.3?[lerp(120,46,seg(t,e-.3,e)),lerp(110,-22,seg(t,e-.3,e))]:[120,110],style:'bun',hair:'#4a2a1c',hat:'dama',lash:1,mouth:t>e-.1?'o':'grin',lx:t>e?7:3,brow:t>e?10:3},t))))+
 sign(540,250,860,190,['EL PRIMER VIAJE LARGO','EN AUTO DE LA HISTORIA'],62,CREAM,INK,1,-2)+
 sign(710,415,420,104,'LO HIZO ELLA',52,AMB,INK,pop(t,m),3)+
 (t>e?burst(395,770,(t-e)/.5,CREAM,8,170):'')},
taller(t,D,w){const a=w('inventado'),d=w('desconfiaba');
 const q=(x,y,i)=>{const p=pop(t,d-.25+i*.14);return p?G(x,y+8*Math.sin(t*5+i),{s:p},C(0,0,56,'#fff')+T(0,26,i%2?'?':'¡NO!',i%2?80:38,RED)):''};
 return R(0,0,1080,1920,0,'#e9b872',0)+P('M0,470 H1080 M0,760 H1080 M0,1050 H1080','none',5,'#d19c57')+R(60,470,300,250,10,'#bfe3e6')+P('M210,470 v250 M60,595 h300','none',8)+
 P('M470,520 h330','none',14)+[0,1,2,3].map(i=>G(510+i*84,520,{r:4*Math.sin(t*2+i)},P('M0,0 v90','none',16,'#8d8f94')+C(0,104,20,'none',12,'#8d8f94'))).join('')+
 cobbles(1230,'#a56b3c','#b67a48')+
 G(470,1290,{s:1.12,o:1},benz(0,t,'',t>a?1:0))+
 G(170,1310,{s:1.2},person({c:'#e9e4d8',sl:'#e9e4d8',vest:'#6a4a3a',tie:RED,hL:[-80,150],hR:t>a-.2?[150,lerp(120,-30,seg(t,a-.2,a+.2))]:[90,130],style:'short',hair:'#4a2f20',stache:'#4a2f20',mouth:t>d?'sad':'smile',brow:t>d?-3:6,k:2},t))+
 G(900+lerp(330,0,seg(t,d-.9,d-.3)),1330,{s:1.15,sx:-1},person({c:'#59506e',hL:[-60,60],hR:[70,70],style:'bald',hair:'#8b8b8b',glasses:1,mouth:'flat',brow:-6,k:4},t))+
 q(880,600,0)+q(740,690,1)+q(1000,760,3)+
 sign(330,330,520,150,'ALEMANIA, 1888',60,CREAM,INK,pop(t,.1),-3)},
ruta(t,D,w){const go=w('arrancó'),k=w('Más'),v=t<go?0:Math.pow(t-go,1.0)*560,x=lerp(-520,400,seg(t,0,1.4));const v2=v+lerp(0,500,seg(t,0,1.4));
 const km=Math.round(104*seg(t,k-.2,k+1.1));
 const tree=(i)=>{const X=((i*430-v*.75)%1720+1720)%1720-220;return P(`M${X},1190 V1010`,'none',26)+P(`M${X},1190 V1010`,'none',13,'#7a4a28')+C(X,930,96,'#5f9a4c')+C(X-24,900,30,'#7bb562',0)};
 return R(0,0,1080,1920,0,'#ffd9a0',0)+C(820,640,130,'#fff0bd',0)+C(820,640,90,'#ffb94a',0)+cloud((300-v*.05+1400)%1400-100,560,1)+cloud((950-v*.08+1400)%1400-100,760,.7)+
 hills(960,'#e0a76a',v*.15,50,700)+hills(1060,'#a9bd6a',v*.35,46,560)+
 G(((760-v*.35)%1700+1700)%1700-300,1060,{s:.55},house(0,0,200,240,'#f3e3c4','#b4452f',{tim:1,win:[[60,80],[140,80]]}),house(230,0,170,320,'#f3e3c4','#7d3a2a',{win:[[85,200]]}))+
 [0,1,2,3].map(tree).join('')+cobbles(1190,'#c79a62','#b58750',v%1350)+
 smoke(t,x-190,1010,5,1.3)+G(x,1330+3*Math.sin(t*9),{s:1.32},benz(v2,t,riders(t,{up:1,hr:0})))+
 [0,1,2].map(i=>t>go?P(`M${120-((t*900+i*300)%500)},${820+i*120} h150`,'none',9,'#fff'):'').join('')+
 (t<go+.9&&t>w('sin')-1.2?sign(800,560,330,110,'SIN AVISAR',50,RED,'#fff',pop(t,w('sin')-.1),6):'')+
 (t>k-.25?G(540,330,{s:pop(t,k-.25)},R(-250,-105,500,210,26,INK,8),...String(km).padStart(3,'0').split('').map((c,i)=>R(-225+i*102,-80,90,160,12,CREAM,0)+T(-180+i*102,45,c,124)),T(160,32,'KM',84,AMB)):'')},
farmacia(t,D,w){const n=w('estaciones'),c=w('Cargó'),f=w('farmacia.'),z=lerp(1,1.08,seg(t,c-.2,c+.5)),p=seg(t,c,D);
 return R(0,0,1080,1920,0,'#9fd3d6',0)+cloud(200,430,.9)+cloud(900,380,.7)+G(540,900,{s:z},G(-540,-900,{},
 house(-90,1200,300,620,'#e8d2a6','#8f3b2a',{tim:1,win:[[90,480],[210,480]],lit:'#7fb4c9'}),house(250,1200,560,640,'#f6ead0','#3e6b5c',{rh:200,win:[]}),house(850,1200,330,560,'#dba98a','#6d3a2a',{tim:1,win:[[90,420]],lit:'#7fb4c9'}),
 R(450,850,160,350,10,'#3e6b5c')+R(474,880,112,150,6,'#bfe3e6',5)+C(590,1050,9,AMB,5)+R(275,900,150,190,6,'#bfe3e6')+R(635,900,150,190,6,'#bfe3e6')+[0,1,2].map(i=>P(`M${300+i*44},1080 v-50 h8 v-22 h18 v22 h8 v50 Z`,['#cf4a32','#f5a524','#2f8a8a'][i],5)).join(''),
 R(270,596,520,112,10,'#24463c')+T(530,676,'FARMACIA',80,CREAM),cobbles(1200,'#b9a27e','#a89069'),
 G(210,1320,{s:1.1},benz(0,t,riders(t,{mouth:t>c?'grin':'o'}),.5)),
 G(790,1330,{s:1.16,sx:-1},person({c:'#fff',sl:'#fff',pants:'#5d5f66',tie:'#24463c',style:'short',hair:'#9a9a9a',glasses:1,stache:'#9a9a9a',mouth:'smile',brow:t<c?9:3,k:3,hL:[-70,140],hR:[lerp(90,168,seg(t,c-.3,c+.1)),lerp(120,20,seg(t,c-.3,c+.1))]},t)),
 t>c-.4?G(lerp(660,560,seg(t,c-.3,c+.1)),965,{r:-18*seg(t,c,c+.4)},P('M-34,70 V-10 L-13,-40 V-74 H13 V-40 L34,-10 V70 Z','#d9efe9')+P(`M-30,66 V${lerp(0,40,p)} H30 V66 Z`,AMB,0)+R(-16,-90,32,20,5,'#8a5a34',5)):''))+
 (t<c?sign(540,420,760,120,'SIN ESTACIONES DE SERVICIO',44,CREAM,INK,pop(t,n-.1),-2):'')+sign(540,410,840,170,['LA PRIMERA «ESTACIÓN','DE SERVICIO»'],62,AMB,INK,pop(t,f-.1),-3)},
alfiler(t,D,w){const h=w('destapó'),a=w('alfiler'),go=seg(t,h-.2,a),out=clamp((t-a)/.5),X=lerp(-560,0,go);
 const shake=t>h&&t<a?6*Math.sin(t*60):0;let drops='';if(t>a)for(let i=0;i<9;i++){const q=((t*1.5+i/9)%1);drops+=C(690+q*460,800+18*Math.sin(i*2+t*8),15,'#ffcf5c',4)}
 return R(0,0,1080,1920,0,'#cf6a4a',0)+[...Array(16)].map((_,i)=>{const q=i*.3927+t*.12;return P(`M540,800 L${540+1500*Math.cos(q)},${800+1500*Math.sin(q)} L${540+1500*Math.cos(q+.19)},${800+1500*Math.sin(q+.19)} Z`,'#d9795a',0)}).join('')+
 G(0,shake,{},R(-40,690,1160,220,0,'#8d8f94',12)+R(-40,730,1160,140,0,'#3a2a26',8)+R(-40,734,t>a?1160:590,132,0,'#f0a92e',0)+drops+P('M-20,708 H1100','none',10,'#c9ccd1')+[150,890].map(x=>R(x,666,74,268,12,'#c79a4a')).join(''),
 out<1?G(620+out*620,800-Math.sin(out*3)*30,{r:out*300},P('M-64,-20 C-60,-70 20,-76 50,-44 C84,-20 70,50 30,60 C-20,76 -72,40 -64,-20 Z','#4c3b2a')+E(-14,-14,11,14,'#fff',4)+E(24,-14,11,14,'#fff',4)+C(-12,-11,5,INK,0)+C(26,-11,5,INK,0)+P(t>a?'M-6,22 q12,-14 24,0':'M-10,20 h32','none',6)):'')+
 (t>h-.3?G(X+(t>h&&t<a?14*Math.sin(t*26):0),0,{},P('M40,800 L590,800','none',24)+P('M40,800 L590,800','none',12,'#eef3f5')+C(34,800,46,'#fff')+C(20,786,13,'#e7eef0',0)+limb('M-260,1010 Q-60,940 30,850',TEAL,84)+C(44,838,54,SKIN)+P('M20,806 q46,-24 66,8 M30,836 q40,-14 62,6','none',6)):'')+
 burst(640,800,(t-a)/.5,CREAM,12,330)+
 G(860,1235,{s:1},t>a-.2?G(0,0,{s:pop(t,a-.2)},C(0,-90,150,CREAM)+G(-6,10,{s:1.02},head({style:'bun',hair:'#4a2a1c',hat:'dama',pin:false,lash:1,mouth:'grin',brow:6},t))):'')+
 sign(540,430,720,130,t<h-.1?'CAÑO DE NAFTA TAPADO':'ALFILER DE SOMBRERO',52,t<h-.1?CREAM:AMB,INK,t<h-.1?pop(t,.15):pop(t,h-.1),-2)},
liga(t,D,w){const h=w('aisló'),l=w('liga.'),p=seg(t,h-.2,l+.1);let sp='';if(p<.8)for(let i=0;i<8;i++){const a=i*.785+Math.floor(t*14)*.6,r=110+60*((i*7+Math.floor(t*14)*3)%5)/5;sp+=P(`M${540+40*Math.cos(a)},${800+40*Math.sin(a)} L${540+r*.7*Math.cos(a+.2)},${800+r*.7*Math.sin(a+.2)} L${540+r*.72*Math.cos(a-.1)},${800+r*.72*Math.sin(a-.1)} L${540+r*1.3*Math.cos(a)},${800+r*1.3*Math.sin(a)}`,'none',11,i%2?'#fff':'#ffe14d')}
 let wrap='';const n=7;for(let i=0;i<n;i++)if(p*n>i){const q=clamp(p*n-i);wrap+=G(400+i*46,800,{r:14},R(-22,-62*q,44,124*q,14,i%2?'#e9738f':'#f39ab0',6)+P(`M0,${-50*q} V${50*q}`,'none',4,'#fff'))}
 return R(0,0,1080,1920,0,p>.8?'#3a8f8a':(Math.floor(t*14)%2?'#2c3a6b':'#26325e'),0)+(p>.8?'':C(540,800,330,'rgba(255,225,77,.18)',0)+C(540,800,220,'rgba(255,225,77,.22)',0))+
 limb('M-40,900 C160,760 260,800 400,800','#8a2f22',64)+limb('M680,800 C820,800 920,840 1120,700','#8a2f22',64)+[-22,-7,8,23].map(o=>P(`M400,${800+o} C480,${800+o*1.7} 600,${800-o} 680,${800+o}`,'none',9,'#d98a3d')).join('')+sp+wrap+
 (p>=1?G(540,800,{s:pop(t,l+.1)},P('M0,0 C-90,-90 -130,10 0,0 C90,-90 130,10 0,0 M0,0 L-50,80 M0,0 L50,80','#f39ab0',9)):'')+
 burst(540,800,(t-l-.1)/.5,CREAM,12,360)+sign(540,430,p>.3?560:620,130,p>.3?'CON UNA LIGA':'CABLE PELADO',62,p>.3?AMB:RED,p>.3?INK:'#fff',p>.3?pop(t,h+.15):pop(t,.1),p>.3?-3:3)},
zapatero(t,D,w){const c=w('clavó'),n=w('Nacían'),z=w('zapatero');const hit=t>z-.2&&t<n-.1,ph=((t-z)*3.4)%1,ang=hit?(ph<.6?lerp(-6,-62,io(ph/.6)):lerp(-62,-6,(ph-.6)/.4)):-34,cu=seg(t,z,c);
 const A=R(0,0,1080,1920,0,'#8a5a3c',0)+R(60,400,960,30,6,'#5d3a24')+[0,1,2,3,4,5].map(i=>G(130+i*158,400,{},P('M-50,0 V-88 H-8 V-44 C30,-40 52,-30 52,0 Z',['#3b2a24','#a5502f','#6b4027'][i%3])+P('M-50,-2 H52','none',8))).join('')+R(740,520,250,260,12,'#ffe1a0')+P('M865,520 v260 M740,650 h250','none',8)+
  G(330,1360,{s:1.45},person({c:'#e9dcc2',sl:'#e9dcc2',apron:'#7d4a2c',style:'bald',hair:'#8b8b8b',stache:'#8b8b8b',browc:'#8b8b8b',glasses:1,mouth:'flat',ly:8,lx:7,hL:[120,150],k:1},t))+
  R(-40,1110,1160,60,8,'#b57a45',9)+R(-40,1170,1160,300,0,'#6b4027',9)+
  R(520,1000,330,110,14,'#d39a5c',9)+P('M540,1036 H830 M560,1074 H800','none',5,'#a8713c')+(cu>0?G(0,lerp(-200,0,cu),{},P('M510,1000 Q505,962 540,962 H832 Q866,962 860,1000 Z','#7a3b22',9)+[570,640,710,780].map((x,i)=>t>z+.15+i*.28?C(x,980,9,'#dfe6ea',4):'').join('')):'')+
  G(400,1120,{r:0},limb('M0,-120 L60,-120','#e9dcc2',46))+G(470,1000,{r:ang},R(0,-16,250,32,10,'#c98a4b')+R(210,-64,74,120,12,'#8d8f94')+C(12,0,34,SKIN))+(hit&&ph>.92||hit&&ph<.12?burst(715,955,.3,'#fff',9,120):'');
 if(t<n-.15)return A+sign(540,270,t<z-.1?640:760,130,t<z-.1?'FRENOS GASTADOS':'CUERO CLAVADO AL FRENO',t<z-.1?60:50,t<z-.1?RED:CREAM,t<z-.1?'#fff':INK,t<z-.1?pop(t,.3):pop(t,z-.1),2);
 const u=t-(n-.15),press=seg(u,.2,.6),a=u*5*(1-press)+press*1.6;
 return R(0,0,1080,1920,0,'#f2c14e',0)+[...Array(16)].map((_,i)=>{const q=i*.3927;return P(`M500,880 L${500+1500*Math.cos(q)},${880+1500*Math.sin(q)} L${500+1500*Math.cos(q+.19)},${880+1500*Math.sin(q+.19)} Z`,'#f6cd6c',0)}).join('')+
  G(470,860,{s:2.1},wheel(0,0,146,a,12))+G(lerp(1040,805,press),860,{},R(0,-120,120,240,18,'#d39a5c',10)+P('M0,-126 Q-44,0 0,126 L28,126 V-126 Z','#7a3b22',9)+R(120,-26,300,52,0,'#8d8f94',9)+[-80,-27,27,80].map(y=>C(14,y,8,'#dfe6ea',4)).join(''))+burst(790,860,(u-.55)/.5,RED,12,260)+
  sign(540,370,880,170,['LAS PRIMERAS','CINTAS DE FRENO'],70,INK,AMB,pop(t,n-.05),-3)},
llegada(t,D,w){const g=w('telegrama')-.55,s=w('servía')-.4,x=lerp(-500,250,seg(t,0,1.3)),up=seg(t,g-.25,g+.25);
 const A=R(0,0,1080,1920,0,'#5b3a6e',0)+R(0,500,1080,400,0,'#a14e6e',0)+R(0,760,1080,500,0,'#e8825a',0)+C(560,1010,190,'#ffd073',0)+
  G(0,0,{},house(430,1210,190,430,'#4a2c4f','#33203a',{win:[[60,320],[130,180]]}),house(640,1210,230,560,'#573459','#33203a',{win:[[70,430],[160,430],[115,250]]}),house(890,1210,240,400,'#4a2c4f','#33203a',{win:[[80,280]]}),R(720,1040,80,170,8,'#ffd873'))+
  cobbles(1210,'#54395c','#634569')+smoke(t,x-170,1060,4)+G(x,1330,{s:1.12},benz(x,t,riders(t,{up:1})));
 const B=G(0,lerp(1500,0,up),{},R(-20,0,1120,1920,0,'#2f8a8a',9)+[...Array(16)].map((_,i)=>{const q=i*.3927+t*.1;return P(`M700,850 L${700+1500*Math.cos(q)},${850+1500*Math.sin(q)} L${700+1500*Math.cos(q+.19)},${850+1500*Math.sin(q+.19)} Z`,'#389999',0)}).join(''),
  G(790,1400,{s:1.75,sx:-1},person({c:'#e9e4d8',sl:'#e9e4d8',vest:'#6a4a3a',tie:RED,style:'short',hair:'#4a2f20',stache:'#4a2f20',mouth:t>s?'grin':'o',brow:t>s?6:14,k:2,hL:t>s?[-110,-120]:[-70,140],hR:[120,96]},t)),
  G(330,800,{r:-6+2*Math.sin(t*3),s:pop(t,g+.1)},R(-250,-170,500,340,8,'#f7e3b0')+R(-250,-170,500,74,8,'#c9a25a')+T(0,-116,'TELEGRAMA',48)+T(0,-14,'LLEGAMOS',66)+T(0,54,'BIEN',66)+T(0,128,'— Bertha',42,'#8a2f22')));
 return A+(up>0?B:'')+(t<g-.2?sign(540,330,720,130,'104 KM DESPUÉS…',62,CREAM,INK,pop(t,.3),-2):'')+sign(540,410,680,150,'¡EL AUTO SERVÍA!',72,AMB,INK,pop(t,s),-4)},
cierre(t,D,w){const v=w('Vos'),l=w('Libreta'),q=w('queda'),g=w('Gratis'),u=w('libretaapp');const sl=seg(t,v-.15,v+.3),fin=pop(t,u-.1);
 const A=G(-1080*sl,0,{},R(0,0,1082,1920,0,'#cf6a4a',0)+G(540,1420,{s:2.05},person({c:TEAL,skirt:'#256f70',collar:'#fff',style:'bun',hair:'#4a2a1c',hat:'dama',pin:false,lash:1,mouth:'grin',brow:6,hL:[-90,130],hR:[104,-60]},t))+G(752,600,{r:-60+8*Math.sin(t*8),s:1.1},P('M-20,0 L170,0','none',22)+P('M-20,0 L170,0','none',11,'#eef3f5')+C(176,0,26,'#fff'))+burst(850,430,clamp((t%.9)/.9),CREAM,8,110));
 const row=(i,a,b,ts)=>G(0,-60+i*118,{s:pop(t,ts)},R(-168,-48,336,100,16,'#2b2f38',4,'#454b57')+C(-126,2,25,'#2f9e62',0)+P('M-138,2 l9,10 l16,-20','none',7,'#fff')+T(-88,-3,a,29,'#fff',{a:'start'})+T(-88,31,b,21,'#aab1bd',{a:'start',w:600,ff:'Barlow'}));
 const car=G(270,1290,{s:1.12},P('M-230,-60 C-236,-120 -190,-138 -130,-142 C-90,-206 -50,-220 30,-220 C100,-220 130,-190 160,-146 C220,-140 244,-120 240,-60 Z',RED,9)+P('M-104,-144 C-74,-190 -46,-196 -12,-196 V-144 Z M10,-196 C76,-198 104,-180 126,-144 H10 Z','#bfe3e6',7)+P('M-2,-140 V-66 M-40,-116 h22 M40,-116 h22','none',6)+R(214,-116,24,26,8,'#ffe39a',5)+[-130,140].map(x=>C(x,-52,52,INK,0)+C(x,-52,25,'#c9ccd1',5)).join(''));
 const B=G(1080*(1-sl),0,{},R(-2,0,1084,1920,0,'#20242d',0)+[...Array(24)].map((_,i)=>P(`M${i*54},0 V1920 M0,${i*84} H1080`,'none',2,'#2a2f3a')).join('')+C(700,800,420,'rgba(245,165,36,.14)',0)+cobblesDark()+car+
  G(745,800,{s:1.18*(.6+.4*pop(t,l-.15)),r:3+1.5*Math.sin(t*1.6)},R(-205,-400,410,800,54,'#0f1116',10,'#4b5160')+R(-184,-378,368,756,38,'#171a21',0)+`<image href="${LOGO}" x="-162" y="-348" width="48" height="48"/>`+T(-104,-312,'LIBRETA',32,'#fff',{a:'start'})+R(-150,-270,300,120,14,'#f7f9fc',5)+R(-150,-270,300,32,10,'#2b50b8',0)+T(0,-177,'AB 123 CD',50,INK,{ff:'JetBrains Mono',w:700})+T(-168,-122,'HISTORIAL',23,AMB,{a:'start'}),row(0,'Frenos','118.300 km',w('taller')-.1),row(1,'Aceite y filtro','112.050 km',w('hace')),row(2,'Correa','98.700 km',q),row(3,'Cubiertas','90.400 km',q+.3)));
 return A+(sl>0?B:'')+(sl<.5?sign(400,300,560,120,'ELLA: UN ALFILER',54,CREAM,INK,pop(t,w('alfiler')-.2),-3):'')+
  (fin?'':sign(330,330,520,130,'VOS: LIBRETA',62,AMB,INK,pop(t,l-.1),-3))+
  (fin?G(0,0,{o:clamp((t-u+.1)*4)},R(0,0,1080,1920,0,'rgba(20,22,28,.86)',0))+G(540,640,{s:fin},R(-90,-250,180,180,40,AMB,0)+`<image href="${LOGO}" x="-90" y="-250" width="180" height="180"/>`+T(0,30,'¿TE HUBIESES ANIMADO',66,'#fff')+T(0,108,'A UN VIAJE ASÍ?',66,'#fff')+T(0,172,'Contame en los comentarios',40,'#c9ced8',{w:600,ff:'Barlow'})+G(0,310,{s:1+.025*Math.sin(t*7)},R(-390,-72,780,144,40,AMB,0)+T(0,24,'libretaapp.com',84,INK))):'')}
};
