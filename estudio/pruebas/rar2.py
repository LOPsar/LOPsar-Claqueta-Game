import os
mods();pg.evaluate("(async()=>{window.mRA=await import('./src/raras.js')})()")
n=0
def sh(nm=''):
    global n;foto('k_x%02d%s'%(n,nm));n+=1
def st(t=''):print(t,js("JSON.stringify([mRA.objetivoR(),+mP.P.x.toFixed(1),+mP.P.z.toFixed(1),+mP.P.y.toFixed(1),mE.S.cash,Object.keys(mE.S.fl.ra||{}).join(),(document.querySelector('#avis')||{}).innerText])"),flush=True)
def esperaq(c,m=60,p=.4):
    for i in range(m):
        if js("!!("+c+")"):return True
        sim(p);pg.wait_for_timeout(50)
    print('  NO LLEGA',c);return False
def act(pre,r=99):
    r=js("(()=>{const A=mRA._r.A,o=[].concat(A&&A.cerca&&A.cerca()||[]).filter(Boolean).filter(q=>q.txt.startsWith('%s'))[0];if(!o)return 'nada '+JSON.stringify((A&&A.cerca&&[].concat(A.cerca()||[]).map(q=>q.txt)));o.fn();return 'ok'})()"%pre);print('  act',pre,r)
def tp(x,z,lx=None,lz=None):
    js("(()=>{const x=%f,z=%f;mP.teleporta(x,z,Math.atan2(x-(%f),z-(%f)))})();0"%(x,z,lx if lx is not None else x,lz if lz is not None else z-1))
def va(ID,h):
    js("mUI.cierra(true);mE.S.min=%d;0"%h);q=js("(()=>{const r=mRA._r.RID['%s'],l=mRA._r.lugar(r);return l&&[l.mk[0],l.mk[1],l.n]})()"%ID);print('=====',ID,q,flush=True)
    if not q:return None
    ir(q[0],q[1]);sim(3);p=js("mRA._r.punto(mRA._r.RID['%s'])"%ID);print('punto',p)
    if not p:return None
    b=js("(()=>{const x=%f,z=%f;for(let i=0;i<24;i++){const a=i*.2618+1,X=x+Math.sin(a)*4.5,Z=z+Math.cos(a)*4.5;if(mMU.libre(X,Z,.4,mMU.suelo(X,Z,60)))return[X,Z];}return[x+2,z+2]})()"%(p[0],p[1]));tp(b[0],b[1],p[0],p[1]);sim(2.5);sh(ID);return p
def ini(ID,r="mRA._r.DA.has('%s')"):
    esperaq(r%ID);js("(()=>{const o=mRA._r.DA.get('%s');window.dd=o;mRA._r.JUEGO['%s'](o)})();0"%(ID,ID));sim(.2)
def opc1():js("(()=>{const o=mUI.dial.ops;if(mUI.dial.on)o[0][1]()})();0")
for ID in os.environ.get('ID').split(','):
    try:exec(open('/home/claude/t/rr_%s.py'%ID).read())
    except Exception as e:print('EXC',ID,str(e)[:600])
    print('  errs',errs[:5]);errs.clear()
    js("mRA._r.limpia();mP.P.sinControl=false;mE.S.vida=100;0")
