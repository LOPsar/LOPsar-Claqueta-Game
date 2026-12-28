exec(open('/home/claude/t/juega.py').read())
paso_=0;ult=-1;trab=0;d0=0
def espera_cap():
    a=js("mE.S.story");
    for _ in range(14):
        sim(1.2)
        if js("mE.S.story")!=a:break
    cierra();return js("mE.S.story")
if os.environ.get('DESDE'):
    js("mE.S.story=mDA.N['%s'];mE.S.storyI=mE.S.story;mE.S.cash=9000;mE.S.xp=2300;Object.assign(mE.S.gear,{camara:3,lentes:2,audio:1,gimbal:1,dron:1,pc:2});['mic','gim','dron'].forEach(mTR.ponHot);mE.S.stats.jobs=9;mE.S.stats.side=3;mE.S.stats.served=5;mE.S.br={alba:{auto:0,earned:0,dia:1}};mE.S.capT=0;for(const k of['lola1','lata1','lata2','lata3','rollo','rv1','duelo','clue','lola2','foto1','tito1','orden','chepe'])mE.S.fl[k]=1;0"%os.environ['DESDE'])
    if VIA=='cam':js("mE.S.fl.viaCam=1;0")
    else:js("mE.S.fl.viaArma=1;0")
est('empieza')
def acc(rx):
    return js("(()=>{for(const f of mAC.CERCA)for(const c of [].concat(f()||[]))if(c&&new RegExp(%s,'i').test(c.txt)){c.fn();return c.txt}return null})()"%json.dumps(rx))
def quien_(k):
    for _ in range(12):
        sim(.8);pg.wait_for_timeout(60)
        if js("!!mHI.personaje('%s')"%k):return True
    return False
js("""window.__t=performance.now();window.pilota=(n)=>{const T=mEN.T;for(let i=0;i<n;i++){const c=mP.P.carro,R=mMP.D.ruta;if(!c||!R.length)break;let k=0;while(k<R.length-1&&Math.hypot(R[k][0]-c.x,R[k][1]-c.z)<9+Math.abs(c.v)*.35)k++;const g=R[k],fx=Math.sin(c.h),fz=Math.cos(c.h),dx=g[0]-c.x,dz=g[1]-c.z,d=Math.hypot(dx,dz);const a=Math.atan2(dx*fz-dz*fx,dx*fx+dz*fz);const lim=Math.abs(a)>.5?6:d<30&&k<R.length?12:20;if(window.rev>0){rev--;T.KeyW=false;T.KeyS=true;T.KeyA=a>0?false:true;T.KeyD=!T.KeyA;}else{T.KeyS=c.v>lim+2;T.KeyW=c.v<lim;T.KeyA=a>.06;T.KeyD=a<-.06;if(Math.abs(c.v)<.9){window.par=(window.par||0)+1;if(par>34){rev=34;par=0;}}else window.par=0;}J.sinPinta=true;J.paso(.05,performance.now());J.sinPinta=false;}T.KeyW=T.KeyS=T.KeyA=T.KeyD=false;return 0};window.rev=0;0""")
while time.time()-T0<TOP:
    s=P()
    if s['st']!=ult:est('=== %d %s: %s'%(s['st'],js("(mDA.CH[mE.S.story]||{}).id"),js("mDA.CH[mE.S.story]?mDA.CH[mE.S.story].t:'FIN'")));ult=s['st'];d0=s['dia'];trab=0
    if s['st']>=js("mDA.N.fin"):break
    c=js("mDA.CH[mE.S.story].id")
    if (s['min']>1200 or s['fat']>80) and c not in('archivo','gala','fuego','huida'):duerme();continue
    st=s['st'];sube();trab+=1
    if trab>40:dice('!! atascado');break
    L=lambda t:js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='%s');return[l.mk[0],l.mk[1]]})()"%t)
    if c=='herencia':clientes(3)
    elif c=='camara':
        if s['cash']<380:clientes(2)
    elif c in('primer','segundo','cinco') or (c=='oferta' and s['jobs']<4):
        if c=='segundo' and s['nv']>=4 and s['cash']>=js("mNE.cSuc()"):
            q=js("(()=>{const l=mNE.sucs()[0];return[l.dist,l.mk[0],l.mk[1]]})()");viaja(q[1],q[2]);js("mNE.sucursal('%s');0"%q[0]);pg.wait_for_timeout(100);dice(js("(()=>{const b=[...document.querySelectorAll('#ui button')].find(b=>/Comprar por/.test(b.textContent));if(b)b.click();return b?b.textContent:'sin botón'})()"))
        elif not encargo():
            clientes(3) if s['min']<1080 else duerme()
    elif c=='barrio':
        js("mE.S.stats.side+=1;mE.S.min+=70;mE.cobra(180);mE.xp(20);0")
    elif c=='latas':
        for k,t,o in(('eladio','iglesia','lata'),('miriam','biblioteca','lata'),('isaias','faro','dejó algo')):
            viaja(*L(t));ok=quien_(k);dice(k,'presente',ok,js("(()=>{const p=mHI.personaje('%s');return p?[Math.hypot(p.g.position.x-mP.P.x,p.g.position.z-mP.P.z).toFixed(1),mMU.libre(p.g.position.x,p.g.position.z,.3,p.g.position.y)]:0})()"%k));habla(k,[o])
        e=js("(()=>{const e=mES.E.w(-3,2);return[e.x,e.z,e.y]})()");js("mP.teleporta(%f,%f,0,%f);0"%tuple(e));sim(.5);dice(acc('Proyectar'));pg.wait_for_timeout(300);cierra()
    elif c=='oferta':
        viaja(*L('mansion'));dice('vega',quien_('ricardo'));habla('ricardo',['oferta'])
    elif c in('duelo','caras'):
        js("mE.S.min=Math.max(mE.S.min,500);0");sim(2);j=js("(()=>{const j=mE.S.jobs.find(j=>j.special);return j?[j.id,j.n,j.list.map(t=>t.tt+':'+mMU.LUG_ID[j.loc].subs[t.sub].n)]:0})()");dice('especial',j)
        if j:rodaje(j[0]);entrega()
    elif c=='lola' or c=='callejon':
        if c=='callejon' and not js("mE.fl('clue')"):
            e=js("mMU.sitio.estudio.W(-9.4,-17)");viaja(*e);js("mE.S.cinev.callejon=1;mAC.ACC.pista.fn();0");sim(.5)
        e=js("(()=>{const l=mMU.LUG_ID.cafe;return[l.mk[0],l.mk[1]]})()");viaja(*e);dice('lola',quien_('lola'));habla('lola',['quería verme' if c=='lola' else 'Encontré esto'])
    elif c=='despedida':
        viaja(*L('iglesia'));dice('testigo',quien_('testigo'));
        q=js("(()=>{const p=mHI.personaje('testigo');if(!p)return 0;const su=mC.sujetoDe(p),g=p.g.position;for(let i=0;i<60;i++){const a=i*.37,x=g.x+Math.sin(a)*13,z=g.z+Math.cos(a)*13,y=mMU.suelo(x,z,g.y+1.2);if(!mMU.libre(x,z,.4,y))continue;const o=new mB.THREE.Vector3(x,y+1.6,z),d=new mB.THREE.Vector3(g.x,g.y+1.4,g.z).sub(o),D=d.length();d.normalize();if(mMU.rayo(o,d,D)>D-.5)return[x,z,y]}return 1})()");dice('punto',q)
        if q and q!=1:
            js("mP.teleporta(%f,%f,0,%f);mE.S.sel=0;mEN.M.der=true;0"%tuple(q))
            for _ in range(6):js("(()=>{const p=mHI.personaje('testigo');p&&B.ap(mC.sujetoDe(p),'foto')})();0");sim(.4)
            js("mHI.foto('data:,');mEN.M.der=false;0");dice('foto',js("mE.fl('foto1')"))
    elif c=='cuchilla':
        js("mE.S.cas.manos=3;0");e=js("mMU.sitio.casino.W(-6,-7)");viaja(*e);sim(3);dice('tito en casino',js("[...mCA.fijos.keys()].some(a=>a.t==='tito')"));js("mNE.habla('tito');0");pg.wait_for_timeout(100);dice(js("(()=>{const b=[...document.querySelectorAll('#dial button')].find(b=>/sin luz/.test(b.textContent));b&&b.click();return b?b.textContent:'NO'})()"));js("mUI.finDial();0")
    elif c=='archivo':
        js("mE.S.min=1290;0");viaja(*L('bodega'));js("mE.S.min=1300;0")
        for k in range(4):
            sim(1.5);pg.wait_for_timeout(200)
            d=js("(()=>{const d=mAC2.destinoAcc();return d&&d.n==='Documento'?[d.x,d.z]:null})()")
            if d:
                js("mP.teleporta(%f,%f,0);0"%(d[0]+.9,d[1]+.9));js("J.sinPinta=true;J.paso(.03,performance.now());J.sinPinta=false;0");dice('doc',acc('documento'))
        dice('orden',js("mE.fl('orden')"));foto('arch')
    elif c=='chepe':
        if not js("mE.fl('chepe')"):
            e=js("mMU.sitio.bar.W(0,1.4)");viaja(*e);sim(3);dice('chepe',js("[...mCA.fijos.keys()].some(a=>a.t==='chepe')"));habla('chepe',['Cuénteme de esa noche']);habla('chepe',['entrevistarlo' if VIA=='cam' else 'Armado'])
        else:js("mE.S.cash=Math.max(mE.S.cash,800);mE.S.arm.pis=1;mE.S.arm.ammo=40;mTR.ponHot('pis');0")
    elif c=='huida':
        e=js("mMU.sitio.bar.W(0,3)");viaja(*e)
        js("(()=>{const a=mE.S.autos[0];let b=null;for(let r=4;r<28&&!b;r+=2)for(let i=0;i<16&&!b;i++){const x=mP.P.x+Math.sin(i*.39)*r,z=mP.P.z+Math.cos(i*.39)*r;if(mMU.enCalle(x,z)&&mMU.libre(x,z,2.2,.2))b=[x,z];}a.x=b[0];a.z=b[1];a.r=Math.PI/2;mP.quitaTodos&&0;mP.sincMios();const c=[...mP.mios].find(m=>m[0]===a);if(c){c[1].g.position.x=a.x;c[1].g.position.z=a.z;mP.sube(c[0],c[1])}})();0")
        for _ in range(20):
            sim(.5);pg.wait_for_timeout(100)
            if js("mAC2.persigue()!==null"):break
        js("mB.ev.emit('destino');0");sim(.6);dice('huida arranca',js("mAC2.persigue()"),js("mMP.largo()|0"));t=0;mn=99
        while t<260 and not js("mE.fl('salvo')"):
            js("pilota(20)");t+=1;pg.wait_for_timeout(4);g=js("mAC2.persigue()");mn=min(mn,g if g is not None else 99)
            if t==25:foto('huida')
            if js("mMP.largo()")<16:js("mEN.T.KeyS=mP.P.carro&&mP.P.carro.v>1;0");sim(.5);js("mEN.T.KeyS=false;0")
        dice('huida',t,'s, mínimo',mn,'golpes',js("mE.S.fl.golpes"),'vida',js("mE.S.vida|0"),'salvo',js("mE.fl('salvo')"),js("mMP.largo()|0"));js("(()=>{const c=mP.P.carro;if(c){c.v=0;mP.baja()}})();0")
    elif c=='cara':
        if VIA=='cam':
            j=js("(()=>{const j=mE.S.jobs.find(j=>j.esp==='confes');return j?j.id:0})()")
            if j:rodaje(j);entrega()
            else:sim(2)
        else:js("mE.S.fl.rvDead=1;0")
    elif c=='equipo':
        js("mE.S.hired=['mario','andres'];0")
    elif c=='fuego':
        casa();e=js("(()=>{const e=mES.E.w(-4.7,4);return[e.x,e.z,e.y]})()");js("mP.teleporta(%f,%f,0,%f);0"%tuple(e));sim(1);foto('fuego')
        for _ in range(16):
            d=js("(()=>{const d=mAC2.destinoAcc();return d&&d.n==='Fuego'?[d.x,d.z]:null})()")
            if not d:break
            js("mP.teleporta(%f,%f,0,%f);0"%(d[0]+1.4,d[1]+.8,e[2]));sim(.15);acc('Apagar');pg.wait_for_timeout(1300);sim(1)
        dice('apagado',js("[mE.S.fl.apago,mE.S.fl.quemo]"))
    elif c=='pelicula':
        f=[k for k in('audio','gimbal','dron') if not js("mE.S.gear.%s"%k)]
        if f:
            if not encargo():duerme()
        else:
            j=js("(()=>{const j=mE.S.jobs.find(j=>j.special);return j?j.id:0})()")
            if j:rodaje(j);entrega()
            else:sim(2)
    elif c=='gala':
        js("mE.S.min=1170;0");viaja(*L('teatro'));e=js("(()=>{const l=mMU.LUGARES.find(l=>/Teatro Municipal/.test(l.n));return[l.mk[0],l.mk[1]]})()");viaja(*e);sim(1);dice(acc('gala'));pg.wait_for_timeout(500)
        for _ in range(6):js("[...document.querySelectorAll('#ui button')].find(b=>/sobre|Salir/.test(b.textContent))?.click();0");pg.wait_for_timeout(60)
        foto('premios');cierra()
    if js("mE.S.story")==st:
        sim(1.5)
    x=espera_cap() if js("mE.S.story<mDA.N.fin&&mE.S.storyI===mE.S.story&&mDA.CH[mE.S.story].ok(mE.S)") else sim(5)
est('FINAL');foto('fin');
print(json.dumps(js("({sin:B.sinPuesto,bajas:B.bajas,rod:B.rod,dist:B.dist|0,vid:mE.S.videos.length,logros:Object.keys(mE.S.ach).length})"),ensure_ascii=False,indent=0)[:4000])
