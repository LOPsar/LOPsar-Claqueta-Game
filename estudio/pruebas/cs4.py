import sys,glob
from PIL import Image
L=sorted(glob.glob('/home/claude/t/s/k_x*.png'));w=360;c=4;I=[Image.open(f).convert('RGB').resize((w,202)) for f in L];o=Image.new('RGB',(c*w,-(-len(I)//c)*202))
for n,i in enumerate(I):o.paste(i,((n%c)*w,(n//c)*202))
o.save('/home/claude/t/'+sys.argv[1])
