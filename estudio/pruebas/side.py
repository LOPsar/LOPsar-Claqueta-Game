exec(open('/home/claude/t/juega.py').read())
import collections
js("Object.assign(mE.S.gear,{camara:2,lentes:2,audio:1});mE.S.xp=900;mE.S.story=11;mE.S.storyI=11;0")
Q=js("mSE.SQ.map(q=>[q.id,q.t,q.loc.id,q.to||'',q.pay])");print(len(Q),collections.Counter(q[1] for q in Q))
DE=int(os.environ.get('DE','0'));res=collections.Counter();mal=[];vis={}
for n,q in enumerate(Q[DE:]):
    if time.time()-T0>560:print('hasta',DE+n);break
    t=q[1]
    if t in('taxi','carrera'):continue
    js("mE.S.min=640;(()=>{const q=mSE.SQID['%s'],l=q.loc;mP.teleporta(l.mk[0],l.mk[1],0);})();0"%q[0]);esp();js("mSE.toma(mSE.SQID['%s']);0"%q[0]);
    for _ in range(12):
        sim(.4);pg.wait_for_timeout(60)
        m=js("(()=>{const M=mSE.marcasSec?1:0;const g=mSE.guiaSec();return[mE.S.sq.act&&mE.S.sq.act.n,g&&{x:g.su.p.x,y:g.su.p.y,z:g.su.p.z,al:g.su.alto,n:g.n}]})()")
        if m[1]:break
    ok=False;why=''
    if t=='panoramica':
        js("mEN.M.der=true;mE.S.sel=0;0")
        for a in range(0,16):
            js("mP.P.yaw=%f;mP.P.pitch=0;0"%(a*.393));sim(.35)
            if js("mSE.foto('data:,')&&mE.S.sq.act&&mE.S.sq.act.lista"):ok=True;break
    elif t in('aves','famoso','mural','fachada'):
        for k in range(12):
            g=js("(()=>{const g=mSE.guiaSec();if(!g)return null;const su=g.su,m=su.r>5?null:mTR.puesto({alto:Math.max(su.alto,.5),r:su.r,per:su.per,p:su.p},'%s',null,mP.P.y);return{m,x:su.p.x,z:su.p.z,y:su.p.y,al:su.alto}})()"%('gen' if t in('mural','fachada') else 'foto'))
            if not g:break
            if t=='famoso':
                js("mP.teleporta(%f,%f,0);0"%(g['x']+random.uniform(5,7)*random.choice([-1,1]),g['z']+random.uniform(3,6)*random.choice([-1,1])))
            elif t=='fachada':js("(()=>{const l=mSE.SQID['%s'].loc,q=l.W(0,%f);mP.teleporta(q[0],q[1],0)})();0"%(q[0],8+k*2.5))
            elif t=='aves':
                a=random.random()*6.28;js("mP.teleporta(%f,%f,0);0"%(g['x']+math.sin(a)*3,g['z']+math.cos(a)*3))
            elif g['m']:js("mP.teleporta(%f,%f,0,%f);0"%(g['m']['x'],g['m']['z'],g['m']['y']))
            js("mEN.M.der=true;mE.S.sel=0;0")
            js("J.sinPinta=true;for(let i=0;i<26;i++){const g=mSE.guiaSec();g&&B.ap(g.su,'%s');J.paso(.05,performance.now())}J.sinPinta=false;0"%('gen' if t in('mural','fachada') else 'foto'))
            js("mSE.foto('data:,');0");why=js("[...document.querySelectorAll('.aviso,#avisos *')].map(e=>e.textContent).slice(-1)[0]||''")
            if js("mE.S.sq.act&&mE.S.sq.act.lista"):ok=True;break
        js("mEN.M.der=false;0")
    else:
        for k in range(9):
            a=js("(()=>{const a=mE.S.sq.act;return a?[a.n,a.i,!!a.lista]:null})()")
            if a is None or a[2]:ok=True;break
            if t in('paquete','comida') and a[1]==1:
                js("(()=>{const L=mMU.LUG_ID['%s'];mP.teleporta(L.mk[0],L.mk[1],0)})();0"%q[3]);sim(.2);r=js("(()=>{for(const f of mAC.CERCA){const L=f();for(const c of [].concat(L||[]))if(c&&/Entregar/.test(c.txt)){c.fn();return c.txt}}return null})()");ok=bool(r);why=str(r);break
            m=js("(()=>{const M=mSE.marcasSec().filter(m=>!m.l);return M.map(m=>[m.x,m.z])})()")
            if not m:
                js("(()=>{const l=mSE.SQID['%s'].loc,a=%f;mP.teleporta(l.mk[0]+Math.sin(a)*14,l.mk[1]+Math.cos(a)*14,0)})();0"%(q[0],k*.8));sim(.3);why='sin marcas';continue
            js("mP.teleporta(%f+.8,%f+.8,Math.atan2(.8,.8));0"%tuple(m[0]));sim(.15)
            r=js("(()=>{for(const f of mAC.CERCA){const L=f();for(const c of [].concat(L||[]))if(c&&/Recoger|Cortar|Dejar un|Abrir el|Llamar|Conversar/.test(c.txt)){c.fn();return c.txt}}return null})()");why=str(r)
            pg.wait_for_timeout(40);cierra();sim(.1)
    js("(()=>{const q=mSE.SQID['%s'];mE.S.sq.act&&mE.S.sq.act.lista&&mSE.termina(q)})();0"%q[0]);cierra()
    dn=js("!!mE.S.sq.hechas['%s']"%q[0])
    if dn:res[t]+=1
    else:mal.append((q[0],why));js("mSE.suelta(1);0")
print('BIEN',dict(res));print('MAL',len(mal));[print(m) for m in mal]
