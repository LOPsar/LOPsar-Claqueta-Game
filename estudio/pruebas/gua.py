exec(open('/home/claude/t/juega.py').read())
pg.evaluate("(async()=>{window.mJU=await import('./src/juego.js')})()")
js("Object.assign(mE.S.gear,{camara:3});mE.S.min=600;mE.S.autos.push({t:'heli',x:0,z:0,r:0,gas:100,id:77});0")
e=js("mMU.sitio.estudio.W(-5,18)");ir(e[0],e[1],0)
js("(()=>{const a=mE.S.autos.find(a=>a.id===77);a.x=mP.P.x;a.z=mP.P.z+7;a.y=mP.P.y;const c=mP.ponMio(a);mP.sube(a,c);c.g;mP.P.carro.y+=60;mP.P.y+=60})();0");js("mJU.posicion();0");print('volando',js("JSON.stringify([mE.S.pos,mE.S.autos.find(a=>a.id===77).y])"));js("mE.guarda();0")
pg.reload();pg.wait_for_function("window.J&&J.listo",timeout=70000);mods();para();pg.wait_for_timeout(300)
js("[...document.querySelectorAll('#ini button')].find(b=>/Continuar/.test(b.textContent)).click();0")
for i in range(80):
    pg.wait_for_timeout(200)
    if js("J.jugando"):break
sim(3);print('vida',js("JSON.stringify([mE.S.vida,mE.S.cash,mP.P.x|0,mP.P.y,mP.P.z|0,mMU.libre(mP.P.x,mP.P.z,.3,mP.P.y)])"));foto('k_x0')
js("mTR.generaLeads(5);mE.S.gear.audio=1;mE.S.hot[2]='mic';0");print(js("(()=>{const l=mE.S.leads.find(l=>!l.gig&&!mTR.falta(l));if(!l)return 0;mTR.acepta(l);const j=mE.S.jobs[0],L=mMU.LUG_ID[j.loc];mP.teleporta(L.mk[0],L.mk[1],0);mTR.rueda(j);return j.n})()"))
for i in range(40):
    pg.wait_for_timeout(150);sim(.1)
    if js("!!(mTR.RS&&mTR.RS.t)"):break
AUTO=False;js("(()=>{const j=mE.S.jobs[0];mTE.abre?mTE.abre(true,'enc'):0})();0");pg.wait_for_timeout(300)
print(js("[...document.querySelectorAll('#tel button')].map(b=>b.textContent).join('|')"))
