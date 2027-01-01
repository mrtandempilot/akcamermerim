# Ana sayfadaki büyük mutfak görselleri (img/<renk>-h.webp). Maxton PDF'inden, baskı çözünürlüğünde alınır.
# python3 -I kahraman.py <maxton.pdf>
import pymupdf as f, sys
from PIL import Image, ImageChops, ImageStat
S={'maxton-verde-luna':2,'maxton-lemurian-blue':2,'maxton-taj-mahal':1,'maxton-golden-dust':1,'maxton-black-calacatta':1,'maxton-lustre':2,'maxton-patagonia':1,'maxton-traverten-beige':2}
d=f.open(sys.argv[1]); K=[]
def al(pg,r,z): x=pg.get_pixmap(matrix=f.Matrix(z,z),clip=r,alpha=False); return Image.frombytes('RGB',(x.width,x.height),x.samples)
kucuk=lambda im: im.convert('RGB').resize((32,32))
for pg in d:
    for i in pg.get_image_info():
        r=f.Rect(i['bbox']); z=i['width']/r.width; r&=pg.rect
        if r.width>250 and r.height>300: K.append((pg,r,z,kucuk(al(pg,r,.3))))
for s,k in S.items():
    h=kucuk(Image.open(f'img/{s}-s{k}.webp'))
    fark,pg,r,z=min(((sum(ImageStat.Stat(ImageChops.difference(h,q)).mean),p,r,z) for p,r,z,q in K),key=lambda x:x[0])
    r=f.Rect(r.x0+1,r.y0+1,r.x1-1,r.y1-1); im=al(pg,r,min(z,1600/r.width)); im.save(f'img/{s}-h.webp',quality=80,method=6)
    print(s,'sayfa',pg.number+1,'fark',round(fark,1),im.size)
