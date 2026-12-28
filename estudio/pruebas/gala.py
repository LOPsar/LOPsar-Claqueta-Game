js("mE.S.story=mDA.N.gala;mE.S.fl.filmQ=88;mE.S.look.n='Tai';mE.S.fl.cinev=1;window.__sinCine=0;mE.S.min=1200;0")
q=js("(()=>{const l=mMU.LUGARES.find(l=>/Teatro Municipal/.test(l.n));return[l.mk[0],l.mk[1]]})()");ir(*q)
js("window.__v=mCN.ver('gala',{L:mMU.LUGARES.find(l=>/Teatro Municipal/.test(l.n))});0")
for i in range(100):
    pg.wait_for_timeout(300)
    if js("mCN.CN.on&&mCN.CN.t>=0&&!!J.cine"):
        js("J.paso(.03,performance.now());0")
        if js("mCN.CN.t>0"):break
A=0
for i,t in enumerate([14,17]):
    js("(async()=>{J.sinPinta=true;while(mCN.CN.t<%f&&mCN.CN.on){J.paso(.05,performance.now());await null}J.sinPinta=false})()"%t);foto("k%d"%(i+2))
