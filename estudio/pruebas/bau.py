exec(open('/home/claude/t/juega.py').read())
js("Object.assign(mE.S.gear,{camara:2});mE.S.xp=900;mE.S.story=11;mE.S.storyI=11;0")
for q in('baules_mirador_7','baules_aerodromo_2'):
    js("mE.S.min=640;(()=>{const q=mSE.SQID['%s'],l=q.loc;mP.teleporta(l.mk[0],l.mk[1],0);})();0"%q);esp();js("mSE.toma(mSE.SQID['%s']);0"%q)
    for i in range(8):sim(.4);pg.wait_for_timeout(80)
    for k in range(40):
        if not js("!!mE.S.sq.act") or js("!!mE.S.sq.act.lista"):print(q,'OK',k);break
        m=js("mSE.marcasSec().filter(m=>!m.l).map(m=>[m.x,m.z])")
        if not m:js("(()=>{const l=mSE.SQID['%s'].loc,a=%f;mP.teleporta(l.mk[0]+Math.sin(a)*%f,l.mk[1]+Math.cos(a)*%f,0)})();0"%(q,k*.8,6+k%4*5,6+k%4*5));sim(.3);continue
        js("mP.teleporta(%f+.8,%f+.8,Math.atan2(.8,.8));0"%tuple(m[0]));sim(.15)
        r=js("(()=>{for(const f of mAC.CERCA){const L=f();for(const c of [].concat(L||[]))if(c&&/Abrir el/.test(c.txt)){c.fn();return c.txt}}return null})()");print(r,js("mE.S.sq.act&&[mE.S.sq.act.n,mP.P.y]"),m[0]);pg.wait_for_timeout(60);cierra();sim(.1)
    else:print(q,'MAL')
    js("mSE.suelta(1);0")
