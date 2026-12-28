import sys,glob,os
from PIL import Image
p=sys.argv[1] #rm_
if os.path.exists('/home/claude/t/s/hoja.png'):os.remove('/home/claude/t/s/hoja.png')
if 1:L=0
p=sys.argv[1];L=sorted(glob.glob(f'/home/claude/t/s/{p}*.png'))[:int(sys.argv[2]) if len(sys.argv)>2 else 12];c=2 if len(L)>1 else 1;w=720
I=[Image.open(f).convert('RGB') for f in L];hh=[int(i.height*w/i.width) for i in I];H=max(hh);r=(len(I)+c-1)//c;o=Image.new('RGB',(c*w,r*H))
for n,i in enumerate(I):o.paste(i.resize((w,hh[n])),((n%c)*w,(n//c)*H))
o.save('/home/claude/t/s/hoja.png')
