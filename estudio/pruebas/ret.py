exec(open('/home/claude/t/juega.py').read())
js("mE.S.gear.camara=2;mE.S.gear.audio=1;mE.S.gear.gimbal=1;const L=mMU.LUGARES.find(l=>l.tipo==='parque');mE.S.jobs.push({id:90,type:'boda',n:'Video de boda',cliente:'X',pay:1700,tomas:3,deadline:9,stage:'shoot',q:0,xp:50,loc:L.id,list:[{tt:'gen',sub:1},{tt:'med',sub:1},{tt:'med',sub:2}],ya:[{q:.7,tt:'gen',u:'',v:'t1',d:5}]});mP.teleporta(L.mk[0],L.mk[1],0);0");esp();js("mTR.rueda(mE.S.jobs[0]);0")
for i in range(30):
    pg.wait_for_timeout(200);sim(.1)
    if js("!!(mTR.RS&&mTR.RS.t)"):break
print(js("JSON.stringify([mTR.RS.i,mTR.RS.tomas,mAC.H.toma().s])"),js("document.querySelector('#avis').textContent"));print(js("mDA.NPCS.aurelio.say()"))
