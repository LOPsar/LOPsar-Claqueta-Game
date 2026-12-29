L=js("(()=>{const o={};for(const l of mMU.LUGARES)if(!o[l.tipo])o[l.tipo]=l.id;return Object.entries(o)})()");print(len(L))
a=int(os.environ.get('A','0'));js("mE.S.min=%s;mE.S.dia=3;0"%os.environ.get('H','1290'))
for i,(t,id) in enumerate(([q for q in L if q[0] in os.environ['SO'].split(',')] if os.environ.get('SO') else L[a:a+24])):
    q=js("(()=>{const l=mMU.LUG_ID['%s'];return[l.mk[0],l.mk[1],l.x,l.z]})()"%id);js("mE.S.min=%s;0"%os.environ.get('H','1290'));ir(q[0],q[1])
    js("mP.P.yaw=Math.atan2(-(%f-mP.P.x),-(%f-mP.P.z));mP.P.pitch=.03;document.body.classList.add('sinhud');0"%(q[2],q[3]));sim(.6);foto('k_x%02d'%i);print(i,t,end=' ')
