'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sg=(p,a,b)=>cl((p-a)/(b-a)),mz=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-(1-t)**3,ei=t=>t*t*t,io=t=>t<.5?4*t**3:1-(-2*t+2)**3/2;
const pasa=(p,a,b,c,d)=>Math.min(sg(p,a,b),1-sg(p,c,d));          // entra, se queda y sale
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,Q=new URLSearchParams(location.search);
const T=(e,x)=>{e.style.transform=x},O=(e,v)=>{e.style.opacity=v;e.style.visibility=v>.003?'inherit':'hidden'};
let W=innerWidth,H=innerHeight,ES=false;const esCel=()=>W<=760||W<=H;
history.scrollRestoration='manual';
// versión de celular con los elementos completos en pantalla
const JUSTO=Q.get('justo')!==null;document.documentElement.classList.toggle('justo',JUSTO);

/* ---------- jaguar de papel: 0-7 camina, 8-11 mira, 12-17 corre, 18 frena ---------- */
const hoja=new Image();hoja.src='img/jaguar-hoja.webp';
function pose(cv,n){if(cv._n===n||!hoja.naturalWidth)return;cv._n=n;const x=cv._x||(cv._x=cv.getContext('2d'));x.clearRect(0,0,740,290);x.drawImage(hoja,n%5*740,(n/5|0)*290,740,290,0,0,740,290)}
let CP=[.03,.5,.97];                                                 // dónde está cada copa en la mesa
const PASO=.0313;                                                    // lo que avanza la pata en cada postura, en anchos del lienzo

/* ---------- grecas propias, inspiradas en Guaitil ---------- */
const GR={gancho:["............","..#######...","..#.....#...","..#.###.#...","..#.#...#...","###.#####..#","####......##","############"],
rombo:Array.from({length:15},(_,y)=>Array.from({length:15},(_,x)=>[0,2,3,6,7].includes(Math.abs(x-7)+Math.abs(y-7))?'#':'.').join(''))};
function greca(n,c){const g=GR[n],w=g[0].length,h=g.length;let d='';g.forEach((r,y)=>{for(let x=0;x<w;x++)if(r[x]==='#'){let l=1;while(r[x+l]==='#')l++;d+=`M${x} ${y}h${l}v1h-${l}z`;x+=l}});
return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*8}" height="${h*8}" shape-rendering="crispEdges"><path fill="${c}" d="${d}"/></svg>`)}")`}
for(const[q,c]of[['#entrada .rombos','rgba(40,0,6,.42)'],['.portada .rombos','rgba(107,40,16,.62)'],['#menu .rombos','rgba(196,140,84,.5)']])$$(q).forEach(e=>e.style.backgroundImage=greca('rombo',c));
$$('.medallon').forEach((e,i)=>e.style.backgroundImage=greca('rombo',['#7a000e','#f7e3c9','#1d2918','#d8924f'][i]));
/* pirámide que sube y rombo que se abre, los dos escalonados */
function escalon(e,n=7,d=9){const y=k=>cl(100-e*(100+d*(n-1))+k*d,0,100),x=k=>50*k/n,iz=[],de=[];for(let k=n-1;k>=0;k--)iz.push(`${50-x(k+1)}% ${y(k)}%,${50-x(k)}% ${y(k)}%`);for(let k=0;k<n;k++)de.push(`${50+x(k)}% ${y(k)}%,${50+x(k+1)}% ${y(k)}%`);return`polygon(0 100%,${iz},${de},100% 100%)`}
function rombo(cx,cy,r,n=9){const p=r/n,q=[],a=(x,y)=>q.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);for(const[sx,sy,i0]of[[1,-1,0],[1,1,1],[-1,1,0],[-1,-1,1]])for(let i=0;i<n;i++){if(!i0){a(cx+sx*i*p,cy+sy*(r-i*p));a(cx+sx*(i+1)*p,cy+sy*(r-i*p))}else{a(cx+sx*(r-i*p),cy+sy*i*p);a(cx+sx*(r-i*p),cy+sy*(i+1)*p)}}return`polygon(${q})`}
$('.banda-m').style.cssText+=`;background-image:${greca('gancho','#FDF2E3')};background-size:60px 40px`;

/* ---------- brasas, chispas y humo ---------- */
class Brasas{constructor(c){this.c=c;this.x=c.getContext('2d');this.n=+c.dataset.n;this.p=[];this.e=[];this.h=[];this.mide();
  for(let i=0;i<this.n;i++)this.p.push({x:Math.random(),y:Math.random(),v:.03+Math.random()*.08,r:.7+Math.random()*2,f:Math.random()*6});
  const s=this.s=document.createElement('canvas');s.width=s.height=128;const g=s.getContext('2d'),d=g.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,'rgba(225,200,180,.22)');d.addColorStop(1,'rgba(225,200,180,0)');g.fillStyle=d;g.fillRect(0,0,128,128)}
 mide(){const k=Math.min(devicePixelRatio||1,1.5);this.k=k;this.w=this.c.width=(this.c.clientWidth||W)*k;this.a=this.c.height=(this.c.clientHeight||H)*k}
 golpe(x,y,n){for(let i=0;i<n;i++){const a=-Math.PI*Math.random(),v=(.25+Math.random()*.95)*this.a;this.e.push({x:x*this.w+(Math.random()-.5)*this.w*.4,y:y*this.a,vx:Math.cos(a)*v*.8,vy:Math.sin(a)*v,t:.5+Math.random()*.9,r:(1+Math.random()*2.2)*this.k})}if(this.e.length>400)this.e.splice(0,this.e.length-400)}
 humo(x,y){if(this.h.length<26)this.h.push({x:(x+(Math.random()-.5)*.34)*this.w,y:y*this.a,r:(50+Math.random()*80)*this.k,t:0,d:(Math.random()-.5)*30})}
 pinta(dt,op=1){const{x,w,a}=this;x.clearRect(0,0,w,a);x.globalCompositeOperation='source-over';
  for(const h of this.h){h.t+=dt/2.6;const r=h.r*(1+h.t*1.9);x.globalAlpha=Math.sin(Math.PI*cl(h.t))*.8*op;x.drawImage(this.s,h.x+h.d*h.t*3-r,h.y-h.t*a*.42-r,r*2,r*2)}this.h=this.h.filter(h=>h.t<1);
  x.globalCompositeOperation='lighter';
  for(const q of this.p){q.y-=q.v*dt;q.f+=dt*2;if(q.y<-.03){q.y=1.03;q.x=Math.random()}x.globalAlpha=op*Math.min(1,q.y*1.3)*(.5+.45*Math.sin(q.f*1.7));x.fillStyle=q.r>1.8?'#FFC27A':'#F0752E';x.beginPath();x.arc((q.x+Math.sin(q.f)*.012)*w,q.y*a,q.r*this.k,0,7);x.fill()}
  x.lineCap='round';for(const e of this.e){e.vy+=a*1.5*dt;const X=e.x,Y=e.y;e.x+=e.vx*dt;e.y+=e.vy*dt;e.t-=dt;x.globalAlpha=op*cl(e.t*2);x.strokeStyle=e.t>.5?'#FFE2A6':'#FF8A32';x.lineWidth=e.r;x.beginPath();x.moveTo(X-e.vx*dt,Y-e.vy*dt);x.lineTo(e.x,e.y);x.stroke()}this.e=this.e.filter(e=>e.t>0);x.globalAlpha=1}}
const B1=new Brasas($('#noche .esc>.brasas')),B2=new Brasas($('#chispas'));

/* ---------- escena 1 a 3: selva, ojo y fuego ---------- */
const N={mundo:$('.mundo'),cielo:$('.cielo'),osc:$('.oscuro'),tem:$$('.templo'),fr:$('.franja'),sel:$$('.franja img'),piso:$('.piso'),jag:$('#jag'),h1:$('.h1'),h2:$('.h2'),heroe:$('.heroe'),baje:$('#baje'),t1:$('#t1'),t2:$('#t2'),t3:$('#t3'),ojo:$('.ojo'),oi:$('.ojo img'),fuego:$('.fuego'),par:$('.parrilla'),calor:$('.calor'),gig:$('#g-fuego'),corte:$('.corte'),sell:$('.sellado'),ficha:$('#f-fuego')};
const PASOS=64;let geo={},enParrilla=false;
const actos={
noche(p,t,dt){const {jw,ex,ey,A}=geo;
 // caminata: el jaguar pisa en su lugar y la selva pasa
 const w=sg(p,.015,.30),paso=Math.floor(w*PASOS),av=w*PASOS*PASO*jw;
 let q=sg(p,.305,.375);
 pose(N.jag,w>=1?(q<.12?8:q<.32?9:q<.62?10:q<.72?11:10):p<.004?mira(t):paso%8);
 const z=sg(p,.385,.52),s=Math.exp(Math.log(30)*ei(z)*.35+Math.log(30)*z*z*.65),m=io(cl(z*1.7)),px=cl(mz(ex,W/2,m),W-(W-ex)*s,ex*s),py=cl(mz(ey,A/2,m),A-(A-ey)*s,ey*s);
 const vm=z<.975;N.mundo.style.visibility=vm?'visible':'hidden';
 if(vm){T(N.mundo,`translate3d(${px-ex*s}px,${py-ey*s}px,0) scale(${s})`);N.mundo.style.opacity=1-sg(z,.8,.94);
  T(N.cielo,`translate3d(0,${w*A*.07}px,0) scale(${1+w*.05})`);N.osc.style.opacity=.72*sg(p,.05,.3);N.tem.forEach(e=>T(e,`translate3d(${-av*.1}px,0,0) scale(${1+w*.16})`));N.tem[1].style.opacity=sg(p,.06,.24)*(.86+.14*Math.sin(t*5.3)*Math.sin(t*2.1));T(N.fr,`translate3d(${-av*geo.vf}px,0,0)`);T(N.piso,`translate3d(${-av}px,0,0)`);
  const k=sg(p,.01,.2);O(N.h1,k<1?1:0);O(N.h2,k<1?1:0);const c=ei(k)*.5+k*.5;T(N.h1,`translate3d(${-c*W*.7}px,${c*30}px,0) scale(${1+c*.7}) rotate(${Math.sin(t*.7)*.7-c*8}deg)`);T(N.h2,`translate3d(${c*W*.7}px,${-c*30}px,0) scale(${1+c*.7}) rotate(${Math.sin(t*.6+2)*.7+c*8}deg)`)}
 const he=sg(p,.012,.075);O(N.heroe,1-he);O(N.baje,1-he);T(N.heroe,`translate3d(0,${-he*A*.12}px,0)`);N.heroe.style.pointerEvents=he>.5?'none':'';
 const a=pasa(p,.1,.14,.24,.28);O(N.t1,a);T(N.t1,`translate3d(0,${(1-a)*(p<.19?26:-26)}px,0)`);
 const b=pasa(p,.325,.345,.395,.42);O(N.t2,b);T(N.t2,`scale(${.96+b*.04})`);
 // el ojo de papel se vuelve real
 const oa=sg(z,.68,.88),k=sg(p,.585,.70),vo=oa>0&&k<1;N.ojo.style.visibility=vo?'visible':'hidden';let se=1;
 if(vo){N.ojo.style.opacity=oa;const base=Math.max(.16,s/30);se=(z<1?base:1+sg(p,.52,.585)*.12)*Math.exp(Math.log(9)*ei(k));T(N.ojo,`scale(${se})`);const r=mz(22,50,sg(z,.68,.9))+100*sg(p,.518,.54);N.oi.style.webkitMaskImage=N.oi.style.maskImage=p<.54?`radial-gradient(ellipse ${r}% ${r}% at 50% 50%,#000 45%,transparent 100%)`:'none'}
 const c3=pasa(p,.525,.545,.585,.605);O(N.t3,c3);T(N.t3,`translate3d(0,${(1-c3)*24}px,0)`);
 // por la pupila se entra a la parrilla
 const vf=k>.02;N.fuego.style.visibility=vf?'visible':'hidden';
 if(vf){const R=geo.ojoW*.079*se;N.fuego.style.clipPath=k<1?`circle(${R}px at 50% 50%)`:'none';N.fuego.style.opacity=sg(k,.02,.2);
  const f=sg(p,.715,.755),caido=f>=1,co=sg(p,.80,.89);T(N.par,`translate(-50%,-50%) scale(${1.4-.36*eo(k)+(caido?.012*Math.exp(-(t-geo.golpe)*6)*Math.cos((t-geo.golpe)*40):0)})`);
  if(caido&&!enParrilla){enParrilla=true;geo.golpe=t;B2.golpe(.5,.62,quieto?0:130)}else if(f<.9)enParrilla=false;
  const reb=caido?Math.exp(-(t-geo.golpe)*7)*Math.sin((t-geo.golpe)*22)*10:0;
  O(N.corte,f>0?1:0);T(N.corte,`translate3d(0,${-(1-ei(f)*1)*A*1.05+reb}px,0) rotate(${(1-f)*-16}deg) scale(${1.25-.25*ei(f)})`);
  const y=mz(112,-22,co);N.sell.style.webkitMaskImage=N.sell.style.maskImage=co<=0?'linear-gradient(#0000,#0000)':co>=1?'none':`linear-gradient(105deg,#000 ${100-y-14}%,transparent ${100-y+8}%)`;
  N.calor.style.opacity=(.18+.1*Math.sin(t*3)+.08*Math.sin(t*7.3))*sg(k,.6,1)+.55*Math.sin(Math.PI*co);
  if(caido&&!quieto&&co>0&&Math.random()<dt*16)B2.golpe(.5,.64,3);if(caido&&!quieto&&Math.random()<dt*(4+8*co))B2.humo(.5,.6);
  const g=sg(p,.745,.775);O(N.gig,g);T(N.gig,`translate3d(0,${(1-eo(g))*60}px,0) scaleY(${1+(1-g)*.35})`);
  const fi=sg(p,.89,.93);O(N.ficha,fi);T(N.ficha,`translate3d(0,${(1-eo(fi))*40}px,0)`);B2.pinta(dt,sg(k,.3,1))}
 if(p<.53)B1.pinta(dt,sg(p,.08,.3)*(1-sg(p,.42,.5)));else if(!B1.limpio){B1.x.clearRect(0,0,B1.w,B1.a)}B1.limpio=p>=.53;
 barra.classList.toggle('arriba',p<.03)},
finca(p){T($('#finca>img'),`translate3d(-50%,${(p-.5)*-9}%,0)`)},
/* ---------- escena 4: los platos ---------- */
platos(p,t){const L=PL;let act=0;
 L.forEach((o,i)=>{const e=i?sg(p,.40+(i-1)*.19,.40+(i-1)*.19+.075):1,sig=i<3?sg(p,.40+i*.19,.40+i*.19+.075):0,v=e>0&&sig<1;o.el.style.visibility=v?'visible':'hidden';if(e>.5)act=i;if(!v)return;
  o.el.style.clipPath=e<1?escalon(io(e)):'none';
  const loc=i?sg(p,.40+(i-1)*.19,.40+i*.19):sg(p,0,.4);
  T(o.med,`rotate(${(1-eo(e))*-45}deg) scale(${.7+.3*eo(e)+loc*.06})`);
  T(o.caja,`translate3d(0,${(1-eo(e))*W*.0+(1-eo(e))*geo.A*.55-sig*geo.A*.18+Math.sin(t*1.1+i)*5}px,0) scale(${(.86+.14*eo(e))*(1+loc*.05)})`);
  o.fl.forEach((f,j)=>T(f,`translate3d(${Math.sin(t*.8+j*2)*8}px,${(.5-loc)*geo.A*(.28+j*.17)*(esCel()?.45:.8)+(1-eo(e))*200}px,0) rotate(${t*(j%2?-9:9)+j*40+loc*90}deg)`));
  if(i){const g=eo(sg(e,.3,1));O(o.gig[0],g);T(o.gig[0],`translate3d(0,${(1-g)*geo.A*.2-sig*geo.A*.1}px,0) scaleY(${1+(1-g)*.4})`);const f=sg(loc,.36,.5);O(o.ficha,f);T(o.ficha,`translate3d(0,${(1-eo(f))*30}px,0)`)}});
 // el Wagyu se arma en el aire
 const a=L[0],cae=(el,x,y)=>{const f=sg(p,x,y),g=ei(f);O(el,f>0?1:0);T(el,`translate3d(0,${-(1-g)*geo.A*.95}px,0) rotate(${(1-g)*14}deg) scaleY(${f<1?1+.12*f:1})`);return f};
 const ba=sg(p,0,.05);O(a.im[0],ba);O(a.s,ba);T(a.im[0],`scale(${.8+.2*eo(ba)})`);
 const f1=cae(a.im[1],.06,.115),f2=cae(a.im[2],.155,.21),f3=cae(a.im[3],.245,.29);
 const g1=Math.min(sg(p,.095,.125),1-sg(p,.16,.19)),g2=sg(p,.195,.23);O(a.gig[0],g1);T(a.gig[0],`translate3d(0,${(1-g1)*(p<.15?70:-70)}px,0) scaleY(${1+(1-g1)*.4})`);O(a.gig[1],g2);T(a.gig[1],`translate3d(0,${(1-eo(g2))*80}px,0) scaleY(${1+(1-g2)*.4})`);
 const h=x=>x>0&&x<1?0:0;const fi=sg(p,.30,.335);O(a.ficha,fi);T(a.ficha,`translate3d(0,${(1-eo(fi))*30}px,0)`);
 tono=p>=0&&p<=1?L[act].tono:null},
/* ---------- escena 5: la mesa que corre de lado ---------- */
maridaje(p){const x=sg(p,.06,.94),{mw,A}=geo,rec=mw-W;T($m.mesa,`translate3d(${-x*rec}px,0,0)`);
 $m.copas.forEach((c,i)=>{const d=Math.abs(x-CP[i])/.47,f=1-cl(d);c.style.opacity=.14+.86*sg(f,.15,.7);T(c,`translate3d(-50%,0,0) scale(${.86+.14*eo(f)})`);
  const v=i===0?1-sg(x,.2,.29):i===1?pasa(x,.31,.4,.6,.69):sg(x,.71,.8);O($m.info[i],v);T($m.info[i],`translate3d(${!esCel()?-(x-CP[i])*rec:(1-v)*(x<CP[i]?40:-40)}px,0,0)`)})},
/* ---------- escena 6: el templo. Las figuras, la losa que se arma y la portada del menú ---------- */
espiritu(p,t){const A=geo.A,$=$e,g=sg(p,-.1,.1);$.ban.forEach((b,i)=>{b.style.clipPath=g<1?i?`inset(-30px 0 -30px ${(1-g)*100}%)`:`inset(-30px ${(1-g)*100}% -30px 0)`:'none'});
 $.gua.forEach((e,i)=>{const o=[1,0,2][i],x=eo(sg(p,-.16+o*.035,.0+o*.035)),s=ei(sg(p,.2+o*.02,.3+o*.02));e.style.visibility=s<1&&p<.4?'visible':'hidden';T(e,`translate3d(0,${(1-x)*A*.5+s*A*.85}px,0) rotate(${(1-x)*(i-1)*9+s*(i-1)*12}deg)`)});
 $.hueco.style.opacity=sg(p,.27,.32);
 // cada bloque llega girado, encaja y golpea
 let faltan=0;for(const q of $.pz){const f=sg(p,q.a,q.a+.11),u=1-(1-f)**4,v=f>0;if(f<1)faltan++;q.e.style.visibility=v?'visible':'hidden';if(!v||(f>=1&&q.ok))continue;q.ok=f>=1;q.e.classList.toggle('puesta',q.ok);T(q.e,q.ok?'none':`translate3d(${q.x*(1-u)*W}px,${q.y*(1-u)*A}px,0) rotate(${q.r*(1-u)}deg) scale(${1+(1-u)*.5})`)}
 if(!faltan&&!$.lista){$.lista=true;$.clac=t}else if(faltan)$.lista=false;const d=t-($.clac??-9),k=$.lista&&d<.8&&!quieto?Math.exp(-d*7)*Math.sin(d*60)*7:0;T($.losa,`translate3d(${k*.5}px,${k}px,0) scale(${1+sg(p,.7,.87)*.05})`);
 $.ojo.style.opacity=sg(p,.7,.75)*(.86+.14*Math.sin(t*7)*Math.sin(t*3.1));
 $.txt.forEach((x,i)=>{const o=i===0?pasa(p,.0,.05,.2,.25):i===1?pasa(p,.37,.44,.62,.68):pasa(p,.72,.77,.84,.87);O(x,o);T(x,`translate3d(0,${(1-o)*20}px,0)`)});
 const libre=p>.7&&p<.86,mx=raton.x===null||!libre?.5+.06*Math.sin(t*.7):raton.x,my=raton.y===null||!libre?.44+.03*Math.cos(t*.9):raton.y;$.lx+=(mx-$.lx)*.06;$.ly+=(my-$.ly)*.06;T($.ant,`translate3d(${($.lx-.5)*W}px,${($.ly-.5)*A}px,0) scale(${1+.03*Math.sin(t*6)*Math.sin(t*2.3)+sg(p,.7,.8)*.35})`);
 // la losa se abre en rombo y aparece la portada de su menú
 const a=sg(p,.87,.965),h=io(a);$.por.style.visibility=a>0?'visible':'hidden';if(a>0){$.por.style.clipPath=a<1?rombo(W/2,A*.435,h*(W/2+A*.62)):'none';T($.logo,`translate(-50%,-50%) scale(${.8+.2*eo(a)})`)}if(p>.93)tono='claro'},
mesa(){},
brasa(p,t,dt){letras.pinta(t,dt)}};
let tono=null;const mira=t=>{const c=t%7;return quieto||c<4?8:c<4.12?9:c<4.9?10:c<5.04?11:c<6.1?10:c<6.22?9:8};const raton={x:null,y:null};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){raton.x=e.clientX/W;raton.y=e.clientY/H}},{passive:true});
const PL=$$('.plato').map(el=>({el,caja:$('.caja',el),med:$('.medallon',el),im:$$('.caja img',el),s:$('.s-plato',el),fl:$$('.flota',el),gig:$$('.gigante',el),ficha:$('.ficha',el),tono:el.dataset.tono}));
const $m={mesa:$('.mesa'),copas:$$('.copa'),info:$$('.m-info'),fig:$$('.figura')},$e={ban:$$('.banda'),gua:$$('.guardias span'),losa:$('#losa'),hueco:$('.hueco'),ojo:$('.ojo-losa'),por:$('#portada'),logo:$('#portada img'),txt:$$('.e-txt'),ant:$('.antorcha'),lx:.5,ly:.44},barra=$('#barra');

{const X=[0,.121,.373,.625,.877,1],Y=[0,.127,.376,.625,.875,1],pz=[];for(let f=0;f<5;f++)for(let c=0;c<5;c++){const w=X[c+1]-X[c],h=Y[f+1]-Y[f],e=document.createElement('i'),borde=f%4===0||c%4===0,n=f*5+c,s=Math.sin(n*12.9898)*43758.5453,z=s-Math.floor(s),g=Math.atan2(f-2+(z-.5)*.8,c-2+(.5-z)*.8);e.className='pieza';e.style.cssText=`left:${X[c]*100}%;top:${Y[f]*100}%;width:${w*100}%;height:${h*100}%;background-size:${100/w}% ${100/h}%;background-position:${X[c]/(1-w)*100}% ${Y[f]/(1-h)*100}%`;$e.losa.append(e);pz.push({e,x:Math.sin(g)>.2?(Math.cos(g)<0?-1:1)*(.7+z*.2):Math.cos(g)*(.62+z*.2),y:Math.sin(g)>.2?-.12-z*.3:Math.sin(g)*(.72+z*.2),r:[90,-90,180,-180][n%4]+(z-.5)*50,o:(borde?0:30)+(f===2&&c===2?50:z*20)})}
 pz.sort((a,b)=>a.o-b.o).forEach((q,i)=>q.a=.28+i*.0127);$e.pz=pz}

/* ---------- medidas ---------- */
const S=$$('[data-acto]').map(el=>({el,fn:actos[el.dataset.acto]}));
// ancho completo; si dos renglones chocan con el plato, la palabra pasa a uno solo
function encaja(){const A=geo.A,r=document.createRange(),ancho=(g,l)=>{let w=0;l.forEach(e=>{r.selectNodeContents(e);w=Math.max(w,r.getBoundingClientRect().width/(g.getBoundingClientRect().width/g.offsetWidth||1))});return W*(JUSTO&&esCel()?.8:.93)/w*100};
 $$('.gigante').forEach(g=>{const f=$$('span',g),c=$('.caja',g.parentElement),dos=W<=760&&f.length>1;g.classList.remove('linea');g.style.fontSize='100px';let z=Math.min(ancho(g,dos?f:[g]),A*(dos?.27:.46));
  if(dos){z=Math.min(z,c?(c.offsetTop+c.offsetHeight*.2-g.offsetTop)*.66:A*.15);g.classList.add('linea');const u=ancho(g,[g]);if(z<u*1.25)z=u;else g.classList.remove('linea')}
  g.style.fontSize=z+'px'})}
function mide(){W=innerWidth;H=innerHeight;const A=$('#noche .esc').offsetHeight,cel=esCel(),j=N.jag;geo.A=A;geo.jw=j.offsetWidth;geo.ex=j.offsetLeft+j.offsetWidth*562/740;geo.ey=j.offsetTop+j.offsetHeight*82/290;geo.golpe??=-9;geo.vf=.62;geo.ojoW=Math.max(W,A*1.7778);
 const h=A*(cel?JUSTO?.29:.36:.5),w=h*900/461;let xs=[-w*.04,W*(cel?.66:.66)];xs.push(xs[1]+w*.8,xs[1]+w*1.62);N.sel.forEach((e,i)=>{e.style.height=h+'px';e.style.left=xs[i]+'px';e.style.bottom=A*(cel?.075:.045)+'px'});
 CP=cel?[0,.5,1]:[.03,.5,.97];geo.mw=cel?A*2.1:Math.max(A*3.2,W*2.55);$m.mesa.style.width=geo.mw+'px';const rec=geo.mw-W;$m.copas.forEach((c,i)=>{c.style.left=(W/2+CP[i]*rec)+'px'});$m.fig.forEach((c,i)=>{c.style.left=(W/2+(cel?CP[i]-.25:CP[i])*rec-(cel?0:Math.min(W*.24,A*.42)))+'px'});
 S.forEach(s=>{const r=s.el.getBoundingClientRect();s.y=r.top+scrollY;s.h=r.height});T($e.ant,'none');B1.mide();B2.mide();letras.mide();encaja()}

/* ---------- letras de brasa ---------- */
const letras={c:$('#letras'),calor:document.createElement('canvas'),tmp:document.createElement('canvas'),img:{},ult:-9,pt:[],
 carga(){for(const[k,s]of[['n','nombre-hueso.png'],['f','carbon.webp'],['b','brasa.webp']]){const i=new Image();i.onload=()=>{this.img[k]=i;if(this.img.n&&this.img.f&&this.img.b)this.mide()};i.src='img/'+s}},
 mide(){const{n,f,b}=this.img;if(!n||!f||!b)return;const c=this.c,dos=W<700,k=Math.min(devicePixelRatio||1,2),ancho=Math.min(W*.9,1240),e=ancho/(dos?1077:1941),alto=dos?217*e*2.16:217*e,aire=dos?46:90;
  this.x0=(W-ancho)/2;this.y0=aire;this.lw=ancho;this.lh=alto;c.style.height=alto+aire*2+'px';c.style.marginTop=c.style.marginBottom=-aire*.7+'px';c.width=W*k;c.height=(alto+aire*2)*k;const cw=c.width,ch=c.height,E=e*k,X=this.x0*k,Y=aire*k;
  const masc=document.createElement('canvas');masc.width=cw;masc.height=ch;const m=masc.getContext('2d');if(dos){m.drawImage(n,0,0,1077,217,X,Y,1077*E,217*E);m.drawImage(n,1172,0,769,217,(cw-769*E)/2,Y+217*E*1.16,769*E,217*E)}else m.drawImage(n,X,Y,1941*E,217*E);
  const tex=(im,v)=>{const o=document.createElement('canvas');o.width=cw;o.height=ch;const x=o.getContext('2d'),s=Math.max(cw/1664,ch/936)*(dos?.8:.7),w2=1664*s,h2=936*s,cubre=()=>{for(let q=0;q<cw;q+=w2)for(let r=-h2*.2;r<ch;r+=h2)x.drawImage(im,q,r,w2,h2)};cubre();x.globalCompositeOperation='lighter';for(let i=0;i<v;i++){x.globalAlpha=.75;cubre()}x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(masc,0,0);return o};
  this.fr=tex(f,1);this.ca=tex(b,2);this.calor.width=cw>>2;this.calor.height=ch>>2;this.tmp.width=cw;this.tmp.height=ch},
 // cada toque es una brasa que se va apagando
 toca(x,y,f=1){this.pt.push({x,y,f,t:1});if(this.pt.length>70)this.pt.shift()},
 pinta(t,dt){if(!this.fr)return;const h=this.calor,g=h.getContext('2d'),c=this.c,x=c.getContext('2d'),y=this.tmp.getContext('2d'),q=h.width/W,dos=W<700;
  if(t-this.ult>1.4&&t-(this.au||0)>.05){this.au=t;const u=(t*.2)%1.25-.12,fila=Math.floor(t*.2/1.25)%2;this.toca(this.x0+u*this.lw,this.y0+this.lh*(dos?(fila?.78:.22)+Math.sin(t*4)*.05:.5+Math.sin(t*3)*.15),.9)}
  g.clearRect(0,0,h.width,h.height);g.globalCompositeOperation='lighter';for(const p of this.pt){p.t-=dt*.42;if(p.t<=0)continue;const r=this.lh*(dos?.26:.52)*p.f*(.55+.45*p.t)*q,d=g.createRadialGradient(p.x*q,p.y*q,0,p.x*q,p.y*q,r);d.addColorStop(0,`rgba(255,120,30,${.55*p.t})`);d.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=d;g.fillRect(p.x*q-r,p.y*q-r,r*2,r*2)}this.pt=this.pt.filter(p=>p.t>0);g.globalCompositeOperation='source-in';g.fillStyle='#ff6a1c';g.fillRect(0,0,h.width,h.height);g.globalCompositeOperation='source-over';
  x.clearRect(0,0,c.width,c.height);x.globalAlpha=.3;x.drawImage(h,0,0,c.width,c.height);x.globalAlpha=1;x.drawImage(this.fr,0,0);y.globalCompositeOperation='source-over';y.clearRect(0,0,c.width,c.height);y.drawImage(h,0,0,c.width,c.height);y.drawImage(h,0,0,c.width,c.height);y.globalCompositeOperation='source-in';y.drawImage(this.ca,0,0);x.drawImage(this.tmp,0,0)}};
const dedo=(e,n,f)=>{const r=letras.c.getBoundingClientRect();letras.ult=performance.now()/1000;for(let i=0;i<n;i++)letras.toca(e.clientX-r.left,e.clientY-r.top,f)};
letras.carga();letras.c.addEventListener('pointermove',e=>dedo(e,1,1),{passive:true});letras.c.addEventListener('pointerdown',e=>dedo(e,3,1.3),{passive:true});

/* ---------- reloj general ---------- */
let y=0,antes=0,yAnt=0;
function ciclo(ms){const t=ms/1000,dt=Math.min(.05,t-antes||.016);antes=t;const m=scrollY;y=quieto||Math.abs(m-y)>H*3?m:y+(m-y)*(1-Math.exp(-dt*10));if(Math.abs(m-y)<.3)y=m;tono=null;
 for(const s of S){if(s.y>m+H*1.15||s.y+s.h<m-H*.15)continue;const sticky=s.el.classList.contains('acto');s.fn(sticky?(y-s.y)/(s.h-H):(y+H-s.y)/(s.h+H),t,dt)}
 const ym=m+34,enMenu=ME.y<ym&&ME.y+ME.h>ym;barra.classList.toggle('claro',enMenu||(tono==='claro'&&[PLS,ESP].some(s=>s.y<=m&&s.y+s.h-H>=m-40)));
 if(m<S[0].y-1||m>S[0].h)barra.classList.remove('arriba');if(Math.abs(m-yAnt)>6){barra.classList.toggle('fuera',m>yAnt&&m>H*2);yAnt=m}
 requestAnimationFrame(ciclo)}
const ME={el:$('#menu')},PLS=S.find(s=>s.el.id==='platos'),ESP=S.find(s=>s.el.id==='espiritu');const mideMenu=()=>{const r=ME.el.getBoundingClientRect();ME.y=r.top+scrollY;ME.h=r.height};

/* ---------- entrada: corre, frena, forma el logo y rasga el papel ---------- */
const LET=[[0,181],[181,361],[361,541],[541,721],[721,901],[901,1077],[1175,1352],[1352,1533],[1533,1578],[1578,1758],[1758,1941]];
const en={el:$('#entrada'),marca:$('#marca'),jag:$('#marca .jag'),palma:$('#marca .palma'),real:$('#marca .real'),rojo:$('#entrada .rojo'),borde:$('#entrada .borde'),pap:$('.papelitos'),vivo:false};
en.letras=LET.map(([a,b])=>{const d=document.createElement('i'),w=b-a;d.className='letra';d.style.cssText=`left:${a/19.41}%;top:${1005/14.47}%;width:${w/19.41}%;height:${217/14.47}%;background-size:${1941/w*100}% 100%;background-position:${a/(1941-w)*100}% 0`;en.marca.append(d);return d});
function rasgon(cx,cy,r,sem){let d=`M0 0H${W}V${H}H0z`;if(r<=0)return`path(evenodd,'${d}')`;const n=80;for(let i=0;i<=n;i++){const a=i%n/n*Math.PI*2,k=1+.035*Math.sin(a*9+sem)+.03*Math.sin(a*23+sem*2.3)+.018*Math.sin(a*41+sem*5);d+=(i?'L':'M')+(cx+Math.cos(a)*r*k).toFixed(1)+' '+(cy+Math.sin(a)*r*k).toFixed(1)}return`path(evenodd,'${d}z')`}
function entrada(){
 if(en.vivo)return;en.vivo=true;document.body.classList.add('en-entrada');scrollTo(0,0);y=0;en.el.hidden=false;en.el.style.display='';
 W=innerWidth;H=innerHeight;mide();const cv=en.pap,k=Math.min(devicePixelRatio||1,1.5);cv.width=W*k;cv.height=H*k;const x=cv.getContext('2d');let pz=[],t0=null,ult=0,rasga=0;
 const R=en.jag.getBoundingClientRect(),MR=en.marca.getBoundingClientRect(),jw=en.jag.offsetWidth,jx=MR.left+en.jag.offsetLeft,jy=MR.top+en.jag.offsetTop,jh=en.jag.offsetHeight,D=jx+jw*1.15,piso=jy+jh*.95;
 for(const e of[en.rojo,en.borde])e.style.clipPath='none';O(en.real,0);en.real.style.visibility='';T(en.palma,'scale(0)');en.palma.style.opacity=1;en.jag.style.opacity=1;en.letras.forEach(l=>{l.style.opacity=0;T(l,'none')});N.jag.style.visibility='hidden';$('#nombre').style.opacity=0;N.heroe.classList.add('espera');
 const tira=(px,n,dir)=>{for(let i=0;i<n;i++)pz.push({x:px+Math.random()*30,y:piso-Math.random()*8,vx:dir*(80+Math.random()*340),vy:-120-Math.random()*420,g:Math.random()*6,vg:(Math.random()-.5)*14,s:4+Math.random()*11,c:['#F3E2CB','#6b000d','#E5A568','#b0182a'][Math.random()*4|0]})};
 const C0=60,C1=820,F1=1080,fin=()=>{en.vivo=false;en.el.style.display='none';document.body.classList.remove('en-entrada');N.jag.style.visibility='';$('#nombre').style.opacity='';N.heroe.classList.remove('espera');mide();mideMenu()};
 en.corta=()=>{en.fin=true};en.fin=false;
 const destino=i=>{const n=$(i<6?'#nombre .n1':'#nombre .n2').getBoundingClientRect(),[a,b]=LET[i],o=i<6?0:1175,t=i<6?1077:766;return{x:n.left+(a-o)/t*n.width,y:n.top,s:n.height/(MR.height*217/1447)}};
 function f(ms){if(en.fin)return fin();t0??=ms;const t=ms-t0,dt=Math.min(.05,(ms-(ult||ms))/1000);ult=ms;
  // carrera a 14 cuadros por segundo
  let X;const n14=Math.floor(t/71);
  if(t<C1){const u=sg(t,C0,C1);X=-D*(1-u*.88);pose(en.jag,12+n14%6);if(t>C0&&n14!==en.n){en.n=n14;tira(jx+X+jw*.3,3,-1)}}
  else if(t<F1){const u=eo(sg(t,C1,F1));X=-D*.12*(1-u);pose(en.jag,18);if(n14!==en.n){en.n=n14;tira(jx+X+jw*.82,u<.8?9:2,1)}}
  else{X=0;if(t<2400)pose(en.jag,8)}
  const rt=t-2380;
  if(rt<0){T(en.jag,`translate3d(${X}px,${t>=F1&&t<F1+140?3:0}px,0)`);
   // la palma crece y las letras caen, a pocos cuadros
   const q=Math.floor(sg(t,1060,1400)*7)/7,b=q<=0?0:q<.7?q/.7*1.12:1.12-(q-.7)/.3*.12;T(en.palma,`scale(${b*(q<.5?.8:1)},${b}) rotate(${(1-q)*-9}deg)`);
   en.letras.forEach((l,i)=>{const u=Math.floor(sg(t,1240+i*36,1240+i*36+180)*4)/4;l.style.opacity=u>0?1:0;T(l,u<1?`translate(0,${-(1-u)*90}%) rotate(${(i%2?-1:1)*(1-u)*22}deg) scale(${1+(1-u)*.35})`:'none')});
   // queda el logo real, tal como es
   const r=sg(t,1840,1920);en.real.style.opacity=r;const pp=1-sg(t,1920,1990);en.jag.style.opacity=pp;en.palma.style.opacity=pp;if(r>=1)en.letras.forEach(l=>l.style.opacity=t<2340?0:1)}
  else{// el papel rojo se rasga y las piezas viajan a la portada
   if(!en.d){en.d=en.letras.map((_,i)=>destino(i));const j=N.jag;en.dj={x:j.offsetLeft,y:j.offsetTop,s:j.offsetWidth/jw}}
   en.real.style.opacity=0;en.jag.style.opacity=1;en.palma.style.opacity=1;pose(en.jag,rt<120?8:rt<240?9:rt<800?10:8);
   const v=io(sg(rt,40,700));T(en.jag,`translate3d(${(en.dj.x-jx)*v}px,${(en.dj.y-jy)*v}px,0) scale(${mz(1,en.dj.s,v)})`);
   const q=Math.floor(sg(rt,0,330)*5)/5;T(en.palma,`scale(${1-q*.6},${1-q})`);
   en.letras.forEach((l,i)=>{const u=io(sg(rt,30+i*18,540+i*18)),d=en.d[i],bx=MR.left+l.offsetLeft,by=MR.top+l.offsetTop;T(l,`translate3d(${(d.x-bx)*u}px,${(d.y-by)*u}px,0) scale(${mz(1,d.s,u)})`)});l0.style.opacity=0;
   const cx=W/2,cy=jy+jh*.5,rm=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))*1.12,a=sg(Math.floor(rt/55)*55,50,820),r=rm*(a*a*.75+a*.25);if(rasga!==r){rasga=r;const s=Math.floor(rt/110);en.borde.style.clipPath=rasgon(cx,cy,r,s);en.rojo.style.clipPath=rasgon(cx,cy,r+(a>0?16+a*22:0),s*1.7+1)}
   if(rt>930)return fin()}
  x.clearRect(0,0,cv.width,cv.height);for(const p of pz){p.vy+=1500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.g+=p.vg*dt;if(p.y>piso+p.s&&p.vy>0){p.y=piso+p.s;p.vx*=.6;p.vy=0;p.vg=0}x.save();x.globalAlpha=1-sg(rt,0,250);x.translate(p.x*k,p.y*k);x.rotate(p.g);x.fillStyle=p.c;x.beginPath();x.moveTo(-p.s*k*.5,-p.s*k*.3);x.lineTo(p.s*k*.5,-p.s*k*.2);x.lineTo(p.s*k*.2,p.s*k*.4);x.fill();x.restore()}
  requestAnimationFrame(f)}
 requestAnimationFrame(f)}
const l0={style:{}};
$('#saltar').onclick=()=>en.corta&&en.corta();addEventListener('keydown',e=>{if(e.key==='Escape'&&en.vivo)en.corta()});
$('#repetir').onclick=()=>{en.d=null;entrada()};

/* ---------- menú ---------- */
let tab=2;const hojaM=$('#hoja'),tabs=$('#tabs');
function pintaMenu(anima){const l=ES?'es':'en',i=ES?3:2;tabs.innerHTML=MENU.map((m,k)=>`<button role="tab" id="tab${k}" aria-controls="hoja" aria-selected="${k===tab}" tabindex="${k===tab?0:-1}">${m[l]}</button>`).join('');const m=MENU[tab];hojaM.setAttribute('aria-labelledby','tab'+tab);const fg=`img/f-${['losa','ave','pajaros','rana','tazon','disco','vaso'][tab]}.webp`;if($('#figura').dataset.f!==fg){$('#figura').dataset.f=fg;$('#figura').innerHTML=`<img src="${fg}" alt="">`}
 hojaM.innerHTML=(m.n?`<p class="nota-m">${m.n[ES?1:0]}</p>`:'')+'<div class="cols">'+m.g.map(g=>`<div class="grupo">${g[0]?`<h3>${g[ES?1:0]}</h3>`:''}${g[2].map(d=>`<div class="item"><b><span>${d[0]}</span><span>₡${d[1]}</span></b>${d[i]?`<p>${d[i]}</p>`:''}</div>`).join('')}</div>`).join('')+'</div>';
 if(anima){hojaM.classList.remove('cambia');void hojaM.offsetWidth;hojaM.classList.add('cambia')}requestAnimationFrame(()=>{mide();mideMenu()})}
const eligeTab=(k,foco)=>{tab=(k+MENU.length)%MENU.length;const s=tabs.scrollLeft;pintaMenu(true);tabs.scrollLeft=s;const b=tabs.children[tab];tabs.scrollTo({left:b.offsetLeft-tabs.offsetLeft-40,behavior:'smooth'});if(foco)b.focus({preventScroll:true})};
tabs.onclick=e=>{const b=e.target.closest('button');if(b)eligeTab([...tabs.children].indexOf(b))};tabs.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();eligeTab(tab+d,true)}};

/* ---------- reserva de demostración ---------- */
const cr=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'America/Costa_Rica'}));const Rz={d:0,h:4,n:2};const hrs=Array.from({length:10},(_,i)=>`${5+(i>>1)}:${i%2?'30':'00'}`);
const dia=i=>{const d=cr();d.setDate(d.getDate()+i);return d},nomDia=(i,largo)=>i===0?(ES?'Esta noche':'Tonight'):i===1&&!largo?(ES?'Mañana':'Tomorrow'):largo?dia(i).toLocaleDateString(ES?'es-CR':'en-US',{weekday:'long',day:'numeric',month:'long'}):dia(i).toLocaleDateString(ES?'es-CR':'en-US',{weekday:'short'}).replace('.','')+' '+dia(i).getDate();
function pintaReserva(){$('#dias').innerHTML=Array.from({length:7},(_,i)=>`<button type="button" aria-pressed="${i===Rz.d}">${nomDia(i)}</button>`).join('');$('#horas').innerHTML=hrs.map((h,i)=>`<button type="button" aria-pressed="${i===Rz.h}">${h}</button>`).join('');
 if(!$('#velas').children.length)$('#velas').innerHTML=Array.from({length:8},()=>'<button type="button"><img src="img/vela.webp" alt=""></button>').join('');
 [...$('#velas').children].forEach((b,i)=>{b.classList.toggle('si',i<Rz.n);b.setAttribute('aria-pressed',i+1===Rz.n);b.setAttribute('aria-label',ES?`${i+1} personas`:`${i+1} guests`)});$('.r-luz').style.opacity=.55+Rz.n*.056;
 const pm=ES?'\u00a0p.\u00a0m.':'\u00a0pm';$('#reservar').textContent=ES?`Reservar para ${Rz.n}, ${Rz.d?nomDia(Rz.d).toLowerCase():'hoy'} a las ${hrs[Rz.h]}`:`Reserve for ${Rz.n}, ${nomDia(Rz.d).replace('Ton','ton').replace('Tom','tom')} at ${hrs[Rz.h]}${pm}`;
 $('.listo h3').textContent=ES?`Mesa para ${Rz.n}`:`Table for ${Rz.n}`;$('.l-det').textContent=(ES?`${nomDia(Rz.d,1)}, a las `:`${nomDia(Rz.d,1)} at `)+hrs[Rz.h]+pm}
const elige=(id,k)=>{$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=$(id),s=c.scrollLeft;Rz[k]=[...c.children].indexOf(b)+(k==='n'?1:0);pintaReserva();c.scrollLeft=s;if(k!=='n')c.children[Rz[k]].focus({preventScroll:true})}};elige('#dias','d');elige('#horas','h');elige('#velas','n');
let andar;$('#reserva').onsubmit=e=>{e.preventDefault();$('#reserva').hidden=true;$('#reserva').style.display='none';const l=$('#listo');l.hidden=false;l.focus({preventScroll:true});mide();mideMenu();const j=$('.jag',l);clearInterval(andar);let n=0;const w=j.offsetWidth,fin=(l.clientWidth-w)/2,p=()=>{const X=Math.min(fin,-w+n*w*PASO);T(j,`translateX(${X}px)`);if(X>=fin){clearInterval(andar);pose(j,8);setTimeout(()=>pose(j,9),350);setTimeout(()=>pose(j,10),600);return}pose(j,n%8);n++};if(quieto)n=999;p();andar=setInterval(p,75)};
$('#otra').onclick=()=>{$('#listo').hidden=true;$('#reserva').style.display='';$('#reserva').hidden=false;mide();mideMenu();$('#reservar').focus({preventScroll:true})};

/* ---------- idioma y horario ---------- */
function horario(){const d=cr(),h=d.getHours()+d.getMinutes()/60;$('#abierto').textContent=h>=17&&h<22?(ES?'Abierto ahora, hasta las 10 p. m.':'Open now, until 10 pm'):h<17?(ES?'Abrimos hoy a las 5 p. m.':'Opens today at 5 pm'):(ES?'Abrimos mañana a las 5 p. m.':'Opens tomorrow at 5 pm')}
function idioma(es){ES=es;document.documentElement.lang=es?'es':'en';$$('[data-es]').forEach(e=>{e._en??=e.innerHTML;e.innerHTML=es?e.dataset.es:e._en});const b=$('#idioma');b.textContent=es?'EN':'ES';b.setAttribute('aria-label',es?'Switch to English':'Cambiar a español');horario();pintaReserva();pintaMenu()}
$('#idioma').onclick=()=>idioma(!ES);
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const d=$(a.getAttribute('href'));if(!d)return;e.preventDefault();const yy=d.getBoundingClientRect().top+scrollY;scrollTo(0,yy);y=yy}));

/* ---------- arranque ---------- */
addEventListener('resize',()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>140){if(!en.vivo)mide();mideMenu()}});
idioma(Q.get('es')!==null);
const listo=i=>i.decode?i.decode().catch(()=>{}):Promise.resolve();
Promise.race([Promise.all([listo(hoja),listo(en.palma),listo(en.real),listo(N.cielo),document.fonts.ready]),new Promise(r=>setTimeout(r,5000))]).then(()=>{mide();mideMenu();requestAnimationFrame(ciclo);if(quieto||Q.get('sin')!==null){en.el.style.display='none';document.body.classList.remove('en-entrada')}else entrada()});
addEventListener('load',()=>{if(!en.vivo)mide();mideMenu()});
