p=va('luna',600);sh('cohete');AUTO=False;ini('luna');opc1();sim(3.2);sh('sale');esperaq("mRA._r.A&&mRA._r.A.e",60);sim(1);pg.wait_for_timeout(600);sim(2);sh('luna');st();js("mP.P.yaw=.4;mP.P.pitch=.25;0");sim(.3);sh('tierra')
for i in range(5):
    js("(()=>{const q=mRA._r.A.q[%d];mP.teleporta(q.x+2.2,q.z+2,Math.atan2(2.2,2))})();0"%i);sim(.4)
    if i<2:sh('queso')
    act('Guardar')
if js("!!mRA._r.A.v"):js("(()=>{const g=mRA._r.A.v.g.position;mP.teleporta(g.x+2,g.z+2,Math.atan2(2,2))})();0");sim(1);sh('pesca')
js("mP.teleporta(mRA._r.A.ar.x+2,mRA._r.A.ar.z+2,Math.atan2(2,2));0");sim(.2);act('Volver');esperaq("!mRA._r.A",60);sim(1);sh('fin');st();AUTO=True
