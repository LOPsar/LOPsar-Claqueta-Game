// La partida: qué se guarda, dinero, experiencia y avisos.
import {ev,clamp,$$,opc} from './base.js';
import {esHombre,YO} from './gente.js';
import {NOM} from './idioma.js';
import {RECETAS} from './creador.js';
import {LVX,GEAR,STAFF,ACHS,N} from './datos.js';
export const LL='claqueta2',ABRE=480,CIERRA=1140;
export const nueva=()=>({v:2,sv:2,dia:1,min:500,cash:300,xp:0,rep:0,ganado:0,gear:{camara:0,lentes:0,luces:1,audio:0,gimbal:0,dron:0,pc:0,fondos:0,decor:0},fondo:0,staff:{recep:0,asist:0,editor:0},ads:0,abierto:false,
 hot:['cam',null,null,null,null,null,null,null,null],sel:0,trk:null,cas:{net:0,met:{}},arm:{pis:0,rev:0,ammo:0},vida:100,fat:0,beb:0,ley:0,
 edits:[],leads:[],jobs:[],citas:[],nid:1,stats:{served:0,lost:0,jobs:0,five:0,best:0,gigs:0,side:0},ach:{},hoy:{in:0,out:0,n:0},story:0,storyI:-1,br:{},fl:{},gig:null,sq:{act:null,hechas:{}},hired:[],shAsg:{},edAsg:{},msgs:[],
 videos:[],cont:null,red:0,autos:[{t:'van',col:0xe9e6df,x:62,z:3.9,r:-Math.PI/2}],pos:null,fotos:[],look:{id:'yo',r:null,esc:1,n:'Rafa Solano'},cs:{f:2.8,iso:400,nd:0,sh:125,fps:24,wb:5600,foc:35,auto:true,af:true},cinev:{},est:{luz:[1,0,0,0]},dias:0,tono:0});
export let S=nueva();
export function pon(s){S=s;ponNom();}
YO.pide=()=>S.look.r||(S.look.r=JSON.parse(JSON.stringify(RECETAS.mateo)));
export const esF=()=>!esHombre(S.look.id);export function ponNom(){NOM.n=((S.look.n||'Rafa').trim().split(' ')[0])||'Rafa';NOM.f=!!esF();}
export const fl=k=>!!S.fl[k],G_=k=>S.gear[k]||0,ST=k=>S.staff[k]||0,lvOf=xp=>{let l=1;LVX.forEach((x,i)=>{if(xp>=x)l=i+1;});return l;},nivel=()=>lvOf(S.xp),AM=()=>S.dia*1440+S.min;
export const costo=(b,m,l)=>Math.round(b*Math.pow(m,l)),reqNv=l=>1+l*2,sueldo=(b,l)=>Math.round(b*Math.pow(1.8,l-1)),adsC=l=>l*l*35,starsOf=q=>q<.3?1:q<.5?2:q<.68?3:q<.85?4:5;
export const ITEMS={cam:{n:()=>GEAR[0][6][G_('camara')],own:()=>true,d:'Cámara para fotos y tomas.'},mic:{n:()=>GEAR[3][6][G_('audio')],own:()=>G_('audio')>=1,d:'Necesario para tomas con diálogo (déjalo en el hotbar).'},gim:{n:()=>GEAR[4][6][G_('gimbal')],own:()=>G_('gimbal')>=1,d:'Equípalo en la mano para tomas en movimiento.'},dron:{n:()=>GEAR[5][6][G_('dron')],own:()=>G_('dron')>=1,d:'Equípalo para tomas aéreas.'},pis:{n:()=>'Pistola 9 mm',own:()=>S.arm.pis>0,d:'Úsala solo si no queda otra.'},rev:{n:()=>'Revólver .38',own:()=>S.arm.rev>0,d:'Más lento, más fuerte.'}};
export const enMano=()=>S.hot[S.sel];
export function cobra(n,o){n=Math.round(n);S.cash+=n;S.ganado+=n;S.hoy.in+=n;ev.emit('dinero',n,o);}
export function gasta(n){n=Math.round(n);S.cash-=n;S.hoy.out+=n;ev.emit('dinero',-n);}
export function xp(n){const a=nivel();S.xp+=Math.round(n);const b=nivel();if(b>a)ev.emit('nivel',b);}
export function logros(){for(const[id,n,d,ok,p]of ACHS)if(!S.ach[id]&&ok({stats:S.stats,staff:S.staff,gear:S.gear,earned:S.ganado})){S.ach[id]=1;cobra(p);ev.emit('logro',n,p);}}
export function mensaje(de,txt,o={}){S.msgs.unshift({id:S.nid++,de,txt,t:AM(),leido:false,...o});if(S.msgs.length>60)S.msgs.length=60;ev.emit('mensaje',S.msgs[0]);}
// ---------- guardar y cargar (navegador, y Hub si hay sesión)
export function guarda(){try{localStorage.setItem(LL,JSON.stringify({...S,at:Date.now()}));}catch(e){try{const s={...S,fotos:S.fotos.slice(-6),at:Date.now()};localStorage.setItem(LL,JSON.stringify(s));}catch(e2){}}ev.emit('guardado');}
const HOMB=i=>esHombre(i);
export function sana(d){if(!d||d.v!==2)return null;const f=nueva(),s=Object.assign(f,d);const b=nueva();for(const k of['gear','staff','stats','hoy','cas','arm','cs','look','est','sq'])s[k]=Object.assign(b[k],d[k]||{});if(!Array.isArray(s.hot)||s.hot.length!==9)s.hot=b.hot;if(!s.autos||!s.autos.length)s.autos=b.autos;s.abierto=false;if(!d.sv){const V=['herencia','camara','primer','lola','oferta','segundo','callejon','cinco','chepe','cara','pelicula'];s.story=d.story>=11?N.fin:N[V[d.story||0]]||0;s.storyI=-1;s.sv=2;if(d.story>=11)s.storyI=s.story;}if(s.look.id!=='yo'){const k=RECETAS[s.look.id]?s.look.id:HOMB(s.look.id)?'mateo':'sara';s.look={id:'yo',r:JSON.parse(JSON.stringify(RECETAS[k])),n:s.look.n,esc:1};}return s;}
export function lee(){try{return sana(JSON.parse(localStorage.getItem(LL)));}catch(e){return null;}}
export function borra(){localStorage.removeItem(LL);}
export const hora=m=>{m=((m??S.min)%1440+1440)%1440;const h=m/60|0;return(h%12||12)+':'+String(m%60|0).padStart(2,'0')+(h<12?' a. m.':' p. m.');};
const OL='claqueta2_opc';export function leeOpc(){try{Object.assign(opc,JSON.parse(localStorage.getItem(OL)||'{}'));}catch(e){}}export function guardaOpc(){try{localStorage.setItem(OL,JSON.stringify(opc));}catch(e){}}
