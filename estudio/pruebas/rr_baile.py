p=va('baile',700);AUTO=False;ini('baile');opc1();sim(.3)
js("""window.bai=(n)=>{J.sinPinta=true;for(let i=0;i<n;i++){const A=mRA._r.A;if(!A||!A.L)break;const q=A.L[0],K=['KeyW','KeyS','KeyA','KeyD'];K.forEach(k=>mEN.T[k]=false);if(q&&Math.abs(q.t-A.t)<.09)mEN.T[K[q.k]]=true;J.paso(.04,performance.now());}J.sinPinta=false;};0""")
for i in range(80):
    if not js("!!mRA._r.A"):break
    js("bai(12);0");pg.wait_for_timeout(20)
    if i==30:sh('b');st()
    if js("mRA._r.A&&mRA._r.A.z?1:0"):break
pg.wait_for_timeout(1200);sim(.3);st();AUTO=True
