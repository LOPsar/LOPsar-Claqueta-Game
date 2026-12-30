// Constructor de geometría: casi todo el mundo se arma con un solo material de texturas en capas.
import {THREE,azar,MOVIL,REC} from './base.js';
import {mergeVertices} from 'three/addons/BufferGeometryUtils.js';
const R=new URL('../rec/tex/',import.meta.url).href;
export const CAPA={};export let CAPAS=[];
export const U={uA:{value:null},uN:{value:null},uNoche:{value:0},uMoja:{value:0},uT:{value:0},uViento:{value:.35},uCe:{value:new THREE.Color()},uHo:{value:new THREE.Color()}};
export const matVidrio=new THREE.MeshPhysicalMaterial({color:0xbfd0d2,roughness:.03,metalness:0,transparent:true,opacity:.12,envMapIntensity:1.25,side:THREE.DoubleSide,depthWrite:false});
export let matMundo,matVent,matLet,matHojas;
async function imagen(u){const b=await(await fetch(u)).blob();return createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'});}
// las luces que no llegan a un punto no se calculan en ese punto
{const C=THREE.ShaderChunk,a=C.lights_fragment_begin,q='RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );',k=a.split(q);if(k.length===4)C.lights_fragment_begin=k[0]+'if(directLight.visible){'+q+'}'+k[1]+'if(directLight.visible){'+q+'}'+k[2]+q+k[3];}
export async function cargaMateriales(rend,cal,sube){
  CAPAS=await(await fetch(R+'capas.json')).json();CAPAS.forEach((c,i)=>CAPA[c.id]=i);const n=CAPAS.length;
  const arr=async(pre,s,srgb)=>{const c=document.createElement('canvas');c.width=c.height=s*2;const g=c.getContext('2d',{willReadFrequently:true}),o=new Uint8Array(n*s*s*4);
    for(let i=0;i<n/4;i++){const im=await imagen(REC('tex/')+pre+i+'.webp');g.drawImage(im,0,0,s*2,s*2);im.close&&im.close();for(let k=0;k<4&&i*4+k<n;k++)o.set(g.getImageData((k%2)*s,(k>>1)*s,s,s).data,(i*4+k)*s*s*4);sube&&sube();}
    const t=new THREE.DataArrayTexture(o,s,s,n);t.format=THREE.RGBAFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=cal>1?8:cal>0?4:2;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null;t.onUpdate=null;};return t;};
  U.uA.value=await arr('a',cal>0&&!MOVIL?1024:512,true);U.uN.value=await arr('n',MOVIL?256:cal>1?1024:512,false);
  // --- material del mundo
  matMundo=new THREE.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:.9});
  matMundo.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader='uniform float uT,uViento;attribute float capa;attribute vec4 tinte;flat varying float vCapa;varying vec4 vTinte;varying vec2 vUM;varying vec3 vWp;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvCapa=capa;vTinte=tinte;vUM=uv;').replace('#include <begin_vertex>',`#include <begin_vertex>
 if(abs(capa-${CAPA.tela}.)<.5&&abs(normal.y)>.15&&abs(normal.y)<.97){transformed.y+=(sin(uT*2.1+position.x*1.3+position.z*1.1)*.014+sin(uT*4.7+position.x*3.1)*.007)*(.5+uViento);}`).replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray uA,uN;uniform float uNoche,uMoja,uT;flat varying float vCapa;varying vec4 vTinte;varying vec2 vUM;varying vec3 vWp;float gMet=0.,gCh=0.;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
`+s.fragmentShader.replace('#include <map_fragment>',`
 float cp=floor(vCapa+.5); vec4 tx=texture(uA,vec3(vUM,cp)); vec3 nr=texture(uN,vec3(vUM,cp)).rgb;
 if(cp==${CAPA.asfalto}.||cp==${CAPA.pasto}.||cp==${CAPA.arena}.||cp==${CAPA.bosque}.||cp==${CAPA.roca}.){ float m=vn(vWp.xz*.13)*.6+vn(vWp.xz*.71)*.4; tx.rgb*=mix(.74,1.2,m); }
 diffuseColor.rgb*=tx.rgb*vTinte.rgb; gMet=(cp==${CAPA.metal}.)?.55:(cp==${CAPA.zinc}.?.35:0.);
 float su=clamp(normalize(cross(dFdx(vWp),dFdy(vWp))).y,0.,1.); if(uMoja>0.&&su>.8&&(cp==${CAPA.asfalto}.||cp==${CAPA.acera}.||cp==${CAPA.adoquin}.||cp==${CAPA.concpiso}.)&&vWp.y<9.){ gCh=smoothstep(.46,.66,vn(vWp.xz*.33)*.65+vn(vWp.xz*1.4)*.35)*uMoja; diffuseColor.rgb*=mix(1.,.55,uMoja*.75); }`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(clamp(nr.b*1.02,.06,1.),mix(.42,.05,gCh),max(gCh,uMoja*.45*step(.001,uMoja)*step(.8,su)*step(vWp.y,9.)));')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=gMet;')
     .replace('#include <normal_fragment_maps>',`{ vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vUM),s1=dFdy(vUM);vec3 N=normal;vec3 q1p=cross(q1,N),q0p=cross(N,q0);vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float de=max(dot(T,T),dot(B,B));float sc=de==0.?0.:inversesqrt(de);vec2 nx=(nr.rg*2.-1.)*(1.-gCh*.95); normal=normalize(T*(nx.x*sc)+B*(nx.y*sc)+N*sqrt(max(.05,1.-dot(nx,nx)))); }`)
     .replace('#include <emissivemap_fragment>','float em=vTinte.a;if(em>.004){float on=em>.5?(em-.5)*2.:em*2.*uNoche;totalEmissiveRadiance+=vTinte.rgb*on*3.4;}');};
  matMundo.customProgramCacheKey=()=>'mundo';
  // --- ventanas con cuarto falso adentro
  matVent=new THREE.MeshStandardMaterial({roughness:.06,metalness:0,envMapIntensity:.35});
  matVent.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader='attribute vec4 dat;attribute vec2 tam;flat varying vec4 vD;varying vec2 vQ,vTam;varying vec3 vVt,vVw;flat varying vec3 vNw;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvD=dat;vQ=uv;vTam=tam;').replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
 {vec3 wn=normalize(mat3(modelMatrix)*objectNormal);vec3 tu=normalize(cross(vec3(0.,1.,0.),wn));vec3 wv=(modelMatrix*vec4(transformed,1.)).xyz-cameraPosition;vVt=vec3(dot(wv,tu),wv.y,dot(wv,-wn));vVw=wv;vNw=wn;}`);
    s.fragmentShader=`uniform float uNoche,uT;flat varying vec4 vD;varying vec2 vQ,vTam;varying vec3 vVt,vVw;flat varying vec3 vNw;uniform vec3 uCe,uHo;float hh(float n){return fract(sin(n)*43758.5453);}
vec3 cuarto(vec2 uv,vec2 tm,vec3 d,float sd,float tp,out float lz){ float pr=tp>1.5?4.5:3.2;vec3 p=vec3((uv-.5)*tm,0.);vec3 bx=vec3(tm.x*.5+(tp>1.5?.0:.6),max(tm.y*.5,1.25),pr);vec3 q=vec3(p.xy,-pr*.0);vec3 id=1./d;vec3 a=(vec3(-bx.x,-bx.y,0.)-q)*id,b=(vec3(bx.x,bx.y,pr)-q)*id;vec3 mx=max(a,b);float t=min(mx.x,min(mx.y,mx.z));vec3 h=q+d*t;
 vec3 pared=mix(vec3(.78,.70,.60),vec3(.62,.68,.72),hh(sd*3.1));pared=mix(pared,vec3(.75,.55,.45),step(.8,hh(sd*7.7)));vec3 c;
 if(t==mx.y)c=d.y<0.?vec3(.32,.22,.15)*(.8+.2*step(.5,fract(h.x*2.))):vec3(.85); else if(t==mx.z){c=pared;vec2 k=h.xy;float u=hh(sd*5.3);if(abs(k.x-(u-.5)*bx.x)<.55&&abs(k.y-.25)<.38)c=mix(vec3(.2,.25,.3),vec3(.7,.5,.3),hh(sd*9.));if(k.y<-bx.y+.85&&abs(k.x+(u-.5)*bx.x*.8)<.95)c=vec3(.23,.17,.14)*(1.+u);
   if(tp>1.5){float r=floor((k.y+bx.y)/.55),q2=floor((k.x+bx.x)/.24);float e=hh(q2*3.7+r*11.+sd);c=mod(k.y+bx.y,.55)<.05?vec3(.35,.25,.18):mix(vec3(.75,.35,.25),mix(vec3(.25,.45,.6),vec3(.85,.75,.45),e),hh(e*9.));c*=.8;}}
 else c=pared*.86; lz=.35+.65*exp(-length(h-vec3(0.,bx.y,pr*.5))*.35); return c; }
`+s.fragmentShader.replace('#include <map_fragment>',`
 float tp=vD.y,sd=vD.x*97.; vec2 m=vQ*vTam,o=(1.-vQ)*vTam;float bd=min(min(m.x,o.x),min(m.y,o.y)),an=tp>1.5?.07:.055;float mar=step(bd,an);
 if(tp<.5||tp>2.5){float cx=abs(m.x-vTam.x*.5);mar=max(mar,step(cx,.028));if(vTam.y>1.5)mar=max(mar,step(abs(m.y-vTam.y*.68),.025));} if(tp>1.5&&tp<2.5){float n=max(1.,floor(vTam.x/1.6));mar=max(mar,step(abs(fract(vQ.x*n+.0001)-.5)*-1.+.5,.022*n/ (vTam.x/1.6)*1.0));}
 float lz;vec3 vi=cuarto(vQ,vTam,normalize(vec3(vVt.x,vVt.y,max(vVt.z,.02))),sd,tp,lz); float cor=hh(sd*2.3);
 if(tp<1.5){float ab=.12+.38*hh(sd*4.4);float cu=step(vQ.x,ab)+step(1.-ab,vQ.x);if(cor>.25)vi=mix(vi,mix(vec3(.86,.82,.74),vec3(.55,.42,.38),step(.7,cor))*(.72+.28*sin(vQ.x*vTam.x*42.)),clamp(cu,0.,1.));}
 float pr=tp>1.5?step(.12,hh(sd*1.7)):step(hh(sd*1.7+floor(uT/97.+hh(sd))*.37),.52); float on=pr*smoothstep(hh(sd*6.)*.5,.5+hh(sd*6.)*.5,uNoche);
 vec3 tib=mix(vec3(1.,.72,.42),vec3(.86,.93,1.),step(.78,hh(sd*8.2))); vec3 mc=mix(vec3(.9,.88,.84),mix(vec3(.10,.10,.11),vec3(.28,.17,.10),step(.5,vD.z)),step(.34,vD.z));
 diffuseColor.rgb=mix(vi*.10*lz,mc,mar); gE=vi*tib*lz*on*(1.-mar)*(tp>1.5?1.9:1.35);
 {vec3 vd=normalize(vVw);float pa=floor(m.x/max(.01,vTam.x*.5));vec3 nn=normalize(vNw+vec3(hh(sd+pa*3.)-.5,(hh(sd*1.3+pa*5.)-.5)*.6,hh(sd*1.9+pa)-.5)*.035+vec3(0.,sin(vQ.x*5.+sd)*.004+sin(vQ.y*7.+sd*2.)*.005,0.));vec3 rd=reflect(vd,nn);
 float az=atan(rd.z,rd.x)*7.+vNw.x*3.,b0=floor(az),sk=.07+.30*hh(b0*1.7+3.)*hh(b0*.31+9.);vec3 sky=mix(uHo,uCe,pow(clamp(rd.y,0.,1.),.5));vec3 ci=uHo*mix(vec3(.20,.17,.15),vec3(.38,.33,.29),hh(b0*5.1));vec2 wq=fract(vec2(az*5.,rd.y*34.));ci*=.62+.38*step(.35,wq.x)*step(.4,wq.y);
 vec3 rf=rd.y<0.?uHo*vec3(.20,.19,.18):mix(ci,sky,smoothstep(sk-.004,sk+.004,rd.y));float F=.13+.87*pow(1.-clamp(-dot(vd,nn),0.,1.),5.);gE=gE*(1.-F*.6)+rf*F*(1.-mar)*(tp>1.5?.62:1.);}`).replace('void main() {','vec3 gE;\nvoid main() {')
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.05,.55,mar);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=gE;');};
  matVent.customProgramCacheKey=()=>'vent';
  // --- hojas
  const ht=new THREE.TextureLoader().load(R+'hojas.webp');ht.colorSpace=THREE.SRGBColorSpace;ht.anisotropy=4;
  matHojas=new THREE.MeshStandardMaterial({map:ht,alphaTest:.45,side:THREE.DoubleSide,roughness:.75,envMapIntensity:.5,vertexColors:true});
  matHojas.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='uniform float uT,uViento;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
 vec3 ip=instanceMatrix[3].xyz;
 #else
 vec3 ip=vec3(0.);
 #endif
 float vw=color.a*uViento;transformed.x+=sin(uT*1.6+ip.x*.3+position.y*.6+position.z)*.09*vw;transformed.z+=cos(uT*1.25+ip.z*.3+position.x)*.07*vw;`);
   s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.18,.25,.05);').replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal*=faceDirection;');};
  matHojas.customProgramCacheKey=()=>'hojas';
}
class Lote{constructor(){this.P=[];this.N=[];this.UV=[];this.X=[];this.Y=[];this.I=[];this.n=0;}}
const _c=new THREE.Color(),cc={};const col=c=>cc[c]||(cc[c]=(()=>{_c.set(c);return[Math.round(Math.min(1,_c.r)*255),Math.round(Math.min(1,_c.g)*255),Math.round(Math.min(1,_c.b)*255)];})());
let ATL=null;
export const SUELOS=new Set();
export class Taller{
  constructor(seed=1){this.a=new Lote();this.v=new Lote();this.g=new Lote();this.l=[];this.col=[];this.pr=[];this.lu=[];this.act=[];this.ho=[];this.su=[];this.ox=0;this.oy=0;this.oz=0;this.s=0;this.c=1;this.R=azar(seed);this.solido=true;}
  // sistema local: frente hacia +z girado 'rot'
  en(x,y,z,rot,f){const g=[this.ox,this.oy,this.oz,this.s,this.c];const p=this.w(x,z);this.ox=p[0];this.oz=p[1];this.oy+=y;const s=Math.sin(rot),c=Math.cos(rot),S=this.s*c+this.c*s,C=this.c*c-this.s*s;this.s=S;this.c=C;const r=f(this);[this.ox,this.oy,this.oz,this.s,this.c]=g;return r;}
  w(x,z){return[this.ox+x*this.c+z*this.s,this.oz-x*this.s+z*this.c];}
  rot(){return Math.atan2(this.s,this.c);}
  vert(L,x,y,z,nx,ny,nz,u,v,a,b){L.P.push(this.ox+x*this.c+z*this.s,this.oy+y,this.oz-x*this.s+z*this.c);L.N.push(nx*this.c+nz*this.s,ny,-nx*this.s+nz*this.c);L.UV.push(u,v);L.X.push(...a);if(b!==undefined)L.Y.push(...b);return L.n++;}
  // cuadrilátero a,b,c,d en sentido antihorario visto de frente; uv en metros
  quad(a,b,c,d,o={}){const L=this.a,k=CAPA[o.capa||'yeso']??0,m=(o.esc||CAPAS[k].m),t=col(o.col??0xffffff),em=Math.round((o.luz||0)*255);const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);if(o.n)n=o.n;
    let f;const ax=Math.abs(n[0]),ay=Math.abs(n[1]),az=Math.abs(n[2]);const gu=o.girar,wx=o.uvw?this.ox:0,wz=o.uvw?this.oz:0;f=ay>.7?p=>[p[0]+wx,-(p[2]+wz)]:ax>az?p=>[-p[2]*Math.sign(n[0]),o.incl?Math.hypot(p[0]-a[0],p[1]-a[1]):p[1]]:p=>[p[0]*Math.sign(n[2]),o.incl?Math.hypot(p[2]-a[2],p[1]-a[1]):p[1]];
    const x=[t[0],t[1],t[2],em],ids=[a,b,c,d].map(p=>{let[u,v]=f(p);if(gu)[u,v]=[v,u];if(o.uo)u+=o.uo;return this.vert(L,p[0],p[1],p[2],n[0],n[1],n[2],u/m,v/m,x,[k]);});L.I.push(ids[0],ids[1],ids[2],ids[0],ids[2],ids[3]);if(n[1]>.85){const p=ids[0]*3,P=L.P,q=[(o.capa==='pasto'?1:o.capa==='bosque'?2:0)];for(let i=0;i<4;i++)q.push(P[p+i*3],P[p+i*3+1],P[p+i*3+2]);this.su.push(q);}return this;}
  tri(a,b,c,o={}){return this.quad(a,b,c,c,o);}
  box(x,y,z,w,h,d,o={}){const X=w/2,Z=d/2,q=o.sin||'';const x0=x-X,x1=x+X,y0=y,y1=y+h,z0=z-Z,z1=z+Z;
    if(!q.includes('f'))this.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],o);if(!q.includes('b'))this.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],o);if(!q.includes('d'))this.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],o);if(!q.includes('i'))this.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],o);if(!q.includes('t'))this.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],{...o,...(o.tapa||{})});if(o.abajo||y>.6&&!q.includes('p'))this.quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],o);
    if(o.choca)this.choca(x,y,z,w,h,d,o.choca);return this;}
  cil(x,y,z,r,h,o={}){const n=o.n||12,r2=o.r2??r,L=this.a,k=CAPA[o.capa||'yeso'],m=o.esc||CAPAS[k].m,t=col(o.col??0xffffff),X=[t[0],t[1],t[2],Math.round((o.luz||0)*255)],b=L.n,cv=Math.max(1,Math.round(2*Math.PI*r/m))/n;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),ny=(r-r2)/h;for(const[q,yy,v]of[[r,y,0],[r2,y+h,h/m]])this.vert(L,x+c*q,yy,z+s*q,c,ny,s,-i*cv,v,X,[k]);}for(let i=0;i<n;i++){const q=b+i*2;L.I.push(q,q+1,q+3,q,q+3,q+2);}
    if(!o.sinTapa){const e=this.vert(L,x,y+h,z,0,1,0,.5,.5,X,[k]);for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;this.vert(L,x+Math.cos(a)*r2,y+h,z+Math.sin(a)*r2,0,1,0,.5+Math.cos(a)*r2/m,.5+Math.sin(a)*r2/m,X,[k]);}for(let i=0;i<n;i++)L.I.push(e,e+i+2,e+i+1);}
    if(o.choca)this.choca(x,y,z,r*1.8,h,r*1.8,o.choca);return this;}
  bola(x,y,z,r,o={}){const n=o.n||10,m=(n*.7)|0,L=this.a,k=CAPA[o.capa||'yeso'],e=o.esc||CAPAS[k].m,t=col(o.col??0xffffff),X=[t[0],t[1],t[2],Math.round((o.luz||0)*255)],b=L.n,ry=o.ry||r;for(let j=0;j<=m;j++){const p=j/m*Math.PI;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.sin(p)*Math.cos(a),s=Math.sin(p)*Math.sin(a),q=Math.cos(p);this.vert(L,x+c*r,y+q*ry,z+s*r,c,q,s,i/n*3*r/e,q*r/e,X,[k]);}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=b+j*(n+1)+i;L.I.push(q,q+1,q+n+2,q,q+n+2,q+n+1);}return this;}
  tubo(p,r,o={}){const n=o.n||5,L=this.a,k=CAPA[o.capa||'metal'],m=CAPAS[k].m,t=col(o.col??0xffffff),X=[t[0],t[1],t[2],Math.round((o.luz||0)*255)];let b=L.n;const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3();for(let i=0;i<p.length;i++){A.fromArray(p[Math.min(i+1,p.length-1)]).sub(B.fromArray(p[Math.max(0,i-1)])).normalize();C.set(0,1,0);if(Math.abs(A.y)>.95)C.set(1,0,0);const u=B.crossVectors(A,C).normalize().clone(),w=C.crossVectors(u,A).clone();for(let j=0;j<=n;j++){const a=j/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),N=[u.x*c+w.x*s,u.y*c+w.y*s,u.z*c+w.z*s];this.vert(L,p[i][0]+N[0]*r,p[i][1]+N[1]*r,p[i][2]+N[2]*r,...N,j/n*.3,i*.7/m,X,[k]);}}for(let i=0;i<p.length-1;i++)for(let j=0;j<n;j++){const q=b+i*(n+1)+j;L.I.push(q,q+n+2,q+1,q,q+n+1,q+n+2);}return this;}
  // ventana: tipo 0 casa, 1 sin cruz, 2 vitrina, 3 puerta de vidrio; en el plano z (mirando +z)
  vent(x,y,z,w,h,tipo=0,marco=.1,rot=0){const L=this.v;const f=()=>{const d=[this.R(),tipo,marco,0],s=[w,h],b=[this.vert(L,-w/2,0,0,0,0,1,0,0,d,s),this.vert(L,w/2,0,0,0,0,1,1,0,d,s),this.vert(L,w/2,h,0,0,0,1,1,1,d,s),this.vert(L,-w/2,h,0,0,0,1,0,1,d,s)];L.I.push(b[0],b[1],b[2],b[0],b[2],b[3]);};this.en(x,y,z,rot,f);return this;}
  // vidrio de verdad (se ve hacia adentro y hacia afuera)
  vidrio(x,y,z,w,h,rot=0){const L=this.g;this.en(x,y,z,rot,()=>{const b=[[-w/2,0,0,0],[w/2,0,1,0],[w/2,h,1,1],[-w/2,h,0,1]].map(q=>this.vert(L,q[0],q[1],0,0,0,1,q[2],q[3],[0,0,0,0]));L.I.push(b[0],b[1],b[2],b[0],b[2],b[3]);});return this;}
  // rótulo: txt con estilo; se dibuja en un atlas compartido por cuadra
  letra(x,y,z,w,h,txt,o={}){const r=this.rot()+(o.rot||0),p=this.w(x,z);this.l.push({x:p[0],y:this.oy+y,z:p[1],r,w,h,txt,...o,rot:0});return this;}
  hoja(tipo,x,y,z,esc=1,o={}){const p=this.w(x,z);this.ho.push([tipo,p[0],this.oy+y,p[1],esc,o.r??this.R()*6.28,o.col]);return this;}
  prop(n,x,y,z,rot=0,esc=1,choca){const p=this.w(x,z);this.pr.push([n,p[0],this.oy+y,p[1],this.rot()+rot,esc]);if(choca)this.choca(x,y,z,...(choca===true?[.6,1,.6]:choca));return this;}
  luz(x,y,z,colr=0xffc78a,i=1,al=16,siempre=false){const p=this.w(x,z);this.lu.push({x:p[0],y:this.oy+y,z:p[1],c:colr,i,al,siempre});return this;}
  choca(x,y,z,w,h,d,tag){const p=this.w(x,z);const c=Math.abs(this.c),s=Math.abs(this.s),W=w*c+d*s,D=w*s+d*c;this.col.push({x0:p[0]-W/2,x1:p[0]+W/2,z0:p[1]-D/2,z1:p[1]+D/2,y0:this.oy+y,y1:this.oy+y+h,tag:tag===true||tag===undefined?0:tag});return this;}
  accion(x,y,z,r,o){const p=this.w(x,z);this.act.push({x:p[0],y:this.oy+y,z:p[1],r,...o});return this;}
  malla(){const g=new THREE.Group();const mk=(L,mat,xn,xs,yn,ys,norm,ty)=>{if(!L.n)return null;const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(L.P,3));const N=new Int8Array(L.n*3);for(let i=0;i<N.length;i++)N[i]=Math.round(L.N[i]*127);q.setAttribute('normal',new THREE.BufferAttribute(N,3,true));q.setAttribute('uv',new THREE.Float32BufferAttribute(L.UV,2));q.setAttribute(xn,norm?new THREE.BufferAttribute(new Uint8Array(L.X),xs,true):new THREE.Float32BufferAttribute(L.X,xs));q.setAttribute(yn,ys===1?new THREE.BufferAttribute(new Uint8Array(L.Y),1,false):new THREE.Float32BufferAttribute(L.Y,ys));q.setIndex(L.n>65535?new THREE.Uint32BufferAttribute(L.I,1):new THREE.Uint16BufferAttribute(L.I,1));q.computeBoundingSphere();const m=new THREE.Mesh(q,mat);m.matrixAutoUpdate=false;m.receiveShadow=true;g.add(m);return m;};
    const a=mk(this.a,matMundo,'tinte',4,'capa',1,true);if(a){a.castShadow=true;a.userData.pre=1;}{const m=mk(this.v,matVent,'dat',4,'tam',2,false);if(m)m.castShadow=true;}{const L=this.g;if(L.n){L.Y=new Array(L.n).fill(0);const m=mk(L,matVidrio,'x1',4,'x2',1,false);m.renderOrder=4;m.receiveShadow=false;}}if(this.l.length)g.add(rotulos(this.l));return g;}
}
// ---------- rótulos
const FU={serif:'"Instrument Serif",Georgia,serif',sans:'"Inter Tight",system-ui,sans-serif',barl:'"Barlow Condensed","Arial Narrow",sans-serif'};
export function rotulos(L){const S=1024,rows=[];let x=0,y=0,hf=0;const cv=document.createElement('canvas');cv.width=S;const it=L.map(l=>{const H=l.px?l.px:l.w/l.h>9?40:l.w<1.2?56:72,W=Math.min(S,Math.max(24,Math.round(H*l.w/l.h)));if(x+W>S){x=0;y+=hf;hf=0;}const r={l,x,y,W,H};x+=W+2;hf=Math.max(hf,H+2);return r;});const HT=Math.max(64,Math.min(4096,2**Math.ceil(Math.log2(y+hf))));cv.height=HT;const g=cv.getContext('2d');
  for(const{l,x,y,W,H}of it){g.save();g.beginPath();g.rect(x,y,W,H);g.clip();const bg=l.bg??'#1b1a18',fg=l.fg??'#f3ead8';if(bg!=='no'){g.fillStyle=bg;g.fillRect(x,y,W,H);}if(l.borde){g.strokeStyle=fg;g.lineWidth=3;g.strokeRect(x+4,y+4,W-8,H-8);}if(l.dibuja)l.dibuja(g,x,y,W,H);else{let f=H*(l.tam||.62);const li=String(l.txt).split('\n');f/=Math.max(1,li.length*.9);do{g.font=(l.peso||600)+' '+f+'px '+FU[l.f||'barl'];f*=.94;}while(Math.max(...li.map(q=>g.measureText(q).width))>W*.92&&f>7);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';li.forEach((q,i)=>g.fillText(q,x+W/2,y+H*(.53+(i-(li.length-1)/2)*.42)));}g.restore();}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;const P=[],UV=[],N=[],C=[],I=[];it.forEach(({l,x,y,W,H})=>{const s=Math.sin(l.r),c=Math.cos(l.r),b=P.length/3,u0=(x+.5)/S,u1=(x+W-.5)/S,v0=1-(y+H-.5)/HT,v1=1-(y+.5)/HT;for(const[a,q,u,v]of[[-.5,0,u0,v0],[.5,0,u1,v0],[.5,1,u1,v1],[-.5,1,u0,v1]]){if(l.piso){P.push(l.x+a*l.w*c+(.5-q)*l.h*s,l.y,l.z-a*l.w*s+(.5-q)*l.h*c);N.push(0,1,0);}else{P.push(l.x+a*l.w*c,l.y+q*l.h,l.z-a*l.w*s);N.push(s,0,c);}UV.push(u,v);C.push(l.luz||0);}I.push(b,b+1,b+2,b,b+2,b+3);});
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));q.setAttribute('brillo',new THREE.Float32BufferAttribute(C,1));q.setIndex(I);
  const m=new THREE.MeshStandardMaterial({map:t,roughness:.55,transparent:L.some(l=>l.bg==='no'),alphaTest:.05,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.onBeforeCompile=s=>{s.uniforms.uNoche=U.uNoche;s.vertexShader='attribute float brillo;varying float vB;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvB=brillo;');s.fragmentShader='uniform float uNoche;varying float vB;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(vB<0.?-vB:vB*(.08+uNoche*1.7));');};m.customProgramCacheKey=()=>'rot';
  const o=new THREE.Mesh(q,m);o.receiveShadow=true;o.matrixAutoUpdate=false;o.userData.propia=1;return o;}
