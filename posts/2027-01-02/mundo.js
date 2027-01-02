import * as L from 'lib3d';
const {T,m,M,me,V,grupo,persona,camara,luz,seg,sm,clamp,lerp,rb,esf,cil,vara,lienzo}=L;
// escenarios
const P=L.pista(),est=L.estudio('#1f2a24','#0c110e');
const autos=['1','2','3'].map(n=>L.torino(n));const [a1,a2,a3]=autos;
// personajes (propios de esta historia)
const jefe=persona({saco:'#c9c2b0',pantalon:'#5a5648',pelo:'#d9d6d0',mono:'#2a3a5a',iris:'#3a4a5a'});
const mec1=persona({saco:'#2b50b8',pantalon:'#2b50b8',chaleco:'#24469e',sombrero:'gorra',colorSombrero:'#f3f1ea',pelo:'#2a1a10'});
const mec2=persona({saco:'#2b50b8',pantalon:'#2b50b8',chaleco:'#24469e',sombrero:'gorra',colorSombrero:'#2b50b8',bigote:'#3a2114',pelo:'#3a2114'});
const pil1=L.casco(persona({saco:'#f3f1ea',pantalon:'#f3f1ea',chaleco:'#e6e2d8',mono:'#2b50b8',pelo:'#3a2114'}),'#f3f1ea','#2b50b8');
const pil2=L.casco(persona({saco:'#f3f1ea',pantalon:'#f3f1ea',chaleco:'#e6e2d8',mono:'#2b50b8',bigote:'#2a1a10',pelo:'#2a1a10'}),'#f3f1ea','#c8321f');
const comi=persona({saco:'#f3f1ea',pantalon:'#2e3036',chaleco:'#d9d6cc',sombrero:'gorra',colorSombrero:'#1f2f55',bigote:'#4a3320',pelo:'#4a3320',anteojos:1});
const gente=[jefe,mec1,mec2,pil1,pil2,comi];
// cartel de boxes (en la mano derecha de mec1)
const pz=lienzo(512,384,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h);x.strokeStyle='#f5a524';x.lineWidth=16;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#fff';x.textAlign='center';x.font='900 210px Archivo';x.fillText('Nº3',w/2,232);x.fillStyle='#f5a524';x.font='900 90px Archivo';x.fillText('¡SEGUÍ!',w/2,340)});
const cartel=grupo(mec1.torso,.3,.72,-.32);cartel.rotation.y=Math.PI/2;for(const ry of[0,Math.PI])me(new T.PlaneGeometry(.62,.46),new T.MeshStandardMaterial({map:pz,roughness:.6}),0,.38,ry?-.004:.004,cartel,0,ry);vara([0,0,0],[0,.16,0],.014,m.madera,cartel);
// planilla del comisario y bandera
const plan=grupo(comi.torso,.36,.2,-.06);me(rb(.24,.02,.32,.01),m.madera,0,0,0,plan,0,0,.5);me(new T.PlaneGeometry(.2,.26),m.blanco,.001,.012,0,plan,-Math.PI/2,0,.5);
const band=L.bandera(null);
// herramienta del mecánico
const llave=grupo(mec2.manos[0]);vara([0,0,0],[.28,0,0],.016,m.acero,llave);me(new T.TorusGeometry(.03,.012,8,16),m.acero,.3,0,0,llave);
// tablero de posiciones arriba de los boxes
let tabU=-1;const tabD=n=>(x,w,h)=>{x.fillStyle='#14171d';x.fillRect(0,0,w,h);x.strokeStyle='#f3f1ea';x.lineWidth=14;x.strokeRect(12,12,w-24,h-24);x.textAlign='center';x.fillStyle='#f3f1ea';x.font='900 92px Archivo';x.fillText(n?'PUESTO':'Nº3 · VUELTAS',w/2,130);x.fillStyle=n?'#f5a524':'#fff';x.font="900 250px Archivo";x.fillText(n?'4º':'334',w/2,400)};
const tab=lienzo(1024,512,tabD(0)),tablero=grupo(P,-10,4.5,-12.3);me(new T.PlaneGeometry(6.4,3.2),new T.MeshStandardMaterial({map:tab,emissive:'#fff',emissiveMap:tab,emissiveIntensity:.35,roughness:.6}),0,2.1,0,tablero);me(rb(6.7,3.5,.2,.05),m.hierro,0,2.1,-.12,tablero);for(const x of[-2.6,2.6])vara([x,0,-.1],[x,.5,-.1],.08,m.hierro,tablero);
const tabla=n=>{if(n!==tabU){tabU=n;tab.redibujar(tabD(n))}};
const cel=L.celular([['Escape','98.400 km'],['Aceite y filtro','95.000 km'],['Frenos','91.200 km'],['Cubiertas','88.700 km']]);
// chispas del escape
const chis=[...Array(22)].map(()=>{const q=me(esf(.018,6,4),new T.MeshBasicMaterial({color:'#ffb84a'}));q.castShadow=false;L.S.add(q);return q});
const chispas=(t,p,on)=>chis.forEach((q,i)=>{const u=(t*2.3+i/22)%1;q.visible=on;q.position.set(p.x-u*1.6-.2*Math.sin(i),p.y+.35*u*Math.sin(i*2.1)*(1-u)+.02,p.z+(i%5-2)*.05*u*4);q.scale.setScalar(1.2-u)});
const todo=[P,est,...autos,...gente.map(p=>p.g),cel,band];
const ver=(...g)=>{todo.forEach(o=>o.visible=false);g.forEach(o=>o.visible=true);P.modo('dia');L.lluvia(0,0,0,0,false);L.nieve(0,0,0,0,false);L.humo(0,0,0,0,false);L.polvo(-1,0,0,0);chispas(0,V(),false);L.r.toneMappingExposure=.82;
 tablero.visible=false;autos.forEach(a=>{a.faros(0);a.escape.rotation.z=0;a.rotation.set(0,0,0);if(a.parent!==P)P.add(a)});cartel.visible=false;plan.visible=false;llave.visible=false;
 for(const q of gente){q.parado();q.g.position.set(0,0,0);q.cabeza.rotation.set(0,0,0);q.brazos();q.cara();q.torso.rotation.set(0,0,0)}};
const en=(Q,x,y,z,ry)=>{if(Q.g.parent!==L.S)L.S.add(Q.g);Q.g.position.set(x,y,z);Q.g.rotation.set(0,ry,0)};
// auto sobre la pista a s metros; devuelve el punto
const va=(a,s,t,k=0)=>{const q=P.en(s);a.position.copy(q.p);a.position.y=.004*Math.sin(t*40+k);a.rotation.set(0,q.a,.004*Math.sin(t*13+k));a.rodar(s);return q};
const rel=(q,f,y,l)=>{const n=V(-q.d.z,0,q.d.x);return[q.p.x+q.d.x*f+n.x*l,y,q.p.z+q.d.z*f+n.z*l]};
const sol=(q)=>luz('dia',q.p.x,q.p.z),noche=(q)=>{luz('lluvia',q.p.x,q.p.z);P.modo('noche')};
const recta=x=>x+130; // s de un punto de la recta de boxes
const caja=me(rb(.9,.45,.7,.03),M('#8a6a45',.8),1.2,.225,-6.75,P);
const ESC3={
gancho(t,D,w){ver(P,a3);const y=w('Y')-.05,s=205+23*t,q=va(a3,s,t);sol(q);
 if(t<y){const p=sm(t/y);camara(rel(q,lerp(7.5,5.2,p),.7,lerp(3.4,2.6,p)),rel(q,lerp(7,4.6,p),.9,lerp(3,2.3,p)),rel(q,.3,.75,0),rel(q,.1,.8,0),p,34)}
 else{const p=sm((t-y)/(D-y));camara(rel(q,3.2,1.5,6.2),rel(q,.8,1.3,5.6),rel(q,.2,.75,0),rel(q,-.1,.75,0),p,34)}},
equipo(t,D,w){ver(P,...autos,jefe.g,mec1.g,mec2.g,pil1.g);const j=w('jefe')-.1;luz('dia',-14,-9);
 [-24,-17,-10].forEach((x,i)=>{autos[i].position.set(x,0,-9.7);autos[i].rotation.set(0,0,0);autos[i].rodar(0)});
 en(mec1,-21.6,0,-8.3,Math.PI/2+.4);mec1.tick(t,1);mec1.brazos([.2,.15,-.27],[.2,.15,.27]);en(mec2,-14.2,0,-8.35,-Math.PI/2-.3);mec2.tick(t,2);mec2.torso.rotation.z=-.2;mec2.brazos([.35,.05,-.2],[.2,.1,.27]);
 en(pil1,-7.4,0,-8.2,Math.PI*.85);pil1.tick(t,3);pil1.cara('sonrisa',.3);
 if(t<j){en(jefe,-3.6,0,-8.4,Math.PI);jefe.tick(t,4);const s=seg(t,.6,1.2);jefe.brazos([lerp(.1,.46,s),lerp(.02,.5,s),lerp(-.27,-.2,s)],[.1,.05,.24]);jefe.cara('sonrisa',.4);
  camara([1.8,3.4,-6.2],[.6,3.0,-6.4],[-15,.6,-9.6],[-15.5,.7,-9.6],sm(t/j),36)}
 else{en(jefe,-3.6,0,-8.4,-.55);jefe.tick(t,4);const s=seg(t,w('Juan')-.3,w('Juan')+.2);jefe.brazos([.15,lerp(.02,.22,s),-.27],[.1,.05,.24]);jefe.cara('sonrisa',.6);jefe.cabeza.rotation.z=.06*Math.sin(t*3);
  camara([-1.3,1.55,-7.0],[-1.55,1.5,-7.15],[-3.55,1.28,-8.35],[-3.55,1.3,-8.35],sm((t-j)/(D-j)),34)}},
pista(t,D,w){ver(P,a3);const d=w('Día')-.1;
 if(t<d){const s=300+24*t,q=va(a3,s,t);sol(q);const p=sm(t/d);camara(rel(q,-13,9,6),rel(q,-9,7,4.5),rel(q,1.2,.5,0),rel(q,.8,.5,0),p,38)}
 else{const u=t-d,s=428+18*u,q=va(a3,s,t),c=P.en(470);noche(c);a3.faros(1);L.r.toneMappingExposure=1.05;camara(rel(c,0,1.3,-6.2),rel(c,-1,1.3,-6.2),[q.p.x,.7,q.p.z],[q.p.x,.7,q.p.z],0,36)}},
lluvia(t,D,w){const d=w('dos')-.1;L.r.toneMappingExposure=1.1;
 if(t<d){ver(P,a1);const s=480+20*t,q=va(a1,s,t);noche(q);L.r.toneMappingExposure=1.1;a1.faros(1);const c=rel(q,-8,2,3);camara(c,rel(q,-7,1.9,2.8),rel(q,4,.6,0),rel(q,4,.6,0),sm(t/d),36);L.lluvia(t,c[0]+3,0,c[2]-1,true)}
 else{ver(P,a1,a2,pil1.g,pil2.g);const q=P.en(560),n=V(-q.d.z,0,q.d.x);noche(q);L.r.toneMappingExposure=1.15;
  const p1=rel(q,0,0,6.1),p2=rel(q,-14,0,6.0);a1.position.set(...p1);a1.rotation.set(.04,q.a+.55,.05);a2.position.set(...p2);a2.rotation.set(-.03,q.a+.45,-.05);a1.faros(.7);
  const pp=rel(q,3.2,0,3.7);en(pil1,pp[0],0,pp[2],q.a-2.2);pil1.tick(t,1);pil1.cara('mal',-.8);pil1.brazos([.05,.86,-.15],[.05,.86,.15]);
  const p3=rel(q,-10.6,0,4.2);en(pil2,p3[0],0,p3[2],q.a+2.6);pil2.tick(t,3);pil2.cara('o',-.6);pil2.brazos([.1,.15,-.28],[.32,.45,.1]);
  const c=rel(q,10,2.3,1.6);camara(c,rel(q,9,2.3,1.8),rel(q,-3,.7,5),rel(q,-3.5,.7,5),sm((t-d)/(D-d)),38);L.lluvia(t,c[0]-3,0,c[2],true)}},
solo(t,D,w){ver(P,a3,mec1.g);luz('dia',-4,-3);const y=w('Y')-.05,x=-30+22*t;va(a3,recta(x),t);
 en(mec1,-5,0,-6.75,-Math.PI/2);mec1.tick(t,1);cartel.visible=true;mec1.brazos([.3,.72,-.32],[.15,.15,.27]);mec1.cara('sonrisa',.5);cartel.rotation.z=.05*Math.sin(t*5);
 if(t<y)camara([-7.6,2.05,-9.9],[-7.3,2.0,-9.7],[-4.1,1.35,-4.6],[-3.9,1.3,-4.4],sm(t/y),36);
 else camara([40,.6,3.8],[40.4,.6,3.9],[x+1,.7,0],[x+1,.7,0],0,34)},
escape(t,D,w){const h=w('Hace')-.05,r=w('rompe')-.05;
 if(t<h){ver(P,a3);const x=-62+22*t,q=va(a3,recta(x),t);sol(q);const br=seg(t,r,r+.25);a3.escape.rotation.z=.36*br+.03*Math.sin(t*30)*br;
  a3.updateMatrixWorld(true);const pu=a3.localToWorld(V(-2.42,.24-.2*br,.42));chispas(t,pu,br>.5);L.humo(t,pu.x,pu.y+.05,pu.z,br>.3,.45);
  const p=sm(t/h);camara(rel(q,-5.6,lerp(.7,.55,p),lerp(2.3,1.8,p)),rel(q,-5.2,.55,1.7),rel(q,-2.2,.35,.4),rel(q,-2.3,.3,.4),p,34);return}
 ver(P,comi.g,a3);const x=-10+30*(t-h);va(a3,recta(x),t);luz('dia',10,-4);en(comi,10,0,-6.75,Math.PI/2);comi.tick(t,2);plan.visible=true;const pe=w('penalizan')-.1,no=t>pe;
 comi.brazos([.36,.22,-.08],[.36+.03*Math.sin(t*12),.24,.05+.03*Math.cos(t*12)]);comi.cara(no?'mal':'o',no?-.7:.5);comi.cabeza.rotation.x=no?0:.25;comi.cabeza.rotation.y=no?.35*Math.sin(t*9):0;
 camara([11.6,1.65,-9.6],[11.4,1.6,-9.3],[10,1.25,-6.9],[10,1.3,-6.9],sm((t-h)/(D-h)),34)},
final(t,D,w){const pe=w('Pero')-.05;ver(P,jefe.g,mec1.g);tablero.visible=true;luz('dia',-10,-8);tabla(t<w('terminó')-.1?0:1);
 if(t<pe){camara([-4,1.8,7.5],[-5.5,2.2,5.5],[-10,6.4,-12.3],[-10,6.6,-12.3],sm(t/pe),34);en(jefe,-9,0,-8.3,Math.PI/2);en(mec1,-11,0,-8.6,Math.PI/2);return}
 en(jefe,-9,0,-8.3,-.55);jefe.tick(t,1);const s=seg(t,w('terminó')-.2,w('terminó')+.3);jefe.cara(s>.5?'mal':'o',s>.5?.6:1,-.4);jefe.cabeza.rotation.z=.12*s;jefe.brazos([lerp(.1,.25,s),lerp(.02,.35,s),lerp(-.27,-.38,s)],[lerp(.1,.25,s),lerp(.02,.35,s),lerp(.27,.38,s)]);
 en(mec1,-10.4,0,-9.1,.9);mec1.tick(t,2);mec1.cara('mal',-.3);mec1.cabeza.rotation.x=-.25;
 camara([-5.9,1.5,-6.0],[-6.2,1.5,-6.3],[-9,1.3,-8.3],[-9.1,1.5,-8.4],sm((t-pe)/(D-pe)),36)},
hazana(t,D,w){const u1=w('auto')-.3;
 if(t<u1){ver(P,a3,comi.g,band);luz('dia',0,-3);const x=-16+12*t;va(a3,recta(x),t);en(comi,1.2,.45,-6.75,-Math.PI/2);comi.tick(t,1);comi.cara('sonrisa',.8);
  comi.mano=comi.manos[0];if(band.parent!==comi.mano){comi.mano.add(band);band.position.set(.02,0,0);band.rotation.set(0,0,-Math.PI/2)}comi.brazos([.25,.85+.08*Math.sin(t*9),-.3+.12*Math.sin(t*9)],[.1,.05,.27]);band.flamear(t);
  camara([3.8,1.45,1.8],[3.3,1.5,1.5],[1.0,1.75,-6.5],[1.1,1.8,-6.5],sm(t/u1),36);return}
 ver(P,a3,jefe.g,mec1.g,mec2.g,pil2.g);luz('dia',-14,-9);a3.position.set(-13.6,0,-11.6);a3.rotation.set(0,0,0);a3.rodar(0);const u=t-u1,sa=(k)=>Math.max(0,Math.sin(u*7+k))*.18;
 [[jefe,-12.7,-9.9,1],[mec1,-13.5,-9.5,2],[mec2,-11.9,-9.5,3],[pil2,-14.3,-9.9,4]].forEach(([Q,x,z,k])=>{en(Q,x,sa(k),z,-Math.PI/2+(x+12.9)*.25);Q.tick(t,k);Q.cara('sonrisa',1);const b=.08*Math.sin(u*7+k);Q.brazos([.05,.98+b,-.3],[.05,.98+b,.3])});
 camara([-12.9,2.5,-3.2],[-12.9,2.4,-3.9],[-12.9,1.05,-9.8],[-12.9,1.15,-9.8],sm(u/(D-u1)),38)},
cierre(t,D,w){const c=w('El')-.15,l=w('Libreta');
 if(t<c){ver(P,a3,mec2.g);luz('dia',-14,-9);a3.position.set(-14,0,-9.7);a3.rotation.set(0,0,0);a3.rodar(0);en(mec2,-12.55,0,-8.35,-Math.PI/2-.15);mec2.tick(t,1);mec2.torso.rotation.z=-.42;llave.visible=true;mec2.brazos([.5,-.12+.03*Math.sin(t*8),-.1],[.45,-.05,.2]);mec2.cara('sonrisa',.3,-.3);
  camara([-9.0,1.55,-5.2],[-9.6,1.4,-5.5],[-12.7,.6,-8.9],[-12.8,.55,-9.0],sm(t/c),36);return}
 ver(est,a3,cel);luz('estudio');const u=t-c;if(a3.parent!==L.S)L.S.add(a3);a3.position.set(lerp(-8,-.6,sm(u/1)),0,-1.6);a3.rotation.set(0,-.55,0);a3.rodar(a3.position.x);
 const e=seg(t,l-.35,l+.35);cel.position.set(.5,lerp(-2.6,1.25,e),1.0);cel.rotation.set(-.04,-.24+.1*Math.sin(t*1.3),-.05);cel.filas(t<w('queda')?0:t<w('cada')?1:t<w('trabajo')?2:t<w('taller')?3:4);
 camara([.2,1.4,7.6],[.15,1.35,6.6],[0,1.18,0],[.08,1.2,0],sm(u/3),35)}
};
L.registrar(Object.fromEntries(Object.entries(ESC3).map(([k,f])=>[k,(t,D,w)=>{f(t,D,w);P.cielo.position.copy(L.cam.position)}])));
