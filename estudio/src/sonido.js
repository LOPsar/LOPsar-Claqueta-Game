// Banco de efectos hecho por código, ambientes y el acta de sonido de cada toma: qué se oyó y cuándo, sin guardar audio.
import {rnd,ev,opc,clamp} from './base.js';
import {rui,ton,SON,habla,voz} from './audio.js';
import {contexto} from './pistas.js';
import {GANCHO} from './grabar.js';
import {C} from './cielo.js';
import {S} from './estado.js';
import {P} from './jugador.js';
import * as MU from './mundo.js';
// ---------- banco: id, nombre, grupo y cómo suena (v = volumen)
export const GRUPOS=[['gente','Gente'],['golpes','Golpes y objetos'],['lugar','Lugares y clima'],['carros','Carros y ciudad'],['tension','Tensión'],['risa','Comedia'],['cine','Cine y transiciones']];
const v0=(f)=>v=>f(v);
export const SFX=[
 ['pasos','Pasos','gente',v=>{for(let i=0;i<4;i++){rui(.07,.28*v,540,1.2,'bandpass',i*.52);rui(.05,.2*v,160,1,'lowpass',i*.52);}}],
 ['corre','Alguien corre','gente',v=>{for(let i=0;i<8;i++){rui(.06,.34*v,620,1.2,'bandpass',i*.24);rui(.05,.26*v,170,1,'lowpass',i*.24);}}],
 ['aplauso','Aplausos','gente',v=>{for(let i=0;i<70;i++)rui(.03,(.1+.1*Math.random())*v,2600,.8,'bandpass',Math.random()*2.6);}],
 ['murmullo','Murmullo de gente','gente',v=>{for(let i=0;i<34;i++){const f=rnd(110,260);ton(f,rnd(.12,.3),.035*v,'sawtooth',undefined,rnd(0,3),f*rnd(.85,1.15));rui(rnd(.1,.25),.05*v,rnd(500,1500),4,'bandpass',rnd(0,3));}}],
 ['suspiro','Suspiro','gente',v=>{rui(.9,.3*v,900,.9,'bandpass',0,380);}],
 ['latido','Latido','gente',v=>{for(let i=0;i<3;i++){ton(58,.16,.7*v,'sine',undefined,i*.85,34);ton(52,.2,.5*v,'sine',undefined,i*.85+.22,30);}}],
 ['puerta','Puerta','golpes',v=>{rui(.1,.5*v,260,1,'lowpass');rui(.05,.3*v,1200,1,'bandpass',.09);}],
 ['toque','Tocan la puerta','golpes',v=>{for(let i=0;i<3;i++){rui(.05,.8*v,380,2,'bandpass',i*.24);ton(150,.07,.4*v,'sine',undefined,i*.24,90);}}],
 ['chirrido','Puerta que rechina','golpes',v=>{ton(420,1.1,.09*v,'sawtooth',undefined,0,760);ton(610,.7,.06*v,'sawtooth',undefined,.3,430);}],
 ['vidrio','Vidrio roto','golpes',v=>{rui(.12,.8*v,5200,.7,'highpass');for(let i=0;i<16;i++)ton(rnd(2200,6200),rnd(.08,.3),.07*v,'triangle',undefined,rnd(.02,.55));}],
 ['golpe','Golpe','golpes',v=>{rui(.12,.9*v,300,1,'lowpass');ton(110,.14,.6*v,'sine',undefined,0,55);}],
 ['punetazo','Puñetazo','golpes',v=>{rui(.06,1*v,900,.8);rui(.1,.8*v,240,1,'lowpass',.01);ton(90,.12,.6*v,'sine',undefined,0,40);}],
 ['papel','Papel','golpes',v=>{for(let i=0;i<4;i++)rui(rnd(.04,.12),.24*v,rnd(2800,5200),1.2,'bandpass',i*.11);}],
 ['llaves','Llaves','golpes',v=>{for(let i=0;i<7;i++)ton(rnd(3000,5200),.07,.07*v,'triangle',undefined,i*.07);}],
 ['vaso','Vaso en la mesa','golpes',v=>{ton(1900,.18,.18*v,'sine');rui(.04,.4*v,1200,2);}],
 ['teclado','Teclado','golpes',v=>{for(let i=0;i<14;i++)rui(.02,rnd(.16,.3)*v,rnd(1700,3000),2.4,'bandpass',i*rnd(.09,.13));}],
 ['telefono','Teléfono','golpes',v=>{for(const t of[0,.42,2,2.42])[440,480].forEach(f=>ton(f,.36,.14*v,'sine',undefined,t));}],
 ['mensaje','Mensaje','golpes',v=>[880,1174].forEach((f,i)=>ton(f,.18,.16*v,'sine',undefined,i*.1))],
 ['reloj','Reloj','golpes',v=>{for(let i=0;i<6;i++)rui(.018,(i%2?.3:.42)*v,i%2?2100:2700,4,'bandpass',i*.5);}],
 ['trueno','Trueno','lugar',v=>{rui(.25,.9*v,900,.5,'lowpass',0,200);rui(3,1*v,130,.6,'lowpass',.12,45);rui(1.6,.5*v,80,.7,'lowpass',1.1,40);}],
 ['viento','Viento','lugar',v=>{rui(2.2,.45*v,320,1.6,'bandpass',0,720);rui(2.4,.4*v,700,1.6,'bandpass',1.6,300);}],
 ['pajaros','Pájaros','lugar',v=>{for(let i=0;i<9;i++){const f=rnd(2600,4400);ton(f,rnd(.06,.14),.07*v,'sine',undefined,rnd(0,2.6),f*rnd(.75,1.35));}}],
 ['grillos','Grillos','lugar',v=>{for(let i=0;i<30;i++)ton(4300,.03,.05*v,'triangle',undefined,(i/3|0)*.3+(i%3)*.045);}],
 ['ola','Ola','lugar',v=>{rui(2.6,.5*v,420,.6,'lowpass',0,1400);rui(2.2,.32*v,2600,.6,'bandpass',.9,900);}],
 ['gota','Goteo','lugar',v=>{for(let i=0;i<4;i++)ton(1500,.09,.16*v,'sine',undefined,i*.8,820);}],
 ['fuego','Fuego','lugar',v=>{rui(3,.22*v,320,.7,'lowpass');for(let i=0;i<22;i++)rui(.015,rnd(.15,.5)*v,rnd(1200,3600),2,'bandpass',rnd(0,3));}],
 ['perro','Perro','lugar',v=>{for(const t of[0,.32,.95]){ton(420,.13,.3*v,'sawtooth',undefined,t,210);rui(.12,.4*v,900,1.4,'bandpass',t);}}],
 ['gallo','Gallo','lugar',v=>{[[620,820,.16],[840,900,.14],[900,1250,.3],[1250,560,.5]].reduce((t,[a,b,d])=>{ton(a,d+.05,.16*v,'sawtooth',undefined,t,b);return t+d;},0);}],
 ['campana','Campana de iglesia','lugar',v=>{for(const t of[0,1.6])[262,392,524,659,1046].forEach((f,i)=>ton(f,2.6-i*.3,(.22-i*.035)*v,'sine',undefined,t));}],
 ['bocina','Bocina','carros',v=>[392,494].forEach(f=>ton(f,.5,.14*v,'square'))],
 ['pasa','Carro que pasa','carros',v=>{ton(96,2.4,.2*v,'sawtooth',undefined,0,62);rui(2.4,.5*v,900,.6,'bandpass',0,260);}],
 ['frenazo','Frenazo','carros',v=>{ton(1250,.9,.09*v,'sawtooth',undefined,0,860);rui(.9,.45*v,2400,2.4,'bandpass',0,1500);}],
 ['choque','Choque','carros',v=>{rui(.5,1*v,420,.7,'lowpass');rui(.3,.7*v,2600,1);ton(70,.4,.6*v,'sine',undefined,0,32);for(let i=0;i<9;i++)ton(rnd(1500,4200),.16,.06*v,'triangle',undefined,rnd(.1,.7));}],
 ['sirena','Sirena','carros',v=>{for(let i=0;i<3;i++){ton(620,.5,.12*v,'triangle',undefined,i,980);ton(980,.5,.12*v,'triangle',undefined,i+.5,620);}}],
 ['heli','Helicóptero','carros',v=>{for(let i=0;i<30;i++)rui(.05,.5*v,160,1,'lowpass',i*.09);}],
 ['disparo','Disparo','tension',v=>{rui(.35,1*v,900,.6,'lowpass',0,120);rui(.08,.9*v,3000,.8);ton(140,.18,.6*v,'sine',undefined,0,40);}],
 ['explosion','Explosión','tension',v=>{rui(1.8,1.2*v,500,.5,'lowpass',0,45);ton(62,1.4,.9*v,'sine',undefined,0,24);rui(.2,.7*v,2400,.6);}],
 ['tension','Cuerda de tensión','tension',v=>{ton(110,3.4,.12*v,'sawtooth',undefined,0,116);ton(116.5,3.4,.1*v,'sawtooth',undefined,.1,110);ton(55,3.6,.3*v,'sine');}],
 ['susto','Susto','tension',v=>{[932,988,1047,1109].forEach(f=>ton(f,1,.1*v,'sawtooth',undefined,0,f*.96));rui(.5,.4*v,2600,.7);ton(46,1.4,.6*v,'sine',undefined,0,28);}],
 ['subida','Subida','tension',v=>{ton(90,2.6,.16*v,'sawtooth',undefined,0,760);rui(2.6,.36*v,300,1.2,'bandpass',0,5200);}],
 ['bajo','Golpe grave','tension',v=>{ton(72,2.2,.95*v,'sine',undefined,0,26);rui(.3,.5*v,180,1,'lowpass');}],
 ['pito','Pitido en el oído','tension',v=>ton(3150,3,.06*v,'sine')],
 ['boing','Boing','risa',v=>{ton(180,.34,.4*v,'sine',undefined,0,620);ton(270,.28,.18*v,'triangle',undefined,.02,900);}],
 ['trompeta','Trompeta triste','risa',v=>[[311,.34],[294,.34],[277,.34],[261,.95]].reduce((t,[f,d])=>{ton(f,d,.15*v,'sawtooth',undefined,t,f*.985);return t+d*.95;},0)],
 ['batacazo','Ba-dum-tss','risa',v=>{ton(170,.12,.6*v,'sine',undefined,0,90);ton(130,.14,.6*v,'sine',undefined,.18,70);rui(.9,.4*v,7000,.6,'highpass',.4);}],
 ['caida','Caída de caricatura','risa',v=>{ton(1500,1.3,.16*v,'sine',undefined,0,190);rui(.12,.8*v,300,1,'lowpass',1.32);}],
 ['grillo1','Silencio incómodo','risa',v=>{for(let k=0;k<3;k++)for(let i=0;i<4;i++)ton(4300,.03,.07*v,'triangle',undefined,k*.95+i*.045);}],
 ['magia','Magia','risa',v=>{for(let i=0;i<12;i++)ton(900*Math.pow(1.122,i),.35,.06*v,'sine',undefined,i*.055);}],
 ['claqueta','Claqueta','cine',v=>{rui(.03,1*v,5200,1);rui(.08,.7*v,1500,1,'bandpass',.004);}],
 ['proyector','Proyector','cine',v=>{for(let i=0;i<30;i++)rui(.02,.24*v,i%2?1500:900,3,'bandpass',i*.09);}],
 ['obturador','Foto','cine',v=>{rui(.03,.5*v,3200,1.4);rui(.045,.4*v,1700,1.2,'bandpass',.065);}],
 ['barrido','Barrido rápido','cine',v=>rui(.34,.7*v,500,1.1,'bandpass',0,4200)],
 ['barrido2','Barrido hacia atrás','cine',v=>rui(.4,.7*v,4200,1.1,'bandpass',0,400)],
 ['rebobina','Rebobinar','cine',v=>{ton(300,.8,.1*v,'sawtooth',undefined,0,1700);rui(.8,.25*v,2000,2,'bandpass',0,5200);}],
 ['estatica','Estática','cine',v=>rui(1.1,.34*v,5200,.3,'highpass')],
 ['bip','Bip de censura','cine',v=>ton(1000,.55,.16*v)],
 ['ding','Campanita','cine',v=>{ton(1568,1.2,.16*v);ton(3136,.6,.05*v);}]];
const SID=Object.fromEntries(SFX.map(q=>[q[0],q]));export const nomS=id=>SID[id]?SID[id][1]:(propios().find(p=>p.k===id)||{}).n||'';
// ---------- tus propios archivos de sonido y música
let LP=null;export const propios=()=>LP||(LP=(()=>{try{return JSON.parse(localStorage.getItem('claqueta2_son')||'[]');}catch(e){return[];}})());
export async function cargaSon(F){const{guardaV}=await import('./grabar.js');const n=[];for(const f of[...F].slice(0,30)){const k='mp3e'+Date.now().toString(36)+n.length;await guardaV(k,f);n.push({k,n:f.name.replace(/\.[^.]+$/,'').slice(0,48)});}LP=propios().concat(n);localStorage.setItem('claqueta2_son',JSON.stringify(LP));return n;}
export function borraSon(k){LP=propios().filter(p=>p.k!==k);localStorage.setItem('claqueta2_son',JSON.stringify(LP));}
const VIV=new Set(),URLS=new Map();async function archivo(k,v,t=0,bucle){const{leeV}=await import('./grabar.js');let u=URLS.get(k);if(!u){const b=await leeV(k);if(!b)return null;u=URL.createObjectURL(b);URLS.set(k,u);}const e=new Audio(u);e.volume=clamp(v);e.loop=!!bucle;if(t)e.currentTime=t;e.play().catch(()=>{});VIV.add(e);e.onended=()=>VIV.delete(e);let f=0;return{vol:x=>e.volume=clamp(x),baja:d=>{const v1=e.volume,t0=performance.now();clearInterval(f);f=setInterval(()=>{const q=1-(performance.now()-t0)/1000/d;e.volume=clamp(v1*q);if(q<=0)clearInterval(f);},60);},para:()=>{clearInterval(f);e.pause();VIV.delete(e);}};}
export const suenaMio=(k,t,v)=>archivo(k,v,t,true);
export function toca(id,v=1){if(SID[id]){SID[id][3](v*1.1);return;}if(/^mp3e/.test(id))archivo(id,v*opc.vol);}
export const callaSfx=()=>{VIV.forEach(e=>e.pause());VIV.clear();};
// ---------- ambiente de fondo de una toma
let rb=null;const ruido=A=>{if(rb)return rb;rb=A.createBuffer(1,A.sampleRate*4,A.sampleRate);const d=rb.getChannelData(0);let y=0;for(let i=0;i<d.length;i++){y+=(Math.random()*2-1-y)*.12;d[i]=y*3.2;}return rb;};
export const ambAhora=()=>({de:P.dentro?1:0,ci:/bosque|reserva|cumbre|mirador|campo|desierto|aerodromo/.test(MU.distrito(P.x,P.z))?0:1,ma:P.z>MU.Z1-70?1:0,no:C.noche>.5?1:0,ll:+C.lluvia.toFixed(2)});
export function ambiente(a,vol=.5){const A=contexto(),g=A.createGain(),L=[];g.gain.value=0;g.gain.setTargetAtTime(vol*opc.vol,A.currentTime,.12);g.connect(A.destination);const cap=(ty,f,q,v,lfo)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),k=A.createGain();s.buffer=ruido(A);s.loop=true;b.type=ty;b.frequency.value=f;b.Q.value=q;k.gain.value=v;s.connect(b).connect(k).connect(g);s.start(0,Math.random()*3);L.push(s);if(lfo){const o=A.createOscillator(),m=A.createGain();o.frequency.value=lfo;m.gain.value=v*.6;o.connect(m).connect(k.gain);o.start();L.push(o);}};
  if(a.de)cap('lowpass',210,.7,.10);else{cap('bandpass',420,.5,a.ci?.05:.09,.11);if(a.ci)cap('lowpass',150,.7,.22,.07);if(a.ma)cap('bandpass',620,.5,.26,.13);}if(a.ll>.1)cap('highpass',1700,.4,(a.de?.05:.2)*a.ll);
  let iv=0;if(!a.de){const pio=()=>{const t=A.currentTime,n=a.no?3:1+Math.random()*3|0;for(let i=0;i<n;i++){const o=A.createOscillator(),k=A.createGain(),f=a.no?4300:rnd(2500,4300),d=a.no?.03:rnd(.05,.12),q=t+i*(a.no?.045:.13);o.type='sine';o.frequency.setValueAtTime(f,q);o.frequency.exponentialRampToValueAtTime(f*(a.no?1:rnd(.8,1.3)),q+d);k.gain.setValueAtTime(0,q);k.gain.linearRampToValueAtTime(a.ci?.018:.04,q+.01);k.gain.exponentialRampToValueAtTime(.0004,q+d);o.connect(k).connect(g);o.start(q);o.stop(q+d+.02);}};iv=setInterval(()=>{if(Math.random()<(a.no?.8:.3)&&!(a.ll>.3))pio();},a.no?330:700);}
  return{vol:v=>g.gain.setTargetAtTime(v*opc.vol,A.currentTime,.06),para:()=>{clearInterval(iv);g.gain.setTargetAtTime(0,A.currentTime,.05);setTimeout(()=>{L.forEach(s=>{try{s.stop();}catch(e){}});g.disconnect();},260);}};}
// ---------- acta: mientras se graba se anota qué suena; al reproducir se vuelve a armar
let R=null;const anota=(k,...d)=>{if(R&&R.e.length<500)R.e.push([+((performance.now()-R.t0)/1000).toFixed(2),k,...d]);};export const anotaV=(tx,vz)=>anota('g',tx,vz);
GANCHO.ini=()=>{R={t0:performance.now(),e:[]};R.a=ambAhora();};GANCHO.fin=()=>{const r=R;R=null;return r?{a:r.a,e:r.e}:null;};
ev.on('paso',()=>anota('p'));ev.on('choque',g=>anota('c',Math.round(g)));ev.on('bocina',()=>anota('b'));ev.on('campana',()=>anota('s','ding'));ev.on('disparoJ',()=>anota('s','disparo'));ev.on('dice',(t,p)=>{if(p&&t)anota('v',t,p.id);});
export function suenaActa(ac,t0,t1,v){if(!ac||v<=0)return;for(const e of ac.e)if(e[0]>=t0&&e[0]<t1){const[,k,x,y]=e;if(k==='p'){rui(.07,.16*v,540,1.2);rui(.05,.1*v,160,1,'lowpass');}else if(k==='c')SON.choque(x*v);else if(k==='b')toca('bocina',v);else if(k==='s')toca(x,v);else if(k==='v')voz(x,{id:y,dice(){}});else if(k==='g')habla(x,y,v);}}
