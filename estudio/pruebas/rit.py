pg.evaluate("(async()=>{window.mMO=await import('./src/modulos.js');window.mB=await import('./src/base.js')})()")
pg.evaluate("(()=>{mB.opc.fija=0;[...document.querySelectorAll('#ini button')].find(b=>/Partida nueva/.test(b.textContent)).click()})()")
for i in range(80):
    pg.wait_for_timeout(300)
    if pg.evaluate("(()=>{const b=[...document.querySelectorAll('#ui button')].find(b=>/^(Empezar|Start)/.test(b.textContent));if(b){b.click();return 1}return 0})()"):break
for i in range(200):
    pg.wait_for_timeout(300)
    if pg.evaluate("J.jugando"):break
for i in range(9):pg.wait_for_timeout(5000);print(pg.evaluate("[mB.opc.niv|0,Math.round(J.ms||0),Math.round(J.real),J.pausa,document.querySelectorAll('.vent').length]"),flush=True)
pg.evaluate("(()=>{mB.opc.verFps=1;mMO.mideCompu()})()")
for i in range(30):
    pg.wait_for_timeout(1500)
    if pg.evaluate("!!document.querySelector('.vent')"):break
pg.wait_for_timeout(600);pg.screenshot(path=S+'/k_x1.png');print(pg.evaluate("JSON.stringify(mB.opc.med)"))
