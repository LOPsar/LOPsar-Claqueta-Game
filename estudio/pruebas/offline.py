import json,os,hashlib
R='/home/claude/lopsar-claqueta-game/estudio';p=R+'/offline.json';old={x[0]:x[3] for x in json.load(open(p))};out=[]
for d,_,F in [q for B in (R,os.path.dirname(R)+'/voz/es',os.path.dirname(R)+'/voz/en') for q in os.walk(B)]:
    for f in F:
        q=os.path.join(d,f);r=os.path.relpath(q,R)
        if r in('offline.json','sw.js') or r.startswith('pruebas/'):continue
        g=old.get(r)
        if not g:
            if r.startswith('rec/movil/'):g='t'
            elif r.startswith(('rec/gente/','rec/props/','rec/tex/')) and f.endswith(('.glb','.webp','.png','.jpg')):g='p'
            elif '/es/' in r:g='es'
            elif '/en/' in r:g='en'
            else:g='c'
            print('nuevo',r,g)
        b=open(q,'rb').read();out.append([r,len(b),hashlib.sha1(b).hexdigest()[:8],g])
out.sort();n=set(x[0] for x in out);[print('ya no',k) for k in old if k not in n]
json.dump(out,open(p,'w'),separators=(',',':'),ensure_ascii=False)
