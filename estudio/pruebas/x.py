exec(open('/home/claude/t/juega.py').read())
js("(()=>{const i=mDA.CH.findIndex(c=>c.id==='lola');mE.S.story=i;mE.S.storyI=i;mE.S.xp=5000;mE.S.min=570;return 0})()")
ir(101,7.4,0);sim(4);pg.wait_for_timeout(2500);sim(4)
L=js("(()=>{const p=mHI.personaje('lola').g.position;return p.x+'|'+p.z})()").split('|');lx,lz=map(float,L)
T="(document.querySelector('#acc')||document.querySelector('#cand')||{}).textContent||[...document.querySelectorAll('#hud div')].map(d=>d.textContent).filter(t=>/^E/.test(t)).join('|')"
import math
for i in range(8):
    a=i*math.pi/4;x,z=lx+math.sin(a)*1.7,lz+math.cos(a)*1.7
    js("mP.teleporta(%f,%f,%f);0"%(x,z,a));sim(.3);print(i,round(x,1),round(z,1),js(T)[:80])
# producto
js("(()=>{const e=mMU.sitio.estudio.W(-2,2);mP.teleporta(e[0],e[1],0);return 0})()");esp();sim(1)
print(js("(()=>{const s=mDA.SERV.find(s=>s.prod);mE.S.abierto=true;mES.entraCliente(s.id);return s.id+' '+mES.clientes.length})()"));sim(14)
print(js("(()=>{const c=mES.clientes.find(c=>c.sv.prod);mES.atiende(c);return c.st})()"));sim(20)
print(js("(()=>{const c=mES.clientes.find(c=>c.st==='posa');if(!c)return JSON.stringify(mES.clientes.map(c=>[c.st,c.g.position.toArray().map(v=>+v.toFixed(1)),c.cam&&c.cam.length,c.sv.id]));const t=mES.panelToma();return JSON.stringify([c.g.position.toArray(),c.g.rotation.y,t&&t.suj&&[t.suj.p.x,t.suj.p.y,t.suj.p.z]])})()"))
js("(()=>{const w=mMU.sitio.estudio;const c=mES.clientes.find(c=>c.st==='posa').g.position;mP.teleporta(c.x+1.5,c.z+3,0,.2);return 0})()");sim(.3);print(js("JSON.stringify([mES.clientes.map(c=>c.st),mP.P.x,mP.P.y,mP.P.z,mES.E&&mES.E.w(6,-4.4),mE.S.staff])"));sx,sy,sz=js("(()=>{const p=mES.panelToma().suj.p;return [p.x,p.y,p.z].join('|')})()").split('|');sx,sy,sz=map(float,(sx,sy,sz))
js("mE.S.sel=mE.S.hot.indexOf('cam');0")
js("mP.teleporta(%f,%f,%f,.2);0"%(sx,sz+2.2,0));js("mEN.M.der=true;0");sim(1)
js("(()=>{const o=mP.cam.position,dx=%f-o.x,dy=%f+.2-o.y,dz=%f-o.z;mP.P.yaw=Math.atan2(-dx,-dz);mP.P.pitch=Math.atan2(dy,Math.hypot(dx,dz));return 0})()"%(sx,sy,sz));sim(2)
print(js("(()=>{const r=mC.evalua(mES.panelToma().suj,'foto');return JSON.stringify([r.q,r.tips,mC.CAM.foco,mC.CAM.dif,Math.hypot(%f-mP.cam.position.x,%f-mP.cam.position.z)])})()"%(sx,sz)));print(js("JSON.stringify([mAC.H.toma&&mAC.H.toma()&&Object.keys(mAC.H.toma()),mES.panelToma().suj.p.toArray(),mP.cam.position.toArray(),mP.cam.fov,mC.enfocaA().slice(0,1)])"));foto('k_x1')
cierra()
