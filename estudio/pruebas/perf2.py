exec(open('/home/claude/t/juega.py').read())
js("window.RR=mCI.rend();0")
js("""window.des=()=>{const r=RR.info,o={};const q=(n,f)=>{r.reset();f();o[n]=[r.render.calls,(r.render.triangles/1e6).toFixed(2)];};const sm=RR.shadowMap;sm.autoUpdate=false;sm.needsUpdate=false;q('sin sombra',()=>mCI.pinta(mP.cam));mCI.prev.on=false;q('sin prev',()=>mCI.pinta(mP.cam));mCI.prev.on=true;sm.autoUpdate=true;q('todo',()=>mCI.pinta(mP.cam));
const G={};const fr=mP.cam.fr||null;mMU.escena.traverseVisible(m=>{if(!m.isMesh)return;const g=m.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3*(m.isInstancedMesh?m.count:1);let p=m,nm='';while(p&&p!==mMU.escena){nm=(p.userData&&(p.userData.lo||p.userData.tipo)||p.name||nm);p=p.parent;}const k=(m.isSkinnedMesh?'SK ':m.isInstancedMesh?'INS ':m.userData.pre?'PRE ':'M ')+(nm||m.material.name||m.material.type);const e=G[k]||(G[k]=[0,0,0]);e[0]++;e[1]+=n;if(m.castShadow)e[2]+=n;});o.top=Object.entries(G).sort((a,b)=>b[1][1]-a[1][1]).slice(0,14).map(e=>e[0].slice(0,34)+' '+e[1].map(x=>Math.round(x)).join('/'));o.num=Object.entries(G).sort((a,b)=>b[1][0]-a[1][0]).slice(0,8).map(e=>e[0].slice(0,34)+' '+e[1].map(x=>Math.round(x)).join('/'));return JSON.stringify(o,null,1)};0""")
js("mE.S.min=690;0")
c=js("mMU.sitio.estudio.W(-2,2)");ir(c[0],c[1]);print('EST',js("des()"))
ir(60,30,.8);sim(2);print('CEN',js("des()"))
# costo de pixel por parte
js("""window.cro=(n)=>{const g=RR.getContext(),b=new Uint8Array(4);const t=performance.now();for(let i=0;i<n;i++){mCI.pinta(mP.cam);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);}return Math.round((performance.now()-t)/n)};0""")
js("cro(2);0")
print('completo',js("cro(4)"));js("RR.shadowMap.autoUpdate=false;0");print('sin sombra',js("cro(4)"));js("mB.opc.cal=0;0");print('sin AO/rayos',js("cro(4)"));js("mCI.tam();0");js("cro(1);0");print('sin MSAA (cal0)',js("cro(4)"));js("mB.opc.cal=1;mCI.tam();mCI.prev.on=false;0");js("cro(1);0");print('cal1 sin previa',js("cro(4)"))
