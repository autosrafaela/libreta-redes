import * as L from 'lib3d';
const {T,m,M,me,V,grupo,persona,camara,luz,seg,sm,clamp,lerp,rb,esf,cil,tubo,vara,torno,lienzo}=L;
// escenarios
const city=L.ciudad(),tv=L.tranvia('#2f5a3c'),ofi=L.oficina(),est=L.estudio('#2a2433','#100d16');
const paragolpe=me(rb(.4,.12,1.4,.03),m.hierro,3.86,.93,0,tv.g);
const luzIn=new T.PointLight('#ffc98a',0,7,1.4);luzIn.position.set(.5,2.9,0);tv.g.add(luzIn);
const correa=grupo(tv.g,-1.2,0,-.7);vara([0,2.98,0],[0,2.46,0],.012,M('#5a3420',.7),correa);me(new T.TorusGeometry(.045,.012,8,20),M('#5a3420',.7),0,2.42,0,correa);
// personajes
const mary=persona({vestido:'#6b2d4f',pelo:'#3b2418',sombrero:'dama',colorSombrero:'#2d2a3a',iris:'#4a3520'});
const chofer=persona({saco:'#1f2f55',pantalon:'#1c2540',sombrero:'gorra',colorSombrero:'#1f2f55',bigote:'#6d6a66',pelo:'#6d6a66'});
const pasajero=persona({saco:'#5a4632',pantalon:'#3a3430',sombrero:'bombin',colorSombrero:'#3a2a1c',barba:'#4a3320',pelo:'#4a3320'});
const jefe=persona({saco:'#4a4d55',pantalon:'#2e3036',anteojos:1,corte:'calvo',barba:'#9a9a9a',pelo:'#9a9a9a',mono:'#2a3a5a'});
// autos modernos con limpiaparabrisas
const autos=['#c8321f','#2a5fa8','#d9d4c8'].map(c=>L.limpias(L.autoModerno(c)));
const cel=L.celular([['Escobillas','125.400 km'],['Aceite y filtro','120.100 km'],['Frenos','112.800 km'],['Cubiertas','104.300 km']]);
// papel de la patente (dibujo propio)
const dibujo=(x,ox,oy,s,c,ang=.35)=>{x.save();x.translate(ox,oy);x.scale(s,s);x.strokeStyle=c;x.lineWidth=5;x.lineCap='round';x.strokeRect(-120,-90,240,180);x.beginPath();x.moveTo(0,-90);x.lineTo(0,-130);x.stroke();x.beginPath();x.arc(0,-90,10,0,7);x.stroke();x.lineWidth=9;x.beginPath();x.moveTo(0,-90);x.lineTo(150*Math.sin(ang),-90+150*Math.cos(ang));x.stroke();x.lineWidth=2;x.setLineDash([8,8]);x.beginPath();x.arc(0,-90,150,Math.PI/2-.6,Math.PI/2+.6);x.stroke();x.setLineDash([]);x.restore()};
const pap=lienzo(1000,1400,(x,w,h)=>{let q=5;const Q=()=>(q=(q*16807)%2147483647)/2147483647;x.fillStyle='#f1e6c8';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.globalAlpha=.05;x.fillStyle='#8a6a30';x.beginPath();x.arc(Q()*w,Q()*h,2+Q()*26,0,7);x.fill()}x.globalAlpha=1;x.strokeStyle='#3d3020';x.lineWidth=8;x.strokeRect(50,50,w-100,h-100);x.lineWidth=3;x.strokeRect(68,68,w-136,h-136);x.fillStyle='#2e2416';x.textAlign='center';x.font='900 104px Archivo';x.fillText('PATENTE',w/2,215);x.font='900 62px Archivo';x.fillText('Nº 743.801',w/2,300);x.font='600 44px Barlow';x.fillText('Dispositivo para limpiar ventanillas',w/2,372);x.fillText('de tranvías y otros vehículos',w/2,424);dibujo(x,w/2,760,2.3,'#2e2416');x.font='900 56px Archivo';x.fillText('10 de noviembre de 1903',w/2,1090);x.font='600 42px Barlow';x.fillText('Mary Anderson · Birmingham, Alabama',w/2,1155)});
const mesa=grupo();me(rb(6,.2,5,.03),m.madera,0,-.1,0,mesa);me(new T.BoxGeometry(1.5,.012,2.1),[0,1,2,3,4,5].map(i=>i==2?M('#fff',.85,0,{map:pap}):M('#e9dcb8',.9)),0,.012,0,mesa);
const sello=grupo(mesa);torno([[0,0],[.26,0],[.27,.05],[.2,.1],[.07,.16],[.06,.34],[.12,.46],[.1,.58],[0,.62]],M('#3b2a1e',.5,0,{clearcoat:.6}),sello);
const st=lienzo(512,512,(x,w)=>{x.clearRect(0,0,w,w);x.strokeStyle='#1f4fa3';x.fillStyle='#1f4fa3';x.lineWidth=20;x.beginPath();x.arc(256,256,225,0,7);x.stroke();x.lineWidth=7;x.beginPath();x.arc(256,256,192,0,7);x.stroke();x.textAlign='center';x.font='900 66px Archivo';x.fillText('OTORGADA',256,250);x.font='900 60px Archivo';x.fillText('1903',256,325)});
const marca=me(new T.PlaneGeometry(.62,.62),new T.MeshStandardMaterial({map:st,transparent:true,roughness:.9}),.42,.022,.62,mesa,-Math.PI/2,0,.22);marca.castShadow=false;
const pluma=grupo(mesa,-1.0,.03,-.5);pluma.rotation.y=.7;vara([-.4,0,0],[.1,.02,0],.013,m.bronce,pluma);tubo([[.05,.02,0],[.4,.05,.04],[.75,.09,-.03]],.035,m.blanco,pluma).scale.y=.4;const tinta=grupo(mesa,-1.2,0,-.9);me(cil(.13,.18,28),m.negro,0,.09,0,tinta);me(cil(.08,.06,24),m.bronce,0,.2,0,tinta);
// hoja que se sostiene con las manos y carta de Canadá
const hojaP=me(new T.BoxGeometry(.012,.5,.36),[0,1,2,3,4,5].map(i=>i==0?M('#fff',.85,0,{map:pap}):M('#e9dcb8',.9)),0,0,0,L.S);
// salón de la fama
const fama=grupo(est);me(cil(.62,.4,40),M('#e9e4da',.35,0,{clearcoat:.6}),0,.2,0,fama);me(cil(.66,.06,40),m.bronce,0,.41,0,fama);
const marco=grupo(fama,0,1.75,-.75);me(new T.PlaneGeometry(1.9,2.7),M('#5a1624',.9,0,{sheen:1,sheenColor:new T.Color('#c04a62')}),0,0,-.03,marco);for(const [x,y,w,h] of[[0,1.38,2.1,.16],[0,-1.38,2.1,.16],[-1.02,0,.16,2.9],[1.02,0,.16,2.9]])me(rb(w,h,.12,.04,3),m.bronce,x,y,0,marco);
const pl=lienzo(768,200,(x,w,h)=>{x.fillStyle='#c79a3c';x.fillRect(0,0,w,h);x.strokeStyle='#6b4e14';x.lineWidth=8;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#3a2a08';x.textAlign='center';x.font='900 72px Archivo';x.fillText('MARY ANDERSON',w/2,98);x.font='600 46px Barlow';x.fillText('Limpiaparabrisas · 1903',w/2,158)});me(new T.PlaneGeometry(.95,.25),M('#fff',.35,.6,{map:pl}),0,.22,.63,fama);
const todo=[city,tv.g,ofi,est,mary.g,chofer.g,pasajero.g,jefe.g,...autos,cel,mesa,hojaP];
const ver=(...g)=>{todo.forEach(o=>o.visible=false);g.forEach(o=>o.visible=true);L.nieve(0,0,0,0,false);L.lluvia(0,0,0,0,false);L.humo(0,0,0,0,false);L.polvo(-1,0,0,0);L.r.toneMappingExposure=.82;luzIn.intensity=0;tv.limpia.visible=false;tv.palanca.visible=false;tv.limpia.rotation.x=0;tv.palanca.rotation.x=0;
 for(const P of[mary,chofer,pasajero,jefe]){P.parado();P.g.position.set(0,0,0);P.cabeza.rotation.set(0,0,0);P.brazos();P.cara()}};
const en=(P,par,x,y,z,ry)=>{if(P.g.parent!==par)par.add(P.g);P.g.position.set(x,y,z);P.g.rotation.set(0,ry,0)};
const F=.99; // piso del tranvía
// ---- tranvía por la calle nevada
function calleNieve(t,X){ver(city,tv.g,mary.g,chofer.g,pasajero.g);city.modo('nieve');luz('nieve',X);tv.mover(X,t);
 en(mary,tv.g,-1.0,F,-.75,-Math.PI/2);mary.tick(t,1);mary.brazos([.1,.1,-.27],[.05,.86,.2]);
 en(pasajero,tv.g,1.3,1.47-.56,.8,Math.PI/2);pasajero.sentado();pasajero.tick(t,3);pasajero.brazos([.34,.12,-.14],[.34,.12,.14]);pasajero.cara('sonrisa',.2);
 en(chofer,tv.g,3.1,F,.1,0);chofer.tick(t,2);chofer.brazos([.15,.4,-.4],[.25,.25,.25]);}
const nev=(t,x,z=0)=>L.nieve(t,x,0,z,true);
function tapar(){tv.vidrio.reset()}
// ángulo del limpiador desde ts
const ang=(t,ts,A=.55,w=4.2)=>t<ts?0:A*Math.sin((t-ts)*w);
function barrido(t,ts,A,w){tapar();if(t<ts)return;let a=0,b=0;for(let s=ts;s<=t;s+=1/40){const q=ang(s,ts,A,w);a=Math.min(a,q);b=Math.max(b,q)}tv.vidrio.barrer(a,b,.9)}
L.registrar({
gancho(t,D,w){ver(city,...autos);city.modo('lluvia');const u=w('usás')-.05;luz('lluvia',t*2);
 autos.forEach((a,i)=>{const x=[0,-9,-17][i]+t*2.2;a.position.set(x,0,[-1.2,1.4,-1.2][i]);a.r.forEach(q=>q.rotation.z=-x/.33);a.limpias(.75-.75*Math.cos(t*4.6+i))});
 const x=t*2.2;L.lluvia(t,x+2,0,0,true);
 if(t<u){const p=sm(t/u);camara([x+9.5,.75,2.3],[x+8.2,.85,1.6],[x+.6,.9,-1.2],[x+.7,1.0,-1.2],p,32)}
 else{const p=sm((t-u)/(D-u));camara([x+3.3,2.0,-.95],[x+2.9,1.85,-1.1],[x+.95,1.05,-1.2],[x+.9,1.05,-1.2],p,34)}},
tranvia(t,D,w){const X=-4+t*1.6,ma=w('Mary')-.1;calleNieve(t,X);mary.cara('sonrisa',.3);if(t<ma){camara([X+8.2,1.3,3.9],[X+7.2,1.6,3.6],[X+1.2,2.0,0],[X+.6,2.1,0],sm(t/ma),40);nev(t,X+4,1)}
 else{luzIn.intensity=4;const p=sm((t-ma)/(D-ma));camara([X-.75,2.35,3.5],[X-.9,2.32,3.0],[X-1.0,2.2,-.75],[X-1.0,2.22,-.75],p,27);nev(t,X,1.8)}},
chofer(t,D,w){const a=w('Abre')-.05,c=w('cada')-.05,X=-4+5.74*1.6+Math.min(t,c)*1.5;calleNieve(t,X);tapar();mary.cara('o',.6);
 if(t<a){chofer.cara('mal',-.7);chofer.torso.rotation.z=-.12;chofer.cabeza.rotation.z=-.1;camara([X+7.6,2.05,1.3],[X+6.4,2.15,.9],[X+3.5,2.3,0],[X+3.5,2.32,0],sm(t/a),28);nev(t,X+5)}
 else if(t<c){const s=seg(t,a,a+.6),h=seg(t,w('saca')-.2,w('saca')+.35);chofer.g.position.z=lerp(.1,.8,s);chofer.g.rotation.y=-.25*s;chofer.torso.rotation.x=.65*h;chofer.cabeza.rotation.x=-.25*h;chofer.cara(h>.5?'o':'mal',h>.5?-.8:-.4);chofer.brazos([.3,.2,-.2],[.15,.25,.3]);
  const p=sm((t-a)/(c-a));camara([X+5.4,2.3,3.5],[X+5.0,2.25,3.3],[X+3.1,2.15,1.15],[X+3.1,2.18,1.2],p,32);nev(t,X+4,2)}
 else{tv.mover(X,t,0);const u=t-c;en(chofer,tv.g,3.98,F,0,Math.PI);chofer.cara('mal',-.5);const y=(s)=>.78+.11*Math.sin(s*6.5),z=(s)=>-.08+.2*Math.cos(s*6.5),limp=w('limpiar')-c-.2;
  const ti=clamp(u-limp,0,9);chofer.brazos(u>limp?[.3,y(u),z(u)]:[.2,.3,-.25],[.3,.45,.35]);
  for(let s=0;s<=ti;s+=1/30)tv.vidrio.mano(.5+z(s+limp)/1.12,.5-((1.55+y(s+limp))-2.38)/.9,.09);
  camara([X+6.3,1.65,2.8],[X+5.6,1.85,2.3],[X+3.8,2.15,0],[X+3.75,2.2,0],sm(u/(D-c)),34);nev(t,X+5,1)}},
idea(t,D,w){const X=-4+5.74*1.6+1.2+t*1.2,y=w('¿y')-.05;calleNieve(t,X);luzIn.intensity=4;tapar();const o=w('ocurre');
 if(t<y){mary.cabeza.rotation.y=lerp(.55,.1,seg(t,o-.2,o+.4));mary.cara(t>o?'o':'sonrisa',t>o?1.2:.2,t>o?0:.6);camara([X-.5,2.3,1.02],[X-.65,2.3,.98],[X-1.0,2.18,-.75],[X-1.0,2.2,-.75],sm(t/y),46)}
 else{const h=seg(t,y,y+.35);mary.cara('sonrisa',1,0);mary.brazos([lerp(.1,.2,h),lerp(.1,.66,h),lerp(-.27,-.36,h)],[.05,.86,.2]);mary.cabeza.rotation.z=.08*h;camara([X-.75,2.3,1.02],[X-.8,2.32,.98],[X-.95,2.25,-.75],[X-.95,2.28,-.75],sm((t-y)/(D-y)),48)}
 nev(t,X,3)},
invento(t,D,w){const X=3,b=w('y')-.05,tp=w('palanca');calleNieve(t,X);tv.mover(X,t,0);tv.limpia.visible=tv.palanca.visible=true;const q=ang(t,tp);tv.limpia.rotation.x=q;tv.palanca.rotation.x=q;barrido(t,tp);
 en(chofer,tv.g,3.0,F,.2,0);chofer.cara(t>w('barre')?'sonrisa':'o',.6,-q*1.5);const kz=-.55*Math.sin(q),ky=2.82-.55*Math.cos(q);chofer.brazos([.3,ky-1.55,kz-.2],[.2,.15,.25]);chofer.cabeza.rotation.y=-.15;
 if(t<b){luzIn.intensity=4;camara([X+2.45,2.2,-1.0],[X+2.6,2.22,-.95],[X+3.33,2.35,0],[X+3.35,2.38,0],sm(t/b),46);nev(t,X+4)}
 else{camara([X+7.2,2.35,1.3],[X+6.6,2.35,1.0],[X+3.6,2.3,0],[X+3.6,2.32,0],sm((t-b)/(D-b)),30);nev(t,X+5)}},
patente(t,D,w){ver(mesa);luz('estudio');const g=w('patente')-.1,u=t-g,y=u<0?lerp(1.5,.02,sm((u+.35)/.35)):lerp(.02,1.6,seg(u,.25,.9));sello.position.set(.42+Math.max(0,u-.25)*2.6,y,.62);sello.visible=t>g-.7;marca.visible=u>0;camara([-.6,3.1,2.5],[.05,4.3,1.7],[-.1,0,.05],[0,0,.15],sm(t/D),36)},
rechazo(t,D,w){const l=w('Le')-.05,o=w('Otros')-.05;
 if(t<o){ver(ofi,mary.g,jefe.g,hojaP);luz('taller',0,-.5);en(mary,L.S,.35,0,.15,Math.PI/2);en(jefe,L.S,-.05,0,-1.8,-Math.PI/2);mary.tick(t,1);jefe.tick(t,2);
  const y=.5+.012*Math.sin(t*4),no=t>l;mary.brazos(no?[.3,.15,-.2]:[.4,y-.2,-.13],no?[.15,.1,.25]:[.4,y-.2,.13]);mary.cara(no?'mal':'sonrisa',no?-.4:.6);
  mary.g.updateMatrixWorld(true);const hp=mary.torso.localToWorld(V(.46,.3,0));if(no)hp.set(-.05,.83,-.95);hojaP.position.copy(hp);hojaP.rotation.set(no?Math.PI/2:0,Math.PI/2,no?0:0);if(no)hojaP.rotation.set(0,Math.PI/2,Math.PI/2);
  jefe.cara(no?'mal':'o',no?-.6:.8);jefe.cabeza.rotation.y=no?.35*Math.sin(t*8):0;jefe.brazos(no?[.3,.45+.05*Math.sin(t*8),-.32]:[.2,.2,-.25],[.25,.2,.25]);
  if(t<l)camara([2.9,1.6,1.3],[2.5,1.55,1.0],[-.1,1.15,-.8],[-.1,1.2,-.85],sm(t/l),36);else camara([1.4,1.55,-.35],[1.3,1.52,-.5],[-.1,1.3,-1.75],[-.1,1.32,-1.75],sm((t-l)/(o-l)),32);return}
 const X=3;calleNieve(t,X);tv.mover(X,t,0);tv.limpia.visible=tv.palanca.visible=true;const q=ang(t,o-.6,.55,4.6);tv.limpia.rotation.x=q;tv.palanca.rotation.x=q;tapar();tv.vidrio.barrer(-.6,.6,.9);
 tv.palanca.visible=false;en(chofer,tv.g,3.05,F,0,0);chofer.cara('o',1.1,-q*2.2);chofer.cabeza.rotation.x=-q*.35;chofer.brazos([.15,.4,-.35],[.25,.2,.25]);
 camara([X+5.9,2.35,.75],[X+5.4,2.33,.65],[X+3.2,2.25,0],[X+3.2,2.25,0],sm((t-o)/(D-o)),28);nev(t,X+5)},
hoy(t,D,w){const h=w('Hoy')-.05;
 if(t<h){ver(ofi,mary.g,hojaP);luz('taller',0,-.5);en(mary,L.S,1.4,0,-1.3,-Math.PI/2+.6);mary.tick(t,1);const y=.5;mary.brazos([.4,y-.2,-.13],[.4,y-.2,.13]);mary.cara('mal',.6,-.3);mary.cabeza.rotation.z=-.22;mary.g.updateMatrixWorld(true);hojaP.position.copy(mary.torso.localToWorld(V(.46,.3,0)));hojaP.rotation.set(0,-Math.PI/2+.6,0);
  camara([2.6,1.45,1.6],[2.25,1.45,1.0],[1.4,1.25,-1.3],[1.4,1.28,-1.3],sm(t/h),32);return}
 ver(city,...autos);city.modo('lluvia');const x=30+(t-h)*2.4;luz('lluvia',x);autos.forEach((a,i)=>{const p=x+[0,-5.5,-12][i];a.position.set(p,0,[-1.2,1.4,-1.2][i]);a.r.forEach(q=>q.rotation.z=-p/.33);a.limpias(.75-.75*Math.cos(t*4.6+i*1.3))});L.lluvia(t,x,0,0,true);
 camara([x+7,3.2,3.6],[x+5.2,2.6,3.3],[x-3,.9,0],[x-3.5,.9,0],sm((t-h)/(D-h)),36)},
fama(t,D,w){ver(est,mary.g);luz('estudio');est.children.forEach(c=>c.visible=true);en(mary,L.S,0,.44,0,-Math.PI/2);mary.tick(t,2);mary.cara('sonrisa',.6);const s=seg(t,w('Salón')-.3,w('Salón')+.3);mary.brazos([.1,.1,-.27],[lerp(.08,.2,s),lerp(.02,.3,s),lerp(.27,.05,s)]);
 camara([.2,1.35,6.6],[.05,1.45,4.9],[0,1.3,0],[0,1.38,0],sm(t/D),34)},
cierre(t,D,w){const c=w('Lo')-.2,l=w('Libreta');
 if(t<c){ver(mesa);luz('estudio');sello.visible=false;marca.visible=true;L.r.toneMappingExposure=lerp(.82,.38,seg(t,w('nadie')-.2,c));camara([.9,2.2,1.9],[.35,3.2,1.2],[0,0,.1],[0,0,.1],sm(t/c),34);return}
 ver(est,autos[0],cel);fama.visible=false;luz('estudio');const u=t-c,a=autos[0];a.position.set(lerp(-7,-.35,sm(u/.9)),0,-1.2);a.rotation.y=-.55;a.r.forEach(q=>q.rotation.z=-a.position.x*3);a.limpias(.75-.75*Math.cos(t*4.6));
 const e=seg(t,l-.35,l+.35);cel.position.set(.42,lerp(-2.6,1.2,e),1.0);cel.rotation.set(-.04,-.24+.1*Math.sin(t*1.3),-.05);cel.filas(t<w('queda')?0:t<w('guardado')?1:t<w('cada')?2:t<w('trabajo')?3:4);camara([.2,1.35,7.2],[.15,1.3,6.3],[0,1.18,0],[.08,1.2,0],sm(u/3),35)}
});
