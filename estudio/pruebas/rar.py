import os
mods();js("window.mRA=await import('./src/raras.js');0") if 0 else pg.evaluate("(async()=>{window.mRA=await import('./src/raras.js')})()")
ID=os.environ.get('ID','bosque');n=0
nueva() if 'nueva' in globals() else None
def sh(nm=''):
    global n;foto('k_x%02d%s'%(n,nm));n+=1
def st():print(js("JSON.stringify([mRA.objetivoR(),Math.round(mP.P.x),Math.round(mP.P.z),+mP.P.y.toFixed(1),(document.querySelector('#avis')||{}).innerText])"))
js("mE.S.min=%s;mE.S.cash=500;0"%({'bosque':1300,'platillo':1300,'zombis':1300,'llamada':190}.get(ID,600)))
q=js("(()=>{const r=mRA._r.RID['%s'],l=mRA._r.lugar(r);return l&&[l.mk[0],l.mk[1],l.n]})()"%ID);print(q);ir(q[0],q[1]);sim(3)
p=js("(()=>{const r=mRA._r.RID['%s'],p=mRA._r.punto(r);return p})()"%ID);print('punto',p)
def mira(x,z,d=5):js("(()=>{const x=%f,z=%f;let b=null;for(let i=0;i<24&&!b;i++){const a=i*.2618+1,X=x+Math.sin(a)*%f,Z=z+Math.cos(a)*%f;if(mMU.libre(X,Z,.4,mMU.suelo(X,Z,60)))b=[X,Z];}b=b||[x+2,z+2];mP.teleporta(b[0],b[1],Math.atan2(b[0]-x,b[1]-z));})();0"%(x,z,d,d))
mira(p[0],p[1],6);sim(2);sh('ini');st()
exec(open('/home/claude/t/rar_%s.py'%ID).read())
print('ERR',errs[:6])
