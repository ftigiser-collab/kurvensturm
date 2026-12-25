# Nachtrag: SAM-Werfer (FOB), SAM-Panzer und Lenkwaffe in einen eigenen Atlas (m3)
from playwright.sync_api import sync_playwright
import base64,io,json,sys
from PIL import Image
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
MODELL=r"""
const {B,C,V,S:Kug,M4:Mx,merge,box,cyl}=MD, PT='#ffffff',P2='#d8d8d0',DK='#23292d';
const two=f=>[...f(1),...f(-1)], wr=a=>Math.atan2(Math.sin(a),Math.cos(a));
const sack=(r,n,h)=>{const L=[];for(let j=0;j<Math.round(h/.34);j++)for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*Math.PI*2;if(Math.abs(wr(a-Math.PI))<.42)continue;L.push([box(r*Math.PI*2/n*.98,.32,.46),(i+j)%3?'#b3a27a':'#a39269',Mx(Math.sin(a)*r,.17+j*.32,-Math.cos(a)*r,0,-a,0)])}return L};
// Lenkwaffe, Schwerpunkt im Ursprung
const rak=(x,y,f)=>[C(.17,.17,2.3,'#eef0ea',x,y,f-.15,12),C(.02,.17,.62,'#2c3133',x,y,f+1.31,12),C(.178,.178,.2,'#d2452f',x,y,f+.72,12),C(.178,.178,.12,'#d2452f',x,y,f-.62,12),C(.13,.15,.16,'#3a4043',x,y,f-1.36,10),B(.86,.03,.42,'#8b9297',x,y,f-1.05),B(.03,.86,.42,'#8b9297',x,y,f-1.05),B(.66,.03,.34,'#9aa1a5',x,y,f+.18),B(.03,.66,.34,'#9aa1a5',x,y,f+.18)];
const M={
 rak:{b:rak(0,0,0),t:[B(.01,.01,.01,DK,0,0,0)],ty:0},
 // Drehkranz im Sandsackring, Schaltkasten, Radarmast
 sam:{b:[...sack(2.35,12,1.02),V(1.25,1.45,.3,'#565e54',0,.18,0,14),V(.42,.62,1.3,PT,0,.95,0,10),B(.9,.34,.9,P2,0,.5,0),B(1,.95,1.1,'#5c6a4c',-1.3,.5,-1.25),B(.8,.06,.9,'#3c433e',-1.3,1.0,-1.25),V(.06,.09,2.5,'#3a403b',.55,1.5,-1.75,6),V(.2,.2,.24,PT,.55,2.8,-1.75,8)],
      t:[B(1.0,.5,.8,PT,0,.06,-.1),B(.34,1.12,.46,P2,0,.62,-.3),...[.27,.99].flatMap(y=>[B(.34,.13,2.7,P2,0,y,.2),B(.44,.2,.3,'#4c524a',0,y+.05,-.9),B(.44,.16,.24,'#4c524a',0,y+.05,.9)]),...two(s=>[C(.07,.07,1.1,'#4c524a',s*.3,-.12,.42,6,.2)])],ty:1.72},
 // Fahrgestell des alten Flakpanzers, neuer Turm
 samp:{b:null,t:[V(.62,.74,.5,PT,0,.25,0,12),B(.72,.5,1.15,PT,0,.62,-.12),B(.5,.12,.6,P2,0,.92,-.1),C(.3,.12,.16,'#3c433e',0,.62,.56,14),C(.05,.05,.12,'#d2452f',0,.62,.68,6),V(.06,.06,.5,DK,0,1.12,-.6,6),C(.035,.035,.9,'#14181a',.2,.95,.5,5)],ty:1.3},
 arm:{b:[...two(s=>[B(.22,.4,.5,PT,s*.62,-.02,-.05),B(.2,.12,2.1,P2,s*.72,.16,.1),B(.28,.18,.24,'#4c524a',s*.72,.2,-.72),B(.28,.15,.2,'#4c524a',s*.72,.2,.7)]),B(1.2,.2,.24,'#4c524a',0,0,-.05)],t:[B(.01,.01,.01,DK,0,0,0)],ty:0}
};
for(const k in M)MD.vehs[k]={b:M[k].b?merge(M[k].b):MD.vehs.flak.b,t:merge(M[k].t),ty:M[k].ty};
// Kartenbilder: Werfer mit aufgesetzten Raketen, leicht angestellt
const hoch=(L,e,y0,z=0)=>L.map(([g,c,m])=>[g,c,new THREE.Matrix4().makeTranslation(0,y0,z).multiply(new THREE.Matrix4().makeRotationX(e)).multiply(m||new THREE.Matrix4())]);
MD.vehs.samX={b:MD.vehs.sam.b,t:merge(hoch([...M.sam.t,...rak(0,.55,.3),...rak(0,1.27,.3)],.42,0)),ty:1.72};
MD.vehs.sampX={b:MD.vehs.flak.b,t:merge([...M.samp.t,B(1.1,.42,.1,P2,0,1.42,-.6,.12),...hoch([...M.arm.b,...rak(.72,.42,.15),...rak(-.72,.42,.15)],.3,.62)]),ty:1.3};
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); pg=b.new_page(); pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://127.0.0.1:8124/bake.html'); pg.wait_for_function('window.ready'); pg.evaluate('()=>{'+MODELL+'}'); L=[]
    def add(k,e):
        s=pg.evaluate(e); i=Image.open(io.BytesIO(base64.b64decode(s['u'].split(',')[1]))).convert('RGBA'); bb=i.getbbox(); L.append((k,i.crop(bb),s['ox']-bb[0],s['oy']-bb[1],s['ppm'],s.get('ty',0)))
    add('rak',"veh('rak',0,'b',44)")
    for t in range(3):
        for v in('sam','samp'):
            for q in'bt': add(f'{v}.{t}.{q}',f"veh('{v}',{t},'{q}',30)")
        add(f'arm.{t}',f"veh('arm',{t},'b',30)")
        for v in('sam','samp'): add(f'p{t}:v:{v}',f"pic('v:{v}X',232,146,{t})")
    b.close()
L.sort(key=lambda a:-a[1].height); W=1024; x=y=rh=0; O=[]
for k,i,ox,oy,m,ty in L:
    if x+i.width>W: x=0;y+=rh+2;rh=0
    O.append((k,i,x,y,ox,oy,m,ty)); x+=i.width+2; rh=max(rh,i.height)
c=Image.new('RGBA',(W,y+rh))
for k,i,x,y,*_ in O: c.paste(i,(x,y))
c.save('out/m3.webp',quality=90,method=6,alpha_quality=94); v=Image.new('RGBA',c.size,(150,170,150,255)); v.alpha_composite(c); v.convert('RGB').save('m3v.png')
open('out/m3.js','w').write('// Flugabwehrraketen: Werfer der FOB, SAM-Panzer, Lenkwaffe\nObject.assign(KS.SP, {\n'+',\n'.join(json.dumps(k)+':'+json.dumps(['m3',x,y,i.width,i.height,round(ox,1),round(oy,1),m]+([ty] if ty else []),separators=(',',':')) for k,i,x,y,ox,oy,m,ty in O)+'\n});\n'); print(c.size)
