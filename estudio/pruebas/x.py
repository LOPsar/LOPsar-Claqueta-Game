exec(open('/home/claude/t/juega.py').read())
# fuego: reintento
js("(()=>{const i=mDA.CH.findIndex(c=>c.id==='fuego');mE.S.story=i;mE.S.storyI=i;mE.S.capT=0;mE.S.min=1260;return 0})()")
e=js("(()=>{const e=mES.E.w(-4.7,4);return[e.x,e.z,e.y]})()");js("mP.teleporta(%f,%f,0,%f);0"%tuple(e));sim(3);foto('k_x1');globals()['AUTO']=False;js('window.__v=setInterval(()=>{mE.S.vida=100},20)');[ (js('mE.S.vida=100;0'),sim(3)) for _ in range(38)]
pg.wait_for_timeout(400);foto('k_x2');print(js("[mE.S.fl.apago,mE.S.story,document.querySelector('.vent')&&document.querySelector('.vent').innerText].join('|')"))
js("[...document.querySelectorAll('.vent button')].find(b=>b.textContent==='Volver a intentarlo').click();0");pg.wait_for_timeout(400);sim(2);print(js("[mE.S.fl.apago,mE.S.story].join('|')"));foto('k_x3')
# carro
js("mE.S.story=0;mE.S.storyI=0;mE.S.min=720;0");sim(1)
ir(60,0,0)
js("(()=>{const c=mCA2=0;return 0})()") if False else None
js("(()=>{let b=null,d=1e9;for(const [a,c] of mP.mios){const q=Math.hypot(c.g.position.x-mP.P.x,c.g.position.z-mP.P.z);if(q<d){d=q;b=[a,c];}}if(b){mP.P.pitch=1.1;mP.sube(b[0],b[1]);mP.P.tp=true;}return b?1:0})()");sim(1);foto('k_x4')
for k,v in(('k_x5',.8),('k_x6',-.8)):js("mP.P.pitch=%f;0"%v);sim(.6);foto(k)
print(js("[!!mP.P.carro,mP.P.pitch].join()"));cierra()
