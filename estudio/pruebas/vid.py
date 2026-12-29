js("mE.S.dia=3;mE.S.fl.cinev=1;0")
n=0
for t in ['plaza','parque','playa']:
    q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='%s');return[l.mk[0],l.mk[1],l.x,l.z]})()"%t);js("mE.S.min=600;0");ir(q[0],q[1]);sim(9)
    L=js("mVI.cerca().map(o=>[o.x,o.z])");print(t,len(L),js("[...mMU.escena.children].length"))
    for (x,z) in L[:9:3]:
        js("""(()=>{const y=mMU.suelo(%f,%f,mP.P.y+2);window.C3=new mB.THREE.PerspectiveCamera(42,innerWidth/innerHeight,.05,1500);const a=%d*1.3;C3.position.set(%f+Math.sin(a)*3.4,y+1.55,%f+Math.cos(a)*3.4);C3.lookAt(%f,y+1,%f);C3.updateMatrixWorld();mCI.pinta(C3);mCI.pinta(C3)})();0"""%(x,z,n,x,z,x,z));pg.screenshot(path=S+'/k_x%d.png'%n);n+=1
