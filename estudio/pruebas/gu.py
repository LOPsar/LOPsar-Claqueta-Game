n=0
def sh(nm=''):
    global n;foto('k_x%02d%s'%(n,nm));n+=1
AUTO=False
def ob():return js("JSON.stringify([mMP.D.dest&&[mMP.D.dest.n,Math.round(Math.hypot(mMP.D.dest.x-mP.P.x,mMP.D.dest.z-mP.P.z)*10)/10],[...document.querySelectorAll('#obj div')].map(e=>e.innerText)])")
js("mE.S.min=600;0");sim(4);cierra();sim(2);print(ob());sh('a')
print(js("mMU.acciones.size"));js("mE.S.abierto=true;mES.entraCliente('carnet');0");
for i in range(60):
    sim(.5)
    if js("mES.clientes[0]&&mES.clientes[0].st==='espera'"):break
print(ob());js("mES.atiende(mES.clientes[0]);0");
for i in range(60):
    sim(.5)
    if js("mES.clientes[0].st==='posa'"):break
print(ob());sh('posa');js("(()=>{const c=mES.clientes[0];c.tomas.push({u:'',q:.8,tt:'med'})})();0")
sh('b')
js("mMO.mapa&&mMO.mapa();0");sim(.1);sh('mapa');cierra();js("mTE.abre(true);mTE.dib('ext');0");sim(.1);js("document.querySelector('#tel .cu').scrollTop=99999;0");sh('tel');js("mTE.abre(false);0");js("mMO.pausa();0");sim(.1);sh('pausa');cierra();js("mMO.ayuda();0");sh('ayuda')
