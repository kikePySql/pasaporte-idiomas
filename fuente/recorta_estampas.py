# corta una lámina de 3x3 pegatinas sobre fondo liso y les deja el fondo transparente
import numpy as np, os
from PIL import Image, ImageFilter
from scipy import ndimage as nd
P='C:/Dev/proyectos/app-idiomas/'
im=Image.open(P+'arte/viajes/estampas.png').convert('RGB'); a=np.asarray(im).astype(float); bg=np.median(a[:30].reshape(-1,3),0)
d=np.abs(a-bg).max(2); claro=d>38
# fondo = lo oscuro conectado con el borde
lab,n=nd.label(~claro); fuera=np.isin(lab,np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))
alfa=np.where(fuera,0,255).astype('uint8')
lab,n=nd.label(alfa>0); t=nd.sum(alfa>0,lab,range(1,n+1)); g=[i+1 for i in range(n) if t[i]>8000]; print(n,len(g))
HUECOS=['cafe']
N=['cafe','galleta','emma','tanque','morral','leo','camara','sombrilla','ruth']
c=[nd.center_of_mass(lab==i) for i in g]; orden=sorted(range(len(g)),key=lambda k:(int(c[k][0]*3/1024),c[k][1]))
for nom,k in zip(N,orden):
    m=lab==g[k]; ys,xs=np.where(m); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    al=Image.fromarray((nd.binary_erosion(m)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)).crop((x0,y0,x1,y1))
    if nom in HUECOS:   # el fondo que quedó encerrado por la pegatina (p. ej. el asa de la taza)
        h,nh=nd.label((d<16)&m); m=m&~np.isin(h,[q+1 for q,z in enumerate(nd.sum(m,h,range(1,nh+1))) if z>250])
        al=Image.fromarray((nd.binary_erosion(m)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)).crop((x0,y0,x1,y1))
    r=im.crop((x0,y0,x1,y1)).convert('RGBA'); r.putalpha(al); L=max(r.size)+6; q=Image.new('RGBA',(L,L),(241,235,222,0)); q.paste(r,((L-r.width)//2,(L-r.height)//2)); q=q.resize((330,330),Image.LANCZOS)
    f=P+f'cursos/en/imagenes/estampa-{nom}.webp'; q.save(f,quality=84); print(nom,os.path.getsize(f))
for o,de in ():   # portadas: ya hechas
    i=Image.open(P+f'arte/viajes/{o}.png').convert('RGB'); i.thumbnail((900,900)); i.save(P+f'portadas/{de}.jpg',quality=80)
