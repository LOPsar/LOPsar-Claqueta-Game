# gestos de la cara y dientes para el creador: se pasan del personaje ya hecho al cuerpo base por UV
import json,struct,numpy as np
from scipy.spatial import cKDTree
R='/home/claude/lopsar-claqueta-game/estudio/rec/'
def glb(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+n]),b[20+n+8:]
CT={5120:('b',1),5121:('B',1),5122:('h',2),5123:('H',2),5125:('I',4),5126:('f',4)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(g,B,i):
    a=g['accessors'][i];t,s=CT[a['componentType']];c=NC[a['type']];n=a['count'];o=np.zeros((n,c),np.float32)
    def rd(bv,off,n,t,s,c):
        v=g['bufferViews'][bv];st=v.get('byteStride') or s*c;p=v.get('byteOffset',0)+off;return np.stack([np.frombuffer(B,t,c,p+k*st) for k in range(n)]) if st!=s*c else np.frombuffer(B,t,n*c,p).reshape(n,c)
    if 'bufferView' in a:o=rd(a['bufferView'],a.get('byteOffset',0),n,t,s,c).astype(np.float32)
    if 'sparse' in a:
        q=a['sparse'];it,isz=CT[q['indices']['componentType']];I=rd(q['indices']['bufferView'],q['indices'].get('byteOffset',0),q['count'],it,isz,1)[:,0];o=o.copy();o[I]=rd(q['values']['bufferView'],q['values'].get('byteOffset',0),q['count'],t,s,c)
    if a.get('normalized'):o=o/{1:127 if t=='b' else 255,2:32767 if t=='h' else 65535}[s]
    return o
b=open(R+'creador/cuerpo.bin','rb').read();n=struct.unpack('<I',b[:4])[0];j=json.loads(b[4:4+n]);A=j['a'];rd=lambda k,t:np.frombuffer(b,t,A[k][1],4+n+A[k][0])
uv=rd('uv','<f4').reshape(-1,2);out={'v':len(uv)};bl=b''
def pon(k,x,t):
    global bl
    while len(bl)%4:bl+=b'\0'
    out.setdefault('a',{})[k]=[len(bl),x.size,t];bl+=x.tobytes()
NOM=['boca','parpadeo','sonrisa','sorpresa','enojo','o']
for sx,f in(('f','sara'),('m','mateo')):
    g,B=glb(R+f'gente/{f}_h.glb');nodo={nd['mesh']:nd for nd in g['nodes'] if 'mesh' in nd};M={g['materials'][m['primitives'][0]['material']]['name']:(i,m) for i,m in enumerate(g['meshes'])}
    print(f,g.get('extensionsUsed'),[ (k,nodo[i].get('scale'),nodo[i].get('translation')) for k,(i,m) in M.items()][:3])
    sk=g['skins'][nodo[M['piel'][0]].get('skin',0)];ib=acc(g,B,sk['inverseBindMatrices'])
    i,m=M['piel'];p=m['primitives'][0];P=acc(g,B,p['attributes']['POSITION']);U=acc(g,B,p['attributes']['TEXCOORD_0']);J=acc(g,B,p['attributes']['JOINTS_0']).astype(int)
    tr=g['materials'][p['material']]['pbrMetallicRoughness']['baseColorTexture'].get('extensions',{}).get('KHR_texture_transform')
    if tr:U=U*np.array(tr.get('scale',[1,1]))+np.array(tr.get('offset',[0,0]))
    nm=[g['nodes'][q]['name'] for q in sk['joints']];h=nm.index('head')
    # matriz de cuantización → metros: huesos raíz sin rotación en reposo
    S=np.linalg.inv(ib[h].reshape(4,4).T);esc=1/np.linalg.norm(ib[h].reshape(4,4).T[:3,0])
    # posición en metros = inversa(ib)·... ; en reposo jointWorld*ib = identidad de malla → usamos ib y el mundo del hueso
    wo={}
    def mundo(q):
        if q in wo:return wo[q]
        nd=g['nodes'][q];T=np.eye(4);T[:3,3]=nd.get('translation',[0,0,0]);x,y,z,w=nd.get('rotation',[0,0,0,1]);s=np.array(nd.get('scale',[1,1,1]));Rm=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]);T[:3,:3]=Rm*s
        pa=next((k for k,a in enumerate(g['nodes']) if q in a.get('children',[])),None);wo[q]=(mundo(pa)@T) if pa is not None else T;return wo[q]
    K=mundo(sk['joints'][h])@ib[h].reshape(4,4).T;met=lambda X:(X@K[:3,:3].T)+K[:3,3]
    Pm=met(P);print('alto',Pm.min(0),Pm.max(0));cab=(J[:,0]==h)|(J[:,0]==nm.index('neck'));d,k=cKDTree(U).query(uv);print('uv',np.percentile(d,[50,90,99]),d.max())
    al=Pm[:,1].max()
    for q,t in enumerate(p['targets']):
        D=(acc(g,B,t['POSITION'])@K[:3,:3].T);X=D[k];X[d>.004]=0;mx=np.abs(X).max();out[f'{sx}_{NOM[q]}']=float(mx/127);pon(f'{sx}_{NOM[q]}',np.round(X/mx*127).astype(np.int8),'b');print(NOM[q],m.get('extras',{}).get('targetNames',[''])[q] if q<9 else '',round(float(mx),4))
    i,m=M['dientes'];p=m['primitives'][0];T=met(acc(g,B,p['attributes']['POSITION']));UU=acc(g,B,p['attributes']['TEXCOORD_0']);I=acc(g,B,p['indices']).astype('<u2').ravel();N=acc(g,B,p['attributes']['NORMAL'])
    pon(sx+'d_P',T.astype('<f4'),'f');pon(sx+'d_U',UU.astype('<f4'),'f');pon(sx+'d_I',I,'H');pon(sx+'d_N',np.round(np.clip(N,-1,1)*127).astype(np.int8),'b')
    for q,t in enumerate(p['targets']):
        D=(acc(g,B,t['POSITION'])@K[:3,:3].T);mx=max(1e-6,np.abs(D).max());out[f'{sx}d_{NOM[q]}']=float(mx/127);pon(f'{sx}d_{NOM[q]}',np.round(D/mx*127).astype(np.int8),'b')
    # ancla: vértices del cuerpo cerca de la boca
    c=T.mean(0);an=np.where((d<.003)&(np.linalg.norm(Pm[k]-c,axis=1)<.045))[0];an=an[::max(1,len(an)//120)];pon(sx+'d_an',an.astype('<u2'),'H');pon(sx+'d_ap',Pm[k][an].astype('<f4'),'f');out[sx+'_alto']=float(al);print('ancla',len(an))
    im=g['images'][g['textures'][g['materials'][p['material']]['pbrMetallicRoughness']['baseColorTexture']['index']].get('source',0)] if 'baseColorTexture' in g['materials'][p['material']].get('pbrMetallicRoughness',{}) else None;print('mat dientes',json.dumps(g['materials'][p['material']])[:300])
    if sx=='f' and im:
        tx=g['textures'][g['materials'][p['material']]['pbrMetallicRoughness']['baseColorTexture']['index']];src=tx.get('source',tx.get('extensions',{}).get('EXT_texture_webp',{}).get('source'));v=g['bufferViews'][g['images'][src]['bufferView']];o=v.get('byteOffset',0);open(R+'creador/t/dientes.webp','wb').write(B[o:o+v['byteLength']]);print(g['images'][src].get('mimeType'),v['byteLength'])
H=json.dumps(out).encode();H+=b' '*((4-len(H)%4)%4);open(R+'creador/cara.bin','wb').write(struct.pack('<I',len(H))+H+bl);print('total',len(bl))
