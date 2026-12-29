// Vida de barrio: gente que conversa, llama por teléfono, hace ejercicio o toca guitarra en plazas, parques y playas.
import {THREE,MOVIL,opc,rnd,pick,azar,ev} from './base.js';
import * as MU from './mundo.js';
import {S} from './estado.js';
import {C} from './cielo.js';
import {jug,actores,peat} from './calle.js';
import {personaYa,plantilla} from './gente.js';
import {daGuitarra} from './agarre.js';
import {rasgueo} from './audio.js';
import * as TR from './trabajos.js';
const TI={plaza:3,parque:4,playa:2,mercado:2,mirador:1,facultad:3,biblioteca:1,muelle:1,lago:2,noria:2,iglesia:1,estadio:1},ID=['sara','mateo','samuel','mei','kenji','carmen','luis','diego','jorge','rosa','camila','valeria','andres','nia','lucia','kevin'];
const G=new Map();let t=0;
const ROPA=['#ffffff','#e8d8c8','#c8d4e0','#d8c8d0','#d0dcc8','#b8b8c0','#f0d8b0','#a8c0b8'];
// escenas: cada quien con su lugar (x,z), hacia dónde mira y qué hace
const ES={charla:R=>{const n=R.s(.45)?3:2,L=[];for(let i=0;i<n;i++){const a=i/n*6.283+.4,r=n===3?.72:.6;L.push({x:Math.sin(a)*r,z:Math.cos(a)*r,r:a+Math.PI,cl:i?'escucha':'habla',ch:1});}return L;},
 llama:()=>[{x:0,z:0,r:0,cl:'telefono',pasea:1}],texto:()=>[{x:0,z:0,r:0,cl:'textea'}],
 musico:R=>[{x:0,z:0,r:0,cl:'guitarra',gui:1},{x:-.75,z:1.9,r:Math.PI-.3,cl:'escucha',pub:1},{x:.6,z:2.2,r:Math.PI+.25,cl:R.s(.5)?'baila2':'brazos',pub:1}],
 ejer:R=>[{x:0,z:0,r:0,cl:'ejercita'},...(R.s(.5)?[{x:1.5,z:.3,r:-.2,cl:'flexion',piso:1}]:[])],
 foto:()=>[{x:0,z:0,r:0,cl:'textea',foto:1},{x:.1,z:1.9,r:Math.PI,cl:'saluda',al:'parado3'}]};
function libre(x,z,y,r=.55){const p={x,z};MU.resuelve(p,r,y,1.7,.3);return Math.hypot(p.x-x,p.z-z)<.02&&!MU.adentro(x,z,y+1)&&!MU.enCalle(x,z);}
function arma(l){const R=azar(Math.abs(Math.round(l.x*7+l.z*13))+S.dia*31),N=Math.max(1,Math.round((TI[l.tipo]||0)*(MOVIL?.5:opc.cal>0?1:.6))),us=new Set(peat.map(p=>p.p.id)),g={l,p:[],ob:[]};
 const tipos=['charla','texto','llama','charla','foto'];if(/plaza|noria|muelle|playa/.test(l.tipo))tipos.unshift('musico');if(/parque|playa|lago|estadio/.test(l.tipo))tipos.push('ejer');const mk=[l.mk,...(l.subs||[]).map(s=>[s.x,s.z])];
 for(let k=0;k<N;k++){const e=k===0&&tipos[0]==='musico'&&C.lluvia<.2?'musico':R.p(tipos.filter(q=>q!=='musico')),L=ES[e](R);let ok=null;for(let q=0;q<26&&!ok;q++){const a=R.r(0,6.283),d=R.r(4.5,13),x=l.mk[0]+(l.x-l.mk[0])*.35+Math.cos(a)*d,z=l.mk[1]+(l.z-l.mk[1])*.35+Math.sin(a)*d,y=MU.suelo(x,z,(l.y||0)+1.2);if(mk.some(m=>m&&Math.hypot(m[0]-x,m[1]-z)<3)||g.p.some(p=>Math.hypot(p.x-x,p.z-z)<4))continue;const r=R.r(0,6.283),s=Math.sin(r),c=Math.cos(r);const P=L.map(o=>({...o,X:x+o.x*c+o.z*s,Z:z-o.x*s+o.z*c,Y:0,r:o.r+r}));if(P.every(o=>{o.Y=MU.suelo(o.X,o.Z,y+.6);return Math.abs(o.Y-y)<.35&&libre(o.X,o.Z,o.Y);}))ok={x,z,P};}
  if(!ok)continue;for(const o of ok.P){const id=ID.filter(q=>!us.has(q))[R.i(0,Math.max(0,ID.filter(q=>!us.has(q)).length-1))];if(!id)break;us.add(id);g.p.push({...o,x:ok.x,z:ok.z,id,per:null,t:R.r(1,6)});}}
 return g;}
function pone(o){const p=personaYa(o.id,{esc:rnd(.97,1.04)});if(!p){plantilla(o.id);return;}p.mat.userData.u.uRopa.value.set(pick(ROPA));p.g.position.set(o.X,o.Y,o.Z);p.g.rotation.y=o.r;p.pon(o.cl,{fade:0});if(o.cl!=='textea'&&o.cl!=='telefono')p.gesto({sonrisa:.45});MU.escena.add(p.g);o.per=p;if(o.gui)o.obj=daGuitarra(p);}
const quita=g=>g.p.forEach(o=>{if(o.per){o.obj&&o.per.g.remove(o.obj);o.per.quita();o.per=null;}});
export const cerca=()=>[...G.values()].flatMap(g=>g.p.filter(o=>o.per).map(o=>({x:o.X,z:o.Z})));
export function tickVida(dt,cam){t-=dt;if(t<=0){t=.5;const rs=TR.RS&&!TR.RS.fin?TR.RS.L0||TR.RS.L:null,mala=C.lluvia>.35||S.min>1380||S.min<330;
   for(const[k,g]of G){const d=Math.hypot(g.l.x-jug.x,g.l.z-jug.z);if(d>78||g.l===rs||mala||g.dia!==S.dia||window.J.cine){quita(g);G.delete(k);}}
   if(!mala&&!window.J.cine&&opc.cal>=0)for(const l of MU.LUGARES){if(!TI[l.tipo]||G.has(l.id)||l===rs||G.size>2)continue;const d=Math.hypot(l.x-jug.x,l.z-jug.z);if(d<62){const g=arma(l);g.dia=S.dia;G.set(l.id,g);}}
   for(const g of G.values()){const o=g.p.find(o=>!o.per&&Math.hypot(o.X-jug.x,o.Z-jug.z)>(g.vio?5:0));if(o)pone(o);}}
 for(const g of G.values()){for(const o of g.p){const p=o.per;if(!p)continue;const d=Math.hypot(o.X-jug.x,o.Z-jug.z);o.t-=dt;
   if(o.ch&&o.t<0){const L=g.p.filter(q=>q.x===o.x&&q.z===o.z&&q.per),h=pick(L);L.forEach(q=>{q.t=rnd(2.6,6);const ha=q===h;q.per.pon(ha?'habla':Math.random()<.3?'parado3':'escucha',{fade:.45});if(ha)q.per.dice(q.t);q.oye=h;if(!ha&&Math.random()<.3)q.per.arriba(pick(['si','no']),{loop:false,k:.7});});}
   else if(o.foto&&o.t<0)o.t=9;else if(o.al&&o.t<0){o.t=rnd(3,6);p.pon(p.cl===o.cl?o.al:o.cl,{fade:.5});}else if(o.pub&&o.t<0){o.t=rnd(5,10);if(o.cl!=='baila2')p.pon(pick(['escucha','aplaude','brazos']),{fade:.5});}
   if(o.gui&&d<22&&opc.vol>0){o.ra=(o.ra||0)-dt;if(o.ra<0){o.co=((o.co||0)+1)%16;o.ra=.436;if(![2,6,11].includes(o.co))rasgueo([0,1,2,3][o.co/4|0],Math.pow(1-d/22,1.6)*(o.co%4?.55:.9),o.co%2);}}
   p.look=o.ch&&o.oye&&o.oye.per&&o.oye!==o?o.oye.per.cabeza(o.ojo||(o.ojo=new THREE.Vector3())):d<2.6&&!o.gui?jug.ojo:o.pub?null:null;p.tick(dt,cam);}}}
ev.on('dia',()=>{for(const g of G.values())quita(g);G.clear();});
