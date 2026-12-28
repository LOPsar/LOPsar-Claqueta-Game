// Utilidades comunes: azar con semilla, idioma, estado y eventos.
import * as THREE from 'three';
export {THREE};
export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.random()*a.length|0],suave=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x);},angD=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),dist2=(x,z,a,b)=>Math.hypot(x-a,z-b);
export function azar(s){let a=s>>>0;const f=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};f.r=(a,b)=>a+f()*(b-a);f.i=(a,b)=>Math.floor(a+f()*(b-a+1));f.p=L=>L[f()*L.length|0];f.s=p=>f()<p;return f;}
// Dos versiones del mismo juego: compu y teléfono. Se elige sola; ?version=telefono o ?version=compu la fuerza.
const vq=new URLSearchParams(location.search).get('version');
export const MOVIL=vq==='telefono'||vq!=='compu'&&(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
export const APP=location.protocol==='juego:';
export const REC=(d)=>new URL(MOVIL?'../rec/movil/'+d:'../rec/'+d,import.meta.url).href;
export const $$=n=>'$'+Math.round(n).toLocaleString('en-US');
export const ev={m:{},on(n,f){(this.m[n]=this.m[n]||[]).push(f);return f;},emit(n,...a){(this.m[n]||[]).slice().forEach(f=>f(...a));}};
export const $=(s,r=document)=>r.querySelector(s);
// append también acepta listas y se salta lo vacío, igual que h()
{const a=Element.prototype.append;Element.prototype.append=function(...c){a.apply(this,c.flat(9).filter(x=>x!=null&&x!==false));};}
export function h(t,p={},...c){const e=document.createElement(t);for(const k in p){const v=p[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='style')e.style.cssText=v;else e.setAttribute(k,v===true?'':v);}for(const x of c.flat(9))if(x!=null&&x!==false)e.append(x.nodeType?x:document.createTextNode(x));return e;}
// ruido suave
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
export function ruido(x,y){const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(hs(i,j),hs(i+1,j),a),lerp(hs(i,j+1),hs(i+1,j+1),a),b);}
export const fbm=(x,y)=>ruido(x,y)*.55+ruido(x*2.1+7,y*2.1)*.28+ruido(x*4.3,y*4.3+3)*.17;
export const opc={cal:1,idioma:'es',vol:.8,mus:.5,voz:1,sens:1,inv:false,sinCaptura:false,movs:1,subt:true};
export const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
// una vez en la tarjeta gráfica, la copia de la imagen en memoria sobra
export const liviana=m=>{for(const k in m){const t=m[k];if(t&&t.isTexture&&!t.liv){t.liv=1;t.onUpdate=()=>{const i=t.source.data;if(i&&i.close){t.source.data={width:i.width,height:i.height};i.close();}t.onUpdate=null;};}}return m;};
