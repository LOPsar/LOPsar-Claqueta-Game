js("mE.S.gear.camara=2;mE.S.min=600;0");q=js("(()=>{const e=mMU.sitio.estudio.W(-2,2);return e})()");ir(q[0],q[1])
js("mE.S.autos.push({id:1,t:'sedan',col:0x9a2222,x:mP.P.x,z:mP.P.z+14,y:0,r:0},{id:2,t:'moto',col:0x222222,x:mP.P.x+4,z:mP.P.z+14,y:0,r:0});0")
n=0
for t in ['sedan','moto']:
    js("(()=>{const a=mE.S.autos.find(a=>a.t==='%s');mP.teleporta(a.x+1.5,a.z,0);const c=mP.ponMio(a);mP.sube(a,c);mP.P.tp=false})();0"%t);sim(.8);foto('k_x%d'%n);js("mP.P.tp=true;0");sim(.8);foto('k_x%d'%(n+1));n+=2
    js("mP.P.tp=false;mP.baja&&mP.baja();0");sim(.5)
# motos del tránsito
for i in range(40):
    sim(1)
    r=js("(()=>{const m=(mCA.trafico||mCA.autos||[]).find(a=>a.t==='moto'&&a.con);return m?1:0})()")
    if r:break
print(js("Object.keys(mCA)"))
