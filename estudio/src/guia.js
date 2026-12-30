// Guía en pantalla: marco sobre lo que hay que grabar, dónde pararse, hacia dónde girar y cuánto falta para llegar.
import {THREE,$,h,clamp,V3} from './base.js';
import {P,cam} from './jugador.js';
import {CAM} from './camara.js';
import {H} from './acciones.js';
import {D} from './mapa.js';
import {tr} from './idioma.js';
import * as MU from './mundo.js';
import * as SE from './secundarias.js';
import * as UI from './ui.js';
let z,mc,et,fl,ds,dt2,aro=null,t=0;const v=V3(),a=V3(),b=V3();
export const metros=d=>d<1000?Math.max(1,Math.round(d))+' m':(d/1000).toFixed(1)+' km';
function hazla(){z=h('div',{id:'guia'});mc=h('div',{class:'mc'},h('i'),h('i'),h('i'),h('i'));et=h('div',{class:'et'});fl=h('div',{class:'fl'});ds=h('div',{class:'et ds'});dt2=h('div',{class:'fl r'});z.append(mc,et,fl,ds,dt2);$('#hud').prepend(z);
  const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0xffc83a,transparent:true,opacity:.9,depthWrite:false,toneMapped:false}),r=new THREE.Mesh(new THREE.RingGeometry(.34,.42,40),m);r.rotation.x=-Math.PI/2;r.position.y=.035;const f=new THREE.Mesh(new THREE.ConeGeometry(.09,.18,4),m);f.rotation.x=Math.PI;g.add(r,f);g.userData.f=f;aro=g;aro.visible=false;MU.escena.add(aro);}
// pasa un punto del mundo a la pantalla; atras=true si queda detrás de la cámara
function pant(p){v.copy(p).applyMatrix4(cam.matrixWorldInverse);const atras=v.z>-.05;v.applyMatrix4(cam.projectionMatrix);let x=(v.x*.5+.5)*innerWidth,y=(-v.y*.5+.5)*innerHeight;if(atras){x=innerWidth-x;y=innerHeight*2;}return{x,y,atras};}
const pon=(e,x,y,r=0)=>{e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)${r?' rotate('+r+'deg)':''}`;};
function borde(q,e,f,tx){const iz0=q.x<innerWidth*.3,W=innerWidth,Hh=innerHeight,mx=46,x=clamp(q.x,mx,W-(document.body.classList.contains('tactil')?290:mx)),y=clamp(q.y,Hh*(iz0?.52:.45),Hh*.62),iz=q.x<W/2;f.style.display='block';pon(f,x,y,iz?180:0);e.textContent=tx;e.style.display='block';const w=e.offsetWidth;pon(e,clamp(x-w/2,8,W-w-8),y-42);}
const fuera=q=>q.atras||q.x<30||q.x>innerWidth-30;
export function tickGuia(J,dt){if(!z)hazla();t+=dt||.016;const on=J.jugando&&!J.cine&&!J.pausa&&!UI.hayVent();mc.style.display=et.style.display=fl.style.display=ds.style.display=dt2.style.display='none';if(!on||!P.per){aro.visible=false;z.style.display='none';return;}z.style.display='';
  const M=H.marca||SE.guiaSec();
  if(M&&M.su&&!CAM.dron){const s=M.su,p=s.p,al=s.alto||1.7,r=Math.min(3.4,s.an||s.r||al*.4),d=Math.hypot(p.x-P.x,p.z-P.z);a.set(p.x,p.y+al*.5,p.z);const c=pant(a);
    if(M.pie){const e=Math.hypot(M.pie.x-P.x,M.pie.z-P.z);aro.visible=e>.7&&!CAM.visor;aro.position.set(M.pie.x,M.pie.y,M.pie.z);aro.userData.f.position.y=.42+Math.sin(t*3.2)*.06;aro.userData.f.rotation.y=t*1.4;}else aro.visible=false;
    if(!CAM.rec){if(fuera(c)){borde(c,et,fl,tr('Gira hacia')+' '+tr(M.n)+' · '+metros(d));}
      else{const sa=pant(b.set(p.x,p.y+al,p.z)),sb=pant(b.set(p.x,p.y,p.z));const hh=Math.abs(sb.y-sa.y);b.set(1,0,0).applyQuaternion(cam.quaternion).multiplyScalar(r).add(a);const an=Math.max(26,Math.abs(pant(b).x-c.x)*2+10),x=clamp(c.x-an/2,6,innerWidth-26),y=clamp(Math.min(sa.y,sb.y)-6,6,innerHeight-26),w=Math.min(an,innerWidth-x-6),k=Math.min(Math.max(26,hh+12),innerHeight-y-6);mc.style.display='block';mc.style.width=w+'px';mc.style.height=k+'px';pon(mc,x,y);
        if(!CAM.visor){et.textContent=tr(M.n)+' · '+metros(d);et.style.display='block';const q=et.offsetWidth;pon(et,clamp(c.x-q/2,8,innerWidth-q-8),Math.max(8,y-36));}}}}
  else aro.visible=false;
  const T=D.dest;if(T&&!M&&!CAM.visor&&!CAM.dron){const d=Math.hypot(T.x-P.x,T.z-P.z);if(d>(T.cerca?1.6:P.dentro?25:7)){a.set(T.x,(T.y??MU.suelo(T.x,T.z,P.y+3))+(T.cerca?1.9:2.6),T.z);const c=pant(a),tx=tr(T.n||'Destino')+' · '+metros(d);if(fuera(c))borde(c,ds,dt2,tx);else{dt2.style.display='block';const y=clamp(c.y,c.x<350?250:c.x>innerWidth-220?235:90,innerHeight*.72);pon(dt2,c.x,y,90);ds.textContent=tx;ds.style.display='block';const w=ds.offsetWidth;pon(ds,clamp(c.x-w/2,8,innerWidth-w-8),y-36);}}}}
