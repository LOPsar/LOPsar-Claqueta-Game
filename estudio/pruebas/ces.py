js("mE.S.dia=3;mE.S.min=560;0")
q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='parque');return[l.mk[0],l.mk[1],l.x,l.z]})()");ir(q[0],q[1]);sim(1)
print(pg.evaluate("""async()=>{const t=await import('./src/taller.js');const c=[...document.scripts].length;const o=[t.SUELOS.size,mB.opc.cal,!!mB.MOVIL];for(const g of t.SUELOS){o.push([!!g.parent,g.userData.su.length,g.userData.su.filter(q=>q[0]).length].join('/'));if(o.length>8)break}let m=null;mMU.escena.traverse(x=>{if(x.geometry&&x.geometry.attributes.ip)m=x});o.push(m?m.geometry.instanceCount:'sin malla',mP.P.x,mP.P.z);return JSON.stringify(o)}"""))
sim(1);js("document.body.classList.add('sinhud');mP.P.yaw+=2.2;0")
for i,h in enumerate([560,720,1035,1065]):
    js("mE.S.min=%d;0"%h);sim(1.2);foto('k_x%d'%i);js("mP.P.yaw+=1.3;0")
