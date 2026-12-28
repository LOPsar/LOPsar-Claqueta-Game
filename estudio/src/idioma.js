// Español por defecto; en inglés se busca cada frase en el diccionario.
import {opc} from './base.js';
let EN=null;export async function cargaIdioma(){if(opc.idioma==='en'&&!EN){EN={};try{const a=await(await fetch(new URL('../../voz/en.json',import.meta.url))).json();Object.assign(EN,a.t||a,a.u);}catch(e){}try{Object.assign(EN,await(await fetch(new URL('../rec/en.json',import.meta.url))).json());}catch(e){}}}
// frases armadas en el momento ("Rodaje en X · entrega el día 6"): se traducen por partes si la mayor parte está en el diccionario
let RX=null,ING=null;const MEM=new Map();function partes(s){if(MEM.has(s))return MEM.get(s);if(!RX){const L=/[\p{L}\d]/u,K=Object.keys(EN).filter(k=>k.trim().length>=2&&/\p{L}/u.test(k)).sort((a,b)=>b.length-a.length);RX=new RegExp(K.map(k=>(L.test(k[0])?'(?<![\\p{L}\\d])':'')+k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+(L.test(k[k.length-1])?'(?![\\p{L}\\d])':'')).join('|'),'gu');ING=new Set(Object.values(EN).join(' ').toLowerCase().match(/[a-z]{3,}/g));}
  const letras=t=>(t.match(/(?<![\p{L}])\p{Ll}\p{L}{2,}/gu)||[]).filter(w=>!ING.has(w)).join('').length;let resto=s.replace(RX,' '),r=s.replace(RX,m=>EN[m]).replace(/(\d) de (\d)/g,'$1 of $2');const tot=letras(s);if(tot&&letras(resto)/tot>.4)r=s;if(MEM.size>3000)MEM.clear();MEM.set(s,r);return r;}
export function tr(s){if(opc.idioma==='es'||!EN||s==null)return s;s=String(s);if(EN[s])return EN[s];for(const[r,f]of PAT){const m=s.match(r);if(m)return f(m);}return /\p{L}{2}/u.test(s)?partes(s):s;}
export const PAT=[];export const datosEn=()=>EN;
