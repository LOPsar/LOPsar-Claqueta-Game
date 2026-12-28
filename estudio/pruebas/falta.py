# frases en español sin traducir
import re,json,sys,glob,os
R='/home/claude/lopsar-claqueta-game/estudio/';E=json.load(open(R+'rec/en.json'));v=json.load(open(R+'../voz/en.json'));E={**(v.get('t') or v),**(v.get('u') or {}),**E}
tot={}
for f in sys.argv[1:] or sorted(glob.glob(R+'src/*.js')):
    s=open(f if '/' in f else R+'src/'+f).read();s=re.sub(r'(?m)^\s*//.*$','',s)
    for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'",s):
        t=m.group(1).replace("\\n","\n").replace("\\'","'")
        if t in E or len(t)<3 or not re.search(r'[a-záéíóúñ]{2}',t):continue
        if re.search(r'[<>{};=]|^#|^\.|px|^[a-z0-9_\-./]+$|^[a-z]+[A-Z]\w*$|\.js$|rgba|serif|var\(|image/',t):continue
        tot.setdefault(os.path.basename(f),[]).append(t)
n=0;vis=set()
for f,L in tot.items():
    L=[x for x in dict.fromkeys(L) if x not in vis];vis|=set(L);n+=len(L);print('##',f,len(L))
    if os.environ.get('T'):
        for x in L:print(json.dumps(x,ensure_ascii=False))
print(n)
