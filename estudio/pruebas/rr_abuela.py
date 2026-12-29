p=va('abuela',600);AUTO=False;ini('abuela');opc1();sim(.5);st();js("(()=>{const a=mE.S.autos[0];a.x=dd.x+6;a.z=dd.z+3;a.y=undefined;mP.sincMios();const c=mP.ponMio(a);mP.sube(a,c)})();0");esperaq("mRA._r.A&&mRA._r.A.veh",20);sim(1);js("mP.P.yawO=-1.2;0");sim(.1);sh('dentro');st();sim(12);sh('aburre')
for i in range(3):
    d=js("(()=>{const d=mRA._r.A.dest();return[d.x,d.z]})()");js("(()=>{const c=mP.P.carro;c.x=%f;c.z=%f;c.v=0})();0"%tuple(d));esp();sim(.5);st()
AUTO=True
