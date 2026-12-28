# en inglés: recorre ventanas y junta lo que quede en español
import re
VI=set()
def lee(n):
    for t in js("[...document.querySelectorAll('#ui *,#dial *,#tel *')].flatMap(e=>[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.nodeValue.trim())).filter(Boolean)"):
        if re.search(r'[áéíóúñ¿¡]|\b(el|la|los|las|de|del|un|una|con|para|por|tu|que|se|en|es|al)\b',t.lower()) and t not in VI:VI.add(t);print(n,'|',t[:140])
def T(s,dt=.05):
    pg.evaluate("""async([n,dt])=>{J.sinPinta=true;for(let i=0;i<n;i++){J.paso(dt,performance.now());for(let k=0;k<6;k++)await null}J.sinPinta=false}""",[int(s/dt),dt]);pg.wait_for_timeout(60)
js("mE.S.story=mDA.N.gala+1;mE.S.cash=90000;mE.S.xp=9000;Object.assign(mE.S.gear,{camara:3,lentes:3,audio:2,gimbal:1,dron:1,pc:2,luces:2});mE.S.stats.jobs=8;mE.S.rep=60;mE.S.dia=6;mE.S.min=600;for(let i=0;i<4;i++)mTR.leadPara('Café Volcán');0")
for s in ['inicio','pantalla','cine','gremio','anuncios','editsar']:
    js("(async()=>{(await import('./src/compu.js')).abreC('%s')})();0"%s);T(.2);lee('compu '+s);js("document.querySelector('.pcT button')?.click();0");T(.1);lee('compu2');cierra()
for a in js("[...mTE.APPS||[]].map(x=>x[0])") if js("!!mTE.APPS") else []:
    js("mTE.abre('%s');0"%a) ;T(.2);lee('tel '+a)
for g in ['blackjack','poker','ruleta','tragas','dados','caballos','cascada','rueda']:
    try:
        js("mCS.%s();0"%g);pg.wait_for_timeout(700);T(1.5);lee(g);js("document.querySelector('.mesa button.pri')?.click();0");T(4);lee(g+'2')
        js("(()=>{const b=[...document.querySelectorAll('.mesa button')].find(b=>/Leave|Stand|Levant/.test(b.textContent));b&&b.click()})()");T(1);cierra()
    except Exception as e:print(g,str(e)[:200])
for i in range(js("mDA.CH.length")):js("mHI.leeCap(%d);0"%i);T(.05);lee('cap%d'%i);cierra()
js("mMO.opciones();0");T(.1);lee('opciones');cierra();js("mMO.inventario&&mMO.inventario();0");T(.1);lee('inv');cierra()
js("mMO.nuevoDia(true);0");pg.wait_for_timeout(1500);T(1);lee('dia')
