exec(open('/home/claude/t/juega.py').read())
js("mE.S.xp=2500;window.RR=mCI.rend();0")
js("""window.med=()=>{const r=RR.info;const T=n=>{const a=[];for(let i=0;i<n;i++){const t=performance.now();J.sinPinta=true;J.paso(.016,performance.now());a.push(performance.now()-t);}J.sinPinta=false;a.sort((x,y)=>x-y);return[a[n>>1].toFixed(1),a[n*.95|0].toFixed(1)];};const cpu=T(120);r.reset();const t=performance.now();mCI.pinta(mP.cam);const p=performance.now()-t;let ob=0,vi=0,sk=0,sm=0;mMU.escena.traverse(o=>{ob++;});mMU.escena.traverseVisible(o=>{vi++;if(o.isSkinnedMesh)sk++;if(o.isMesh&&o.castShadow)sm++;});return JSON.stringify({cpu,pinta:p.toFixed(0),calls:r.render.calls,tri:(r.render.triangles/1e6).toFixed(2),ob,vi,sk,sm,geo:r.memory.geometries,tex:r.memory.textures,prog:r.programs.length,heap:(performance.memory.usedJSHeapSize/1e6)|0});};0""")
def m(n):
    sim(1.5);js("mCI.pinta(mP.cam);0");print(n,js("med()"),flush=True)
L=js("mMU.LUGARES.map(l=>[l.id,l.mk[0],l.mk[1],l.tipo])");D={}
for l in L:D.setdefault(l[3],l)
js("mE.S.min=690;0");casa=js("mMU.sitio.estudio.W(-2,2)");ir(casa[0],casa[1]);m('estudio')
ir(60,30,.8);m('centro dia')
for t in('parque','mercado','playa','cascada','feria','puerto','noria'):
    if t in D:ir(D[t][1],D[t][2],.8);m(t)
js("mE.S.min=1290;0");ir(60,30,.8);m('centro noche');js("mAC.H.lluvia=1;0")
for i in range(6):sim(3)
m('noche lluvia');js("mAC.H.lluvia=0;mE.S.min=690;0")
for v in range(3):
    for t in D:
        ir(D[t][1],D[t][2],.8);sim(1)
    ir(60,30,.8);m('tras viaje %d'%v)
