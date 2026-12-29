# banco de pruebas: python3 banco.py pasos.py   (V=960x540 M=1 LG=en ver=telefono)
import os,sys,threading,http.server,functools,base64,time
from playwright.sync_api import sync_playwright
RAIZ='/home/claude/lopsar-claqueta-game';S='/home/claude/t/s'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=RAIZ));threading.Thread(target=srv.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{srv.server_port}/estudio/index.html?version='+os.environ.get('ver','compu')
vw,vh=map(int,os.environ.get('V','960x540').split('x'))
errs=[]
pw=sync_playwright().start()
br=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
cx=br.new_context(viewport={'width':vw,'height':vh},has_touch=bool(os.environ.get('M')),is_mobile=bool(os.environ.get('M')),service_workers='block')
cx.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
pg=cx.new_page();pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)[:200]+' | '+(e.stack or '')[:260]));pg.on('console',lambda m:errs.append('CON '+m.text[:200]) if m.type=='error' and 'Failed to load' not in m.text else None)
pg.add_init_script("window.__sinCine=1;const o=JSON.parse(localStorage.getItem('claqueta2_opc')||'{}');Object.assign(o,{fija:1,idioma:'%s',cal0:1,cal:1,voz:0,vol:0});localStorage.setItem('claqueta2_opc',JSON.stringify(o));const RAF=window.requestAnimationFrame;window.__raf=RAF;window.requestAnimationFrame=f=>window.__libre===0?0:RAF(f);"%os.environ.get('LG','es'))
t0=time.time();pg.goto(U);
try:pg.wait_for_function("window.J&&J.listo",timeout=70000)
except Exception as e:print('NO CARGA',errs[:8],pg.evaluate("(document.querySelector('#cargaT')||{}).textContent"));os._exit(1)
def js(x):
    x=x.strip()
    return pg.evaluate("async()=>{"+x+"}") if ('return ' in x or ';' in x) and not x.startswith('(') else pg.evaluate(x)
def mods():
    pg.evaluate("window.__libre=0");pg.evaluate("""(async()=>{for(const[k,f]of Object.entries({E:'estado',P:'jugador',MU:'mundo',ES:'estudio',C:'camara',CA:'calle',TR:'trabajos',SE:'secundarias',HI:'historia',NE:'negocios',UI:'ui',EN:'entrada',G:'gente',TE:'telefono',MP:'mapa',CI:'cielo',MO:'modulos',B:'base',AC:'acciones',DA:'datos',ED:'edicion',CR:'carros',CN:'cine',ID:'idioma',GU:'guia',AC2:'accion',GA:'gala',PR:'propia',IM:'imprevistos',VI:'vida',CP:'capitulos',CS:'casino',ME:'mesa'}))window['m'+k]=await import('./src/'+f+'.js')})()""")
AUTO=True
def cierra():pg.evaluate("mUI.cierra(true);mUI.finDial();0")
def para():pg.evaluate("window.__libre=0")
def sim(seg,dt=.05):
    n=max(1,int(seg/dt+.5))
    while n>0:
        if AUTO:cierra()
        k=min(n,40);pg.evaluate("([n,dt])=>{J.sinPinta=true;for(let i=0;i<n;i++)J.paso(dt,performance.now());J.sinPinta=false}",[k,dt]);pg.wait_for_timeout(12);n-=k
def esp(seg=60):
    for i in range(int(seg*5)):
        if pg.evaluate("(()=>{for(let i=0;i<4;i++)mMU.vive(mP.P.x,mP.P.z,1,30);return mMU.listas(mP.P.x,mP.P.z,60)})()"):return
        pg.wait_for_timeout(60)
def ir(x,z,y=0):pg.evaluate("([x,z,y])=>{mP.teleporta(x,z,y)}",[x,z,y]);esp();sim(.4)
def foto(n):
    pg.evaluate("J.paso(.03,performance.now());0");pg.wait_for_timeout(220);pg.evaluate("J.paso(.03,performance.now());0");pg.screenshot(path=f'{S}/{n}.png')
def cam(n,p,q,f=60):
    r=pg.evaluate("([p,q,f])=>{window.C3=new mB.THREE.PerspectiveCamera(f,innerWidth/innerHeight,.05,1500);C3.position.set(...p);C3.lookAt(...q);C3.updateMatrixWorld();mCI.pinta(C3);mCI.pinta(C3);return document.querySelector('#gl').toDataURL('image/jpeg',.85)}",[p,q,f]);open(f'{S}/{n}.png','wb').write(base64.b64decode(r.split(',')[1]))
def entra(id='mateo'):
    mods();para();pg.wait_for_timeout(200)
    pg.evaluate("(()=>{[...document.querySelectorAll('#ini button')].find(b=>/Partida nueva|New game/.test(b.textContent)).click()})()")
    for i in range(80):
        pg.wait_for_timeout(200)
        if pg.evaluate("(()=>{const b=[...document.querySelectorAll('#ui button')].find(b=>/^(Empezar|Start)/.test(b.textContent));if(b){b.click();return 1}return 0})()"):break
    for i in range(300):
        pg.wait_for_timeout(150);
        if pg.evaluate("J.jugando"):break
    pg.wait_for_timeout(900)
print('listo %.0fs'%(time.time()-t0),flush=True)
if not os.environ.get('SIN'):entra();print('jugando',pg.evaluate("J.jugando"),flush=True)
try:exec(open(sys.argv[1]).read())
except Exception as e:print('EXC',str(e)[:900],flush=True)
print('ERR',len(errs));[print('  ',e) for e in dict.fromkeys(errs[:12])]
br.close();pw.stop();os._exit(0)
