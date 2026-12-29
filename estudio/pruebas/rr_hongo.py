p=va('hongo',600);AUTO=False;ini('hongo');sh('dial');opc1();esperaq("mRA._r.A&&mRA._r.A.fa",40);sim(6);sh('v1');st();js("mP.P.pitch=.2;0")
js("(()=>{const A=mRA._r.A,h=A.h[0];mP.teleporta(h.x+5,h.z+5,Math.atan2(5,5))})();0");sim(.4);sh('v2')
js("(()=>{const A=mRA._r.A,h=A.h[0];mP.teleporta(h.x,h.z)})();0");mx=0
for i in range(8):sim(.15);mx=max(mx,js("mP.P.y-mRA._r.A.h[0].y"))
print('salto',mx)
if js("!!mRA._r.A.gato"):js("(()=>{const A=mRA._r.A,g=A.ga;mP.teleporta(g[0]+9,g[1]+4,Math.atan2(9,4))})();0");sim(.5);sh('gato')
js("mRA._r.A.lu.forEach(o=>{o.y=mP.P.y+1;o.l.position.set(mP.P.x,mP.P.y+1,mP.P.z)});0");sim(.5);esperaq("!mRA._r.A",40);sim(2);sh('fin');st();AUTO=True
