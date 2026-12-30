// Perros, gatos, aves y caballos: en la calle, en los parques y para los encargos.
import {THREE,rnd,ri,pick,clamp,angD,V3} from './base.js';
import {GLTFLoader} from 'three/addons/GLTFLoader.js';
import * as MU from './mundo.js';
import {suelo,libre,enCalle,LUGARES,sitio} from './mundo.js';
import {P} from './jugador.js';
import {C} from './cielo.js';
const LD=new GLTFLoader(),R=new URL('../rec/animales/',import.meta.url).href,PL={};
const pide=n=>PL[n]||(PL[n]=LD.loadAsync(R+n+'.glb').then(g=>{const b=new THREE.Box3().setFromObject(g.scene);g.alto=b.max.y-b.min.y;g.min=b.min.y;g.largo=Math.max(b.max.z-b.min.z,b.max.x-b.min.x);return g;}));
function clona(s){const a=new Map(),c=s.clone(),r=(x,y)=>{a.set(x,y);x.children.forEach((q,i)=>r(q,y.children[i]));};r(s,c);s.traverse(o=>{if(o.isSkinnedMesh){const m=a.get(o);m.skeleton=o.skeleton.clone();m.skeleton.bones=o.skeleton.bones.map(b=>a.get(b));m.bind(m.skeleton,o.bindMatrix);}});return c;}
const ALT={perro:.62,gato:.32,ave:.20,gaviota:.34,caballo:1.75};
export class Animal{constructor(n,g){this.n=n;this.g=new THREE.Group();const c=clona(g.scene),e=ALT[n]/g.alto;c.scale.setScalar(e);c.position.y=-g.min*e;c.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;}});this.g.add(c);this.mx=new THREE.AnimationMixer(c);this.ac={};g.animations.forEach(a=>this.ac[a.name]=this.mx.clipAction(a));this.t=rnd(1,4);this.v=0;this.pon(Object.keys(this.ac)[0]==='eating'?'eating':'idle');MU.escena.add(this.g);}
  get x(){return this.g.position.x;}get z(){return this.g.position.z;}
  pon(k,vel=1){if(!this.ac[k])k=Object.keys(this.ac)[0];if(this.cl===k){this.ac[k].timeScale=vel;return;}const a=this.ac[k];a.reset().setEffectiveWeight(1).fadeIn(.25).play();a.timeScale=vel;a.time=Math.random();if(this.cl)this.ac[this.cl].fadeOut(.25);this.cl=k;}
  va(x,z,v,dt){const g=this.g,dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);if(d<.05)return d;const m=Math.min(d,v*dt),n={x:g.position.x+dx/d*m,z:g.position.z+dz/d*m};MU.resuelve(n,.2,g.position.y,.5,.4);g.position.x=n.x;g.position.z=n.z;g.position.y+=(suelo(n.x,n.z,g.position.y+.5)-g.position.y)*Math.min(1,dt*10);g.rotation.y+=angD(Math.atan2(dx,dz),g.rotation.y)*Math.min(1,dt*7);return d;}
  tick(dt){this.mx.update(dt);}quita(){MU.escena.remove(this.g);this.g.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose();});this.mx.stopAllAction();}}
export const animal=async n=>new Animal(n,await pide(n));
// sigue al jugador
export function sigue(a,dt){const d=Math.hypot(P.x-a.x,P.z-a.z);if(d>30){a.g.position.set(P.x+Math.sin(P.yaw)*3,P.y,P.z+Math.cos(P.yaw)*3);}if(d>1.9){const v=d>5?5.5:2.4;a.pon(v>3?'run':'trot',1);a.va(P.x,P.z,v,dt);}else a.pon(a.q>4?'sit':'idle');a.q=d>1.9?0:(a.q||0)+dt;a.tick(dt);}
// ---------- vida suelta alrededor
const V=[];let tV=2,pi=0;const N={perro:2,gato:1,ave:6,gaviota:4,caballo:3};
export function tickAnimales(dt,cam){tV-=dt;if(tV<0&&!pi){tV=1.1;const cu={};V.forEach(a=>cu[a.n]=(cu[a.n]||0)+1);const L=LUGARES.filter(l=>Math.hypot(l.x-P.x,l.z-P.z)<75),op=[];if(P.z>MU.Z1-110)op.push(['gaviota',P.x+rnd(-40,40),MU.Z1+rnd(14,50)]);L.forEach(l=>{const q=l.W(rnd(-9,9),rnd(-2,8));if(/plaza|parque|iglesia|mercado|lago|refugio/.test(l.tipo))op.push(['ave',...q]);if(/casa|pulperia|granero/.test(l.tipo))op.push([Math.random()<.5?'perro':'gato',...q]);if(l.tipo==='establo'){const e=l.W(rnd(-9,9),rnd(-1.5,2));op.push(['caballo',...e]);}});const q=sitio.parque;if(Math.hypot(q.x-P.x,q.z-P.z)<80){const w=q.W(rnd(-20,20),rnd(-58,-6));op.push(['ave',...w],['perro',...w]);}
    const o=op.length&&pick(op);if(o&&(cu[o[0]]||0)<N[o[0]]&&(o[0]!=='ave'||C.noche<.5)){const[n,x,z]=o,d=Math.hypot(x-cam.position.x,z-cam.position.z);const y=suelo(x,z,P.y+4);if(d>14&&!enCalle(x,z)&&libre(x,z,.4,y)&&y<suelo(x,z,1)+1.2){pi=1;animal(n).then(a=>{a.g.position.set(x,y,z);a.g.rotation.y=rnd(6.28);a.h={x,z};V.push(a);pi=0;}).catch(()=>pi=0);}}}
  for(let i=V.length-1;i>=0;i--){const a=V[i],d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);if(d>105||a.fuera){a.quita();V.splice(i,1);continue;}a.g.visible=d<90;const dj=Math.hypot(a.x-P.x,a.z-P.z);
    if(a.vuela){a.vuela+=dt;const g=a.g.position;g.x+=a.vx*dt;g.z+=a.vz*dt;g.y+=(a.vuela<3?2.6:.4)*dt;a.g.rotation.y=Math.atan2(a.vx,a.vz);if(a.vuela>8)a.fuera=1;a.tick(dt);continue;}
    if((a.n==='ave'||a.n==='gaviota')&&dj<(P.carro?9:P.corre?5.5:2.6)){a.vuela=.01;const k=rnd(4,6),r=Math.atan2(a.x-P.x,a.z-P.z)+rnd(-.5,.5);a.vx=Math.sin(r)*k;a.vz=Math.cos(r)*k;a.pon('flap',1.6);continue;}
    a.t-=dt;if(a.t<0){a.t=rnd(2,7);if(a.des){a.des=null;a.pon(pick(a.n==='perro'?['sit','idle','idle']:a.n==='gato'?['sit','sleep','idle']:a.n==='caballo'?['eating','idle','eating']:['idle']));}else a.des=[a.h.x+rnd(-4,4),a.h.z+rnd(-4,4)];}
    if(a.des){const pa=a.n==='ave'?.35:a.n==='caballo'?1:.8;a.pon(a.n==='gaviota'?'idle':'walk',1.2);if(a.n!=='gaviota'&&a.va(a.des[0],a.des[1],pa,dt)<.2)a.t=0;}if(d<60)a.tick(dt);}}
