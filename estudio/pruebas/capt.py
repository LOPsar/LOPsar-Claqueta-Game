import io
from PIL import Image
import os as _o
D='/home/claude/lopsar-claqueta-game/estudio/rec/red/';_o.makedirs(D,exist_ok=True)
T=js("(()=>{const o={};mMU.LUGARES.forEach(l=>{if(l.tipo!=='sucursal')(o[l.tipo]=o[l.tipo]||[]).push(l.id)});return o})()")
print(len(T),list(T))
js("mE.S.storyI=mE.S.story;0")
HS=[430,560,640,820,980,1045,1090]
def tira(n,p,q,f=52):
    r=pg.evaluate("([p,q,f])=>{window.C3=new mB.THREE.PerspectiveCamera(f,1.6,.05,1500);C3.position.set(...p);C3.lookAt(...q);C3.updateMatrixWorld();mP.P.per.g.visible=false;mCI.pinta(C3);mCI.pinta(C3);return document.querySelector('#gl').toDataURL('image/jpeg',.92)}",[p,q,f])
    im=Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))).convert('RGB').resize((480,300),Image.LANCZOS);im.save(D+n+'.webp',quality=62,method=6)
solo=_o.environ.get('TT');k=0
for t,ids in T.items():
    if solo and t not in solo.split(','):continue
    k+=1
    if _o.path.exists(D+t+'2.webp') and not solo:continue
    l=js("(()=>{const l=mMU.LUG_ID['%s'];return{x:l.x,y:l.y,z:l.z,mk:l.mk,s:l.subs.map(s=>[s.x,s.y,s.z,s.per,s.n])}})()"%ids[0])
    js("mE.S.min=%d;0"%HS[k%7]);ir(l['mk'][0],l['mk'][1]);sim(3)
    y=js("mMU.suelo(%f,%f,%f)"%(l['mk'][0],l['mk'][1],l['y']+3))
    dx=l['mk'][0]-l['x'];dz=l['mk'][1]-l['z'];d=max(.5,(dx*dx+dz*dz)**.5);ux,uz=dx/d,dz/d;px,pz=-uz,ux
    c=(l['mk'][0]+ux*5+px*5,l['mk'][1]+uz*5+pz*5)
    try:
        tira(t+'1',[c[0],y+2.1,c[1]],[l['x'],l['y']+2.6,l['z']],58)
        S=[s for s in l['s'] if not s[3]] or l['s']
        if S:
            s=S[k%len(S)];q=js("(()=>{const b=[%f,%f,%f];let m=null,mj=0;for(let i=0;i<16;i++){const a=i*.3927,D=3.6,o={x:b[0]+Math.sin(a)*D,y:b[1]+1.1,z:b[2]+Math.cos(a)*D},d=new mB.THREE.Vector3(b[0]-o.x,b[1]-o.y,b[2]-o.z).normalize();const r=mMU.rayo(o,d,D),lb=mMU.libre(o.x,o.z,.3,o.y-1)?1:0;const j=r*lb;if(j>mj){mj=j;m=o}}return m&&[m.x,m.y,m.z]})()"%(s[0],s[1],s[2]))
            tira(t+'2',q or [c[0],y+1.6,c[1]],[s[0],s[1],s[2]],50)
        print(t,end=' ',flush=True)
    except Exception as e:print('\nX',t,str(e)[:100])
