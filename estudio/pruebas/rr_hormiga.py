p=va('hormiga',600);AUTO=False;ini('hormiga');opc1();esperaq("mRA._r.A&&mRA._r.A.mi.length>5",30);sim(3.2);sh('min');st();js("(()=>{const g=mRA._r.A.gt.g.position;mP.teleporta(g.x+1.2,g.z+1,Math.atan2(1.2,1))})();0");sim(1);js("mP.P.pitch=.12;0");sim(.1);sh('gato')
for i in range(6):
    js("(()=>{const m=mRA._r.A.mi[%d];mP.teleporta(m.x+.9,m.z+.8,Math.atan2(.9,.8))})();0"%i);sim(.1)
    if i==1:sh('miga')
    js("(()=>{const m=mRA._r.A.mi[%d];mP.teleporta(m.x,m.z)})();0"%i);sim(.2)
esperaq("!mRA._r.A",20);sim(.5);st();sh('fin');AUTO=True
