js("mE.S.dia=3;mE.S.min=560;mE.S.fl.cinev=1;0")
q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='parque');return[l.mk[0],l.mk[1],l.x,l.z]})()");ir(q[0],q[1]);sim(1)
V=[(0,560,'parque',2.2),(1,1035,'parque',.6),(0,700,'plaza',0),(0,640,'muelle',0),(0,1000,'refugio',0),(0,800,'universidad',0)]
for i,(p,h,t,a) in enumerate(V):
    q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='%s')||mMU.LUGARES[%d];return[l.mk[0],l.mk[1],l.x,l.z]})()"%(t,i*7));js("mE.S.min=%d;0"%h);ir(q[0],q[1]);js("mP.P.yaw=Math.atan2(-(%f-mP.P.x),-(%f-mP.P.z))+%f;mP.P.pitch=-.03;0"%(q[2],q[3],a));sim(1.6);cierra();js("document.querySelectorAll('.vent').forEach(v=>v.remove());document.body.classList.add('sinhud');0");foto('k_x%d'%i)
