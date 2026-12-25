# Nachtrag: weitere Posen in einen eigenen Atlas (m2)
from playwright.sync_api import sync_playwright
import base64,io,json,sys
from PIL import Image
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
P={'bauch':"{roll:-82,y0:.24,lean:-12,l1:[-6,4],l2:[10,8],hip:.1}",
 'wurf1':"{lean:-20,l1:[34,20],l2:[-22,24],hip:.84}",
 'wurf2':"{lean:30,l1:[40,44],l2:[-34,10],hip:.8}",
 'pflege':"{l1:[96,96],l2:[14,104],lean:44,hip:.46}"}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); pg=b.new_page(); pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://127.0.0.1:8124/bake.html'); pg.wait_for_function('window.ready'); L=[]
    for t in range(3):
        for k in ('rifle','mg','tube','sniper','med'):
            for n,q in P.items():
                s=pg.evaluate(f"man('{k}',{t},{q},36)"); i=Image.open(io.BytesIO(base64.b64decode(s['u'].split(',')[1]))).convert('RGBA')
                if n=='bauch': i.paste((0,0,0,0),(0,int(s['oy'])+3,i.width,i.height))
                bb=i.getbbox(); L.append((f'{k}.{t}.{n}',i.crop(bb),s['ox']-bb[0],s['oy']-bb[1]))
    b.close()
L.sort(key=lambda a:-a[1].height); W=1024; x=y=rh=0; O=[]
for k,i,ox,oy in L:
    if x+i.width>W: x=0;y+=rh+2;rh=0
    O.append((k,i,x,y,ox,oy)); x+=i.width+2; rh=max(rh,i.height)
c=Image.new('RGBA',(W,y+rh)); 
for k,i,x,y,ox,oy in O: c.paste(i,(x,y))
c.save('out/m2.webp',quality=88,method=6,alpha_quality=92); v=Image.new('RGBA',c.size,(150,170,150,255)); v.alpha_composite(c); v.convert('RGB').save('m2v.png')
open('out/m2.js','w').write('// Weitere Posen: Liegendanschlag, Wurf, Versorgen\nObject.assign(KS.SP, {\n'+',\n'.join(json.dumps(k)+':'+json.dumps(['m2',x,y,i.width,i.height,round(ox,1),round(oy,1),36],separators=(',',':')) for k,i,x,y,ox,oy in O)+'\n});\n'); print(c.size)
