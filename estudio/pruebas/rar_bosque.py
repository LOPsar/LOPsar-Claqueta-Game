js("(()=>{const o=mRA._r.DA.get('bosque');window.pr=mRA._r.JUEGO.bosque(o)})();0")
for i in range(30):
    sim(.4);pg.wait_for_timeout(80)
    if js("!!mMU.arena()"):break
sim(1.5);pg.wait_for_timeout(700);sim(2);sh('ent')
js("(()=>{const l=mRA._r.A.la[3];mP.teleporta(l.x+7,l.z+6,Math.atan2(7,6),undefined)})();0");sim(1.2);sh('pant')
js("(()=>{const A=mRA._r.A,b=A.b;A.n=2;A.tele=30;b.visible=true;b.position.x=mP.P.x-Math.sin(mP.P.yaw)*9;b.position.z=mP.P.z-Math.cos(mP.P.yaw)*9;})();0");sim(.4);sh('bicho');
js("(()=>{const A=mRA._r.A,b=A.b;b.position.x=mP.P.x-Math.sin(mP.P.yaw)*4;b.position.z=mP.P.z-Math.cos(mP.P.yaw)*4;})();0");sim(.4);sh('cerca')
js("window.tp0=mP.P.x;mP.P.yaw+=3;0");
for i in range(60):
    sim(.4);pg.wait_for_timeout(60)
    if i%6==0:print(js("JSON.stringify([mP.P.x,mP.P.y,!!mMU.arena(),mP.P.sinControl,!!mRA._r.A,mE.S.vida])"))
    if not js("!!mRA._r.A"):break
print(js("JSON.stringify([mP.P.x,mP.P.z,mP.P.y,!!mMU.arena(),window.J.horaCine])"))
sim(2);sh('fuera');st()
