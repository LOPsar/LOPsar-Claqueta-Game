exec(open('/home/claude/t/juega.py').read())
import subprocess
def rss():
    o=subprocess.run('ps -eo rss,args | grep -E "gpu-process|type=renderer" | grep -v grep',shell=True,capture_output=True,text=True).stdout;return sum(int(q.split()[0]) for q in o.splitlines())//1024
L=js("mMU.LUGARES.filter((l,i)=>i%6===0).slice(0,14).map(l=>l.mk[0]+','+l.mk[1]).join('_')").split('_')
for v in range(12):
    for l in L:
        x,z=map(float,l.split(','));ir(x,z,0);sim(.6);js("J.paso(.03,performance.now());0")
    print(v,js("JSON.stringify([J.R.info.memory,mMU.CUADRAS&&mMU.CUADRAS.size,performance.memory&&performance.memory.usedJSHeapSize/1e6|0])"),rss(),flush=True)
