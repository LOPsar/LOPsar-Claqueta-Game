p=va('zombis',1300);AUTO=False;ini('zombis');opc1();esperaq("mRA._r.A&&mRA._r.A.z.length>3",40);sim(1);js("(()=>{const g=mRA._r.A.z[0].p.g.position;mP.teleporta(g.x+4,g.z+4,Math.atan2(4,4))})();0");sim(1.5);sh('zz');st();sim(4);sh('abrazo');st()
for i in range(3):
    js("(()=>{const q=mRA._r.A.pa[%d];mP.teleporta(q.x+1.4,q.z+1.4,Math.atan2(1.4,1.4))})();0"%i);sim(.2);
    if i==0:sh('parl')
    act('Conectar')
js("mP.teleporta(dd.x+1.5,dd.z+1.5,Math.atan2(1.5,1.5));0");sim(.3);act('Gritar');sim(1.2);sh('corte');pg.wait_for_timeout(4300);sim(1);st();AUTO=True
