# cada lugar, cada sujeto, cada plano: ¿se puede hacer bien desde la marca que da el juego?
exec(open('/home/claude/t/juega.py').read())
js("Object.assign(mE.S.gear,{camara:2,lentes:2,audio:1,gimbal:1,dron:1});['mic','gim','dron'].forEach(mTR.ponHot);mE.S.xp=3000;mE.S.story=11;0")
T=js("(()=>{const o={};for(const l of mMU.LUGARES)if(l.subs.length)(o[l.tipo]=o[l.tipo]||[]).push(l.id);return o})()")
N=int(os.environ.get('CUAL','0'));mal=[];tot=0
SOLO=os.environ.get('SOLO')
for tp,ids in T.items():
    if SOLO and tp not in SOLO.split(','):continue
    if time.time()-T0>520:print('SIN TIEMPO en',tp);break
    i=ids[min(N,len(ids)-1)]
    if N and len(ids)<=N:continue
    js("(()=>{const L=mMU.LUG_ID['%s'],li=[];L.subs.forEach((s,k)=>{(s.per?['gen','med','cerrado','dial','mov']:['gen','med','cerrado']).forEach(tt=>li.push({tt,sub:k}))});mE.S.jobs=[{id:9999,type:'reel',n:'P',cliente:'P',pay:1,tomas:li.length,deadline:99,stage:'shoot',q:0,xp:0,loc:'%s',list:li}];mE.S.min=640;})();0"%(i,i))
    q=js("(()=>{const L=mMU.LUG_ID['%s'];return[L.mk[0],L.mk[1],L.n]})()"%i);viaja(q[0],q[1]);js("window.__r=mTR.rueda(mE.S.jobs[0]);0")
    for _ in range(200):
        pg.wait_for_timeout(50)
        if js("!!(mTR.RS&&mTR.RS.t)"):break
    n=js("mTR.RS.list.length")
    for k in range(n):
        t=js("(()=>{const R=mTR.RS;R.i=%d;const t=R.list[%d];const su=mTR.sujeto(t.sub,t.tt),m=mTR.puesto(su,t.tt,R.L.mk,R.L.y);R.t=t;R.su=su;mAC.H.marca={su,pie:m,n:'x'};if(m)mP.teleporta(m.x,m.z,0,m.y);mE.S.sel=mE.S.hot.indexOf(t.tt==='mov'?'gim':'cam');mEN.M.der=true;return{tt:t.tt,n:R.L.subs[t.sub].n,g:!!m}})()"%(k,k))
        tot+=1
        if not t['g']:mal.append((tp,t['n'],t['tt'],'SIN MARCA'));continue
        a="(()=>{const R=mTR.RS;B.ap(R.su,R.t.tt)})();0"
        js("J.sinPinta=true;for(let i=0;i<34;i++){B.ap(mTR.RS.su,mTR.RS.t.tt);J.paso(.05,performance.now())}J.sinPinta=false;0")
        r=js("(()=>{const r=mC.evalua(mTR.RS.su,mTR.RS.t.tt);return[+r.q.toFixed(2),r.tapa,r.tips.join(' / '),+r.d.toFixed(1)]})()")
        if r[0]<.7:mal.append((tp,t['n'],t['tt'],*r))
        if r[0]<.45 and len(mal)<200:foto('m_%s_%d'%(tp,k))
    js("mTR.abandona();0");sim(.2)
print('TOTAL',tot,'MAL',len(mal));[print(m) for m in mal]
