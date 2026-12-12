import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
a=np.asarray(Image.open(sys.argv[1]).convert("L").resize((1584,672)),dtype=float)
b=np.asarray(Image.open(sys.argv[2]).convert("L").resize((1584,672)),dtype=float)
d=np.abs(a-b)
print("selisih rata-rata",d.mean().round(2),"persen>30:",(d>30).mean().round(4))
m=ndi.binary_closing(d>30,iterations=4); m=ndi.binary_dilation(m,iterations=6)
m=ndi.binary_opening(m,iterations=3)
lab,n=ndi.label(m)
out=[]
for i,s in enumerate(ndi.find_objects(lab),1):
    h=s[0].stop-s[0].start; w=s[1].stop-s[1].start
    if w*h>1500: out.append((s[1].start,s[0].start,s[1].stop,s[0].stop,int((lab[s]==i).sum())))
for x0,y0,x1,y1,ar in sorted(out): print(f"x {x0}-{x1}  y {y0}-{y1}  ({x1-x0}x{y1-y0})  luas {ar}")
