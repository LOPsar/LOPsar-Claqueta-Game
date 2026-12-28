js("Object.assign(mE.S.gear,{camara:2,lentes:2,audio:2,gimbal:1,dron:1});mE.S.cash=9999;mE.S.min=600;0")
q=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='parque');return[l.mk[0],l.mk[1]]})()");ir(*q)
print(js("JSON.stringify([Object.keys(mE.ITEMS),mE.S.hot,mE.S.armas||0])"))
n=0
def sh(nm):
    global n;foto('k_x%02d%s'%(n,nm));n+=1
def tercera(nm,a=.6,d=1.7):
    js("mP.P.tp=true;0");sim(.6)
    js("(()=>{const g=mP.P.per.g.position,r=mP.P.per.g.rotation.y+%f;window.C3=new mB.THREE.PerspectiveCamera(38,innerWidth/innerHeight,.05,1500);C3.position.set(g.x+Math.sin(r)*%f,g.y+1.45,g.z+Math.cos(r)*%f);C3.lookAt(g.x,g.y+1.1,g.z);C3.updateMatrixWorld()})();0"%(a,d,d))
    r=js("(()=>{mCI.pinta(C3);mCI.pinta(C3);return 1})()");pg.screenshot(path=S+'/k_x%02d%s.png'%(n,nm));js("mP.P.tp=false;0");sim(.2)
for cam_ in (0,1,3,4):
    js("mE.S.gear.camara=%d;mE.S.hot[0]='cam';mE.S.sel=0;mP.P.itK='';0"%cam_);sim(.8);tercera('cam%d'%cam_);n+=1
for it in ['mic','gim','dron','rev','rep']:
    if not js("!!mE.ITEMS['%s']"%it):continue
    js("mE.S.gear.camara=2;mE.S.arm=mE.S.arm||{};try{mE.S.armas['%s']=1}catch(e){};mE.S.hot[0]='%s';mE.S.sel=0;mP.P.itK='';0"%(it,it));sim(.8);print(it,js("mP.P.item"));sh(it);tercera(it);n+=1
