p=va('bosque',1300);AUTO=False;js("mUI.cierra(true);0");ini('bosque');esperaq("!!mMU.arena()",40);sim(1);pg.wait_for_timeout(700);sim(1)
js("(()=>{const A=mRA._r.A,b=A.b;A.n=2;A.tele=30;b.visible=true;b.position.x=mP.P.x-Math.sin(mP.P.yaw)*7;b.position.z=mP.P.z-Math.cos(mP.P.yaw)*7;})();0");sim(.4);sh('bicho')
for i in range(7):js("(()=>{const A=mRA._r.A,l=A.la[%d];A.n=%d;mP.teleporta(l.x+1,l.z+1)})();0"%(i,i));sim(.1);act('Recoger')
sim(1);js("mP.teleporta(mRA._r.A.sal[0],mRA._r.A.sal[1]-3,Math.PI);0");sim(.3);sh('portal');st();act('Salir');esperaq("!mRA._r.A",60);sim(1.5);sh('fin');st();AUTO=True
