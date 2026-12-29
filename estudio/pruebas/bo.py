exec(open('lib.py').read().split("js(\"mE.S.cash=5000")[0])
js("mE.S.gear.camara=2;mE.S.gear.audio=1;mE.S.gear.gimbal=1;const L=mMU.LUGARES.find(l=>l.tipo==='parque');const jt={tomas:5,pool:['gen','med','dial','mov','cerrado']};mE.S.jobs.push({id:90,type:'boda',n:'Video de boda',cliente:'Boda de Sofía y Mateo',pay:1700,tomas:5,deadline:9,stage:'shoot',q:0,xp:50,loc:L.id,list:mTR.plan(jt,L)});mP.teleporta(L.mk[0],L.mk[1],0);0");esp()
js("mTR.rueda(mE.S.jobs[0]);0");sim(.1);print(js("JSON.stringify(mAC.H.toma())"))
for i in range(30):
    pg.wait_for_timeout(200);sim(.1)
    if js("!!(mTR.RS&&mTR.RS.t)"):break
sim(2);print(js("JSON.stringify([mTR.RS.L.subs.map(s=>s.n),mTR.RS.act.map(p=>p.id),mTR.RS.list])"));sh('boda')
