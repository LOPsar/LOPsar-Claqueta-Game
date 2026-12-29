js("mE.S.dia=3;mE.S.fl.cinev=1;mE.S.gear.camara=0;mE.S.min=660;0")
h2=4.6;V=[(1.6,-3.2,h2,-.7),(7.6,-3.6,h2,-1.75),(-2,1,h2,1.45),(-7.6,-3.4,0,1.45)]
for i,(x,z,y,a) in enumerate(V):
    q=js("(()=>{const e=mES.E.w(%f,%f);return[e.x,e.z,e.y]})()"%(x,z));js("mP.teleporta(%f,%f,0,%f);mP.P.yaw=%f;mP.P.pitch=.03;mE.S.sel=8;0"%(q[0],q[1],q[2]+y+.05,a));sim(1.3);cierra();js("document.querySelectorAll('.vent').forEach(v=>v.remove());document.body.classList.add('sinhud');0");foto('k_x%d'%i)
