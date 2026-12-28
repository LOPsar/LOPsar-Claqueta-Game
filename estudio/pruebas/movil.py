def T(s,dt=.05):
    pg.evaluate("""async([n,dt])=>{J.sinPinta=true;for(let i=0;i<n;i++){J.paso(dt,performance.now());for(let k=0;k<6;k++)await null}J.sinPinta=false}""",[int(s/dt),dt]);pg.wait_for_timeout(20)
js("mE.S.story=mDA.N.gala+1;mE.S.cash=90000;mE.S.xp=9000;Object.assign(mE.S.gear,{camara:3,lentes:3,audio:2,gimbal:1,dron:1,pc:2,luces:2});mE.S.stats.jobs=8;mE.S.rep=60;mE.S.dia=6;mE.S.min=600;0")
for g in ['terror','comedia']:js("mPR.estrena({prop:{g:'%s',t:1,r:1,co:10125},n:'Prueba %s',xp:260,hora:1},.7);0"%(g,g))
js("(async()=>{(await import('./src/compu.js')).abreC('cine')})();0");pg.wait_for_timeout(500);T(8);foto('k0')
js("(()=>{const c=document.querySelector('.pcC');c.scrollTop=9999})();0");foto('k1')
js("[...document.querySelectorAll('.pcC button.pri')].pop().click();0");T(1);foto('k2')
js("(()=>{const j=mE.S.jobs[0],L=mMU.LUG_ID[j.loc];mP.teleporta(L.mk[0],L.mk[1],0);})();0");T(1);js("mTR.rueda(mE.S.jobs[0]);0");T(4)
js("mTR.RS.i=1;0")
for k in range(40):
    js("mTR.RS.imp=0;mIM.quiza(mTR.RS);0");
    if js("mTR.RS.imp"):break
pg.wait_for_timeout(1100);T(.5);foto('k3');js("document.querySelector('#dial .ops button').click();0");T(1.2);foto('k4')
js("mTR.abandona&&mTR.abandona();0")
js("mCS.poker();0");pg.wait_for_timeout(1500);T(3);pg.wait_for_timeout(800);foto('k5')
