exec(open('/home/claude/t/juega.py').read())
import re
src=open('/home/claude/t/historia.py').read();exec('js("""window.__t='+src.split('js("""window.__t=',1)[1].split('""")',1)[0]+'""")') if 0 else None
i=src.index('js("""window.__t=');k=src.index('""")',i);exec(src[i:k+4])
js("mE.S.xp=2500;mE.S.story=11;mE.S.storyI=11;if(!mE.S.autos.length)mE.S.autos.push({t:'sedan',x:0,z:0,r:0,gas:100,id:77});0")
Q=js("mSE.SQ.filter(q=>q.t==='taxi'||q.t==='carrera').map(q=>[q.id,q.t])");import collections;print(collections.Counter(q[1] for q in Q))
def auto(q):
    js("mE.S.min=640;mE.S.fat=0;(()=>{const l=mSE.SQID['%s'].loc;const c=mP.P.carro;let P;if(c){c.x=l.mk[0];c.z=l.mk[1];c.y=mMU.suelo(c.x,c.z,60);c.v=0;P=mP.P;P.x=c.x;P.z=c.z;P.y=c.y;}else mP.teleporta(l.mk[0],l.mk[1],0)})();0"%q);esp()
    return js("""(()=>{const a=mE.S.autos[0];a.gas=100;a.dn=0;let b=null;for(let r=3;r<40&&!b;r+=1.5)for(let i=0;i<20&&!b;i++){const x=mP.P.x+Math.sin(i*.314)*r,z=mP.P.z+Math.cos(i*.314)*r;if(mMU.enCalle(x,z)&&mMU.libre(x,z,2,mMU.suelo(x,z,mP.P.y+3)))b=[x,z];}if(!b)return 'sin calle';const cc=mP.P.carro;if(cc){cc.x=b[0];cc.z=b[1];cc.y=mMU.suelo(b[0],b[1],60);cc.v=0;cc.h=0;return 1;}a.x=b[0];a.z=b[1];a.r=Math.PI/2;mP.teleporta(b[0]+2,b[1],0);const c=mP.ponMio(a);mP.sube(a,c);return Math.round(Math.hypot(b[0]-mSE.SQID['%s'].loc.mk[0],b[1]-mSE.SQID['%s'].loc.mk[1]))})()"""%(q,q))
R=collections.Counter()
for t,mx in(('carrera',int(os.environ.get('NC','6'))),('taxi',int(os.environ.get('NT','40')))):
    for q in [x[0] for x in Q if x[1]==t][int(os.environ.get('DE','0')):][:mx]:
        if time.time()-T0>500:break
        d=auto(q);js("mSE.toma(mSE.SQID['%s']);0"%q);sim(1)
        if t=='taxi':
            for i in range(20):
                sim(.4);pg.wait_for_timeout(50)
                if js("mE.S.sq.act&&mE.S.sq.act.i===1"):break
            else:print('MAL no sube',q,d,js("(()=>{const c=mP.P.carro,l=mSE.SQID['%s'].loc;return JSON.stringify([!!c,c&&c.v,c&&c.tipo,mE.S.sq.act,Math.hypot(mP.P.x-l.mk[0],mP.P.z-l.mk[1])])})()"%q));js("mSE.suelta(1);0");continue
            js("(()=>{const q=mSE.SQID['%s'],L=mMU.LUG_ID[q.to],c=mP.P.carro;c.x=L.mk[0];c.z=L.mk[1];c.y=mMU.suelo(c.x,c.z,60);c.v=0})();0"%q);sim(.3);esp();sim(1)
            g=js("(()=>{const L=mMU.LUG_ID[mSE.SQID['%s'].to];let m=99;for(let r=0;r<40;r+=2)for(let i=0;i<20;i++){const x=L.mk[0]+Math.sin(i*.314)*r,z=L.mk[1]+Math.cos(i*.314)*r;if(mMU.enCalle(x,z))m=Math.min(m,r)}return m})()"%q)
            if g>15:print('  lejos de la calle',q,g)
            ok=js("!!mE.S.sq.hechas['%s']"%q)
        else:
            ok=False;t0=0;print(js("mSE.objetivoSec().s||mSE.objetivoSec()"),js("JSON.stringify([mP.P.x|0,mP.P.z|0,mMP.D.dest,mMP.D.ruta])"))
            for i in range(200):
                js("pilota(30);0")
                if i%5==0:pg.wait_for_timeout(15);esp()
                if js("!!mE.S.sq.hechas['%s']"%q):ok=True;break
                if js("!mP.P.carro||!mE.S.sq.act||!mE.S.sq.act.t0&&%d>8"%i):break
            print(q,ok,i,d,js("mE.S.sq.act&&mE.S.sq.act.n"))
        R[t,ok]+=1
        if not ok and t=='taxi':print('MAL',q,d)
        js("mSE.suelta(1);0")
print(R)
