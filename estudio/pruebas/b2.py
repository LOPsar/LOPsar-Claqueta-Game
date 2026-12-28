js("(async()=>{window.mPI=await import('./src/pistas.js')})()")
for p in ['manana','costa','neon','cine','firma','calle']:
    print(js("(async()=>{const t=performance.now();const b=await mPI.pista('%s');const d=b.getChannelData(0);let m=0,s=0;for(let i=0;i<d.length;i+=7){m=Math.max(m,Math.abs(d[i]));s+=d[i]*d[i];}return ['%s',b.duration,Math.round(performance.now()-t),+m.toFixed(2),+Math.sqrt(s/(d.length/7)).toFixed(3)]})()"%(p,p)),flush=True)
