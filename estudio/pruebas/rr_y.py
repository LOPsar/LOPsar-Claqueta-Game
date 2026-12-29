p=va('paloma',600);AUTO=False;ini('paloma');opc1();esperaq("mRA._r.A&&mRA._r.A.a",30);sim(.5)
js("(()=>{const a=mRA._r.A.a;mP.teleporta(a.x+3,a.z+2.6,Math.atan2(3,2.6));mP.P.pitch=-.35})();0");sim(.2);sh('pal')
for i in range(9):
    js("(()=>{const a=mRA._r.A.a;mP.teleporta(a.x+1,a.z+1)})();0");sim(.3);
    if i==1:sh('vuela')
    esperaq("!mRA._r.A.v",20,.2)
st();js("(()=>{const a=mRA._r.A.a;mP.teleporta(a.x+1,a.z+1)})();0");sim(.2);act('Agarrar');st();AUTO=True
