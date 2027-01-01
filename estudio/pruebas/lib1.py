js("""(async()=>{window.mLI=await import('/estudio/src/libre.js');window.mGR=await import('/estudio/src/grabar.js');window.mMO=await import('/estudio/src/montaje.js');window.mBA=await import('/estudio/src/base.js');window.__dijo=[];const V=[{name:'Microsoft Sabina',lang:'es-MX'},{name:'Microsoft Raul',lang:'es-MX'}];speechSynthesis.getVoices=()=>V;window.SpeechSynthesisUtterance=function(t){this.text=t;};speechSynthesis.speak=u=>{__dijo.push([u.text,u.volume,+(performance.now()/1000).toFixed(1)]);setTimeout(()=>u.onend&&u.onend(),900)};speechSynthesis.cancel=()=>{};mBA.opc.vol=.8;mBA.opc.voz=1;return 0})()""")
AUTO=False
def real(seg):
    js("(async()=>{const t=performance.now()+%d;while(performance.now()<t){J.sinPinta=true;J.paso(.05,performance.now());J.sinPinta=false;if(mGR.G.on)mGR.cuadro(document.querySelector('canvas'));await new Promise(r=>setTimeout(r,20));}return 0})()"%(seg*1000))
L=js("(()=>{const l=mMU.LUGARES.find(l=>l.tipo==='parque')||mMU.LUGARES[3];return [l.id,l.mk[0],l.mk[1]].join('|')})()").split('|')
ir(float(L[1]),float(L[2]),0)
js("""(async()=>{const j=window.__j={id:mE.S.nid++,n:'Prueba',loc:'%s',stage:'shoot',libre:1,list:[],elenco:[{id:'lucia',n:'Ana'},{id:'andres',n:'Beto'}],guion:[{p:0,t:'Hola, llegaste tarde.'},{p:1,t:'Había mucha presa.'},{p:0,t:'Siempre dices lo mismo.'},{p:1,t:'Esta vez es cierto.'}]};mE.S.jobs.push(j);await mLI.rueda(j);mE.S.sel=mE.S.hot.indexOf('cam');return 0})()"""%L[0])
cierra();real(1)
der=lambda b:js("mEN.M.der=%s;0"%('true' if b else 'false'))
clic=lambda:js("mLI.clic('clic');0")
T="(()=>{const o=mE.S.edits.find(q=>q.job===__j.id);return JSON.stringify({rec:mC.CAM.rec,visor:mC.CAM.visor,gr:mGR.G.on,tomas:o?o.tomas.map(t=>[t.nm,t.d,!!t.v,t.ac&&t.ac.e.map(e=>[e[0],e[1],e[2]])]):0})})()"
