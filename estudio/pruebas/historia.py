exec(open('/home/claude/t/juega.py').read())
paso_=0;ult=-1;trab=0;d0=0
def espera_cap():
    a=js("mE.S.story");
    for _ in range(14):
        sim(1.2)
        if js("mE.S.story")!=a:break
    cierra();return js("mE.S.story")
est('empieza')
while time.time()-T0<TOP:
    s=P()
    if s['st']!=ult:est('=== CAPÍTULO %d: %s'%(s['st'],js("mDA.CH[mE.S.story]?mDA.CH[mE.S.story].t:'FIN'")));ult=s['st'];d0=s['dia'];trab=0
    if s['st']>=11:break
    if s['min']>1200 or s['fat']>80:duerme();continue
    st=s['st'];sube();trab+=1
    if trab>40:dice('!! atascado');break
    if st==0:clientes(3)
    elif st==1:
        if s['cash']<380:clientes(2)
    elif st in(2,5,7) or (st==4 and s['jobs']<4):
        if st==5 and s['nv']>=4 and s['cash']>=14000:
            q=js("(()=>{const l=mNE.sucs()[0];return[l.dist,l.mk[0],l.mk[1]]})()");viaja(q[1],q[2]);js("mNE.sucursal('%s');0"%q[0]);pg.wait_for_timeout(100);dice(js("(()=>{const b=[...document.querySelectorAll('#ui button')].find(b=>/Comprar por/.test(b.textContent));if(b)b.click();return b?b.textContent:'sin botón'})()"))
        elif not encargo():
            clientes(3) if s['min']<1080 else duerme()
    elif st in(3,):
        e=js("(()=>{const l=mMU.LUG_ID.cafe;return[l.mk[0],l.mk[1]]})()");viaja(*e);sim(2);habla('lola',['quería verme'])
    elif st==4:
        e=js("(()=>{const l=mHI.MAN();return[l.mk[0],l.mk[1]]})()");viaja(*e);sim(2);dice('vega presente',js("!!mHI.personaje('ricardo')"));habla('ricardo',['oferta'])
    elif st==6:
        if not js("mE.fl('clue')"):
            e=js("mMU.sitio.estudio.W(-9.4,-17)");viaja(*e);dice('pista',js("(()=>{const a=[...mMU.acciones].find(a=>a.id==='pista');return a?[a.x-mP.P.x,a.z-mP.P.z,mAC.ACC.pista.txt()]:'no hay acción'})()"));js("mE.S.cinev.callejon=1;mAC.ACC.pista.fn();0");sim(.5)
        e=js("(()=>{const l=mMU.LUG_ID.cafe;return[l.mk[0],l.mk[1]]})()");viaja(*e);sim(2);habla('lola',['Encontré esto'])
    elif st==8:
        if not js("mE.fl('chepe')"):
            e=js("(()=>{const f=[...mCA.fijos].find(([a])=>a.t==='chepe');const b=mMU.sitio.bar.W(0,1.4);return[b[0],b[1],f?1:0]})()");viaja(e[0],e[1]);sim(2);dice('chepe en el bar',js("[...mCA.fijos.keys()].some(a=>a.t==='chepe')"));habla('chepe',['Cuénteme de esa noche'])
            habla('chepe',['entrevistarlo' if VIA=='cam' else 'Armado'])
        else:
            e=js("mMU.sitio.estudio.W(-11,-24)");viaja(*e);sim(1.5)
            if js("mE.S.cash")<720:encargo();continue
            js("(()=>{for(const f of mAC.CERCA)for(const c of [].concat(f()||[]))if(c&&/Flaco/.test(c.txt))c.fn()})();0");pg.wait_for_timeout(100);js("[...document.querySelectorAll('.vent button')].find(b=>/650/.test(b.textContent))?.click();0");cierra();est('compró pistola: '+str(js("mE.S.arm.pis")))
    elif st==9:
        if VIA=='cam':
            j=js("(()=>{const j=mE.S.jobs.find(j=>j.esp==='confes');return j?j.id:0})()")
            if j:rodaje(j);entrega()
            else:sim(2)
        else:
            e=js("(()=>{const l=mHI.MAN();return[l.mk[0],l.mk[1]]})()");viaja(*e);sim(4)
            for i in range(160):
                if js("mE.fl('rvDead')"):break
                js("(()=>{const L=mNE.ENE.list.filter(o=>!o.muerto);if(!L.length)return;const o=L.sort((a,b)=>Math.hypot(a.x-mP.P.x,a.z-mP.P.z)-Math.hypot(b.x-mP.P.x,b.z-mP.P.z))[0];mE.S.vida=Math.max(mE.S.vida,40);o.hp-=2;if(o.hp<=0&&window.mata)0;const q=o.g.position;mP.teleporta(q.x+4,q.z+4,Math.atan2(4,4),q.y);mE.S.sel=mE.S.hot.indexOf('pis');mP.P.pitch=-.05;mEN.M.der=true;mEN.M.izq=true;mEN.pulsa('clic')})();0");sim(.35)
            js("mEN.M.izq=mEN.M.der=false;0");est('vega muerto: '+str(js("mE.fl('rvDead')")))
    elif st==10:
        f=[k for k in('audio','gimbal','dron') if not js("mE.S.gear.%s"%k)]
        if f or js("mE.S.gear.camara")<1:
            if not encargo():duerme()
        else:
            j=js("(()=>{const j=mE.S.jobs.find(j=>j.special);return j?j.id:0})()")
            if j:rodaje(j);entrega()
            else:sim(2)
    if js("mE.S.story")==st:
        sim(1.5)
    x=espera_cap() if js("mE.S.story<11&&mE.S.storyI===mE.S.story&&mDA.CH[mE.S.story].ok(mE.S)") else sim(5)
est('FINAL');foto('fin');
print(json.dumps(js("({sin:B.sinPuesto,bajas:B.bajas,rod:B.rod,dist:B.dist|0,vid:mE.S.videos.length,logros:Object.keys(mE.S.ach).length})"),ensure_ascii=False,indent=0)[:4000])
