r"""Calcula la paleta de la app desde un solo tono (OKLCH) y mide el contraste de los textos (mínimo 4,5). Los valores se copian a app.css."""
import math
def oklch(L,C,h):
    a=C*math.cos(math.radians(h)); b=C*math.sin(math.radians(h))
    l=(L+.3963377774*a+.2158037573*b)**3; m=(L-.1055613458*a-.0638541728*b)**3; s=(L-.0894841775*a-1.291485548*b)**3
    r=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]
    fuera=any(x<-.002 or x>1.002 for x in r); r=[min(1,max(0,x)) for x in r]
    g=[12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055 for x in r]
    return '#%02x%02x%02x'%tuple(round(x*255) for x in g),fuera
def lum(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)]; v=[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v]
    return .2126*v[0]+.7152*v[1]+.0722*v[2]
def con(a,b):
    a,b=sorted((lum(a),lum(b)),reverse=True); return (a+.05)/(b+.05)
def paleta(nom,hb,cb,ha,ca,La=.82):
    d=dict(fondo=(.162,cb*.75,hb),panel=(.21,cb*.9,hb),panel2=(.258,cb,hb),borde=(.31,cb*1.05,hb),borde2=(.41,cb*1.15,hb),
      tenue=(.67,cb*1.1,hb),suave=(.80,cb*.8,hb),texto=(.94,.018,85),
      acento=(La,ca,ha),acento2=(La-.17,ca*.85,ha),sobre=(.2,.04,ha),info=(.80,.10,235),ok=(.82,.12,160),mal=(.75,.125,22),okbg=(.29,.05,165),malbg=(.28,.06,15))
    h={}
    for k,v in d.items():
        h[k],f=oklch(*v)
        if f: print('fuera de gama',nom,k)
    print(nom,h)
    for a,b in(('texto','panel2'),('suave','panel2'),('tenue','fondo'),('tenue','panel2'),('acento','panel2'),('sobre','acento'),('info','panel2'),('ok','okbg'),('mal','malbg'),('borde2','fondo')): print('  %s/%s %.1f'%(a,b,con(h[a],h[b])),end='')
    print(); return h
if __name__=='__main__':
    paleta('noche',262,.066,78,.14,.84)   # la de la app; las otras dos eran paleta('vinotinto',12,.035,82,.105) y paleta('aurora',205,.030,45,.115,.79)
