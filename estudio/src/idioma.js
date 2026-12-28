// Español por defecto; en inglés se busca cada frase en el diccionario.
import {opc} from './base.js';
let EN=null;export async function cargaIdioma(){if(opc.idioma==='en'&&!EN){EN={};try{const a=await(await fetch(new URL('../../voz/en.json',import.meta.url))).json();Object.assign(EN,a.t||a);}catch(e){}try{Object.assign(EN,await(await fetch(new URL('../rec/en.json',import.meta.url))).json());}catch(e){}}}
export function tr(s){if(opc.idioma==='es'||!EN||s==null)return s;s=String(s);if(EN[s])return EN[s];for(const[r,f]of PAT){const m=s.match(r);if(m)return f(m);}return s;}
export const PAT=[];export const datosEn=()=>EN;
