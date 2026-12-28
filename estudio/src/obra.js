// Piezas de construcción: muros con huecos, techos, balcones, edificios y casas.
import {clamp} from './base.js';
export const PAL=[0xf3ead9,0xe9d3b0,0xd9a679,0xc9826a,0xe8dcc6,0xb9c4b4,0x9fb4bd,0xe6c98e,0xd8c0b0,0xcfd2cd,0xb5745c,0x8fa39a,0xe2b7a0,0xf0e2bf];
export const OSC=[0x3a322c,0x4a2f22,0x2d3a3c,0x5a2a24,0x2f3b2e,0x26282c];
// muro en el plano z, mirando hacia +z. huecos: {x,y,w,h,t} (x al centro). t: v ventana, p puerta, n nada, V vitrina, a abierto con vidrio
export function muro(T,x0,x1,y0,y1,z,H=[],o={}){
  const g=o.g??.22,ys=[y0,y1];H.forEach(q=>{ys.push(clamp(q.y,y0,y1),clamp(q.y+q.h,y0,y1));});const Y=[...new Set(ys.map(v=>+v.toFixed(3)))].sort((a,b)=>a-b);
  const din=o.din,ca=(a,b,c,d)=>{T.quad([a,c,z],[b,c,z],[b,d,z],[a,d,z],o);if(din)T.quad([b,c,z-g],[a,c,z-g],[a,d,z-g],[b,d,z-g],din);};
  for(let i=0;i<Y.length-1;i++){const c=Y[i],d=Y[i+1],m=(c+d)/2;const hs=H.filter(q=>q.y<m&&q.y+q.h>m).map(q=>[q.x-q.w/2,q.x+q.w/2]).sort((a,b)=>a[0]-b[0]);let x=x0;for(const[a,b]of hs){if(a>x+.01)ca(x,a,c,d);x=Math.max(x,b);}if(x<x1-.01)ca(x,x1,c,d);}
  const mc=o.marcoCol??0xe9e4d8;
  for(const q of H){const a=q.x-q.w/2,b=q.x+q.w/2,c=q.y,d=q.y+q.h,zi=din?z-g:z-Math.min(g,.16),r={capa:o.capa,col:o.col};
    T.quad([a,c,z],[a,c,zi],[a,d,zi],[a,d,z],r).quad([b,c,zi],[b,c,z],[b,d,z],[b,d,zi],r).quad([a,d,z],[a,d,zi],[b,d,zi],[b,d,z],r);if(c>y0+.02||q.t!=='p')T.quad([a,c,zi],[a,c,z],[b,c,z],[b,c,zi],r);
    if(q.t==='v'){T.vent(q.x,c,z-.13,q.w,q.h,q.k??0,q.m??.1);if(!o.sinRep)T.box(q.x,c-.09,z+.03,q.w+.24,.09,.16,{capa:'concreto',col:o.rep??mc});if(o.marco)marco(T,q.x,c,z,q.w,q.h,mc);if(o.contra)[-1,1].forEach(s=>T.box(q.x+s*(q.w/2+.24),c-.02,z+.03,.44,q.h+.04,.05,{capa:'madera',col:o.contra}));}
    else if(q.t==='V')T.vent(q.x,c,z-.12,q.w,q.h,2,q.m??.5);
    else if(q.t==='a'){T.vidrio(q.x,c,z-g*.5,q.w,q.h);const k={capa:'metal',col:o.aro??0x2a2826};T.box(q.x,c,z-g*.5,q.w,.06,.07,k);T.box(q.x,d-.06,z-g*.5,q.w,.06,.07,k);const n=Math.max(1,Math.round(q.w/1.5));for(let i=0;i<=n;i++)T.box(a+.03+(q.w-.06)*i/n,c,z-g*.5,.06,q.h,.07,k);}
    else if(q.t==='p')puerta(T,q.x,c,z-.12,q.w,q.h,q.col??0x5a3a26,q.est);
  }
  if(o.choca!==false&&(din||o.solido)){let hs=H.filter(q=>q.y<.4&&q.h>1.9&&(q.t==='n')).map(q=>[q.x-q.w/2,q.x+q.w/2]).sort((a,b)=>a[0]-b[0]),x=x0;const cz=(a,b,yy,hh)=>T.choca((a+b)/2,yy,z-g/2,b-a,hh,g);for(const[a,b]of hs){if(a>x)cz(x,a,y0,y1-y0);x=b;}if(x<x1)cz(x,x1,y0,y1-y0);hs.forEach(([a,b])=>{const q=H.find(k=>k.x-k.w/2===a);if(q)cz(a,b,q.y+q.h,y1-q.y-q.h);});}
}
export function marco(T,x,y,z,w,h,col=0xe9e4d8){const k={capa:'yeso',col};T.box(x,y+h,z+.02,w+.26,.13,.08,k);[-1,1].forEach(s=>T.box(x+s*(w/2+.065),y,z+.02,.13,h,.07,k));}
export function puerta(T,x,y,z,w,h,col,est){if(est==='cortina'){T.quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],{capa:'cortina',col});return;}if(est==='vidrio'){T.vent(x,y,z,w,h,3,.5);return;}
  const k={capa:'madera',col};T.quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],{...k,girar:0});const n=w>1.4?2:1;for(let i=0;i<n;i++){const cx=x-w/2+w/n*(i+.5),pw=w/n;[[.12,.38],[.55,.38]].forEach(([a,b])=>T.box(cx,y+h*a,z+.02,pw*.62,h*b*.92,.035,{...k,col}));T.bola(cx+(n>1?(i?-1:1):1)*pw*.4,y+h*.46,z+.07,.035,{capa:'metal',col:0xd8b46a,n:6});}T.box(x,y+h,z,w+.1,.06,.08,k);}
export function cornisa(T,x0,x1,y,z,col=0xe9e4d8,p=.22,h=.3){T.box((x0+x1)/2,y,z+p/2-.05,x1-x0+p*2,h*.55,p+.1,{capa:'yeso',col});T.box((x0+x1)/2,y+h*.55,z+p*.8-.05,x1-x0+p*3,h*.45,p*1.6+.1,{capa:'yeso',col});}
export function techoTeja(T,w,d,y,o={}){// a dos aguas, cumbrera a lo largo de x; centro en 0
  const v=o.v??.55,hw=w/2+v,hd=d/2+v,al=o.al??Math.min(2.2,d*.22),e=.12,k={capa:o.capa||'teja',col:o.col??0xffffff,incl:1},b=y-v*al/(d/2);
  T.quad([-hw,b,hd],[hw,b,hd],[hw,y+al,0],[-hw,y+al,0],k).quad([hw,b,-hd],[-hw,b,-hd],[-hw,y+al,0],[hw,y+al,0],k);
  const m={capa:'tablas',col:0xcbb9a0};T.quad([-hw,b-e,hd],[-hw,y+al-e,0],[hw,y+al-e,0],[hw,b-e,hd],m).quad([hw,b-e,-hd],[hw,y+al-e,0],[-hw,y+al-e,0],[-hw,b-e,-hd],m);
  T.box(0,b-e-.04,hd,hw*2,e+.06,.06,{capa:'tablas',col:0x9a7a5a}).box(0,b-e-.04,-hd,hw*2,e+.06,.06,{capa:'tablas',col:0x9a7a5a});for(const s of[-1,1])for(const q of[-1,1])T.quad([s*hw,b-e,q*hd],[s*hw,b,q*hd],[s*hw,y+al,0],[s*hw,y+al-e,0],{capa:'tablas',col:0x9a7a5a}).quad([s*hw,y+al-e,0],[s*hw,y+al,0],[s*hw,b,q*hd],[s*hw,b-e,q*hd],{capa:'tablas',col:0x9a7a5a});
  T.box(0,y+al-.05,0,hw*2,.14,.3,{capa:'teja',col:0xd8c8c0});
  const pw={capa:o.pared||'yeso',col:o.pcol??0xf3ead9};for(const s of[-1,1])T.en(s*(w/2),0,0,s*Math.PI/2,()=>T.quad([-d/2,y-.01,0],[d/2,y-.01,0],[0,y+al-.1,0],[0,y+al-.1,0],pw));return al;}
export function techoPlano(T,w,d,y,cz,R,o={}){T.quad([-w/2,y,cz+d/2],[w/2,y,cz+d/2],[w/2,y,cz-d/2],[-w/2,y,cz-d/2],{capa:'concpiso',col:o.col??0xb8b4ac});const p=o.p??.7,k={capa:o.capa||'yeso',col:o.pcol??0xe0dacb};T.box(0,y,cz+d/2-.1,w,p,.2,k).box(0,y,cz-d/2+.1,w,p,.2,k).box(-w/2+.1,y,cz,.2,p,d-.4,k).box(w/2-.1,y,cz,.2,p,d-.4,k);
  if(o.cosas!==false){const n=R.i(1,3);for(let i=0;i<n;i++)T.prop('exterior_aircon_unit',R.r(-w/2+1.4,w/2-1.4),y,cz+R.r(-d/2+1.5,d/2-1.5),R.i(0,3)*1.57,1.2);if(R.s(.45)){const x=R.r(-w/4,w/4),z=cz+R.r(-d/4,d/4);T.cil(x,y+1.1,z,.8,1.7,{capa:'metal',col:0x2c3a46,n:14});[-.5,.5].forEach(a=>[-.5,.5].forEach(b=>T.box(x+a,y,z+b,.09,1.1,.09,{capa:'metal',col:0x777777})));}if(R.s(.5))T.box(R.r(-w/4,w/4),y,cz-d/4,2.6,2.3,2.4,{capa:'yeso',col:0xd8d2c4});}}
export function toldo(T,x,y,z,w,c1=0xb23a2e,c2=0xf3ead8,p=1.35){const n=Math.max(2,Math.round(w/.5)),s=w/n;for(let i=0;i<n;i++){const a=x-w/2+i*s,b=a+s,k={capa:'tela',col:i%2?c2:c1,incl:1};T.quad([a,y-.5,z+p],[b,y-.5,z+p],[b,y,z],[a,y,z],k).quad([a,y-.52,z+p],[a,y-.02,z],[b,y-.02,z],[b,y-.52,z+p],k).quad([a,y-.74,z+p],[b,y-.74,z+p],[b,y-.5,z+p],[a,y-.5,z+p],k);}[-1,1].forEach(q=>T.tubo([[x+q*w/2,y-.52,z+p-.03],[x+q*w/2,y-.05,z]],.02,{col:0x555555}));}
export function balcon(T,x,y,z,w,p=1.0,col=0x2a2826){T.box(x,y-.14,z+p/2,w,.14,p,{capa:'concreto',col:0xd8d2c4});const k={capa:'metal',col};T.box(x,y+.98,z+p-.04,w,.05,.05,k);const n=Math.round(w/.16);for(let i=0;i<=n;i++)T.box(x-w/2+.02+(w-.04)*i/n,y,z+p-.04,.02,.98,.02,{...k,sin:'bt'});[-1,1].forEach(s=>{T.box(x+s*(w/2-.025),y+.98,z+p/2,.05,.05,p,k);for(let i=1;i<5;i++)T.box(x+s*(w/2-.025),y,z+p*i/5,.02,.98,.02,{...k,sin:'bt'});});}
export function mata(T,x,y,z,n=5,r=.5,col){for(let i=0;i<n;i++)T.hoja(0,x+(T.R()-.5)*r*1.4,y+r*(.35+T.R()*.7),z+(T.R()-.5)*r*1.4,r*(1.3+T.R()*.7),{col});}
const NEG=['Bazar Lupita','Óptica Clara','Librería Tinta','Zapatería Paso Fino','Farmacia Alba','Sastrería Mora','Panadería El Trigal','Ferretería Central','Heladería Nieve','Barbería Don Lalo','Música y Cuerda','Soda Doña Lela','Boutique Aurora','Tienda Mar y Monte','Café Volcán','Joyería Quetzal','Flores de Abril','Telas La Económica','Foto Express','Pizzería Vesubio','Relojería Exacta','Cevichería La Ola','Bicicentro','Casa de Empeño','Papelería Norma','Muebles Roble','Lavandería Burbuja','Dulces Doña Marta','Té y Tisana','Vinilos del Sótano','Agencia Meridiano','Academia Sol y Luna'];
const RC=[[0x1c1b19,0xf0e4cc],[0x7c2018,0xf6e8d0],[0x1f3b3a,0xf0d9a4],[0xe9ddc4,0x2a211a],[0x24344e,0xf2e6cf],[0xc98a2b,0x201a12],[0x3b2a4a,0xf0dcc8]];
// edificio de ciudad: frente en z=0 mirando a +z, cuerpo hacia atrás
export function edificio(T,w,d,o={}){
  const R=T.R,pi=o.pisos??R.i(2,5),h0=o.h0??R.r(3.7,4.3),hp=o.hp??R.r(2.95,3.3),H=h0+pi*hp-hp+0,est=o.est??R.p(['yeso','yeso','estuco','ladrillo','ladrillo2','concreto','ladriblanco','yesogasto']);
  const col=o.col??(['yeso','estuco','yesogasto'].includes(est)?R.p(PAL):est==='concreto'?R.p([0xffffff,0xe8e0d4,0xd0d4d6]):0xffffff),k={capa:est,col,marcoCol:R.p([0xf3ede0,0xe6dccb,0x3a3734,0xd8cfc0])},mcol=R.p([0,.4,.4,1]);
  const nv=Math.max(2,Math.round(w/R.r(2.5,3.4))),paso=w/nv,vw=Math.min(paso*.62,R.r(1.0,1.7)),vh=R.r(1.35,1.75),bal=R.s(.38),alt=R.s(.5);
  // planta baja comercial
  const loc=Math.max(1,Math.round(w/R.r(6,9))),lw=w/loc,H0=[];const zoc=R.p([0x3a3734,0x5a4a3e,0x7a2a22,0x2f4a48,0x8a8478]);
  for(let i=0;i<loc;i++){const x=-w/2+lw*(i+.5),cer=R.s(.14);if(cer)H0.push({x,y:0,w:lw*.72,h:2.8,t:'p',est:'cortina',col:R.p([0x9a9a96,0x6a7a80,0x8a4a3a])});else{const pl=R.s(.5)?-1:1;H0.push({x:x-pl*lw*.14,y:.45,w:lw*.5,h:2.35,t:'V',m:R()},{x:x+pl*lw*.29,y:0,w:Math.min(1.15,lw*.2),h:2.75,t:'p',est:'vidrio'});}
    const c=R.p(RC),n=T.negocio?T.negocio(R):R.p(NEG);if(!o.sinRot){T.letra(x,3.02,.10,lw*.78,.56,n,{bg:'#'+c[0].toString(16).padStart(6,'0'),fg:'#'+c[1].toString(16).padStart(6,'0'),f:R.p(['barl','barl','serif','sans']),luz:R.s(.6)?.9:0});T.box(x,3.0,.045,lw*.8,.6,.09,{capa:'metal',col:c[0]});}
    if(!cer&&R.s(.55))toldo(T,x,2.98,.05,lw*.76,R.p([0xb23a2e,0x2f5a4a,0x27466a,0xc98a2b,0x5a4a3e]),R.s(.6)?0xf3ead8:0x3a3734);
    T.luz(x,2.7,.9,0xffd7a2,.55,9);}
  muro(T,-w/2,w/2,0,h0,0,H0,{...k,capa:R.s(.5)?est:'marmol',col:R.s(.5)?col:zoc});
  T.box(0,h0-.12,.06,w+.05,.24,.18,{capa:'concreto',col:0xe4dccb});
  // pisos
  for(let p=1;p<pi;p++){const y=h0+(p-1)*hp,Hs=[];for(let i=0;i<nv;i++){const x=-w/2+paso*(i+.5),b=bal&&(alt?i%2===p%2:i%3===1);if(b){Hs.push({x,y:y+.05,w:vw*1.05,h:2.25,t:'v',k:1,m:mcol});balcon(T,x,y+.05,0,Math.min(paso*.92,vw+1.1));if(R.s(.4))mata(T,x+R.r(-.5,.5),y+.05,.75,3,.28);if(R.s(.12))T.box(x,y+.35,.9,vw,.7,.02,{capa:'tela',col:R.p(PAL)});}else Hs.push({x,y:y+.85,w:vw,h:vh,t:'v',k:vw>1.3?0:1,m:mcol});}
    muro(T,-w/2,w/2,y,y+hp,0,Hs,{...k,marco:R.s(.0)||o.marco,rep:k.marcoCol});if(R.s(.25))T.box(0,y-.04,.03,w,.1,.1,{capa:'yeso',col:k.marcoCol});if(R.s(.3))T.prop('exterior_aircon_unit',-w/2+paso*(R.i(0,nv-1)+1)-paso*.02,y+.4,.24,0,.7);}
  cornisa(T,-w/2,w/2,H-.05,0,k.marcoCol,R.r(.16,.34),R.r(.25,.45));
  // costados y espalda: ciegos en medianera, con ventanas si se ven
  const lado=(rot,x,z,an,vis)=>T.en(x,0,z,rot,()=>{const Hs=[];if(vis){const m=Math.max(1,Math.round(an/3.4));for(let p=0;p<pi;p++)for(let i=0;i<m;i++)if(p||vis===2)Hs.push({x:-an/2+an/m*(i+.5),y:p?h0+(p-1)*hp+.85:1.1,w:1.1,h:1.4,t:'v',k:1,m:mcol});}muro(T,-an/2,an/2,0,H,0,Hs,{...k,rep:k.marcoCol});});
  lado(Math.PI/2,w/2,-d/2,d,o.vd);lado(-Math.PI/2,-w/2,-d/2,d,o.vi);lado(Math.PI,0,-d,w,2);
  techoPlano(T,w,d,H,-d/2,R,{capa:est,pcol:col});T.choca(0,0,-d/2,w,H+.7,d,'techo');return H;
}
export function casa(T,w,d,o={}){const R=T.R,cw=Math.min(w-3.2,R.r(8.5,11)),cd=Math.min(d-8,R.r(7.5,9.5)),z0=-5.2,pi=o.pisos??(R.s(.35)?2:1),h=2.9*pi+.2,col=o.col??R.p(PAL),est=R.p(['yeso','yeso','estuco','ladriblanco','tablas']),k={capa:est,col:est==='tablas'?R.p([0xffffff,0xf4e8d8,0xc9d6d2]):col,marcoCol:0xf6f1e6,marco:1,contra:R.s(.4)?R.p(OSC.concat([0x3f6b5c,0x7a3b2c])):0};
  const px=R.p([-1,1])*cw*.18;
  T.en(0,0,z0,0,()=>{const Hs=[{x:px,y:.12,w:1.0,h:2.15,t:'p',col:R.p([0x5a3a26,0x7a2f22,0x2f4f4a,0x2c2a28])},{x:-Math.sign(px)*cw*.27,y:1,w:1.7,h:1.3,t:'v',k:0,m:0},{x:Math.sign(px)*cw*.40,y:1,w:1,h:1.3,t:'v',k:1,m:0}];if(pi>1)[-.3,0,.3].forEach(q=>Hs.push({x:q*cw,y:3.9,w:1.2,h:1.3,t:'v',k:0,m:0}));
    muro(T,-cw/2,cw/2,0,h,0,Hs,k);const sd=(r,x,z,a)=>T.en(x,0,z,r,()=>muro(T,-a/2,a/2,0,h,0,[{x:-a*.22,y:1,w:1.1,h:1.2,t:'v',k:1,m:0},{x:a*.24,y:1,w:1.1,h:1.2,t:'v',k:1,m:0}].concat(pi>1?[{x:0,y:3.9,w:1.1,h:1.2,t:'v',k:1,m:0}]:[]),k));sd(Math.PI/2,cw/2,-cd/2,cd);sd(-Math.PI/2,-cw/2,-cd/2,cd);sd(Math.PI,0,-cd,cw);
    T.en(0,0,-cd/2,0,()=>techoTeja(T,cw,cd,h,{capa:R.s(.6)?'teja':'zinc',col:R.p([0xffffff,0xd8c0b8,0xb07060]),pared:k.capa,pcol:k.col}));
    // corredor con pilares
    const pw=cw*.62;T.box(px*.5,0,.95,pw,.14,1.9,{capa:'baldosa',col:0xe0b8a0});const te={capa:'zinc',col:0xc8b0a4,incl:1};T.quad([px*.5-pw/2-.2,2.42,2.1],[px*.5+pw/2+.2,2.42,2.1],[px*.5+pw/2+.2,2.86,0],[px*.5-pw/2-.2,2.86,0],te).quad([px*.5-pw/2-.2,2.38,2.1],[px*.5-pw/2-.2,2.82,0],[px*.5+pw/2+.2,2.82,0],[px*.5+pw/2+.2,2.38,2.1],{capa:'tablas'});[-1,1].forEach(s=>T.box(px*.5+s*(pw/2-.1),.14,1.85,.14,2.3,.14,{capa:'madclara',col:0xf0e4d0}));T.luz(px,2.3,1,0xffd09a,.6,8);if(R.s(.5))T.prop('plastic_monobloc_chair_01',px*.5-1,.14,1,R.r(-.5,.5));
    T.choca(0,0,-cd/2,cw,h,cd);});
  // jardín, tapia y entrada
  T.quad([-w/2,.02,0],[w/2,.02,0],[w/2,.02,-d],[-w/2,.02,-d],{capa:'pasto',uvw:1});T.quad([px-.7,.05,0],[px+.7,.05,0],[px+.7,.05,z0+1.9],[px-.7,.05,z0+1.9],{capa:'acera'});
  const tc={capa:R.p(['yeso','ladrillo','bloque']),col:R.p(PAL)},ab=R.s(.5);const seg=(a,b)=>{if(b-a<.2)return;const m=(a+b)/2;T.box(m,0,-.12,b-a,ab?.55:1.0,.18,{...tc,choca:1});if(ab){const n=Math.round((b-a)/.14);for(let i=0;i<=n;i++)T.box(a+(b-a)*i/n,.55,-.12,.02,.85,.02,{capa:'metal',col:0x33302c,sin:'bt'});T.box(m,1.36,-.12,b-a,.04,.04,{capa:'metal',col:0x33302c});}};seg(-w/2,px-.75);seg(px+.75,w/2);
  [-1,1].forEach(s=>T.box(s*(w/2-.06),0,-d/2,.12,1.7,d,{...tc,choca:1}));
  for(let i=0;i<R.i(2,4);i++)mata(T,R.r(-w/2+.8,w/2-.8),0,-R.r(.9,2.4),4,R.r(.35,.6));if(R.s(.6))T.arbol&&T.arbol(R.p([-1,1])*(w/2-1.8),-2.6,R.i(0,2),R.r(.5,.75));}
export function nave(T,w,d,h,o={}){const R=T.R,k={capa:o.capa||R.p(['zinc','zinc','bloque','ladrillo2']),col:o.col??R.p([0xffffff,0xc9d4da,0xd8c8b0,0x9fb0b4])};const n=o.puertas??2,Hs=[];for(let i=0;i<n;i++)Hs.push({x:-w/2+w/n*(i+.5),y:0,w:Math.min(4,w/n*.7),h:Math.min(3.8,h*.75),t:'p',est:'cortina',col:R.p([0x8a9298,0x3f6a86,0xb0553c])});
  muro(T,-w/2,w/2,0,h,0,Hs.concat([]),k);T.en(w/2,0,-d/2,Math.PI/2,()=>muro(T,-d/2,d/2,0,h,0,[-.3,0,.3].map(q=>({x:q*d,y:h-1.5,w:2,h:.8,t:'v',k:0,m:.4})),k));T.en(-w/2,0,-d/2,-Math.PI/2,()=>muro(T,-d/2,d/2,0,h,0,[-.3,0,.3].map(q=>({x:q*d,y:h-1.5,w:2,h:.8,t:'v',k:0,m:.4})),k));T.en(0,0,-d,Math.PI,()=>muro(T,-w/2,w/2,0,h,0,[],k));
  T.en(0,0,-d/2,Math.PI/2*(o.giro?1:0),()=>techoTeja(T,o.giro?d:w,o.giro?w:d,h,{capa:'zinc',al:1.3,v:.3,pared:k.capa,pcol:k.col}));T.choca(0,0,-d/2,w,h,d);T.luz(0,h-.6,1,0xffe2b8,.8,14);}
// local en el que se puede entrar: devuelve con el origen en el centro del piso interior
export function local(T,w,d,h,o,dentro){const g=.24,k={capa:o.capa||'yeso',col:o.col??0xf0e4d0,marcoCol:o.marco??0xf3ede0},din={capa:o.dcapa||'yeso',col:o.dcol??0xf4eee2},pw=o.pw??1.7,px=o.px??0,Hs=[{x:px,y:0,w:pw,h:o.ph??2.5,t:'n'}];
  const vh=o.vh??2.05,vy=o.vy??.55;const lv=(a,b)=>{const m=b-a-.9;if(m>1&&o.vit!==0){const n=Math.max(1,Math.round(m/(o.vmax??4.2))),s=m/n;for(let i=0;i<n;i++)Hs.push({x:a+.45+s*(i+.5),y:vy,w:s-.3,h:vh,t:'a'});}};lv(-w/2,px-pw/2);lv(px+pw/2,w/2);(o.mas||[]).forEach(q=>Hs.push(q));
  muro(T,-w/2,w/2,0,h,0,Hs,{...k,g,din,aro:o.aro});const L=(r,x,z,a,H2=[])=>T.en(x,0,z,r,()=>muro(T,-a/2,a/2,0,h,0,H2,{...k,g,din}));L(Math.PI/2,w/2,-d/2,d,o.hd);L(-Math.PI/2,-w/2,-d/2,d,o.hi);L(Math.PI,0,-d,w,o.ha);
  T.quad([-w/2+g,.055,0],[w/2-g,.055,0],[w/2-g,.055,-d+g],[-w/2+g,.055,-d+g],{capa:o.piso||'parquet',col:o.pcol??0xffffff});if(!o.sinCielo)T.quad([-w/2,h-.02,-d],[w/2,h-.02,-d],[w/2,h-.02,0],[-w/2,h-.02,0],{capa:o.cielo||'yeso',col:o.ccol??0xf4f0e8});
  [[-w/2+g+.02,-d/2,.05,d-.5],[w/2-g-.02,-d/2,.05,d-.5],[0,-d+g+.02,w-.5,.05]].forEach(([x,z,a,b])=>T.box(x,.03,z,a,.11,b,{capa:'madera',col:o.rod??0xd8c8b8}));
  if(!o.sinTecho){if(o.teja)T.en(0,0,-d/2,0,()=>techoTeja(T,w,d,h,{pared:k.capa,pcol:k.col,capa:o.teja===2?'zinc':'teja'}));else{techoPlano(T,w,d,h+.02,-d/2,T.R,{capa:k.capa,pcol:k.col});cornisa(T,-w/2,w/2,h-.1,0,k.marcoCol,.2,.3);}}
  if(!o.sinColTecho)T.choca(0,h,-d/2,w,.4,d,'techo');T.dentro&&T.dentro(0,-d/2,w,d,h);
  const nl=Math.max(1,Math.round(w/6)),ml=Math.max(1,Math.round(d/6));for(let i=0;i<nl;i++)for(let j=0;j<ml;j++){const x=-w/2+w/nl*(i+.5),z=-d+d/ml*(j+.5);if(!o.sinLuz){T.box(x,h-.07,z,.9,.05,.9,{capa:'metal',col:0xfff0d8,luz:.92,sin:'t',abajo:1});T.luz(x,h-.45,z,o.luz??0xffe0b4,o.li??1.1,11,true);}}
  T.en(0,.055,-d/2,0,()=>dentro(T,w-g*2,d-g*2,h));
}
export {NEG};
