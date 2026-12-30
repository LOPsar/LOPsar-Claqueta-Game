// Personas: malla realista en tres niveles de detalle, animaciones capturadas y gestos de la cara.
import * as THREE from 'three';
import {liviana,MOVIL,REC} from './base.js';
import {GLTFLoader} from 'three/addons/GLTFLoader.js';
const R=new URL('../rec/',import.meta.url).href,LD=new GLTFLoader();
export const HUE=['root','spine','chest','neck','head','shL','elL','wrL','hipL','knL','anL','shR','elR','wrR','hipR','knR','anR'];
const ARR=new Set([1,2,3,4,5,6,7,11,12,13]);           // huesos de la mitad de arriba
export const TODOS=['aurelio','lola','vega','chepe','flaco','tito','lucia','andres','valeria','kevin','rosa','diego','camila','jorge','novia','sara','mateo','nia','samuel','mei','kenji','carmen','luis'];
export const HOMBRES=['aurelio','vega','chepe','flaco','tito','andres','kevin','diego','jorge','mateo','samuel','kenji','luis'];
// el personaje propio, armado con el creador: se llama 'yo'
export const YO={r:null,k:'',pide:()=>null};export const esHombre=id=>id==='yo'?!!(YO.r||YO.pide())&&(YO.r||YO.pide()).g==='m':HOMBRES.includes(id);
export async function hazYo(r){const k=JSON.stringify(r);if(T.yo&&T.yo.ok&&YO.k===k)return T.yo;const{arma3d}=await import('./creador.js'),a=await arma3d(JSON.parse(k));const viejo=HI.get('yo'),t={},p=[];a.scene.updateMatrixWorld(true);t.hue=a.huesos;t.pos=t.hue.map(q=>q.position.clone());const v=new THREE.BufferGeometry();for(const[n,s]of[['position',3],['normal',3],['uv',2],['skinWeight',4]])v.setAttribute(n,new THREE.BufferAttribute(new Float32Array(3*s),s));v.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint16Array(12),4));t.g1=t.g2=v;t.i1=t.i2=t.hue.map(q=>q.matrixWorld.clone().invert());t.map=null;t.mat={map:null};t.cad=t.pos[0].y;t.alto=a.alto;t.propio=true;
  a.scene.traverse(o=>{if(!o.isSkinnedMesh)return;const m=o.material;m.envMapIntensity=.85;if(m.name==='piel')piel(m);if(m.name==='cejas'||m.name==='pestanas'){m.depthWrite=false;m.polygonOffset=true;m.polygonOffsetFactor=-2;}if(m.name==='ojos')m.envMapIntensity=1.4;if(m.name==='piel')punos(o);p.push({n:m.name,geo:o.geometry,mat:m,inv:o.skeleton.boneInverses,dic:o.morphTargetDictionary,ej:{ejL:o.userData.ejL,ejR:o.userData.ejR}});});
  t.ok=t;T.yo=t;YO.r=r;YO.k=k;HI.set('yo',{uso:1e15,ok:p,usan:1});if(viejo&&viejo.ok)setTimeout(()=>viejo.ok.forEach(q=>{q.geo.dispose();q.mat.dispose();}),4000);return t;}
export let CLIPS={};let AB=null;const T={};              // plantillas
const pedir=(u,t)=>fetch(u).then(r=>{if(!r.ok)throw Error(u+' '+r.status);return r[t]();});
export async function cargaAnims(){[CLIPS,AB]=await Promise.all([pedir(R+'anims.json','json'),pedir(R+'anims.bin','arrayBuffer').then(b=>new Int16Array(b))]);}
const TINTE=`
#ifdef USE_MAP
{ vec2 q=vMapUv; if(q.x>.5&&q.y<.5||q.x>.75&&q.y>.75) diffuseColor.rgb*=uRopa; else if(q.x<.5&&q.y>.5) diffuseColor.rgb*=uPelo; }
#endif`;
function matAtlas(m){const n=new THREE.MeshStandardMaterial({map:m.map,roughness:.78,metalness:0,alphaTest:.4,side:THREE.DoubleSide,envMapIntensity:.8});n.userData.u={uRopa:{value:new THREE.Color(1,1,1)},uPelo:{value:new THREE.Color(1,1,1)}};
  n.onBeforeCompile=s=>{Object.assign(s.uniforms,n.userData.u);s.fragmentShader='uniform vec3 uRopa,uPelo;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+TINTE);};n.customProgramCacheKey=()=>'atlas';return n;}
export async function plantilla(id){if(id==='yo'){if(T.yo&&T.yo.ok)return T.yo;return hazYo(YO.pide());}
  if(T[id])return T[id].ok||T[id].pr;const t=T[id]={};
  return t.pr=LD.loadAsync(REC('gente/')+id+'.glb').then(g=>{g.scene.updateMatrixWorld(true);const L={};g.scene.traverse(o=>{if(o.isSkinnedMesh)L[o.name]=o;});const a=L.L1,b=L.L2;
    t.hue=HUE.map(n=>a.skeleton.bones.find(q=>q.name===n));t.pos=t.hue.map(q=>q.position.clone());t.g1=a.geometry;t.g2=b.geometry;t.i1=HUE.map(n=>a.skeleton.boneInverses[a.skeleton.bones.findIndex(q=>q.name===n)]);t.i2=HUE.map(n=>b.skeleton.boneInverses[b.skeleton.bones.findIndex(q=>q.name===n)]);
    if(a.skeleton.bones.some((q,i)=>q.name!==HUE[i]))throw Error('orden de huesos '+id);
    t.map=a.material.map;liviana(a.material);t.map.anisotropy=4;t.mat=a.material;t.cad=t.pos[0].y;t.alto=1.7;t.g1.computeBoundingBox();const bb=t.g1.boundingBox.clone().applyMatrix4(t.i1[0]);t.alto=bb.max.y-bb.min.y;t.ok=t;return t;});
}
const HI=new Map();                                      // mallas de primer plano, se cargan solo cuando hacen falta
const NADA={ok:null};export function plantillaHi(id,fija){
  let h=HI.get(id);const n=performance.now();if(h){h.uso=n;return h;}
  // con el cupo lleno, solo entra alguien nuevo si otra persona lleva rato sin verse
  if(HI.size>=(MOVIL?[1,2,3]:[5,7,10])[Persona.cal]){let v=null;for(const[k,x]of HI)if(x.ok&&!x.usan&&n-x.uso>2500&&(!v||x.uso<HI.get(v).uso))v=k;if(v){HI.get(v).ok.forEach(q=>{q.geo.dispose();for(const z in q.mat)q.mat[z]&&q.mat[z].isTexture&&q.mat[z].dispose();q.mat.dispose();});HI.delete(v);}else if(!fija)return NADA;}
  h={uso:performance.now(),ok:null};HI.set(id,h);
  h.pr=LD.loadAsync(REC('gente/')+id+'_h.glb').then(g=>{g.scene.updateMatrixWorld(true);const p=[];g.scene.traverse(o=>{if(o.isSkinnedMesh){const m=liviana(o.material);m.envMapIntensity=.85;if(m.map)m.map.anisotropy=8;
      if(m.name==='piel'){m.roughness=.52;piel(m);}if(m.name==='cejas'||m.name==='pestanas'){m.depthWrite=false;m.polygonOffset=true;m.polygonOffsetFactor=-2;}if(m.name==='ojos'){m.roughness=.08;m.envMapIntensity=1.4;m.transparent=true;}
      if(m.name==='pelo'){m.alphaToCoverage=false;m.alphaTest=.38;m.roughness=.62;}
      if(m.name==='piel')punos(o);p.push({n:m.name,geo:o.geometry,mat:m,inv:HUE.map(n=>o.skeleton.boneInverses[o.skeleton.bones.findIndex(q=>q.name===n)]),dic:o.morphTargetDictionary,ej:{ejL:o.userData.ejL,ejR:o.userData.ejR}});}});h.ok=p;return p;}).catch(e=>{console.warn(e);HI.delete(id);});
  return h;
}
// manos que se cierran: se curvan los dedos alrededor de un cilindro y queda como una expresión más
function punos(o){const g=o.geometry,P=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight,B=o.skeleton.bones,v=new THREE.Vector3(),q=new THREE.Vector3();if(!g.morphAttributes.position||!g.morphTargetsRelative)return;o.morphTargetDictionary=o.morphTargetDictionary||{};
  for(const l of['L','R']){const k=B.findIndex(b=>b.name==='wr'+l);if(k<0)continue;const inv=o.skeleton.boneInverses[k],m=inv.clone().invert(),w0=new THREE.Vector3().setFromMatrixPosition(m),S=[],c=new THREE.Vector3();for(let i=0;i<P.count;i++){let w=0;for(let j=0;j<4;j++)if(I.getComponent(i,j)===k)w+=W.getComponent(i,j);if(w>.5){v.fromBufferAttribute(P,i).sub(w0);S.push([i,v.clone(),w]);c.add(v);}}if(S.length<30)continue;const ax=c.normalize().clone();let L=0;S.forEach(s=>L=Math.max(L,s[1].dot(ax)));
    // palma: eje más delgado de la mano, hacia el cuerpo
    const sd=new THREE.Vector3(0,0,1).addScaledVector(ax,-ax.z).normalize(),nm=new THREE.Vector3().crossVectors(ax,sd).normalize();if(nm.x*w0.x>0)nm.negate();{const n3=new THREE.Matrix3().setFromMatrix4(inv);o.userData['ej'+l]=[ax.clone().applyMatrix3(n3).normalize(),nm.clone().applyMatrix3(n3).normalize()];}const k0=L*.47,R0=L*.17,D=new Float32Array(P.count*3);
    for(const[i,p,w]of S){const a=p.dot(ax),n=p.dot(nm),s=p.dot(sd);let da=0,dn=0;const pul=s>L*.27&&a<L*.75;if(pul){const t=Math.min(1,Math.max(0,(s-L*.24)/(L*.25)));dn=t*L*.17;q.set(0,0,0).addScaledVector(sd,-t*L*.10).addScaledVector(nm,dn);}else{if(a<=k0)continue;const f=(a-k0)/R0,r=R0-n;const an=k0+r*Math.sin(f),nn=R0-r*Math.cos(f);da=an-a;dn=nn-n;q.set(0,0,0).addScaledVector(ax,da).addScaledVector(nm,dn);}D[i*3]=q.x*w;D[i*3+1]=q.y*w;D[i*3+2]=q.z*w;}
    const M=g.morphAttributes.position;o.morphTargetDictionary['pu'+l]=M.length;M.push(new THREE.BufferAttribute(D,3));if(g.morphAttributes.normal){const z=g.morphAttributes.normal[0];g.morphAttributes.normal.push(new THREE.BufferAttribute(new Float32Array(P.count*3),3));}}}
// la luz se cuela un poco por la piel: sombras más cálidas y borde suave
function piel(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
  reflectedLight.indirectDiffuse*=vec3(1.07,.985,.95); float fz=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.16,.05,.03)*fz;`);};m.customProgramCacheKey=()=>'piel';}
const qa=new THREE.Quaternion(),qb=new THREE.Quaternion(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),m4=new THREE.Matrix4(),eu=new THREE.Euler();
function muestra(nom,t,out,loop){const c=CLIPS[nom];if(!c)return 0;const[o,F,D]=c;let f=loop?((t%D+D)%D)/D*(F-1):Math.min(t/D,1)*(F-1);const i=Math.min(F-2,f|0),k=f-i,a=o+i*71,b=a+71;for(let j=0;j<71;j++)out[j]=(AB[a+j]*(1-k)+AB[b+j]*k)/32767;return D;}
const buf=new Float32Array(71),rel=new Float32Array(71),frs=new THREE.Frustum(),esf=new THREE.Sphere();
let N=0;
let CEL=null;const QUI={parado:['parado3','quieto2','parado2'],parado2:['parado','quieto2'],parado3:['parado','quieto'],quieto:['quieto2','parado3'],quieto2:['quieto','parado'],escucha:['parado3','quieto2']};
export class Persona{
  constructor(t,id,o={}){this.id=id;this.t=t;this.n=N++;const g=this.g=new THREE.Group();g.name='persona_'+id;this.b=t.hue.map((b,i)=>{const q=new THREE.Bone();q.name=HUE[i];q.position.copy(t.pos[i]);return q;});
    const PA=[-1,0,1,2,3,2,5,6,0,8,9,2,11,12,0,14,15];PA.forEach((p,i)=>(p<0?g:this.b[p]).add(this.b[i]));this.h=Object.fromEntries(HUE.map((n,i)=>[n,this.b[i]]));
    this.mat=matAtlas(t.mat);if(o.ropa!=null)this.mat.userData.u.uRopa.value.set(o.ropa);if(o.pelo!=null)this.mat.userData.u.uPelo.value.set(o.pelo);this.opc=o;
    const mk=(geo,inv)=>{const m=new THREE.SkinnedMesh(geo,this.mat);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;m.bind(new THREE.Skeleton(this.b,inv),new THREE.Matrix4());g.add(m);return m;};
    this.L1=mk(t.g1,t.i1);this.L2=mk(t.g2,t.i2);this.L1.visible=false;this.hi=null;this.esc=o.esc||1;g.scale.setScalar(this.esc);this.alto=t.alto*this.esc;
    this.pose=new Float32Array(71);this.pre=null;this.cl='quieto';this.tc=Math.random()*3;this.vel=1;this.loop=true;this.fd=0;this.ft=0;this.up=null;this.look=null;this.ly=0;this.lp=0;this.ges={puL:.22,puR:.22,boca:0,parpadeo:0,sonrisa:.12,sorpresa:0,enojo:0,o:0};this.gt={puL:.22,puR:.22,sonrisa:.12,sorpresa:0,enojo:0};this.prx=2+Math.random()*3;this.hab=0;this.acu=0;this.det=0;this.post=null;muestra(this.cl,this.tc,this.pose,true);this.aplica();}
  get p(){return this.g.position;}
  pon(cl,o={}){if(this.cl===cl&&this.loop&&!o.de0)return this.vel=o.vel??this.vel,this;this.cv=null;this.tv=5+Math.random()*9;if(!CLIPS[cl]){console.warn('clip',cl);return this;}this.pre=this.pose.slice();this.fd=this.ft=o.fade??.28;this.cl=cl;this.tc=o.t??(o.loop===false?0:Math.random()*CLIPS[cl][2]);this.vel=o.vel??1;this.loop=o.loop!==false;this.fin=o.fin||null;return this;}
  una(cl,o={}){return this.pon(cl,{...o,loop:false,de0:true});}          // una sola vez y avisa al terminar
  arriba(cl,o={}){if(!cl){if(this.up)this.up.sale=.3;return this;}if(this.up&&this.up.cl===cl&&!this.up.sale)return this;this.up={cl,t:o.t??0,w:0,loop:o.loop!==false,vel:o.vel??1,fin:o.fin,k:o.k??1};return this;}
  mira(v){this.look=v;return this;}
  dice(seg){this.hab=seg;return this;}
  gesto(g){Object.assign(this.gt,{sonrisa:.1,sorpresa:0,enojo:0},g);return this;}
  aplica(){const b=this.b,p=this.pose;for(let i=0;i<17;i++){const k=i*4;b[i].quaternion.set(p[k],p[k+1],p[k+2],p[k+3]).normalize();}const c=this.t.cad*2,o=this.t.pos[0];b[0].position.set(o.x+p[68]*c,o.y+p[69]*c,o.z+p[70]*c);}
  nivel(d,cam){if(this.t.propio){if(!this.hi){const h=HI.get('yo');if(h)this.montaHi(h);}this.L1.visible=this.L2.visible=false;return;}
    const q=Persona.cal,far=d>(q>1?17:q>0?12:8)*(cam?.zf||1),quiere=!far&&d<(q>1?6.5:q>0?4.6:3)*(cam?.zf||1)||this.fijaHi;
    if(quiere){const h=plantillaHi(this.id,this.fijaHi);if(h.ok&&!this.hi)this.montaHi(h);}else if(this.hi&&d>8*(cam?.zf||1))this.quitaHi();
    const usa=this.hi&&!far;this.L1.visible=!usa&&!far;this.L2.visible=!usa&&far;if(this.hi)this.hi.forEach(m=>m.visible=usa);}
  montaHi(h){h.usan=(h.usan||0)+1;this.hR=h;this.hi=h.ok.map(p=>{let mt=p.mat;const u=this.opc;if(p.n==='ropa'&&u.ropa!=null){mt=mt.clone();mt.userData={...mt.userData,copia:1};mt.color.set(u.ropa);}if(p.n==='pelo'&&u.pelo!=null){mt=mt.clone();mt.userData={...mt.userData,copia:1};mt.color.set(u.pelo);}
      const m=new THREE.SkinnedMesh(p.geo,mt);m.frustumCulled=false;m.castShadow=!/cejas|pestanas|ojos|dientes/.test(p.n);m.receiveShadow=true;if(p.dic){m.morphTargetDictionary=p.dic;m.morphTargetInfluences=Object.keys(p.dic).map(()=>0);}Object.assign(m.userData,p.ej||{});m.renderOrder=p.n==='ojos'?1:p.n==='cejas'||p.n==='pestanas'?2:0;m.bind(new THREE.Skeleton(this.b,p.inv),new THREE.Matrix4());this.g.add(m);return m;});}
  quitaHi(){this.hi.forEach(m=>{this.g.remove(m);m.skeleton&&m.skeleton.dispose();if(m.material.userData.copia)m.material.dispose();});this.hi=null;this.hR.usan--;this.hR=null;}
  tick(dt,cam){
    const g=this.g;if(cam){esf.center.copy(g.position);esf.center.y+=.9;esf.radius=1.4;const d=cam.position.distanceTo(esf.center);this.dc=d;const ve=cam.fr?cam.fr.intersectsSphere(esf):true;g.visible=(ve||d<6)&&d<(this.lejos||140);
      this.nivel(d,cam);this.acu+=dt;const cad=!g.visible?.25:d>60?.12:d>28?.05:0;if(this.acu<cad){return;}dt=this.acu;this.acu=0;}
    if(this!==Persona.jug&&(Persona.cab||1)!==(this._cb||1)){this._cb=Persona.cab||1;this.h.head.scale.setScalar(this._cb);}
    this.tc+=dt*this.vel;const cerca=(this.dc??99)<16&&g.visible;
    // quieto no es congelado: cada tanto cambia el peso, mira a otro lado y respira
    if(this.loop&&QUI[this.cl]&&!this.up&&!this.fijo){this.tv=(this.tv??4)-dt;if(this.tv<0){this.tv=6+Math.random()*10;if(this.fd<=0){this.pre=this.pose.slice();this.fd=this.ft=.95;const L=QUI[this.cl];this.cv=this.cv?null:L[Math.random()*L.length|0];this.tc=Math.random()*2;}}}
    const D=muestra(this.cv||this.cl,this.tc,this.pose,this.loop);if(this.cl==='camina'||this.cl==='camina3'||this.cl==='trota')this.brazos();
    if(this.fd>0){this.fd-=dt;let k=Math.max(0,this.fd/this.ft);k=k*k*(3-2*k);const a=this.pose,b=this.pre;for(let i=0;i<68;i+=4){const s=(a[i]*b[i]+a[i+1]*b[i+1]+a[i+2]*b[i+2]+a[i+3]*b[i+3])<0?-1:1;for(let j=0;j<4;j++)a[i+j]=a[i+j]*(1-k)+b[i+j]*k*s;}for(let i=68;i<71;i++)a[i]=a[i]*(1-k)+b[i]*k;}
    if(!this.loop&&this.tc>=D&&this.fin){const f=this.fin;this.fin=null;f(this);}
    const u=this.up;if(u){u.t+=dt*u.vel;const Du=muestra(u.cl,u.t,buf,u.loop);if(!u.loop&&u.t>Du-.25&&!u.sale){u.sale=.25;u.fin&&u.fin(this);}if(u.sale!=null&&u.sale!==undefined&&u.sale>0||u.sale===0){u.sale-=dt;u.w=Math.max(0,Math.min(u.w,u.sale/.25));if(u.sale<=0)this.up=null;}else u.w=Math.min(1,u.w+dt*4.5);
      const a=this.pose,k=u.w*u.k;for(const i of ARR){const q=i*4,s=(a[q]*buf[q]+a[q+1]*buf[q+1]+a[q+2]*buf[q+2]+a[q+3]*buf[q+3])<0?-1:1;for(let j=0;j<4;j++)a[q+j]=a[q+j]*(1-k)+buf[q+j]*k*s;}}
    this.aplica();
    if(cerca&&this.loop){const r=performance.now()/1000*(this.cl==='corre'||this.cl==='trota'?2.6:1.45)+this.n;this.giraMundo(1,0,Math.sin(r)*.011);this.giraMundo(2,0,-Math.sin(r+.4)*.014);}
    // mirada
    let ty=0,tp=0;if(!this.look&&cerca&&!this.sinOjo&&!this.post&&/^(parado|quieto|camina|escucha|sentado|brazos)/.test(this.cl)){this.tg0=(this.tg0??Math.random()*4)-dt;if(this.tg0<0){this.tg0=1.4+Math.random()*4.5;const q=Math.random();this.gy=q<.42?0:(Math.random()-.5)*1.5;this.gp=q<.42?0:(Math.random()-.4)*.28;}ty=this.gy||0;tp=this.gp||0;}if(this.look){const L=this.look.isVector3?this.look:this.look.position||this.look;v1.copy(L).sub(g.position);v1.y-=this.alto*.92-(/sentad|escribe|maneja/.test(this.cl)?.42:0);const yaw=Math.atan2(v1.x,v1.z)-g.rotation.y;ty=Math.atan2(Math.sin(yaw),Math.cos(yaw));tp=-Math.atan2(v1.y,Math.hypot(v1.x,v1.z));if(Math.abs(ty)>1.75){ty=0;tp=0;}ty=Math.max(-1.15,Math.min(1.15,ty));tp=Math.max(-.5,Math.min(.5,tp));}
    const k=Math.min(1,dt*5);this.ly+=(ty-this.ly)*k;this.lp+=(tp-this.lp)*k;
    if(Math.abs(this.ly)+Math.abs(this.lp)>.01){this.giraMundo(3,this.ly*.35,this.lp*.3);this.giraMundo(4,this.ly*.6,this.lp*.65);}
    if(this.post)this.post(this,dt);
    // el teléfono en la mano de quien escribe o llama
    {const q=/^(textea|telefono)$/.test(this.cl)&&this.hi&&this.hi[0].visible;if(q&&!this.tel){const m=this.hi.find(q=>q.userData.ejR);if(m){const[a,n]=m.userData.ejR,T=new THREE.Group();if(!CEL){CEL=new THREE.Mesh(new THREE.BoxGeometry(.072,.008,.148),new THREE.MeshStandardMaterial({color:0x111214,roughness:.35}));CEL.castShadow=true;const s=new THREE.Mesh(new THREE.PlaneGeometry(.064,.136).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0x0a0d12,emissive:0x8fb4d8,emissiveIntensity:.55,roughness:.15}));s.position.y=.0045;CEL.add(s);}T.add(CEL.clone());const x=new THREE.Vector3().crossVectors(n,a).normalize();T.matrix.makeBasis(x,n,new THREE.Vector3().crossVectors(x,n));T.matrix.setPosition(a.clone().multiplyScalar(.088).addScaledVector(n,.026));T.matrixAutoUpdate=false;T.scale.setScalar(1);this.h.wrR.add(T);this.tel=T;}}else if(this.tel&&!q){this.h.wrR.remove(this.tel);this.tel=null;}if(this.tel){this.gt.puR=.5;this.gPu=performance.now();}}
    // cara
    if(this.hi&&this.hi[0].visible){const e=this.ges;this.prx-=dt;if(this.prx<0)this.prx=2.2+Math.random()*3.6;e.parpadeo=this.prx<.16?Math.sin(this.prx/.16*Math.PI):0;if(performance.now()-(this.gPu||0)>200)this.gt.puL=this.gt.puR=.36;for(const n of['sonrisa','sorpresa','enojo','puL','puR'])e[n]+=(this.gt[n]-e[n])*Math.min(1,dt*6);
      let b=0,o=0;if(this.hab>0){this.hab-=dt;const t=performance.now()/1000+this.n;b=Math.max(0,.3+.4*Math.sin(t*17)*Math.sin(t*6.1)+.25*Math.sin(t*11.3));o=Math.max(0,Math.sin(t*7.7+1))*.35;}e.boca+=(b-e.boca)*Math.min(1,dt*18);e.o+=(o-e.o)*Math.min(1,dt*14);
      for(const m of this.hi)if(m.morphTargetDictionary)for(const n in e){const i=m.morphTargetDictionary[n];if(i!==undefined)m.morphTargetInfluences[i]=e[n];}}
    else if(this.hab>0)this.hab-=dt;
  }
  // al caminar, los brazos cuelgan sueltos y se mueven poco; al trotar se doblan más
  brazos(){muestra('parado',this.tc*.4,rel,true);const a=this.pose,tr=this.cl==='trota';for(const[i,k]of tr?[[1,.35],[2,.35],[5,.25],[7,.8],[11,.25],[13,.8]]:[[1,.55],[2,.55],[5,.58],[6,.72],[7,1],[11,.58],[12,.72],[13,1]]){const q=i*4,s=(a[q]*rel[q]+a[q+1]*rel[q+1]+a[q+2]*rel[q+2]+a[q+3]*rel[q+3])<0?-1:1;let n=0;for(let j=0;j<4;j++){a[q+j]=a[q+j]*(1-k)+rel[q+j]*k*s;n+=a[q+j]*a[q+j];}n=Math.sqrt(n)||1;for(let j=0;j<4;j++)a[q+j]/=n;}}
  giraMundo(i,y,x){const b=this.b[i];eu.set(x,y,0,'YXZ');qa.setFromEuler(eu);qb.identity();for(let p=b.parent;p&&p!==this.g;p=p.parent)qb.premultiply(p.quaternion);b.quaternion.premultiply(qa.premultiply(qb.clone().invert()).multiply(qb));}
  // lleva la mano (izq/der) a un punto del mundo, doblando el codo
  mano(l,pt,peso=1,codo=null,palma=.075){this.gt['pu'+l]=1;this.gPu=performance.now();this.miembro(this.h['sh'+l],this.h['el'+l],this.h['wr'+l],l,pt,peso,codo,palma);}
  pie(l,pt,rod){this.miembro(this.h['hip'+l],this.h['kn'+l],this.h['an'+l],l,pt,1,rod,0);}
  miembro(s,e,w,l,pt,peso,codo,palma){this.g.updateWorldMatrix(true,false);s.updateWorldMatrix(true,false);const S=s.getWorldPosition(new THREE.Vector3()),L1=e.position.length()*this.esc,L2=w.position.length()*this.esc,to=v2.copy(pt).sub(S);let d=Math.min(Math.max(.12,to.length()-palma*this.esc),(L1+L2)*.995);to.normalize();
    const lado=l==='L'?1:-1,q=this.g.getWorldQuaternion(new THREE.Quaternion());const pole=(codo||new THREE.Vector3(.45*lado,-1,-.25)).clone().applyQuaternion(q);pole.addScaledVector(to,-pole.dot(to)).normalize();const a=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)))),E=S.clone().addScaledVector(to,Math.cos(a)*L1).addScaledVector(pole,Math.sin(a)*L1),W=S.clone().addScaledVector(to,d);
    const apunta=(b,hijo,desde,hasta)=>{b.parent.updateWorldMatrix(true,false);const qp=b.parent.getWorldQuaternion(new THREE.Quaternion()),dir=hasta.clone().sub(desde).normalize().applyQuaternion(qp.invert()),act=hijo.position.clone().normalize().applyQuaternion(b.quaternion),r=new THREE.Quaternion().setFromUnitVectors(act,dir);const nq=r.multiply(b.quaternion);b.quaternion.slerp(nq,peso);b.updateWorldMatrix(false,false);};
    apunta(s,e,S,E);s.updateWorldMatrix(false,true);apunta(e,w,e.getWorldPosition(new THREE.Vector3()),W);}
  // orienta la mano: hacia dónde van los dedos y hacia dónde mira la palma (direcciones del mundo)
  palma(l,dir,pal){const m=this.hi&&this.hi.find(q=>q.userData['ej'+l]);if(!m)return;const[a,n]=m.userData['ej'+l],B=new THREE.Matrix4().makeBasis(a,n,new THREE.Vector3().crossVectors(a,n)),d=dir.clone().normalize(),p=pal.clone().addScaledVector(d,-pal.dot(d)).normalize(),W=new THREE.Matrix4().makeBasis(d,p,new THREE.Vector3().crossVectors(d,p)),q=new THREE.Quaternion().setFromRotationMatrix(W.multiply(B.transpose())),w=this.h['wr'+l];w.parent.updateWorldMatrix(true,false);w.quaternion.copy(w.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q));w.updateWorldMatrix(false,false);}
  cabeza(o=new THREE.Vector3()){this.h.head.updateWorldMatrix(true,false);return this.h.head.getWorldPosition(o).add(v2.set(0,.1*this.esc,0));}
  quita(){this.hi&&this.quitaHi();this.g.removeFromParent();this.g.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose();});this.mat.dispose();}
}
Persona.cal=1;
export async function persona(id,o){return new Persona(await plantilla(id),id,o);}
// montado en moto: tronco adelante, manos en el manubrio y pies en los estribos. g = la moto
export function enMoto(p,g){p.giraMundo(1,0,.24);const fa=()=>{g.updateWorldMatrix(true,true);p.b[1].updateWorldMatrix(true,true);const S=p.h.shR.getWorldPosition(new THREE.Vector3()),C=new THREE.Vector3(-.345,1.09,.24).applyMatrix4(g.matrixWorld),L=(p.h.elR.position.length()+p.h.wrR.position.length())*p.esc;return S.distanceTo(C)-L*.955;};let lean=.24;for(let i=0;i<5&&fa()>0&&lean<.55;i++){p.giraMundo(1,0,.12);lean+=.12;}p.giraMundo(4,0,-lean*.72);g.updateWorldMatrix(true,true);const fw=new THREE.Vector3().setFromMatrixColumn(g.matrixWorld,2).normalize(),ab=new THREE.Vector3().setFromMatrixColumn(g.matrixWorld,1).normalize().negate();for(const[l,s]of[['L',1],['R',-1]]){const q=new THREE.Vector3(.345*s,1.066,.325).applyMatrix4(g.matrixWorld);p.mano(l,q.addScaledVector(fw,-.085).addScaledVector(ab,-.03),1,new THREE.Vector3(.8*s,-.7,-.2),0);p.palma(l,fw.clone().addScaledVector(ab,.25),ab);p.pie(l,new THREE.Vector3(.19*s,.40,-.2).applyMatrix4(g.matrixWorld),new THREE.Vector3(.35*s,.2,1));}}
export const personaYa=(id,o)=>T[id]&&T[id].ok?new Persona(T[id],id,o):null;
// velocidad real (m/s) a la que un ciclo pisa sin resbalar
export const pisa=(cl,per)=>(CLIPS[cl]?.[3]||1)*per.t.cad*per.esc;
