exec(open('/home/claude/t/juega.py').read().split('# FIN BIB')[0]) if False else None
def T(s,dt=.05):
    pg.evaluate("""async([n,dt])=>{J.sinPinta=true;for(let i=0;i<n;i++){J.paso(dt,performance.now());for(let k=0;k<6;k++)await null}J.sinPinta=false}""",[int(s/dt),dt]);pg.wait_for_timeout(20)
js("mE.S.story=mDA.N.gala+1;mE.S.cash=90000;mE.S.xp=9000;Object.assign(mE.S.gear,{camara:3,lentes:3,audio:2,gimbal:1,dron:1,pc:2,luces:2});mE.S.stats.jobs=8;mE.S.rep=60;mE.S.dia=6;mE.S.min=600;0")
js("mTR.ponHot('mic');0")
import importlib
js("(async()=>{(await import('./src/compu.js')).abreC('cine')})();0");pg.wait_for_timeout(500);T(.3);foto('k0')
for i in range(6):
    r=js("(()=>{const g=Object.keys(mPR.GEN)[%d];const b=[...document.querySelectorAll('.pcC .mCh button')].find(x=>x.textContent===mPR.GEN[g].n);b&&b.click();return b&&b.textContent})()"%i)
js("[...document.querySelectorAll('.pcC .mCh button')].find(b=>/Largo/.test(b.textContent)).click();0")
print('botón',js("[...document.querySelectorAll('.pcC button.pri')].pop().textContent"))
js("[...document.querySelectorAll('.pcC button.pri')].pop().click();0");T(1);foto('k1')
print(js("JSON.stringify(mE.S.jobs.map(j=>[j.n,j.type,j.tomas,j.loc,j.prop,j.list&&j.list.length]))"))
j=js("mE.S.jobs[0].id")
js("(()=>{const j=mE.S.jobs[0],L=mMU.LUG_ID[j.loc];mP.teleporta(L.mk[0],L.mk[1],0);})();0");T(1);js("mTR.rueda(mE.S.jobs[0]);0");T(2);foto('k2')
print('rodando',js("!!mTR.RS&&[mTR.RS.i,mTR.RS.list.length,mTR.RS.aden]"))
# todos los imprevistos y todas sus opciones
js("window.__e=[];0")
r=pg.evaluate("""async()=>{const o=[];for(const x of mIM.LISTA)for(let i=0;i<x.o.length;i++){const R=mTR.RS;if(!R){o.push('sin RS');break}try{x.go&&x.go(R);const c0=mE.S.cash,m0=mE.S.min,n0=R.list.length,e={v:0};let r=null;for(let k=0;k<6;k++)r=x.o[i][1](R,v=>e.v+=v);const nom=typeof x.q==='function'?x.q(R):x.q;o.push([x.k,i,nom,String(r).slice(0,50),(mE.S.cash-c0)/6|0,(mE.S.min-m0)/6|0,+(e.v/6).toFixed(3),R.list.length-n0].join(' | '));mE.S.min=m0;mE.S.cash=c0;if(R.list.length>n0){R.list.length=n0;R.j.tomas=n0}R.clima=0}catch(z){o.push(x.k+i+' ERROR '+z.message)}}return o}""")
print('\n'.join(r))
# uno en vivo
js("mTR.RS.i=1;mTR.RS.imp=0;0")
for k in range(30):
    js("mTR.RS.imp=0;mIM.quiza(mTR.RS);0");
    if js("mTR.RS.imp"):break
pg.wait_for_timeout(1100);T(.5);foto('k3');js("document.querySelector('#dial .ops button').click();0");T(1.2);foto('k4')
js("mTR.RS.clima=1;0");T(6);foto('k5');js("mTR.RS.clima=0;0")
# estreno directo
for g in ['terror','comedia','docu']:
    js("mPR.estrena({prop:{g:'%s',t:1,r:1,co:10125},n:'Prueba %s',xp:260,hora:1},.8);0"%(g,g))
for d in range(9):js("mE.S.dia++;mPR.dia();0")
print(js("JSON.stringify(mE.S.cp.L.map(f=>[f.n,f.st,f.co,f.ga,f.q2.length,f.pr]))"),js("JSON.stringify(mE.S.tro)"))
