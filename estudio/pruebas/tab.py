js("mE.S.min=600;0");q=js("(()=>{const e=mMU.sitio.estudio.W(-2,2);return e})()");ir(q[0],q[1])
for i,t in enumerate(['sedan','hatch','suv','pickup']):
    js("mE.S.autos=[{id:%d,t:'%s',col:0x9a2222,x:mP.P.x-6,z:mP.P.z+20,y:0,r:Math.PI/2}];0"%(i,t))
    try:js("(()=>{const a=mE.S.autos[0];mP.teleporta(a.x+1.5,a.z+2,0);const c=mP.ponMio(a);mP.sube(a,c);mP.P.tp=false})();0");sim(.6);js("mP.P.pitch=-.22;0");sim(.2);foto('k_x%d'%i)
    except Exception as e:print(t,str(e)[:100])
    js("mP.baja();0");sim(.5);ir(q[0],q[1])
