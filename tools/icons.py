from PIL import Image,ImageDraw,ImageFont
F='/System/Library/Fonts/Supplemental/Georgia.ttf'
def mk(n,size,full,frac):
    S=1024;g=Image.new('RGB',(S,S));p=g.load();a,b,c=(125,182,224),(29,105,164),(19,68,104)
    for y in range(S):
        for x in range(S):
            t=(x+y)/(2*S);q=(a,b,t/.55) if t<.55 else (b,c,(t-.55)/.45);p[x,y]=tuple(int(q[0][i]+(q[1][i]-q[0][i])*q[2]) for i in range(3))
    d=ImageDraw.Draw(g);f=ImageFont.truetype(F,int(S*frac));l,t,r,o=d.textbbox((0,0),'Aa',font=f);d.text(((S-r-l)/2,(S-o-t)/2),'Aa',font=f,fill='white')
    if not full:
        m=Image.new('L',(S,S),0);ImageDraw.Draw(m).rounded_rectangle((0,0,S-1,S-1),230,fill=255);g.putalpha(m)
    g.resize((size,size),Image.LANCZOS).save('src/icons/'+n)
mk('icon-192.png',192,0,.56);mk('icon-512.png',512,0,.56);mk('icon-maskable-512.png',512,1,.44);mk('apple-touch-icon.png',180,1,.54);mk('favicon-32.png',32,0,.62)
