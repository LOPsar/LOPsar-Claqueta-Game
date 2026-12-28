# parte cada archivo de voz en sus frases (por silencios) y lo guarda con el nombre que busca el juego
import json,subprocess,re,sys,os,numpy as np
D='/mnt/user-data/uploads/Modo Buscado/Audios/';O=json.load(open('/tmp/guion.json'));R='/home/claude/lopsar-claqueta-game/voz/'
for a in sys.argv[1:]:
    l,v=a.split(':');f=D+f'claqueta-{l}-n-{v}.mp3';L=[o for o in O if o['v']==('LOLA' if v=='Kore' else v)]
    if not os.path.exists(f):print(a,'NO ESTÁ');continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ac','1','-ar','8000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    n=80;e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1));T=len(e)/100;u=max(e.max()*float(os.environ.get('U','.02')),.0025);q=e<u
    S=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>=18:S.append((i/100,j/100))
            i=j
        else:i+=1
    ini=S[0][1] if S and S[0][0]<.05 else 0;fin=S[-1][0] if S and S[-1][1]>T-.05 else T
    S=[s for s in S if s[0]>ini and s[1]<fin];W=[len(o[l]) for o in L];K=len(L)
    # programación dinámica: duración por letra parecida y silencios largos
    dur=fin-ini-sum(sorted([b-a for a,b in S])[-(K-1):] if K>1 else [0]);r=dur/sum(W);P=[(ini,ini)]+S+[(fin,fin)];INF=1e9
    C=[[INF]*len(P) for _ in range(K+1)];B=[[0]*len(P) for _ in range(K+1)];C[0][0]=0
    for k in range(1,K+1):
        for j in range(1,len(P)):
            for i in range(j):
                if C[k-1][i]<INF:
                    d=P[j][0]-P[i][1]
                    if d<=.2:continue
                    c=C[k-1][i]+abs(np.log(d/(W[k-1]*r+.25)))*1.6-(min(1.6,P[j][1]-P[j][0])*1.5 if j<len(P)-1 else 0)
                    if c<C[k][j]:C[k][j]=c;B[k][j]=i
    j=len(P)-1;seg=[]
    for k in range(K,0,-1):i=B[k][j];seg.append((P[i][1],P[j][0]));j=i
    seg.reverse();print(a,'%.1fs'%T,' '.join('%.1f/%.0f'%(b-a,w*r) for (a,b),w in zip(seg,W)),'| pausas',' '.join('%.1f'%(seg[i+1][0]-seg[i][1]) for i in range(K-1)),'| mayor pausa interna %.1f'%max([d-c for c,d in S if any(a<c and d<b for a,b in seg)] or [0]))
    if os.environ.get('G'):
        for (a0,b0),o in zip(seg,L):
            for id in [o['id']]:subprocess.run(['ffmpeg','-v','error','-y','-ss',str(max(0,a0-.04)),'-to',str(b0+.12),'-i',f,'-af','loudnorm=I=-17:TP=-1.5','-ac','1','-ar','24000','-b:a','56k',f'{R}{l}/{id}.mp3'])
