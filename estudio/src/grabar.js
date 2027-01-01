// Graba de verdad lo que se ve por la cámara durante las tomas y lo guarda en este aparato.
import {MOVIL} from './base.js';
const DB='claqueta_videos';let db=null;const abre=()=>db||(db=new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onsuccess=()=>ok(r.result);r.onerror=()=>{db=null;no(r.error);};}));
const tx=async(m,f)=>{const d=await abre();return new Promise((ok,no)=>{const t=d.transaction('v',m),r=f(t.objectStore('v'));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error);});};
const MEM=new Map();   // por si el navegador no deja guardar: al menos duran esta sesión
export const guardaV=(k,b)=>{MEM.set(k,b);return tx('readwrite',s=>s.put(b,k)).catch(()=>{});};
export async function leeV(k){if(!k)return null;if(MEM.has(k))return MEM.get(k);try{const b=await tx('readonly',s=>s.get(k));if(b)MEM.set(k,b);return b||null;}catch(e){return null;}}
// deja solo lo que todavía usa alguna edición o algún video publicado
export async function limpiaV(usados){try{const L=await tx('readonly',s=>s.getAllKeys());for(const k of L)if(!usados.has(k)&&!/^mp3/.test(k)){MEM.delete(k);await tx('readwrite',s=>s.delete(k));}}catch(e){}}
const W=MOVIL?480:640,H=MOVIL?270:360;let cv=null,c2=null,rec=null,L=[],t0=0,tipo='';export const G={on:false,puede:typeof MediaRecorder!=='undefined'&&!!HTMLCanvasElement.prototype.captureStream};
function formato(){if(tipo)return tipo;for(const t of['video/mp4;codecs=avc1.42E01E','video/webm;codecs=vp8','video/webm;codecs=vp9','video/webm','video/mp4'])if(MediaRecorder.isTypeSupported(t))return tipo=t;return '';}
export const GANCHO={ini:null,fin:null};/* lo usa el acta de sonido */
export function empieza(){if(G.on)para(false);GANCHO.ini&&GANCHO.ini();if(!G.puede||G.on)return;try{if(!cv){cv=document.createElement('canvas');cv.width=W;cv.height=H;c2=cv.getContext('2d',{alpha:false});}const s=cv.captureStream(24);const q={mimeType:formato()||undefined,videoBitsPerSecond:MOVIL?1.3e6:2.2e6};L=[];rec=new MediaRecorder(s,q);const l=L;rec.ondataavailable=e=>{if(e.data&&e.data.size)l.push(e.data);};rec.l=l;rec.start(500);t0=performance.now();G.on=true;}catch(e){G.on=false;G.puede=false;}}
// se llama justo después de pintar cada cuadro
export function cuadro(gl){if(!G.on)return;const a=gl.width/gl.height,b=W/H;let x=0,y=0,w=gl.width,h=gl.height;if(a>b){w=h*b;x=(gl.width-w)/2;}else{h=w/b;y=(gl.height-h)/2;}c2.drawImage(gl,x,y,w,h,0,0,W,H);}
// termina y devuelve la clave del pedazo grabado (o null si fue muy corto y no se quiere)
export function para(sirve=true){const ac=GANCHO.fin&&GANCHO.fin();if(!G.on)return null;G.on=false;const d=(performance.now()-t0)/1000,r=rec,k='t'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36);rec=null;if(!sirve||d<.8){try{r.stop();}catch(e){}return null;}r.onstop=()=>{const b=new Blob(r.l,{type:r.mimeType||'video/webm'});if(b.size>2000)guardaV(k,b);};try{r.stop();}catch(e){return null;}return{v:k,d:+d.toFixed(2),...(ac?{ac}:{})};}
