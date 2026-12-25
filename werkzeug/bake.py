from playwright.sync_api import sync_playwright
import base64,io,time,json,sys
from PIL import Image
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
def im(s): return Image.open(io.BytesIO(base64.b64decode(s['u'].split(',')[1]))).convert('RGBA')
G={}; META={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); pg=b.new_page()
    pg.on('pageerror',lambda e:print('ERR',e)); pg.goto('http://127.0.0.1:8124/bake.html'); pg.wait_for_function('window.ready')
    def add(g,key,expr):
        s=pg.evaluate(expr); i=im(s); bb=i.getbbox() or (0,0,1,1); i=i.crop(bb)
        G.setdefault(g,[]).append((key,i,s['ox']-bb[0],s['oy']-bb[1],s['ppm'],s.get('ty',0)))
    al=pg.evaluate("Object.values(HK.A).filter(a=>!a.bau).map(a=>[a.id,a.t,a.role,a.boat||0,HK.models?MD.proto(a.id).len*MD.proto(a.id).k:0])")
    t0=time.time()
    for id,t,role,boat,L in al:
        META[id]=pg.evaluate(f"airMeta('{id}')")
        if role in 'TKM':
            ppm=26 if L<24 else 22
            if META[id]['nac']:
                add(f'a{t}',id+'.h',f"air('{id}',0,0,{ppm},'hull')"); add(f'a{t}',id+'.n',f"air('{id}',0,0,{ppm},'near')"); add(f'a{t}',id+'.f',f"air('{id}',0,0,{ppm},'far')"); add(f'a{t}',id+'.h180',f"air('{id}',180,0,{ppm},'hull')")
            else: add(f'a{t}',id+'.180',f"air('{id}',180,0,{ppm})")
            add(f'a{t}',id+'.0',f"air('{id}',0,0,{ppm})")
            for y in (15,30,45,60,75,90): add(f'a{t}',f'{id}.{y}',f"air('{id}',{y},0,18)")
        elif role=='F':
            ppm=24 if L<20 else 17
            add(f'a{t}',id+'.0',f"air('{id}',0,0,{ppm})")
            add(f'a{t}',id+'.180',f"air('{id}',180,0,{ppm})")
            bk=46 if L<20 else 26
            for y in range(15,180,15): add(f'a{t}',f'{id}.{y}',f"air('{id}',{y},{bk if 15<y<165 else bk*.6},{11 if L<20 else 8})")
        else:
            k=id[:-1]; add('s',id+'.0',f"air('{id}',0,0,{dict(art=7,cru=26,sub=9,pat=14,usv=20,lcac=18)[k]})")
            if k in('art','pat','sub'): add('s',id+'.180',f"air('{id}',180,0,{dict(art=7,sub=9,pat=14)[k]})")
            if k=='lcac':
                for y in (30,60,90): add('s',f'{id}.{y}',f"air('{id}',{y},0,12)")
        add(f'h{t}',id,f"pic('{id}',232,146)")
    for t in range(3): META[f'cv{t}']=pg.evaluate(f"airMeta('cv{t}')"); add('s',f'cv{t}.0',f"air('cv{t}',0,0,4.6)"); add('s',f'cv{t}.180',f"air('cv{t}',180,0,4.6)")
    add('s','rig','rigShot(6)'); print('air',time.time()-t0)
    for t in range(3):
        for v in 'buggy jeep wiesel apc tank flak how truck turm rturm moerser kanone werfer drohne'.split():
            ppm=30 if v not in('moerser','kanone','werfer','drohne') else 24
            add('u',f'{v}.{t}.b',f"veh('{v}',{t},'b',{ppm})"); add('u',f'{v}.{t}.t',f"veh('{v}',{t},'t',{ppm})")
        for v in ('kiste','depot','pad'): add('u',f'{v}.{t}',f"veh('{v}',{t},'x',24)")
        TC=f"HK.TEAMS[{t}].c"
        for st in (1,2): add('u',f'fob{st}.{t}',f"group([['fob',0,0],['wall{st}',0,0,'#ffffff'],['dach',0,0,{TC}]],22,{t})")
        add('u',f'hq.{t}',f"group([['fob',-1,1],['dach',-1,1,{TC}],['fob',-4,-10.5,null,1.15],['dach',-4,-10.5,{TC},1.15],['wall2',0,-3,'#ffffff',1.3],['kiste',5,-13,null,1,1.57],['kiste',5.5,-19]],20,{t})")
        for v in ('moerser','werfer','kanone','drohne','pad','fob','turm','rturm','depot','buggy','jeep','wiesel','apc','tank','flak','how','truck'): add(f'h{t}','v:'+v,f"pic('v:{v}',232,146,{t})")
        for k in ('rifle','mg','tube','sniper','med'):
            for po in ['r%d'%i for i in range(8)]+['stand','fire','knie','tot','liegt','haengt']: add('m',f'{k}.{t}.{po}',f"man('{k}',{t},POSE.{po},36)")
        add('m',f'sitzt.{t}',f"man('rifle',{t},POSE.sitzt,36)")
    add('u','quad',"veh('quad',0,'x',30)")
    for i in (0,1): add('n',f'tal.b{i}',f"tree('tal',{i},20)")
    add('n','wueste.b0',"tree('wueste',0,20)"); add('n','winter.b0',"tree('winter',0,20)")
    for ty in ('tal','wueste','winter'):
        for n,h in dict(h0="{w:9,d:7,h:3.6,kind:'haus'}",h1="{w:7,d:6.4,h:5.4,kind:'haus',rot:Math.PI/2+.5}",h2="{w:11,d:7.5,h:3.4,kind:'haus',rot:Math.PI/2-.45}",s="{w:14,d:9,h:4.4,kind:'scheune',rot:Math.PI/2+.3}",k="{w:14,d:8,h:6,kind:'kirche',rot:Math.PI/2-.3}").items():
            for sd in ((1,6) if n[0]=='h' else (2,)): add('n',f'{ty}.{n}{"ab"[sd==6]}',f"house('{ty}',{h},16,{sd})")
    add('n','silo',"house('tal',{w:3,d:3,h:7,kind:'silo'},16,1)"); add('n','leucht',"house('tal',{w:3,d:3,h:9,kind:'leucht'},14,1)")
    print('all',time.time()-t0); b.close()
SP={}; W=2048
for g,L in G.items():
    L.sort(key=lambda a:-a[1].height); W=2048 if g[0]!='h' else 1410
    x=y=rh=0; pos=[]
    for k,i,ox,oy,ppm,ty in L:
        if x+i.width>W: x=0; y+=rh+2; rh=0
        pos.append((k,i,x,y,ox,oy,ppm,ty)); x+=i.width+2; rh=max(rh,i.height)
    H=y+rh; c=Image.new('RGBA',(W,H))
    for k,i,x,y,ox,oy,ppm,ty in pos:
        c.paste(i,(x,y)); q=[g,x,y,i.width,i.height,round(ox,1),round(oy,1),ppm]; 
        if ty: q.append(ty)
        SP[k if g[0]!='h' else f'p{g[1]}:{k}']=q
    c.save(f'out/{g}.webp',quality=88,method=6,alpha_quality=92); c.save(f'out/{g}.png'); print(g,len(L),W,H,round(len(open(f"out/{g}.webp","rb").read())/1024),'KB')
open('out/sprites.js','w').write("// Kufensturm — Bildverzeichnis, erzeugt aus den 3D-Modellen von Heiße Kufen\n'use strict';\nif (typeof require !== 'undefined' && typeof KS === 'undefined') globalThis.KS = require('./daten.js');\n// Bild: [Atlas, x, y, Breite, Höhe, Ankerpunkt x, Ankerpunkt y, Pixel je Meter, Turmhöhe]\nKS.SP = {\n"+',\n'.join(json.dumps(k)+':'+json.dumps(v,separators=(',',':')) for k,v in SP.items())+"\n};\n// Rotoren, Türen, Triebwerke je Maschine in Metern\nKS.MM = {\n"+',\n'.join(json.dumps(k)+':'+json.dumps(v,separators=(',',':')) for k,v in META.items())+"\n};\n")
