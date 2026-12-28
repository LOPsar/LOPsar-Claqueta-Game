js("mE.S.look.n='Tai Montero';window.__sinCine=0;mE.S.gear.camara=2;0")
def cine(k,o,ts,pre):
    js("window.__v=mCN.ver('%s',%s);0"%(k,o))
    for i in range(100):
        pg.wait_for_timeout(300);js("J.cine&&J.paso(.03,performance.now());0")
        if js("mCN.CN.on&&mCN.CN.t>0&&J.cine"):break
    for t in ts:
        js("(async()=>{J.sinPinta=true;while(mCN.CN.t<%f&&mCN.CN.on){J.paso(.05,performance.now());await null}J.sinPinta=false})()"%t);foto('k_%s%05.1f'%(pre,t))
    js("(async()=>{J.sinPinta=true;for(let i=0;i<1500&&mCN.CN.on;i++){J.paso(.1,performance.now());await null}J.sinPinta=false})()")
    for i in range(12):
        pg.wait_for_timeout(300);js("J.paso(.03,performance.now());0")
        if not js("!!mCN.CN.on"):break
W=os.environ.get('Q','itg')
if 'i' in W:cine('intro','{}',[23.5,25,27],'a')
if 't' in W:
    q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='parque');return[l.mk[0],l.mk[1]]})()");ir(*q);js("mE.S.min=600;0")
    cine('toma',"{n:'Reel para redes',L:mMU.LUGARES.find(l=>l.tipo==='parque')}",[2.6,5,6.2,11],'b')
if 'c' in W:
    casa=js("(()=>{const e=mMU.sitio.estudio.W(-2,2);return e})()");ir(casa[0],casa[1]);cine('camara','{}',[8.5,11],'c')
if 'g' in W:
    js("mE.S.story=mDA.N.gala;mE.S.min=1200;0");q=js("(()=>{const l=mMU.LUGARES.find(l=>/Teatro Municipal/.test(l.n));return[l.mk[0],l.mk[1]]})()");ir(*q)
    cine('gala',"{L:mMU.LUGARES.find(l=>/Teatro Municipal/.test(l.n))}",[17,20.5,25],'g')
