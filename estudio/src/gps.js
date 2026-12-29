// La pantalla del tablero: el mapa con la ruta, la hora y la velocidad.
import {THREE,$} from './base.js';
import {P} from './jugador.js';
import {S,hora} from './estado.js';
let cv,tx,pl,due=null,t=0;
function monta(c){let m=null;c.g.traverse(q=>{if(!m&&q.isMesh&&q!==pl&&q.material&&q.material.emissive&&q.material.emissive.getHex()===0x3a6ea8)m=q;});due=c;if(pl&&pl.parent)pl.parent.remove(pl);if(!m)return;const b=new THREE.Box3().setFromBufferAttribute(m.geometry.attributes.position),s=b.getSize(new THREE.Vector3()),o=b.getCenter(new THREE.Vector3());if(!cv){cv=document.createElement('canvas');cv.width=320;cv.height=192;tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;pl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tx,color:0xb8b8b8}));}
  pl.scale.set(s.x*.95,s.y*.92,1);pl.rotation.set(0,Math.PI,0);pl.position.set(o.x,o.y,b.min.z-.003);m.parent.add(pl);}
export function tickGps(dt){const c=P.carro;if(!c||P.tp){return;}if(due!==c.c)monta(c.c);if(!pl||!pl.parent)return;t-=dt;if(t>0)return;t=.2;const m=$('#mapa canvas');if(!m)return;const g=cv.getContext('2d'),w=m.width;g.fillStyle='#14181b';g.fillRect(0,0,320,192);const k=w*.72,h=k*156/320;g.drawImage(m,(w-k)/2,(w-h)/2,k,h,0,0,320,156);g.fillStyle='rgba(16,18,20,.94)';g.fillRect(0,154,320,38);g.fillStyle='#efe7d8';g.font='600 22px "Inter Tight",sans-serif';g.textAlign='left';g.fillText(hora(S.min),12,181);g.textAlign='right';g.fillText(Math.round(Math.abs(c.v)*3.6)+' km/h',308,181);tx.needsUpdate=true;}
