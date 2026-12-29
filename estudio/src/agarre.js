// Cómo se sostienen las cosas.
import {V3} from './base.js';
// una cámara de verdad se sostiene con la derecha en la empuñadura y la izquierda debajo del lente
export function cogeCam(p,k,n){k.updateWorldMatrix(true,true);const[X,Y,Z]=[V3(),V3(),V3()];k.matrixWorld.extractBasis(X,Y,Z);const fw=Z.clone().negate(),pt=(x,y,z)=>V3(x,y,z).applyMatrix4(k.matrixWorld),q=k.userData,pon=(l,C,f,n,h,cod)=>{f=f.clone().normalize();p.mano(l,C.addScaledVector(f,-.084*p.esc).addScaledVector(n,-h),1,cod,0);p.palma(l,f,n);};
  const g=n<=2?[.058,-.006,0]:[q.der[0],q.der[1]+.02,q.der[2]];pon('R',pt(...g),fw.clone().addScaledVector(X,-.12),X.clone().negate(),.028,V3(-.6,-1,-.1));if(n<=2)pon('L',pt(-.026,-.008,-.052),X.clone().multiplyScalar(.95).addScaledVector(fw,.18),Y.clone(),.036,V3(.35,-1,0));else pon('L',pt(q.izq[0],q.izq[1]+.02,q.izq[2]),fw.clone().addScaledVector(X,.12),X.clone(),.028,V3(.6,-1,-.1));}
