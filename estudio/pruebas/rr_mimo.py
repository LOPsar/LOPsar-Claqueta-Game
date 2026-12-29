p=va('mimo',600);AUTO=False;ini('mimo');opc1();esperaq("mRA._r.A&&mRA._r.A.on",40);sim(.5);sh('lab');st();js("mP.P.yaw=Math.PI;0")
pg.keyboard.down('w')
for i in range(6):sim(.5);js("mP.P.yaw+=.5;0")
sh('toca');pg.keyboard.up('w');js("(()=>{const f=mRA._r.A.ob[mRA._r.A.ob.length-1].position;mP.teleporta(f.x,f.z-.5,0)})();0");sim(.4);st();AUTO=True
