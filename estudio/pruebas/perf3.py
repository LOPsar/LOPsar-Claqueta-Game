exec(open('/home/claude/t/juega.py').read())
js("""window.quienes=()=>{const G={};mMU.escena.traverseVisible(m=>{if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh)return;let p=m;const c=[];while(p&&p!==mMU.escena){c.push((p.name||'')+(Object.keys(p.userData).join(',')||''));p=p.parent;}const k=c.reverse().slice(0,2).join('>')+' #'+(m.parent===mMU.escena?'raiz':'');const e=G[k]||(G[k]=[0,0]);e[0]++;e[1]+=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3;});return JSON.stringify(Object.entries(G).sort((a,b)=>b[1][0]-a[1][0]).slice(0,12),null,0)};0""")
js("mE.S.min=690;0");c=js("mMU.sitio.estudio.W(-2,2)");ir(c[0],c[1]);print(js("quienes()"));print(js("JSON.stringify([mCA.autos.length,mCA.peat.length,mCA.autos.filter(a=>a.c&&a.c.det&&a.c.det.visible).length])"))
ir(60,30,.8);sim(2);print(js("quienes()"))
# tirones: que hace el paso cuando tarda
js("""window.tir=()=>{const L=[];for(let i=0;i<500;i++){const t=performance.now();J.sinPinta=true;J.paso(.016,performance.now());const d=performance.now()-t;if(d>8)L.push([i,Math.round(d)]);}J.sinPinta=false;return JSON.stringify(L)};0""");print(js("tir()"))
js("mE.S.min=1290;0");sim(1);print(js("tir()"))
