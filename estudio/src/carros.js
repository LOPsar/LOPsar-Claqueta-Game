// Modelos de vehículos: carga, materiales y versión lejana de una sola pieza.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/BufferGeometryUtils.js';
const R=new URL('../rec/autos/',import.meta.url).href,LD=new GLTFLoader();export let FICHAS={};const T={};
export const luces={faro:0,stop:0};
const comun={
  vidrio:new THREE.MeshPhysicalMaterial({color:0x0c1012,roughness:.04,metalness:0,transparent:true,opacity:.62,envMapIntensity:1.5,specularIntensity:1,side:THREE.DoubleSide,depthWrite:false}),
  detalle:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.05,side:THREE.DoubleSide}),
  goma:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92}),
  cromo:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.2,metalness:.95,envMapIntensity:1.25}),
  placa:new THREE.MeshStandardMaterial({color:0xe4e6df,roughness:.5}),
  pantalla:new THREE.MeshStandardMaterial({color:0x05080c,emissive:0x3a6ea8,emissiveIntensity:.03,roughness:.3}),
  letrero:new THREE.MeshStandardMaterial({color:0x100800,emissive:0xff9a2a,emissiveIntensity:1.6})};
export const matFaro=[0,1].map(()=>new THREE.MeshPhysicalMaterial({color:0xdfe6ea,roughness:.06,metalness:.35,clearcoat:1,clearcoatRoughness:.03,emissive:0xfff0d2,emissiveIntensity:0,envMapIntensity:1.4}));   // apagado / encendido
export const matStop=[0,1].map(()=>new THREE.MeshPhysicalMaterial({color:0x8e0b0b,roughness:.12,clearcoat:1,clearcoatRoughness:.04,emissive:0xff1408,emissiveIntensity:0}));
const pint={};
export function pintura(col,mate=.32,met=.35){const k=col+'|'+mate+'|'+met;return pint[k]||(pint[k]=new THREE.MeshPhysicalMaterial({side:THREE.DoubleSide,color:col,roughness:mate,metalness:met,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.15}));}
export async function cargaCarros(sube){FICHAS=await(await fetch(R+'fichas.json')).json();await Promise.all(Object.keys(FICHAS).map(async n=>{const g=await LD.loadAsync(R+n+'.glb');const t=T[n]={};g.scene.traverse(o=>{if(!o.isMesh)return;const q=(o.parent.name&&o.parent!==g.scene?o.parent:o).name.replace(/_\d+$/,'');(t[q]=t[q]||[]).push({m:o.material.name,geo:o.geometry});});abreCabina(n);sube&&sube();}));}
// la chapa que tapa la cabina a la altura de la puerta: se quita sobre los asientos y se oscurece frente al volante
const PB={sedan:1.08,hatch:1.15,suv:1.07,pickup:1.15,van:1.78,deportivo:1.08,clasico:.97};
// deja solo lo que queda delante de z=c, con el borde recto
function recorta(g,L,c,sg=1){L=L||[...g.index.array];const N=Object.keys(g.attributes),o={};N.forEach(k=>o[k]=[]);const lee=i=>{const r={};N.forEach(k=>{const a=g.attributes[k];r[k]=[a.getX(i),a.itemSize>1?a.getY(i):0,a.itemSize>2?a.getZ(i):0,a.itemSize>3?a.getW(i):0].slice(0,a.itemSize);});return r;},mez=(p,q,t)=>{const r={};N.forEach(k=>r[k]=p[k].map((v,i)=>v+(q[k][i]-v)*t));return r;};
  for(let i=0;i<L.length;i+=3){const T=[lee(L[i]),lee(L[i+1]),lee(L[i+2])],S=[];for(let k=0;k<3;k++){const p=T[k],q=T[(k+1)%3],a=(p.position[2]-c)*sg,b=(q.position[2]-c)*sg;if(a>=0)S.push(p);if(a*b<0)S.push(mez(p,q,a/(a-b)));}for(let k=1;k+1<S.length;k++)[S[0],S[k],S[k+1]].forEach(v=>N.forEach(n=>o[n].push(...v[n])));}
  const q=new THREE.BufferGeometry();N.forEach(k=>q.setAttribute(k,new THREE.Float32BufferAttribute(o[k],g.attributes[k].itemSize)));q.setIndex([...Array(o.position.length/3).keys()]);return q;}
function abreCabina(n){const f=FICHAS[n],t=T[n];if(!PB[n])return;const p=t.cuerpo.find(q=>q.m==='pintura'),g=p.geo,a=g.getAttribute('position'),ix=g.index.array,A=[],B=[],D=[],zt=f.vol[2]+.36,yb=f.vol[1]+.02;for(let i=0;i<ix.length;i+=3){let x=0,y=0,z=0,y0=9,y1=-9;for(let k=0;k<3;k++){const q=ix[i+k];x+=a.getX(q)/3;const Y=a.getY(q);y+=Y/3;z+=a.getZ(q)/3;y0=Math.min(y0,Y);y1=Math.max(y1,Y);}const lz=PB[n]-.02,zb=Math.min(a.getZ(ix[i]),a.getZ(ix[i+1]),a.getZ(ix[i+2])),plano=y1-y0<.09&&Math.abs(y-yb)<.13&&Math.abs(x)<f.W/2-.13&&z>f.asi[2]-1.4&&zb<lz;if(plano&&Math.max(a.getZ(ix[i]),a.getZ(ix[i+1]),a.getZ(ix[i+2]))>lz)B.push(ix[i],ix[i+1],ix[i+2]);if(!plano)A.push(ix[i],ix[i+1],ix[i+2]);else if(Math.max(a.getZ(ix[i]),a.getZ(ix[i+1]),a.getZ(ix[i+2]))>zt-.12)D.push(ix[i],ix[i+1],ix[i+2]);}
  if(D.length||A.length<ix.length){const mk=L=>{const q=g.clone();q.setIndex(L);return q;};p.geo=mk(A);if(D.length)t.cuerpo.push({m:'detalle',geo:recorta(recorta(g,D,zt-.12),null,PB[n]-.02,-1),osc:1});if(B.length)t.cuerpo.push({m:'pintura',geo:recorta(g,B,PB[n]-.02)});}}
// junta los vértices que caen en la misma celda: el mismo carro con muchas menos caras
function reduce(g,s){const p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color,I=g.index.array,M=new Map(),V=[],de=new Int32Array(p.count);for(let i=0;i<p.count;i++){const cx=(c.getX(i)*3|0)+(c.getY(i)*3|0)*4+(c.getZ(i)*3|0)*16+(c.getW(i)>.5?64:0),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i),ax=Math.abs(nx),ay=Math.abs(ny),az=Math.abs(nz),ca=ax>ay&&ax>az?(nx>0?0:1):ay>az?(ny>0?2:3):nz>0?4:5;const k=Math.round(p.getX(i)/s)+','+Math.round(p.getY(i)/s)+','+Math.round(p.getZ(i)/s)+','+cx+','+ca;let q=M.get(k);if(q===undefined){q=V.length;M.set(k,q);V.push([0,0,0,0,0,0,c.getX(i),c.getY(i),c.getZ(i),c.getW(i),0]);}const v=V[q];v[0]+=p.getX(i);v[1]+=p.getY(i);v[2]+=p.getZ(i);v[3]+=nx;v[4]+=ny;v[5]+=nz;v[10]++;de[i]=q;}
  // las celdas vecinas del mismo punto se pegan aunque la cara mire a otro lado
  const Pk=new Map();V.forEach(v=>{v[0]/=v[10];v[1]/=v[10];v[2]/=v[10];const k=Math.round(v[0]/s)+','+Math.round(v[1]/s)+','+Math.round(v[2]/s);let a=Pk.get(k);if(!a)Pk.set(k,a=[0,0,0,0,[]]);a[0]+=v[0];a[1]+=v[1];a[2]+=v[2];a[3]++;a[4].push(v);});Pk.forEach(a=>a[4].forEach(v=>{v[0]=a[0]/a[3];v[1]=a[1]/a[3];v[2]=a[2]/a[3];}));
  const J=[],vis=new Set();for(let i=0;i<I.length;i+=3){const a=de[I[i]],b=de[I[i+1]],d=de[I[i+2]];const A=V[a],B=V[b],D=V[d],ig=(x,y)=>x[0]===y[0]&&x[1]===y[1]&&x[2]===y[2];if(ig(A,B)||ig(B,D)||ig(A,D))continue;const k=[a,b,d].sort((x,y)=>x-y).join();if(vis.has(k))continue;vis.add(k);J.push(a,b,d);}
  const o=new THREE.BufferGeometry(),P=new Float32Array(V.length*3),N=new Float32Array(V.length*3),C=new Float32Array(V.length*4);V.forEach((v,i)=>{const L=Math.hypot(v[3],v[4],v[5])||1;P.set([v[0],v[1],v[2]],i*3);N.set([v[3]/L,v[4]/L,v[5]/L],i*3);C.set([v[6],v[7],v[8],v[9]],i*4);});o.setAttribute('position',new THREE.BufferAttribute(P,3));o.setAttribute('normal',new THREE.BufferAttribute(N,3));o.setAttribute('color',new THREE.BufferAttribute(C,4));o.setIndex(J);return o;}
// una sola pieza con color por vértice, para cuando va lejos
function lejos(n){const t=T[n],f=FICHAS[n];if(t.lejos)return t.lejos;const L=[],COL={vidrio:[.02,.025,.03],faro:[.8,.82,.8],stop:[.35,.02,.02],placa:[.8,.8,.78],pantalla:[.02,.02,.02],letrero:[.8,.4,.05],caja:[.75,.75,.73]};
  const mete=(p,mx)=>{const g=new THREE.BufferGeometry(),q=p.geo,a=q.getAttribute('position'),nn=q.getAttribute('normal'),c=q.getAttribute('color');const N=a.count,P=new Float32Array(N*3),Q=new Float32Array(N*3),C=new Float32Array(N*4);const k=COL[p.m];for(let i=0;i<N;i++){P[i*3]=a.getX(i);P[i*3+1]=a.getY(i);P[i*3+2]=a.getZ(i);Q[i*3]=nn.getX(i);Q[i*3+1]=nn.getY(i);Q[i*3+2]=nn.getZ(i);C[i*4]=k?k[0]:c?c.getX(i):1;C[i*4+1]=k?k[1]:c?c.getY(i):1;C[i*4+2]=k?k[2]:c?c.getZ(i):1;C[i*4+3]=p.m==='pintura'?1:0;}
    g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));g.setAttribute('color',new THREE.BufferAttribute(C,4));g.setIndex(Array.from(q.index.array));if(mx)g.applyMatrix4(mx);L.push(g);};
  t.cuerpo.forEach(p=>mete(p));if(t.rueda&&f.ejes)f.ejes.forEach(z=>(f.via?[1,-1]:[1]).forEach(s=>{const m=new THREE.Matrix4().makeRotationY(s<0?Math.PI:0).setPosition(s*(f.via||0),f.R,z);t.rueda.forEach(p=>mete(p,m));}));
  const j=mergeGeometries(L,false);t.lejos2=reduce(j,.2);t.lejos=reduce(j,.075);j.dispose();return t.lejos;}
const ml={};
function matLejos(col){return ml[col]||(ml[col]=(()=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.2,envMapIntensity:1.1});m.userData.c={value:new THREE.Color(col)};m.onBeforeCompile=s=>{s.uniforms.uPint=m.userData.c;s.fragmentShader='uniform vec3 uPint;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=mix(vColor.rgb,uPint,step(.5,vColor.a));diffuseColor.a=1.;');};m.customProgramCacheKey=()=>'lejos';return m;})());}
const matOsc=new THREE.MeshStandardMaterial({color:0x17181a,roughness:.85});
export class Carro{
  constructor(tipo,col=0xffffff,o={}){if(!T[tipo])tipo='sedan';this.tipo=tipo;this.f=FICHAS[tipo];const t=T[tipo],g=this.g=new THREE.Group();this.col=col;this.det=new THREE.Group();g.add(this.det);this.enc=0;
    const mat=n=>n==='pintura'?pintura(col,o.mate,o.met):n==='faro'?matFaro[0]:n==='stop'?matStop[0]:n==='caja'?(o.caja||pintura(0xe8e6e0,.6,0)):comun[n]||comun.detalle;
    const arma=(L,par)=>L.map(p=>{const m=new THREE.Mesh(p.geo,p.osc?matOsc:mat(p.m));m.castShadow=p.m==='pintura'||p.m==='goma'||p.m==='caja';m.receiveShadow=p.m!=='vidrio';m.userData.m=p.m;if(p.m==='vidrio')m.renderOrder=3;par.add(m);return m;});
    this.pz=arma(t.cuerpo,this.det);this.ru=[];
    if(t.rueda)this.f.ejes.forEach((z,i)=>(this.f.via?[1,-1]:[1]).forEach(s=>{const d=new THREE.Group(),e=new THREE.Group();d.position.set(s*(this.f.via||0),this.f.R,z);const c=new THREE.Group();c.rotation.y=s<0?Math.PI:0;arma(t.rueda,c);e.add(c);d.add(e);this.det.add(d);this.ru.push({d,e,del:i===1});}));
    if(t.volante){this.vo=new THREE.Group();this.vo.position.fromArray(this.f.vol);this.vo.rotation.x=.42;const v=this.voz=new THREE.Group();this.vo.add(v);arma(t.volante,v);this.det.add(this.vo);}
    if(t.rotor){this.ro=new THREE.Group();this.ro.position.set(0,3,-.2);arma(t.rotor,this.ro);this.co=new THREE.Group();this.co.position.set(.12,2.1,-5.35);arma(t.cola,this.co);this.det.add(this.ro,this.co);}
    this.tl=T[tipo];this.lj=new THREE.Mesh(lejos(tipo),matLejos(col));this.lj.castShadow=true;this.lj.visible=false;g.add(this.lj);g.userData.carro=this;this.gir=0;}
  pinta(col){this.col=col;const m=pintura(col);this.pz.forEach(p=>{if(p.userData.m==='pintura')p.material=m;});this.lj.material=matLejos(col);}
  faros(on,fr){on=on?1:0;fr=fr||on?1:0;if(this.enc===on+fr*2)return;this.enc=on+fr*2;this.pz.forEach(p=>{if(p.userData.m==='faro')p.material=matFaro[on];if(p.userData.m==='stop')p.material=matStop[fr];});}
  nivel(d){const g2=d>48?this.tl.lejos2:this.tl.lejos;if(this.lj.geometry!==g2)this.lj.geometry=g2;const l=d>Carro.lim;if(this.lj.visible!==l){this.lj.visible=l;this.det.visible=!l;}}
  rueda(avance,dir){if(!this.det.visible)return;this.gir+=avance/(this.f.R||1);for(const r of this.ru){r.e.rotation.x=this.gir;if(r.del)r.d.rotation.y=dir;}if(this.voz)this.voz.rotation.z=-dir*3.2;}
}
Carro.lim=38;
