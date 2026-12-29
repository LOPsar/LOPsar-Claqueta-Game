p=va('jefe',600);AUTO=False;ini('jefe');opc1();sim(2.6);sh('ataca');st()
for f in range(3):
    for i in range(300):
        s=js("mRA._r.A.st")
        if s=='m':break
        js("(()=>{const A=mRA._r.A,g=A.per[0].g;if(A.st==='a'||A.st==='z')0})();0");sim(.1)
        if i==25 and f==1:sh('forma2')
    js("(()=>{const g=mRA._r.A.per[0].g.position;mP.teleporta(g.x+1.8,g.z+1.6,Math.atan2(1.8,1.6))})();0");sim(.2);sh('mareo%d'%f);act('Empujar');pg.wait_for_timeout(1000);sim(1)
sim(1);sh('cae');pg.wait_for_timeout(3600);sim(1);st();AUTO=True
