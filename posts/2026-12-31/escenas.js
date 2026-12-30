// carteles 2D por encima del 3D
const ESC={
gancho(t,D,w){const a=w('no'),b=w('y'),c=w('pared');return (t<a-.05?sign(540,215,0,170,['EL PRIMER AUTO','DEL MUNDO'],72,CREAM,INK,1,-2)+sign(800,375,0,104,'3 RUEDAS',56,AMB,INK,pop(t,w('tres')),3):t<b?sign(540,235,0,130,'SIN VOLANTE',74,AMB,INK,pop(t,a),-3):sign(540,235,0,130,'¡CONTRA LA PARED!',70,RED,'#fff',pop(t,c+.1),-3))},
taller(t,D,w){const c=w('un');return t<c?sign(330,235,0,130,'ALEMANIA, 1885',58,CREAM,INK,pop(t,.1),-3):sign(540,235,0,170,['UN CARRUAJE','SIN CABALLOS'],72,AMB,INK,pop(t,c),-2)},
bertha(t,D,w){const s=w('Sí');return t<s?sign(540,235,0,130,'ELLA PUSO LA PLATA',62,AMB,INK,pop(t,w('esposa')),-2):sign(540,235,0,130,'¡LA DEL VIAJE!',72,CREAM,INK,pop(t,s),3)},
ruedas(t,D,w){const c=w('Porque');return t<c?sign(540,235,0,130,'¿POR QUÉ 3 RUEDAS?',64,CREAM,INK,pop(t,.1),-2):sign(540,235,0,130,'CON 2, NO DOBLABA',64,RED,'#fff',pop(t,w('vuelta')),2)},
motor(t,D,w){const c=w('Y');return t<c?sign(540,235,0,130,'CON UNA PALANCA',66,CREAM,INK,pop(t,w('palanca')-.2),-2):sign(540,235,0,170,['MENOS DE 1 CABALLO','DE FUERZA'],64,AMB,INK,pop(t,w('caballo')-.2),2)},
choque(t,D,w){const c=w('chocó');return t>c?sign(540,225,0,150,'¡PUM!',100,RED,'#fff',pop(t,c+.1),-5):sign(540,235,0,130,'PRIMERAS PRUEBAS',62,CREAM,INK,pop(t,.1),-2)},
patente(t,D,w){const a=w('El');return t<a?sign(540,235,0,130,'NO AFLOJÓ',72,AMB,INK,pop(t,w('aflojó')-.2),-2):t<w('Para')?'':sign(540,230,0,170,['LA PARTIDA DE','NACIMIENTO DEL AUTO'],62,AMB,INK,pop(t,w('partida')-.2),2)},
calle(t,D,w){return sign(540,225,0,140,'16 KM POR HORA',72,AMB,INK,pop(t,w('16')),-3)},
cierre(t,D,w){const c=w('tuyo')-.2,l=w('Libreta'),u=w('libretaapp'),f=pop(t,u-.1);return (t<c?sign(540,235,0,130,'NACIÓ CON UN PAPEL',62,CREAM,INK,pop(t,w('papel')-.3),-2):f?'':sign(540,190,0,120,t<l?'¿Y EL TUYO?':'EL TUYO: EN LIBRETA',64,AMB,INK,pop(t,t<l?c+.15:l),-2))+
 (f?G(0,0,{o:clamp((t-u+.1)*4)},R(0,0,1080,1920,0,'rgba(20,22,28,.86)',0))+G(540,640,{s:f},`<image href="${LOGO}" x="-90" y="-250" width="180" height="180"/>`+T(0,30,'¿TE HUBIESES SUBIDO',66,'#fff')+T(0,108,'A ESTE AUTO?',66,'#fff')+T(0,172,'Contame en los comentarios',40,'#c9ced8',{w:600,ff:'Barlow'})+G(0,310,{s:1+.025*Math.sin(t*7)},R(-390,-72,780,144,40,AMB,0)+T(0,24,'libretaapp.com',84,INK))):'')}
};
