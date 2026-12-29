js("mE.S.gear.camara=2;mE.S.min=600;mE.S.cont=0;mE.S.staff=mE.S.staff||{};Object.assign(mE.S.staff,{asist:2,recep:1,editor:1});mE.S.abierto=true;0")
q=js("(()=>{const e=mMU.sitio.estudio.W(-2,2);return e})()");ir(q[0],q[1])
def ver(nm,o,a,d,h=1.35,m=1.2,f=36):
    js("(()=>{const g=%s,r=g[3]+%f;window.C3=new mB.THREE.PerspectiveCamera(%f,innerWidth/innerHeight,.05,1500);C3.position.set(g[0]+Math.sin(r)*%f,g[1]+%f,g[2]+Math.cos(r)*%f);C3.lookAt(g[0],g[1]+%f,g[2]);C3.updateMatrixWorld();mCI.pinta(C3);mCI.pinta(C3)})();0"%(o,a,f,d,h,d,m));pg.screenshot(path=S+'/k_x%s.png'%nm)
for i in range(60):
    sim(1)
    if js("[...mCA.actores].length")>0 and js("!!mES.posando()"):break
print(i,js("[...mCA.actores].map(p=>[p.id,p.cl])"))
F="(()=>{const p=[...mCA.actores].find(p=>['andres','valeria'].includes(p.id))||[...mCA.actores][0],g=p.g;return[g.position.x,g.position.y,g.position.z,g.rotation.y]})()"
ver('0',F,.5,1.6);ver('1',F,-1.2,1.6);
js("mE.S.autos.push({id:1,t:'sedan',col:0x9a2222,x:mP.P.x,z:mP.P.z+14,y:0,r:0},{id:2,t:'moto',col:0x222222,x:mP.P.x+4,z:mP.P.z+14,y:0,r:0});0")
for i,t in enumerate(['sedan','moto']):
    js("(()=>{const a=mE.S.autos.find(a=>a.t==='%s');mP.teleporta(a.x+1.5,a.z,0);const c=mP.ponMio(a);mP.sube(a,c);mP.P.tp=true})();0"%t);sim(.8)
    G="(()=>{const g=mP.P.carro.c.g;return[g.position.x,g.position.y,g.position.z,g.rotation.y]})()"
    ver('%d'%(2+i*2),G,.7,2.6 if t=='moto' else 3.2);ver('%d'%(3+i*2),G,-.5 if t=='moto' else 1.35,1.9 if t=='moto' else 2.2,1.5,1.0)
    js("mP.baja&&mP.baja();0");sim(.5)
