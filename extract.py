import pymupdf as f, json, re, io, colorsys
from PIL import Image, ImageOps, ImageStat
from concurrent.futures import ThreadPoolExecutor
K='/tmp/kat/'; out=[]; jobs=[]
def slug(s):
    for a,b in zip('çğıöşüİ','cgiosui'): s=s.lower().replace(a,b)
    return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def clip(d,p,r,w):
    r=f.Rect(*r); z=w/r.width; x=d[p-1].get_pixmap(matrix=f.Matrix(z,z),clip=r,alpha=False); return Image.frombytes('RGB',(x.width,x.height),x.samples)
def nat(d,p,k=0):
    ims=sorted((i for i in d[p-1].get_image_info(xrefs=True) if i['xref']),key=lambda i:-i['width']*i['height']); 
    im=Image.open(io.BytesIO(d.extract_image(ims[k]['xref'])['image'])).convert('RGB'); b=ims[k]['bbox']; R=d[p-1].rect; w,h=im.size
    fx=lambda v:(v-b[0])/(b[2]-b[0])*w; fy=lambda v:(v-b[1])/(b[3]-b[1])*h
    return im.crop((int(max(0,fx(0)))+2,int(max(0,fy(0)))+2,int(min(w,fx(R.width)))-2,int(min(h,fy(R.height)))-2))
def add(brand,name,sw,scenes=(),**k):
    s=slug(brand+' '+name); 
    if sw.width>sw.height*1.3: sw=sw.rotate(90,expand=True)
    out.append(dict(id=s,b=brand,n=name,sc=len(scenes),**k)); jobs.append((s,sw,list(scenes)))
def save(j):
    s,sw,sc=j
    l=sw.copy(); l.thumbnail((640,1200)); l.save(f'img/{s}-l.webp',quality=78)
    t=ImageOps.fit(sw,(min(360,sw.width),int(min(360,sw.width)*1.25))); t.save(f'img/{s}-t.webp',quality=74)
    for i,x in enumerate(sc,1): x=x.copy(); x.thumbnail((1200,1200)); x.save(f'img/{s}-s{i}.webp',quality=76)
# Maxton
d=f.open(K+'maxton.pdf')
names="AMANI BRONZE,BEIGE ONYX,BELVEDERE,BLACK CALACATTA,CALACATTA BORGHINI,CALACATTA CLASSIC,CALACATTA MIELE,CALACATTA ORO,CLAIR GREY,ELEGANT BLACK,GOLDEN DUST,GREYLAC,GROVE,LEMURIAN BLUE,LUSH,LUSH CREAM,LUSTRE,MARRON GLACE,MYSTIC GOLD,NOIR BLANC,ORDESA,PARADISO,PATAGONIA,PIETRA GREY,PORT LAURENT,RAIN GREY,SAHARA NOIR,SILVER CLOUD,SILVER ROOT,STATUARIO,STATUARIO LUXE,SUNRAY,TAJ MAHAL,TUNDRA DARK GREY,TUNDRA GREY,VERDE LUNA,VORTEX,ARGENTO LATTE,ARGENTO NERO,ARGENTO STRATA,CHESTER,CORTEN,COSMO,EGEO,FORTE,GROVE TAUPE,LITAI,MORA,RAV,ROCCIA DESERTO,SERPEGIANTE,SILVER MOON,TERRA NOVA NOCHE,TRAVERTEN BEIGE,TRAVERTEN WHITE,TRAVERTEN DESERT,EBONY".split(',')
tex={'BEIGE ONYX','BELVEDERE','CALACATTA CLASSIC','GREYLAC','LUSH CREAM','RAIN GREY','TUNDRA DARK GREY','ARGENTO LATTE','ARGENTO STRATA','CHESTER','MORA'}
bm={'BLACK CALACATTA','CALACATTA ORO','GREYLAC','MARRON GLACE','PORT LAURENT','SILVER ROOT'}
sl={}
for p in range(5,108):
    for i in d[p-1].get_image_info(xrefs=True):
        b=i['bbox']
        if 235<b[0]<262 and 535<b[2]<560 and 245<b[1]<265 and b[3]-b[1]>500: sl[p]=b
pp=sorted(sl); print('maxton slab pages',len(pp),len(names)); assert len(pp)==len(names)
def right(p):
    r=max((i['bbox'] for i in d[p-1].get_image_info(xrefs=True) if i['bbox'][2]>1000),key=lambda b:(b[2]-b[0])*(b[3]-b[1])); return clip(d,p,(max(r[0],0),max(r[1],0),min(r[2],1191),min(r[3],842)),1200)
for n,p in zip(names,pp):
    t=re.sub(r'\s','',d[p-1].get_text()).upper(); assert n.replace(' ','') in t or n in('CLAIR GREY',),(n,p,t[:80])
    b=sl[p]; sw=clip(d,p,(b[0]+3,b[1]+3,b[2]-3,min(b[3],841)-1),640)
    sc=[] if n in tex else [right(p)]
    t2=re.sub(r'\s','',d[p].get_text()).upper()
    if p+1 not in sl and 'BOOKMATCH' not in t2 and n.replace(' ','') in t2: sc.insert(0,right(p+1))
    fi=[]; 
    if 'MAXSHINE' in t: fi.append('Maxshine parlak')
    elif 'POLISHED' in t: fi.append('Parlak')
    if 'SILK' in t: fi.append('İpeksi')
    if 'MATT' in t: fi.append('Mat')
    g='Taş ve beton' if names.index(n)>=names.index('ARGENTO LATTE') and n!='EBONY' else 'Ahşap' if n=='EBONY' else 'Mermer'
    add('Maxton',n.title(),sw,sc[:2],f=fi,z=['160×320 cm','80×320 cm'],k=['12 mm'],g=g,bm=n in bm)
# Lamar
d=f.open(K+'lamar.pdf')
P='Parlak';M='Mat';B=['160×320 cm','80×320 cm'];O=['160×320 cm']
for p,n,s,fi,z,b in [(4,'Calacatta Gold',5,[P,M],B,1),(6,'White Travertine',7,[M],O,0),(8,'Thunder Grey',9,[P,M],B,0),(10,'Cappuccino Mist',11,[P,M],B,0),(12,'Statuario Pearl',13,[P,M],B,1),(15,'Moon Grey',16,[P,M],B,1),(18,'Calacatta Derma',19,[P],B,1),(21,'Versace Gold',22,[P],B,0),(23,'Moon White',24,[P,M],B,1),(26,'Crema Nova',27,[P,M],B,0),(28,'Calacatta Borghini',29,[P,M],B,1),(31,'Statuario Elite',33,[P,M],B,1),(34,'Crystal White',35,[P,M],B,0),(36,'Sahara Noir',37,[P,M],B,0),(38,'Luxor Gold',40,[P,M],O,1),(41,'Marquina',42,[P,M],B,1),(43,'Pietra Grey',44,[P,M],B,0),(45,'Rome',46,[P],B,1)]:
    sw=clip(d,p,(4,140,274,745),640) if n=='Sahara Noir' else nat(d,p)
    add('Lamar',n,sw,[nat(d,s)],f=fi,z=z,k=['12 mm'],g='Mermer',bm=bool(b))
# Florim
d=f.open(K+'florim.pdf'); S='İpeksi mat';L='Lithos mat'
A=['6 mm','12 mm','20 mm'];T=['6 mm','12 mm']
for p,n,fi,k in [(13,'Stone Etna Grey',[L],A),(14,'Stone Etna Black',[L],A),(15,'Stone Dijon',[L],A),(16,'Stone Lucania',['Leather mat'],T),(17,'Stone Grana Cotone',[L],A),(18,None,0,0),(19,'Marble Mahal',[S],T),(20,'Marble Yamuna Opal',[S,'Glossy parlak'],T),(21,'Marble Yamuna Moka',[S,'Glossy parlak'],T),(22,'Marble Beryl',[S],T),(23,'Marble Brun',[S],A),(24,'Marble Sequoia',[S],T)]:
    if not n: continue
    t=d[p-1].get_text()
    if n.upper() not in re.sub(r'\s+',' ',t): print('FLORIM?',p,n,re.sub(r'\s+',' ',t)[:90])
    add('Florim',n,clip(d,p,(38,127,1335,855),1400),[clip(d,10,(0,0,1180,1049),1200)] if n=='Stone Dijon' else [],f=fi,z=['160×320 cm'],k=k,g='Taş ve beton' if n[0]=='S' else 'Mermer',bm=False)
# Belenco
d=f.open(K+'belenco.pdf')
sc={'Hypnose':(29,57,40,469,291),'Calacatta Alya':(29,470,40,936,505),'Carnelian':(29,57,293,469,518),'Carola':(30,470,41,936,290),'Teos':(30,470,293,936,515),'Babilon':(31,57,40,303,313),'Pantheon':(31,305,40,578,313),'Calacatta Atlas':(31,580,40,936,313),'Metropol Grey':(31,57,317,303,518),'Argento Gold':(31,580,317,936,518),'Taj Mahal':(32,57,40,479,313),'Fairy White':(32,481,40,936,313),'Alinda':(32,304,317,577,518),'Iceberg':(32,578,317,935,518)}
sp=[(6,'Diamond White 4110','Carola 5114'),(7,'Juliet White 5139','Elixir White 5250'),(8,'Daphne Crack 3113','Kashmera White 4123'),(9,'Perla 1123','Iceberg 1110'),(10,'Teos 2214','La Luna 4524'),(12,'Polaris 3110','Fairy White 4227'),(13,'Alinda 9113','Parma 3555'),(14,'Sahara Beige 4444','Mocca Mousse 5329'),(15,'Chakra Beige 4458','Boletus 3333'),(17,'Montana 7543','Babilon 4558'),(18,'Aizano 4043','Metropol Grey 7537'),(19,'Volcano Black 8765','Spa Black 8727'),(21,'Calacatta Victory 1219','Pantheon 7220'),(22,'Statuario Crux 5219','Calacatta Alya 4120'),(23,'Carnelian 1420','Argento Gold 3010'),(24,'Hypnose 3516','Calacatta Atlas 3227'),(25,'Royal Marfil 6620','Taj Mahal 7629')]
for p,a,b in sp:
    for q,nc in enumerate((a,b)):
        n,c=nc.rsplit(' ',1); r=((68,40,497,418) if p<20 else (68,40,930,267))
        if p<20: r=(68,56,494,450) if q==0 else (512,56,934,450)
        else: r=(66,42,934,150) if q==0 else (66,284,934,388)
        s=[clip(d,sc[n][0],sc[n][1:],1000)] if n in sc else []
        add('Belenco',n,clip(d,p,r,580 if p<20 else 1176),s,c=c,f=[],z=['310×152 cm','330×165 cm'],k=['20 mm','30 mm'],g={0:'Pure',1:'Classic',2:'Loft',3:'Prestige'}[(p>11)+(p>16)+(p>20)],bm=False)
# Coante
d=f.open(K+'coante.pdf')
L3=[(755,888),(894,1026),(1031,1163)]
C=[(8,L3,['Elysee 1101','Narcissus 1102','Snow Flake 1103']),(9,[(971,1151)],['Magnetite 1104']),(10,[(954,1131)],['Regina 1105']),(12,L3,['Starlet 2201','Cosmic 2202','Regulus 2203']),(14,[(845,979),(982,1117)],['Keramos 3301','Idyma 3305']),(15,L3,['Kaunos 3303','Milet 3312','Hygassos 3302']),(16,L3,['Hielo 3313','Gaia 3311','Mystic Blue 3308']),(17,[(954,1131)],['Kalliope 3319']),(19,[(851,986),(988,1123)],['Dreamy 5501','Magnificent 5503']),(20,[(964,1134)],['Alba Via 5507']),(22,[(846,980),(983,1115)],['Calacatta Edera 7701','Calacatta Miranda 7707']),(23,[(764,898),(902,1036),(1039,1173)],['Arte Black 7716','Zenit 7709','Talia Grey 7706']),(26,[(951,1132)],['Storia Ultra 9002']),(27,[(853,988),(990,1126)],['Majestic Brown Ultra 9003','Thunder Ultra 9006']),(28,[(857,989),(994,1126)],['Calacatta Riviera Ultra 9004','Tenera 9007']),(29,[(954,1131)],['Lucida Ultra 9005']),(30,[(852,988),(992,1127)],['Calacatta Vivaldi Gold 9091','Calacatta Vivaldi 9090']),(31,[(852,988),(991,1126)],['Calacatta Aurora Gold 9093','Calacatta Aurora 9092']),(32,[(955,1135)],['Calacatta Solara Gold 9095']),(33,[(957,1138)],['Calacatta Ivy Green 9096']),(34,[(852,988),(992,1127)],['Crystal Carrara Ultra 9020','Carrara Oro Ultra 9021']),(36,[(847,985),(989,1126)],['Blue Mountain 9016','Orange Bourbon 9017'])]
col={'11':'Pure','22':'Starlight','33':'Antique','55':'Emotional','77':'Allure','90':'Ultra'}
lead={8:'1101',12:'2202',14:'3301',15:'3303',16:'3313',19:'5501',22:'7701',23:'7716',27:'9003',28:'9004',30:'9091',31:'9093',36:'9016'}
for p,xs,ns in C:
    ys=[(i['bbox'][1],i['bbox'][3]) for i in d[p-1].get_image_info(xrefs=True) if i['bbox'][0]>740 and 470<i['bbox'][1]<530 and i['xref']]
    y0,y1=max(a for a,_ in ys),min(b for _,b in ys)
    for x,nc in zip(xs,ns):
        n,c=nc.rsplit(' ',1); s=[]
        if len(ns)==1: s=[clip(d,p,(0,44,935,800),1200)]
        elif lead.get(p)==c: s=[clip(d,p,(0,44,745,740),1100)]
        add('Coante',n,clip(d,p,(x[0]+5,y0+5,x[1]-5,y1-5),260 if len(ns)>1 else 400),s,c=c,f=[],z=['330×164 cm','310×152 cm'],k=[],g='Gusto' if c in('9016','9017') else col[c[:2]],bm=False)
for o,(s,sw,_) in zip(out,jobs):
    r,g,b=[x/255 for x in ImageStat.Stat(ImageOps.fit(sw,(60,75))).median]; h,li,sa=colorsys.rgb_to_hls(r,g,b); ch=max(r,g,b)-min(r,g,b); h*=360
    o['t']=('Siyah' if li<.2 else 'Renkli' if ch>.12 and not 15<h<55 else 'Kahve' if ch>.07 and li<.6 else 'Gri' if li<.8 and ch<.07 else 'Bej ve krem' if ch>.035 and h<70 else 'Beyaz')
ov={'Renkli':'maxton-verde-luna maxton-grove maxton-lustre maxton-lemurian-blue maxton-golden-dust maxton-sunray maxton-corten florim-marble-beryl','Gri':'lamar-versace-gold maxton-silver-cloud lamar-thunder-grey maxton-argento-strata belenco-metropol-grey florim-stone-dijon','Bej ve krem':'lamar-calacatta-gold coante-regina coante-alba-via florim-marble-mahal coante-idyma coante-snow-flake maxton-serpegiante','Beyaz':'lamar-crystal-white coante-starlet','Kahve':'maxton-mora belenco-boletus florim-marble-brun florim-marble-sequoia florim-marble-yamuna-moka','Siyah':'maxton-chester maxton-cosmo florim-stone-etna-black'}
for t,ids in ov.items():
    for i in ids.split(): next(o for o in out if o['id']==i)['t']=t
for i,(s,sw,sc) in enumerate(jobs):
    if s=='lamar-crystal-white': w,h=sc[0].size; jobs[i]=(s,sc[0].crop((int(w*.3),int(h*.62),int(w*.3)+int(h*.2),int(h*.87))),sc)
with ThreadPoolExecutor(8) as x: list(x.map(save,jobs))
json.dump(out,open('colors.json','w'),ensure_ascii=False)
from collections import Counter; print(len(out),len({o['id'] for o in out}),Counter(o['b'] for o in out),Counter(o['t'] for o in out),sum(o['sc'] for o in out))
