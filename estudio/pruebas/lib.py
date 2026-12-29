n=0
pg.evaluate("(async()=>{window.mLI=await import('./src/libre.js');window.mCO=await import('./src/compu.js');window.mMT=await import('./src/montaje.js')})()")
def sh(nm=''):
    global n;foto('k_x%02d%s'%(n,nm));n+=1
AUTO=False
js("mE.S.cash=5000;mE.S.min=660;mE.S.storyI=0;mCO.abreC('cine');0");pg.wait_for_timeout(300);sh('cine')
def bot(t,i=0):
    r=js("(()=>{const b=[...document.querySelectorAll('#ui button')].filter(b=>b.textContent.trim().startsWith('%s'))[%d];if(!b)return 0;b.click();return 1})()"%(t,i));
    if not r:print('NO BOTON',t)
    pg.wait_for_timeout(150)
bot('Personajes y actores');bot('Agregar personaje');bot('Agregar personaje');pg.wait_for_timeout(2500);sh('reparto');bot('Listo')
print(js("JSON.stringify(mE.S.cp.bor)"));js("mE.S.cp.bor.guion.push({p:0,t:'¿Trajiste lo que te pedí?'},{p:1,t:'Traje algo mejor. Pero no te va a gustar.'});0")
bot('Guion');sh('guion');bot('Listo');bot('Primera loc');sh('lugares');js("[...document.querySelectorAll('.edU button')].find(b=>/Parque|Plaza/.test(b.textContent)).click();0");pg.wait_for_timeout(200);bot('Producir');print(js("JSON.stringify(mE.S.jobs)"))
l=js("(()=>{const L=mMU.LUG_ID[mE.S.jobs[0].loc];return[L.mk[0],L.mk[1]]})()");ir(*l);sim(1);js("mTR.rueda(mE.S.jobs[0]);0")
for i in range(40):
    pg.wait_for_timeout(200);sim(.1)
    if js("mLI.enLibre()&&mLI.enLibre().ac.length==2"):break
sim(2);sh('set');js("mLI.menu();0");pg.wait_for_timeout(200);sh('menu');cierra()
js("mE.S.gear.camara=2;mE.S.hot[0]='cam';mE.S.sel=0;0");sim(.4)
js("(()=>{const a=mLI.enLibre().ac[0];const g=a.p.g.position;mP.P.yaw=Math.atan2(mP.P.x-g.x,mP.P.z-g.z);mP.P.pitch=-.03})();0")
js("mEN.M.der=true;0");sim(1);js("mE.S.cs.foc=50;0");sim(1);sh('visor')
js("mLI.clic('clic');0");
pg.evaluate("window.__libre=1");
def corre(s):
    pg.evaluate("(s)=>new Promise(r=>{const t=performance.now();const f=()=>{J.paso(.3,performance.now());performance.now()-t<s*1000?setTimeout(f,10):r()};f()})",s)
pg.evaluate("window.__libre=0")
corre(2);js("mC.cambiaF();0");sim(.1);js("mC.ajusta('foco',-6);0");corre(3);sh('rec');js("mC.pasaF();0");corre(4);js("mLI.clic('clic');0");pg.wait_for_timeout(700)
js("mLI.clic('clic');0");corre(3);js("mLI.clic('clic');0");pg.wait_for_timeout(700);js("mEN.M.der=false;mE.S.cs.af=true;0");sim(.3)
print(js("JSON.stringify(mE.S.edits.map(o=>o.tomas.map(t=>({...t,u:(t.u||'').length}))))"))
js("mLI.enLibre().ac[0].fuera=false;0");js("(()=>{const a=mLI.enLibre().ac[0];mP.teleporta(a.x+1.5,a.z+1.5,Math.atan2(1.5,1.5))})();0");sim(.3);js("(()=>{for(const f of mAC.CERCA){const o=[].concat(f()||[]).filter(Boolean).find(q=>/Dirigir/.test(q.txt));if(o)return o.fn()}})();0");pg.wait_for_timeout(200);sh('dirige');cierra()
js("mLI.limpia();0");sim(.5)
js("mTR.editaVideo();0");pg.wait_for_timeout(900);sh('ed0');js("[...document.querySelectorAll('.edM')].forEach(b=>b.click());0");pg.wait_for_timeout(900);sh('ed1')
bot('Fundido');pg.wait_for_timeout(500);bot('Textos');bot('Agregar texto');pg.wait_for_timeout(500);sh('ed2');bot('Efectos');js("document.querySelectorAll('.edZ .mas')[2].click();0");pg.wait_for_timeout(200);sh('ed3');bot('Música');sh('ed4');bot('Color');sh('ed5');bot('Reproducir');pg.wait_for_timeout(3000);print(js("document.querySelector('.edT').textContent"));sh('play');bot('Pausa');bot('Estrenar');pg.wait_for_timeout(2600);sh('fin');cierra()
print(js("JSON.stringify([mE.S.jobs.length,mE.S.edits.length,mE.S.cp.L,mE.S.videos.map(v=>[v.n,v.prop,v.ed.c.length,JSON.stringify(v).length])])"))
js("mCO.abreC('cine');0");pg.wait_for_timeout(300);sh('filmo')
