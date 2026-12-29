js("mE.S.dia=3;mE.S.fl.cinev=1;0")
def ver(k,o,a,d=1.9,m=1.25):
    js("(()=>{const g=(%s).g,r=g.rotation.y+%f;window.C3=new mB.THREE.PerspectiveCamera(38,innerWidth/innerHeight,.05,1500);C3.position.set(g.position.x+Math.sin(r)*%f,g.position.y+1.5,g.position.z+Math.cos(r)*%f);C3.lookAt(g.position.x,g.position.y+%f,g.position.z);C3.updateMatrixWorld()})();0"%(o,a,d,d,m))
    js("(async()=>{const P=%s;mG.Persona.cal=2;for(let i=0;i<40;i++){P.tick(.03,C3);await new Promise(r=>setTimeout(r,15))}mCI.pinta(C3);mCI.pinta(C3);window.__ok=1})();0"%o);pg.wait_for_timeout(2500);pg.screenshot(path=S+'/k_x%d.png'%k)
q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='playa');return[l.mk[0],l.mk[1]]})()");js("mE.S.min=600;0");ir(*q);sim(9)
js("document.body.classList.add('sinhud');window.PP=[];mMU.escena.traverse(o=>{});0")
js("(async()=>{for(const[i,[id,cl,x]]of [['mateo','guitarra',0],['kevin','textea',2],['nia','telefono',4]].entries()){const p=await mG.persona(id,{});p.g.position.set(mP.P.x+x,mP.P.y,mP.P.z+3);p.pon(cl,{fade:0});mMU.escena.add(p.g);PP[i]=p}window.__l=1})();0");pg.wait_for_timeout(2500)
js("mVI.prueba(PP[0]);0")
ver(0,'PP[0]',.3);ver(1,'PP[0]',-1.1)
