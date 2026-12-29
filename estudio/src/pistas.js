// Banco de música: cada pista se compone y se graba aquí mismo, sin archivos.
import {azar} from './base.js';
export const PISTAS=[
 {id:'manana',n:'Mañana de feria',g:'Alegre',m:'alegre',b:112,ac:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],ba:'pop',ti:'triangle',me:[72,76,79,81,79,76]},
 {id:'costa',n:'Brisa del puerto',g:'Tranquila',m:'calma',b:84,ac:[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,65]],ba:'suave',ti:'sine',me:[76,72,71,67,69,72]},
 {id:'neon',n:'Avenida de noche',g:'Electrónica',m:'energia',b:122,ac:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],ba:'cuatro',ti:'sawtooth',me:[69,72,76,72,81,76]},
 {id:'cine',n:'El último rollo',g:'Emotiva',m:'emotiva',b:70,ac:[[57,60,64],[53,57,60],[48,55,60,64],[55,59,62]],ba:'no',ti:'triangle',me:[76,74,72,71,72,69]},
 {id:'firma',n:'Paso firme',g:'Corporativa',m:'seria',b:104,ac:[[62,66,69],[59,62,66],[55,59,62],[57,61,64]],ba:'pop',ti:'triangle',me:[74,78,81,78,76,74]},
 {id:'calle',n:'Esquina con ritmo',g:'Urbana',m:'urbana',b:92,ac:[[50,57,60,65],[46,53,58,62],[48,55,58,63],[45,52,57,60]],ba:'hip',ti:'sine',me:[74,77,74,72,69,72]},
 {id:'tercero',n:'El tercer piso',g:'Misteriosa',m:'misterio',b:62,ac:[[57,60,63],[56,59,62],[57,60,63,66],[53,56,59]],ba:'no',ti:'sine',me:[69,68,72,63,69,75]},
 {id:'persec',n:'Sin frenos',g:'De persecución',m:'accion',b:142,ac:[[45,52,57],[45,51,57],[43,50,55],[46,52,58]],ba:'cuatro',ti:'sawtooth',me:[69,70,69,67,69,72]},
 {id:'postal',n:'Postal de 1964',g:'Nostálgica',m:'nostalgia',b:76,ac:[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65]],ba:'suave',ti:'triangle',me:[79,76,74,72,71,67]},
 {id:'tamal',n:'Tamal ajeno',g:'De comedia',m:'comedia',b:128,ac:[[60,64,67],[62,65,69],[55,59,62],[60,64,67]],ba:'pop',ti:'square',me:[72,75,76,79,75,72]},
 {id:'faro',n:'El faro y tú',g:'Romántica',m:'romance',b:66,ac:[[53,57,60,64],[55,59,62,65],[52,55,59,62],[57,60,64,67]],ba:'suave',ti:'sine',me:[77,76,72,74,72,69]},
 {id:'grande',n:'La gran salida',g:'Épica',m:'epica',b:88,ac:[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]],ba:'hip',ti:'sawtooth',me:[74,77,81,79,77,74]},
 {id:'sotano',n:'Alguien respira',g:'De terror',m:'terror',b:54,ac:[[45,46,52],[44,45,51],[45,48,51],[43,44,50]],ba:'no',ti:'sawtooth',me:[69,70,63,64,57,58]},
 {id:'lofi',n:'Lunes con lluvia',g:'Relajada',m:'relajada',b:78,ac:[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71]],ba:'hip',ti:'triangle',me:[76,72,74,71,69,67]}
];
export const MOOD={reel:'energia',comercial:'alegre',boda:'emotiva',inmob:'calma',clip:'urbana',corp:'seria',doc:'emotiva',campana:'energia'};
const hz=m=>440*Math.pow(2,(m-69)/12),MEM=new Map();
export function pista(id){if(MEM.has(id))return MEM.get(id);const P=PISTAS.find(p=>p.id===id);if(!P)return Promise.resolve(null);const p=hazla(P);MEM.set(id,p);return p;}
async function hazla(P){const R=azar(P.b*31+P.id.length*7),q=60/P.b,co=q*4,N=16,sr=24000,n=Math.ceil(N*co*sr),L=new Float32Array(n),Rr=new Float32Array(n),E=new Float32Array(n);
  // una nota: onda con filtro sencillo y envolvente; al pasarse del final vuelve al principio para que el bucle no se note
  const nota=(f,t,d,v,ty,cor=2400,at=.01,eco=0,pan=0)=>{const a=t*sr|0,m=(d*sr)|0,k=1-Math.exp(-6.283*cor/sr),A=Math.max(1,at*sr),st=f/sr,gl=v*(1-Math.max(0,pan)*.6),gr=v*(1+Math.min(0,pan)*.6);let ph=R(),y=0;for(let i=0;i<m;i++){ph+=st;if(ph>=1)ph-=1;const w=ty==='sine'?Math.sin(ph*6.2832):ty==='sawtooth'?ph*2-1:ty==='square'?(ph<.5?.7:-.7):4*Math.abs(ph-.5)-1;y+=k*(w-y);const u=i/m,e=(i<A?i/A:1)*(u<.55?1:Math.pow(1-(u-.55)/.45,2)),x=y*e,p=(a+i)%n;L[p]+=x*gl;Rr[p]+=x*gr;if(eco)E[p]+=x*v;}};
  const golpe=(t,d,v,al,pan=0)=>{const a=t*sr|0,m=d*sr*4|0;let y=0,y2=0;for(let i=0;i<m;i++){const w=R()*2-1;y+=al*(w-y);const x=(al>.5?w-y2:y)*v*Math.exp(-i/(d*sr));y2=w;const p=(a+i)%n;L[p]+=x*(1-pan*.4);Rr[p]+=x*(1+pan*.4);}};
  const bombo=(t,v=.7)=>{const a=t*sr|0,m=.3*sr|0;let ph=0;for(let i=0;i<m;i++){const s2=i/sr;ph+=(44+90*Math.exp(-s2*26))/sr;const x=Math.sin(ph*6.2832)*v*Math.exp(-s2*11),p=(a+i)%n;L[p]+=x;Rr[p]+=x;}},caja=(t,v=.35)=>{golpe(t,.055,v*1.1,.42);golpe(t,.03,v*.5,.9);nota(190,t,.09,v*.4,'sine',900,.002);},pl=(t,v=.1)=>golpe(t,.014,v*1.3,.95,.6);
  for(let c=0;c<N;c++){if(c%4===3)await new Promise(r=>setTimeout(r,0));const t=c*co,a=P.ac[c%P.ac.length],ll=c>=2,sua=P.ba==='no'||P.ba==='suave';
    a.forEach((m,i)=>{const pa=(i-1)*.35;if(sua){nota(hz(m),t,co*1.15,.075,'triangle',900,.5,1,pa);nota(hz(m+12)*1.003,t,co*1.1,.016,'sawtooth',700,.8,0,-pa);}else for(const k of P.ba==='cuatro'?[0,.75,1.5,2.5,3.25]:[0,1.5,2.5])nota(hz(m),t+k*q,q*(P.ba==='cuatro'?.34:.85),.055,P.ti,P.ti==='sawtooth'?1300:2600,.006,1,pa);});
    const raiz=hz(a[0]-12);if(P.ba==='no')nota(raiz,t,co,.17,'sine',400,.05);else if(P.ba==='cuatro')for(let k=0;k<8;k++)nota(raiz*(k%4===3?2:1),t+k*q/2,q*.42,.15,'sawtooth',420,.004);else for(const k of P.ba==='hip'?[0,1.75,2.5]:[0,1.5,2,3.5])nota(raiz,t+k*q,q*.9,.2,'sine',600,.012);
    const den=sua?4:8,tod=[...a,...a.map(x=>x+12),...a.map(x=>x+24)];for(let k=0;k<den;k++){if(R()<(sua?.22:.38))continue;const m=P.me[(k+c*3)%P.me.length],cer=tod.reduce((z,x)=>Math.abs(x-m)<Math.abs(z-m)?x:z,99);nota(hz(cer),t+k*co/den,co/den*1.7,sua?.085:.06,P.ti==='sawtooth'?'square':'triangle',P.ti==='sawtooth'?1700:3200,.008,1,k%2?.3:-.3);}
    if(P.ba==='no')continue;
    if(P.ba==='cuatro'){for(let k=0;k<4;k++){bombo(t+k*q,.55);pl(t+(k+.5)*q,.13);}caja(t+q,.2);caja(t+3*q,.2);}
    else if(P.ba==='pop'){bombo(t,.55);bombo(t+2*q,.55);if(c%2)bombo(t+2.5*q,.36);caja(t+q,.25);caja(t+3*q,.25);for(let k=0;k<8;k++)pl(t+k*q/2,k%2?.05:.09);}
    else if(P.ba==='hip'){bombo(t,.7);bombo(t+1.75*q,.45);bombo(t+2.5*q,.55);caja(t+q,.3);caja(t+3*q,.3);for(let k=0;k<8;k++)pl(t+(k+(k%2?.12:0))*q/2,.07);}
    else{pl(t+q,.05);pl(t+3*q,.05);bombo(t,.26);}
    if(ll&&c%8===7)for(let k=0;k<4;k++)caja(t+3*q+k*q/4,.09+k*.045);}
  // eco y volumen parejo
  const de=q*.75*sr|0;for(let g=.3,k=1;k<4;k++,g*=.38)for(let i=0;i<n;i++){const x=E[(i-de*k+n*4)%n]*g*6;if(k%2)L[i]+=x;else Rr[i]+=x;}
  let m=0;for(let i=0;i<n;i++){L[i]=Math.tanh(L[i]*1.5);Rr[i]=Math.tanh(Rr[i]*1.5);m=Math.max(m,Math.abs(L[i]),Math.abs(Rr[i]));}m=.86/(m||1);for(let i=0;i<n;i++){L[i]*=m;Rr[i]*=m;}
  const b=new AudioBuffer({length:n,numberOfChannels:2,sampleRate:sr});b.copyToChannel(L,0);b.copyToChannel(Rr,1);return b;}
let AC=null;export const contexto=()=>{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC;};
// suena una pista desde el segundo t; devuelve cómo pararla
export async function suena(id,t=0,vol=.6){const b=await pista(id);if(!b)return null;const A=contexto(),s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.loop=true;g.gain.value=vol;s.connect(g).connect(A.destination);s.start(0,t%b.duration);return{vol:v=>g.gain.setTargetAtTime(v,A.currentTime,.05),baja:d=>g.gain.linearRampToValueAtTime(.0001,A.currentTime+d),para:()=>{try{g.gain.setTargetAtTime(0,A.currentTime,.04);s.stop(A.currentTime+.2);}catch(e){}}};}
