exec(open('/home/claude/t/juega.py').read())
js("""(async()=>{const T=await import('/estudio/lib/three.module.min.js').catch(()=>null);window.__T=T;return 0})()""")
print(js("""(()=>{const T=window.__T||mB.THREE;if(!T)return 'sin THREE';window.__L=new Map();const P=T.EventDispatcher.prototype,a=P.addEventListener;P.addEventListener=function(t,f){if(t==='dispose'&&this.isTexture)__L.set(this,new Date()*1);return a.call(this,t,f)};const d=P.dispatchEvent;P.dispatchEvent=function(e){if(e.type==='dispose'&&this.isTexture)__L.delete(this);return d.call(this,e)};return 'ok'})()"""))
L=js("mMU.LUGARES.filter((l,i)=>i%6===0).slice(0,14).map(l=>l.mk[0]+','+l.mk[1]).join('_')").split('_')
for v in range(3):
    js("window.__V=%d;__m=new Set(__L.keys());0"%v)
    for l in L:
        x,z=map(float,l.split(','));ir(x,z,0);sim(.6);js("J.paso(.03,performance.now());0")
    print(v,js("""(()=>{const u=new Set();mMU.escena.traverse(o=>{for(const m of [].concat(o.material||[])){for(const k in m)if(m[k]&&m[k].isTexture)u.add(m[k]);if(m.uniforms)for(const k in m.uniforms){const t=m.uniforms[k].value;if(t&&t.isTexture)u.add(t);}}});const c={};for(const t of __L.keys())if(!__m.has(t)){const i=t.image||{},k=[t.constructor.name,i.constructor&&i.constructor.name,i.width+'x'+i.height,t.name||'',u.has(t)?'enEscena':'suelta'].join(' ');c[k]=(c[k]||0)+1;}return JSON.stringify([J.R.info.memory.textures,c])})()"""),flush=True)
