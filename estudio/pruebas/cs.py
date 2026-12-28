import sys,glob
from PIL import Image
L=sorted(glob.glob('/home/claude/t/s/k_x*.png'));w=480;c=3;I=[Image.open(f).convert('RGB').resize((w,270)) for f in L];o=Image.new('RGB',(c*w,-(-len(I)//c)*270))
for n,i in enumerate(I):o.paste(i,((n%c)*w,(n//c)*270))
o.save('/home/claude/t/'+sys.argv[1])
