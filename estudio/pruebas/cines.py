exec(open('/home/claude/t/coge.py').read().split("W=os.environ")[0])
js("mE.S.gear.camara=2;0")
k=os.environ['K'];o=os.environ.get('O','{}');ts=[float(x) for x in os.environ['TS'].split(',')]
if k in('toma',):q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='parque');return[l.mk[0],l.mk[1]]})()");ir(*q)
elif k in('finalCam','finalArma','gala'):q=js("(()=>{const l=mMU.LUGARES.find(l=>/Teatro Municipal/.test(l.n));return[l.mk[0],l.mk[1]]})()");ir(*q);js("mE.S.min=1200;0")
else:q=js("(()=>{const e=mMU.sitio.estudio.W(-2,2);return e})()");ir(q[0],q[1])
cine(k,o,ts,'x')
