js("mE.S.dia=3;mE.S.fl.cinev=1;mE.S.gear.camara=0;0")
V=[('estudio',600,2,3,2.4,0),('estudio',600,4,-4,.4,0),('estudio',600,-4,4,-.8,2.9),('calle',780,0,0,1.57,0),('calle',1090,0,0,1.57,0),('calle',1260,0,0,1.57,0),('restaurante',760,0,0,0,0),('biblioteca',760,0,0,0,0),('hotel',760,0,0,0,0),('casa',600,0,0,0,0)]
for i,(t,h,x,z,a,y) in enumerate(V):
    js("mE.S.min=%d;0"%h)
    if t in('estudio','calle'):
        q=js("(()=>{const e=mMU.sitio.estudio.W(%f,%f);return[e[0],e[1]]})()"%((x,z) if t=='estudio' else (-9,-13)))
        ir(*q)
        if y:js("mP.P.y+=%f;0"%y)
        js("mP.P.yaw=%f;0"%a)
    else:
        q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='%s')||mMU.LUGARES[3];return[l.mk[0],l.mk[1],l.x,l.z]})()"%t);ir((q[0]*.35+q[2]*.65),(q[1]*.35+q[3]*.65));js("mP.P.yaw=Math.atan2(-(%f-mP.P.x),-(%f-mP.P.z));0"%(q[2],q[3]))
    js("mP.P.pitch=.02;mE.S.sel=8;0");sim(1.5);cierra();js("document.querySelectorAll('.vent').forEach(v=>v.remove());document.body.classList.add('sinhud');0");foto('k_x%d'%i)
