exec(open('/home/claude/t/juega.py').read())
js("""window.RR=mCI.rend();window.cro=(n)=>{const g=RR.getContext(),b=new Uint8Array(4);mCI.pinta(mP.cam);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);const t=performance.now();for(let i=0;i<n;i++){mCI.pinta(mP.cam);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);}return Math.round((performance.now()-t)/n)};window.cu=()=>{const r=RR.info;let c=0,t=0;for(let i=0;i<6;i++){r.reset();mCI.pinta(mP.cam);c+=r.render.calls;t+=r.render.triangles;}return Math.round(c/6)+' llamadas '+(t/6e6).toFixed(2)+'M podadas '+mCI.podadas};0""")
c=js("mMU.sitio.estudio.W(-2,2)")
for n,x,z,mi in(('estudio',c[0],c[1],690),('centro',60,30,690),('noche',60,30,1290)):
    js("mE.S.min=%d;0"%mi);ir(x,z,0 if n=='estudio' else .8);sim(2)
    for v in((0,1,2,3,4,5) if n!='noche' else (0,3)):
        js("mB.opc.niv=%d;mCR.Carro.lim=mCI.NIV[%d].car;mCI.tam();0"%(v,v));sim(.4);print(n,v,js("cu()"),js("cro(3)"),'ms',flush=True)
        if n!='estudio' and v in(0,3,5):foto('k_x%s%d'%(n[0],v))
