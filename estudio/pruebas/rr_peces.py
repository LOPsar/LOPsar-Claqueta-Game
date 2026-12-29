p=va('peces',600);AUTO=False;ini('peces');opc1();sim(6);js("mP.P.pitch=.35;0");sim(.1);sh('llu');st()
for i in range(700):
    if not js("!!mRA._r.A"):break
    js("(()=>{const A=mRA._r.A;if(!A)return;const f=A.f.filter(q=>q.s===undefined).sort((a,b)=>a.q.position.y-b.q.position.y)[0];if(f){const s=Math.sin(mP.P.yaw),k=Math.cos(mP.P.yaw);mP.P.x=f.q.position.x+s*.55;mP.P.z=f.q.position.z+k*.55}})();0");sim(.1)
    if i==60:sh('ll2')
sim(.5);st();AUTO=True
