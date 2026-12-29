# vistas de juego para juzgar gráficos: calles, plaza, interior, gente
V=[('calle dia','estudio',600,0,-14,0.0),('calle tarde','cafe',1050,3,8,.4),('mercado','mercado',660,0,6,0),('playa','playa',1070,0,4,0),('parque','parque',540,0,5,0),('noche','restaurante',1290,0,10,0),('interior cafe','cafe',700,0,-3,0),('mirador','mirador',420,0,3,0)]
js("mE.S.dia=3;mE.S.gear.camara=0;document.body.classList.add('sinhud');0")
for i,(n,t,h,dx,dz,dy) in enumerate(V):
    js("mE.S.min=%d;0"%h)
    if t=='estudio':q=js("(()=>{const e=mMU.sitio.estudio.W(0,-16);const c=mMU.sitio.estudio.W(-14,0);return[e[0],e[1],c[0],c[1]]})()")
    else:q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='%s');return[l.mk[0],l.mk[1],l.x,l.z]})()"%t)
    ir(q[0],q[1]);js("mP.P.yaw=Math.atan2(-(%f-mP.P.x),-(%f-mP.P.z))+%f;mP.P.pitch=.02;mE.S.sel=8;0"%(q[2],q[3],dy));sim(1.5);js("document.body.classList.add('sinhud');0");foto('k_x%d'%i)
