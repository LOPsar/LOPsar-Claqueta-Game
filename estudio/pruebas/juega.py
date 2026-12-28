# robot que juega la historia completa: VIA=cam|arma
import os,math,random,json,time
VIA=os.environ.get('VIA','cam');T0=time.time();LOG=[];TOP=float(os.environ.get('SEG','1500'))
js("""(()=>{window.B={rod:0,sinPuesto:[],bajas:[],dist:0};
B.ap=(su,tt)=>{const p=su.p,per=!!su.per,al=(su.alto||1.7)*(per&&/sentad|escribe|maneja/.test(su.per.cl)?.72:1),cam=mP.cam,C=mE.S.cs,l=mC.lim();const f={gen:per?.5:.62,med:per?1.5:.85,cerrado:per?2.9:1.7,dial:per?1.6:.9,mov:per?.9:.8,aereo:.3,foto:per?1.4:.8}[tt]||.7;const oy=tt==='gen'||tt==='aereo'?al*.5:per?al*.925:al*.6;const o=cam.position,dx=p.x-o.x,dy=p.y+oy-o.y,dz=p.z-o.z,h=Math.hypot(dx,dz),d=Math.hypot(h,dy);mP.P.yaw=Math.atan2(-dx,-dz);mP.P.pitch=Math.max(-1.45,Math.min(1.45,Math.atan2(dy,h)));const fov=2*Math.atan(al/2/d/f);C.foc=Math.max(l[0],Math.min(l[1],12/Math.tan(fov/2)));C.auto=true;};return 0})()""")
def P():return js("({x:mP.P.x,z:mP.P.z,cash:mE.S.cash,min:mE.S.min|0,dia:mE.S.dia,st:mE.S.story,nv:mE.nivel(),xp:mE.S.xp,rep:+mE.S.rep.toFixed(1),jobs:mE.S.stats.jobs,five:mE.S.stats.five,sv:mE.S.stats.served,fat:mE.S.fat|0,leads:mE.S.leads.length,rs:!!mTR.RS})")
def dice(*a):print('[%4.0f]'%(time.time()-T0),*a,flush=True)
def est(t):
    s=P();dice('D%d %02d:%02d $%d nv%d xp%d rep%s cap%d enc%d cli%d fat%d | %s'%(s['dia'],s['min']//60,s['min']%60,s['cash'],s['nv'],s['xp'],s['rep'],s['st'],s['jobs'],s['sv'],s['fat'],t))
def viaja(x,z,y=0,h=None):
    d=js("Math.hypot(%f-mP.P.x,%f-mP.P.z)"%(x,z));js("B.dist+=%f;mE.S.min+=%f;0"%(d,d*1.3/11));js("mP.teleporta(%f,%f,%f%s);0"%(x,z,y,'' if h is None else ','+str(h)));esp();sim(.3)
def casa():
    e=js("(()=>{const e=mMU.sitio.estudio.W(-2,2);return e})()");viaja(e[0],e[1],0)
def duerme():
    js("mE.S.min=1200;0");casa();js("mNE.duerme();0");pg.wait_for_timeout(1500);
    for _ in range(12):
        sim(.5)
        if js("!mP.P.sinControl"):break
        pg.wait_for_timeout(300)
    pg.wait_for_timeout(1100);cierra();est('durmió')
def clientes(n,mx=300):
    casa();js("mES.abre();0") if js("!mE.S.abierto") else 0;a=js("mE.S.stats.served");t=0
    while js("mE.S.stats.served")<a+n and t<mx:
        sim(1);t+=1
        js("mAC.ACC.caja.txt()&&/Cobrar|Atender/.test(mAC.ACC.caja.txt())&&!mES.ocupado()?mAC.ACC.caja.fn():(mES.clientes.some(c=>c.st==='paga')&&mAC.ACC.caja.fn());0")
        c=js("(()=>{const c=mES.posando();return c&&!mE.ST('asist')?1:0})()")
        if c:
            m=js("(()=>{const e=mMU.sitio.estudio,q=mES.panelToma();const m=e.W(mMU.ES?0:1.4,.6);return q?1:0})()")
            js("(()=>{const q=mES.posando(),e=mMU.sitio.estudio;const g=q.p.g.position,r=q.p.g.rotation.y;mP.teleporta(g.x+Math.sin(r)*2.6,g.z+Math.cos(r)*2.6,0,g.y);mE.S.sel=0;mEN.M.der=true})();0");sim(.4)
            for i in range(9):
                if not js("!!mES.posando()"):break
                js("(()=>{const q=mES.panelToma();if(q)B.ap(q.suj,q.tt)})();0");sim(.5)
                js("(()=>{const q=mES.panelToma();if(q)B.ap(q.suj,q.tt)})();0");sim(.15)
                if js("mES.fotoEstudio()"):js("J.paso(.03,performance.now());0");pg.wait_for_timeout(30)
            js("mEN.M.der=false;0");casa()
        js("(()=>{for(const o of mE.S.edits.filter(o=>o.kind==='walk'&&!o.busy&&!o.done))mES.terminaEdicion(o,.78)})();0")
    est('clientes +%d en %d s'%(js("mE.S.stats.served")-a,t))
GN={'camara':(5,380,2.8),'lentes':(4,300,2.7),'luces':(4,260,2.5),'audio':(3,350,2.9),'gimbal':(2,600,3.2),'dron':(2,1400,3.3),'pc':(4,420,2.8)}
def compra(k,res=0):
    m,b,u=GN[k];l=js("mE.S.gear.%s"%k);c=round(b*u**l)
    if l>=m or js("mE.nivel()")<1+l*2 or js("mE.S.cash")<c+res:return False
    js("mE.gasta(%d);mE.S.gear.%s++;mE.logros();mP.P.itK='';0"%(c,k));
    if k in('audio','gimbal','dron'):js("mTR.ponHot('%s');0"%{'audio':'mic','gimbal':'gim','dron':'dron'}[k])
    est('compró %s %d por $%d'%(k,l+1,c));return True
def sube():
    for k in['camara','audio','lentes','gimbal','dron','pc','luces']:
        compra(k,150 if js("mDA.CH[mE.S.story]&&mDA.CH[mE.S.story].id")!="segundo" else 99999)
def rodaje(j):
    q=js("(()=>{const j=mE.S.jobs.find(j=>j.id===%d);const L=mMU.LUG_ID[j.loc];return[L.mk[0],L.mk[1],L.n,L.tipo,L.x,L.z]})()"%j)
    viaja(q[0],q[1]);js("window.__r=mTR.rueda(mE.S.jobs.find(j=>j.id===%d));0"%j)
    for _ in range(200):
        pg.wait_for_timeout(60)
        if js("!!(mTR.RS&&mTR.RS.t)"):break
    else:
        dice('!! rodaje no arranca',q);return False
    js("B.rod++;0");n=js("mTR.RS.list.length")
    for i in range(n):
        if not js("!!(mTR.RS&&!mTR.RS.fin)"):break
        t=js("(()=>{const R=mTR.RS,t=R.t,m=mAC.H.marca;return{i:R.i,tt:t.tt,n:R.L.subs[t.sub].n,pie:m.pie&&[m.pie.x,m.pie.y,m.pie.z],su:[R.su.p.x,R.su.p.y,R.su.p.z],al:R.su.alto}})()")
        if t['tt']!='aereo' and not t['pie']:js("B.sinPuesto.push(%s);0"%json.dumps(q[3]+': '+t['n']+' '+t['tt']))
        it={'mov':'gim','aereo':'dron'}.get(t['tt'],'cam');js("mE.S.sel=mE.S.hot.indexOf('%s');0"%it)
        if t['pie']:js("mP.teleporta(%f,%f,0,%f);0"%(t['pie'][0],t['pie'][2],t['pie'][1]))
        js("mEN.M.der=false;0");sim(.3)
        if it=='dron':
            js("(()=>{const s=mTR.RS.su.p;mP.P.yaw=Math.atan2(-(s.x-mP.P.x),-(s.z-mP.P.z))})();0")
            js("window.__clD=1;mEN.pulsa&&mEN.pulsa('clicD');0");sim(.2)
            if not js("!!mC.CAM.dron"):js("mEN.M.pul&&0;0");dice('dron no salió')
            js("(()=>{const d=mC.CAM.dron,s=mTR.RS.su;if(d){const a=mTR.RS.su.alto||2;d.x=s.p.x+a*1.5+7;d.z=s.p.z+a*1.2+7;d.y=s.p.y+a+9;}})();0")
        else:js("mEN.M.der=true;0")
        ap="(()=>{const R=mTR.RS;if(R&&!R.fin)B.ap(R.su,R.t.tt)})();0"
        js(ap);sim(.6);js(ap);sim(.5)
        js("mTR.tomaClic('clic');0")
        if not js("mC.CAM.rec"):dice('!! no graba',q[2],t['tt'],t['n'],js("JSON.stringify([mP.P.sinControl,mP.P.caido,mP.P.apunta,mEN.M.der,!!document.querySelector(\".vent\"),J.cine,J.pausa,mP.P.item,mC.CAM.visor,mAC.H.toma()&&mAC.H.toma().req])"))
        g=0
        while js("!!(mTR.RS&&!mTR.RS.fin&&mTR.RS.i===%d)"%t['i']) and g<14:
            js(ap+(";mP.P.v=.8;0" if t['tt']=='mov' else ''));
            js("J.sinPinta=true;for(let i=0;i<10;i++){%sJ.paso(.05,performance.now())}J.sinPinta=false;0"%("mP.P.v=.8;mTR.RS&&(mTR.RS.mv=1);" if t['tt']=='mov' else ''));g+=.5
        if g>=14 or js("!!(mTR.RS&&mTR.RS.i===%d&&!mTR.RS.fin)"%t['i']):
            e=js("(()=>{const r=mC.evalua(mTR.RS.su,mTR.RS.t.tt);return r.tips.join(' / ')+' q'+r.q.toFixed(2)+' tapa'+r.tapa+' ojo '+[mP.cam.position.x,mP.cam.position.y,mP.cam.position.z].map(q=>q.toFixed(1))})()");foto('mal%d'%int(time.time()-T0));dice('!! toma trabada',q[2],q[3],t,e);js("B.bajas.push(%s);0"%json.dumps([q[3],t['n'],t['tt'],e]))
            js("(()=>{const R=mTR.RS;mC.CAM.rec=false;(R.tomas=R.tomas||[]).push({q:.4,tt:R.t.tt});R.prog=1.1;R.n=1;R.sum=.4;mC.CAM.rec=true})();0");sim(.1)
        else:
            u=js("(()=>{const j=mTR.RS&&mTR.RS.tomas;return j?j[j.length-1].q:-1})()")
            if u<.6:e=js("(()=>{const R=mTR.RS;return ''})()");dice('   toma baja %.2f'%u,q[3],t['tt'],t['n'],'pie' if t['pie'] else 'SIN PIE')
        js("mTR.tomaClic('sue');0")
        if js("!!mC.CAM.dron"):js("mC.recoge();0")
    js("mEN.M.der=false;0");pg.wait_for_timeout(2700);sim(.3)
    return True
def entrega():
    casa()
    for o in js("mE.S.edits.filter(o=>o.kind==='job'&&!o.edBy).map(o=>o.id)"):
        a=js("mE.S.cash");js("mE.S.min+=15;mTR.entrega(mE.S.edits.find(o=>o.id===%d),.8);0"%o);sim(.3);est('entregó +$%d'%(js("mE.S.cash")-a))
def encargo(foto=False):
    js("mE.S.leads.length<2&&mTR.generaLeads(3);0")
    l=js("(()=>{const L=mE.S.leads.filter(l=>!l.gig&&!mTR.falta(l)).sort((a,b)=>b.pay-a.pay)[0];if(!L)return null;return mTR.acepta(L)?[L.id,L.n,L.pay,L.type]:null})()")
    if not l:est('sin encargos posibles: '+str(js("mE.S.leads.map(l=>l.n+':'+(mTR.falta(l)||'mandado')).join(' | ')"))[:300]);return False
    cierra();est('acepta %s $%d %s'%(l[1],l[2],l[3]))
    if rodaje(l[0]):entrega()
    return True
def habla(k,op):
    r=js("(()=>{const N=mDA.NPCS;return 0})()")
    js("mHI.charla('%s',mHI.personaje('%s')||mP.P.per);0"%(k,k));pg.wait_for_timeout(100)
    for o in op:
        tx=js("[...document.querySelectorAll('#ui button,.dial button,#dial button')].map(b=>b.textContent)")
        r=js("(()=>{const b=[...document.querySelectorAll('button')].find(b=>new RegExp(%s,'i').test(b.textContent)&&b.offsetParent);if(b){b.click();return b.textContent}return null})()"%json.dumps(o));dice('   dice',k,'→',r or ('NO ESTÁ '+o+' en '+str(tx)));pg.wait_for_timeout(150)
    js("mUI.finDial();0")
