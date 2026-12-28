# corre el arranque y, si la página se traba, dice en qué función
import re
s=open('/home/claude/t/banco.py').read()
s=s.replace("if not os.environ.get('SIN'):entra()","""
cd=cx.new_cdp_session(pg);st=[];cd.on('Debugger.paused',lambda e:st.append(e));cd.send('Debugger.enable')
def vigia():
    time.sleep(1)
print('a',flush=True)
for k in range(4):
    time.sleep(4);cd.send('Debugger.pause');
    for _ in range(30):
        try:pg.wait_for_timeout(100)
        except Exception:pass
        if len(st)>k:break
    print(len(st),flush=True)
    if st:
        for f in st[-1]['callFrames'][:9]:print('  ',f['functionName'],f['url'][-24:],f['location']['lineNumber']+1,f['location']['columnNumber'],flush=True)
    cd.send('Debugger.resume')
os._exit(0)
cd.send('Runtime.evaluate',{'expression':"window.__libre=0;[...document.querySelectorAll('#ini button')].find(b=>/Partida nueva/.test(b.textContent)).click();setTimeout(function f(){const b=[...document.querySelectorAll('#ui button')].find(b=>/^Empezar/.test(b.textContent));if(b)b.click();if(!J.jugando)setTimeout(f,300)},1500);0"})
t1=time.time()
while time.time()-t1<60:
    pg.wait_for_timeout(1000)
    if time.time()-t1>25:
        cd.send('Debugger.pause');pg.wait_for_timeout(1500)
        for e in st[-1:]:
            for f in e['callFrames'][:8]:print(f['functionName'],f['url'][-30:],f['location'])
        break
print('fin',len(st));os._exit(0)
if 0:entra()""")
exec(compile(s,'x','exec'))
