import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from models import *
import os
OUT=os.path.abspath(os.environ.get('RENDER_OUT','renders'))
R=math.radians
def dark_studio(key=1.0):
    world('#16305f',.8); floor('#0c1c36',.32,back=60)
def lights_dark(c=(0,0,5),s=30,e=1):
    x,y,z=c
    area((x-s*.9,y-s*.6,z+s*1.1),c,s*.9,s*s*26*e,'#dfe9ff'); area((x+s*1.3,y+s*.5,z+s*.5),c,s*.5,s*s*40*e,'#2a6cff',sy=s*1.4); area((x-s*1.2,y+s*1.0,z+s*.35),c,s*.4,s*s*26*e,'#19c6e8',sy=s*1.2)
    area((x,y+s*.6,z+s*1.4),c,s*1.2,s*s*10*e,'#ffffff',sy=s*.3)
def light_studio(c=(0,0,3),s=30,e=1):
    world('#e8eef7',.75); floor('#dfe5ee',.55,back=60); x,y,z=c
    area((x-s*.8,y-s*.5,z+s*1.2),c,s*1.0,s*s*17*e,'#ffffff'); area((x+s*1.2,y+s*.2,z+s*.6),c,s*.5,s*s*10*e,'#dbe7ff',sy=s*1.4); area((x,y+s*.9,z+s*1.0),c,s*1.3,s*s*10*e,'#ffffff',sy=s*.3)

def studio(c=(0,0,3),s=30,e=1,catch=True):
    world('#fff4e6',.85); floor('#efe6da',.6,back=400)
    if catch: bpy.data.objects['f'].is_shadow_catcher=True
    bpy.context.scene.render.film_transparent=catch; x,y,z=c
    area((x-s*.8,y-s*.5,z+s*1.2),c,s*.8,s*s*24*e,'#fff1df'); area((x+s*1.2,y+s*.1,z+s*.6),c,s*.5,s*s*13*e,'#ffd2ad',sy=s*1.4); area((x-s*.2,y+s*.9,z+s*1.0),c,s*1.2,s*s*11*e,'#ffffff',sy=s*.3)
RC=['#3a0d0e','#4d1213','#66180f','#842313','#a5311a','#bd4420','#d2602f','#e08651','#ecb088','#f3d3b5','#f6e6d3']
def catm(P,n=14):
    out=[]; P=[P[0]]+P+[P[-1]]
    for i in range(1,len(P)-2):
        a,b,c,d=P[i-1:i+3]
        for k in range(n):
            t=k/n; out.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in range(len(b))))
    out.append(P[-2]); return out
def ribbon(ctrl,n=22,r=.3,seed=1,starts=None,rough=.38):
    """ctrl: (x,y,z, lx,ly,lz, spacing). parallel cables with a colour ramp"""
    random.seed(seed); C=catm(ctrl); ms=[mat('rc%d'%i,c,rough,coat=.25) for i,c in enumerate(RC)]
    for i in range(n):
        o=i-(n-1)/2; ph=random.uniform(0,6.28); am=random.uniform(.1,.5); pts=[]
        for k,q in enumerate(C):
            l=Vector(q[3:6]); l=l.normalized() if l.length else Vector((1,0,0)); w=q[6]*o+am*math.sin(k*.22+ph)*q[6]
            pts.append(tuple(Vector(q[:3])+l*w+Vector((0,0,.12*math.sin(k*.3+ph)))))
        if starts and i<len(starts): 
            sx,sy,sz,dx,dy,dz=starts[i]; pts=[(sx,sy,sz),(sx+dx*3,sy+dy*3,sz+dz*3),(sx+dx*7,sy+dy*7,sz+dz*7-.5)]+pts
        tube(pts,r*random.uniform(.9,1.1),ms[min(len(ms)-1,int((i+random.uniform(-.8,.8))/n*len(ms))) if i else 0],6)
def ports(M_,g,p,rows=((-1,),),cols=range(16),z0=2.5,dz=4.7,k=1):
    st=[]
    return st
def sc_hero():
    g=M(); studio((30,0,10),80,1.0)
    c,p1,p2=switch(g); srv=server2u(g,24,60)
    T=Matrix.Translation((44,14,0))@Matrix.Rotation(R(-24),4,'Z'); rz=R(-24)
    def put(col,loc,rot=0,sc=1): v=T@Vector(loc); inst(col,v,(0,0,rz+rot),sc)
    put(srv,(0,0,4.6)); put(srv,(0,0,13.9))
    for k in range(2): put(c,(0,0,20.9+k*4.7))
    d=(T.to_3x3()@Vector((0,-1,0))); st=[]
    for i in range(16):
        for k,r in ((1,1),(1,-1),(0,1),(0,-1)):
            if (i*2+k+(r>0))%3==0: continue
            v=T@Vector((-17+i*2.2,-.4,20.9+k*4.7+r*.85)); inst(p1 if (i+k)%2 else p2,v,(0,0,rz)); v2=T@Vector((-17+i*2.2,-4.0,20.9+k*4.7+r*.85)); st.append((*v2,d.x,d.y,0))
    n=len(st)
    ribbon([(26,-24,17,1,-.3,.25,.62),(8,-40,8,.8,-.75,.1,.64),(-20,-50,3.4,.3,-1,.12,.68),(-52,-46,6,.1,-.9,.5,.72),(-84,-42,13,.05,-.7,.75,.76),(-120,-46,10,.1,-1,.35,.8),(-170,-50,3,.1,-1,0,.9)],n,.33,3,st)
    G=gpu(g); inst(G,(20,-56,7.5),(R(70),0,R(16)),1.0)
    a=ssd(g); inst(a,(47,-45,.4),(0,0,R(20)),1.25); inst(a,(47.4,-44.6,1.3),(0,0,R(32)),1.25); inst(a,(46.6,-45,2.2),(0,0,R(12)),1.25)
    inst(camera(g),(66,-36,4.6),(0,0,R(-14)),1.45)
    cam((-4,-180,60),(-1,-8,15),45)
def sc_ribbon_a():
    g=M(); studio((0,0,10),120,.8)
    ribbon([(-200,30,24,0,1,.3,1.0),(-120,16,12,0,1,.3,.95),(-50,8,8,0,1,.2,.9),(-4,2,7,0,1,.1,.85),(30,-4,22,-.2,1,.1,.85),(24,-9,46,0,1,.3,.85),(-4,-13,54,0,1,.4,.85),(-30,-17,40,.1,1,.2,.85),(-24,-22,16,0,1,.1,.85),(14,-27,7,0,1,.2,.9),(70,-22,16,0,1,.4,1.0),(130,-6,24,0,1,.4,1.1),(210,10,14,0,1,.2,1.2)],24,.42,5)
    cam((0,-190,84),(0,-4,24),42)
def sc_ribbon_b():
    g=M(); studio((0,0,10),120,.8)
    ribbon([(-200,-10,10,.1,1,.2,1.2),(-130,10,18,.1,.9,.5,1.1),(-60,0,8,.1,.6,.9,1.0),(0,-10,18,.1,.8,.6,1.1),(60,4,30,.1,.4,1,1.0),(120,14,16,.1,.9,.5,1.1),(200,0,24,.1,1,.2,1.3)],30,.42,9)
    cam((0,-190,80),(0,0,19),42)
def sc_ai():
    g=M(); studio((0,0,4),44); inst(hgx(g),(0,0,1.8),(0,0,R(28))); cam((-6,-112,72),(0,-.5,2),58)
def sc_server():
    g=M(); studio((0,0,10),52); s=server2u(g); 
    for i,(x,a) in enumerate(((0,-30),(0,-30),(0,-30))): inst(s,(0,-12,4.6+i*9.2),(0,0,R(a)))
    cam((-14,-136,58),(9,14,8.5),60)
def sc_r760():
    g=M(); studio((0,0,5),46); s=server2u(g); inst(s,(0,-14,4.6),(0,0,R(-32))); cam((-14,-128,50),(9,10,1),62)
def sc_storage():
    g=M(); studio((0,0,3),20); a=ssd(g); b=ssd(g,'cyan'); d=dimm(g); d2=dimm(g,'pcbk')
    for i,(q,m) in enumerate(((18,a),(23,b),(15,a),(24,a))): inst(m,(-3.6,-1.5,.35+i*.7),(0,0,R(q)))
    for i in range(6): inst(d if i%2 else d2,(6.2+i*.5,3.4+i*1.5,0),(R(-6),0,R(20)))
    cam((-7,-36,18),(2.6,1.6,1.7),54)
def sc_net():
    g=M(); studio((0,-3,6),40); c,p1,p2=switch(g,depth=30); st=[]
    for k in range(3): inst(c,(0,0,2.5+k*4.7))
    for i in range(16):
        for k,r in ((2,1),(1,1),(1,-1)):
            if (i+k+r)%3==0: continue
            x=-17+i*2.2; z=2.5+k*4.7+r*.85; inst(p1 if i%2 else p2,(x,-.4,z)); st.append((x,-4,z,0,-1,0))
    ribbon([(-4,-17,8,1,0,.2,.62),(-14,-24,2,.8,-.6,.1,.6),(-30,-18,1.8,.1,-1,.1,.6),(-37,-2,4,-.8,-.5,.3,.6),(-33,16,6,-1,.4,.3,.6),(-22,40,4,-1,0,0,.6)],len(st),.28,4,st)
    cam((24,-92,40),(-5,2,4.5),52)
def sc_comp():
    g=M(); studio((0,0,3),30); inst(board(g),(0,0,.4),(0,0,R(24))); d=dimm(g,'pcbg')
    for i in(0,2): v=Matrix.Rotation(R(24),3,'Z')@Vector((5.6+i*1.35,4.5,.0)); inst(d,(v.x,v.y,1.1),(0,0,R(24+90)))
    cam((-9,-58,40),(-.4,-.4,.6),56)
def sc_consumer():
    g=M(); studio((0,0,5),24); inst(camera(g),(-5.6,-5,3.5),(0,0,R(14)),1.1); p=phone(g); inst(p,(3.4,1.5,7.6),(R(-8),0,R(-16))); inst(p,(-4.4,5,7.6),(R(-8),0,R(194))); inst(watch(g),(10.2,-3,2.9),(R(-14),0,R(-26)),1.1)
    w=mat('puckw','#f3ece3',.45); cyl(2.7,.7,(3.6,-8,.35),w,bev=.2); ring(1.9,.05,(3.6,-8,.71),g['blue']); tube([(6.2,-8,.35),(9,-9,.25),(12,-7,.25),(15,-4,.25),(16,2,.25),(12,8,.25),(6,12,.25)],.2,w)
    cam((-3,-48,16),(1.3,0,6.1),52)
def sc_gpu():
    g=M(); studio((0,0,5),32); inst(gpu(g),(0,0,7.6),(R(68),0,R(-26))); cam((-7,-64,24),(-.4,0,6.6),60)
def sc_ssd():
    g=M(); studio((0,0,2),18); a=ssd(g); inst(a,(-.6,0,3.5),(R(64),0,R(-24))); inst(a,(3.0,5,.36),(0,0,R(38))); cam((-3,-28,14),(.6,.6,2.5),60)
def sc_nic():
    g=M(); studio((0,0,3),20); inst(nic(g),(0,0,3.7),(R(60),0,R(22))); cam((-6,-37,16),(-.4,0,3.4),60)
def sc_cam():
    g=M(); studio((0,0,3),16); inst(camera(g),(0,0,3.35),(0,0,R(-24))); cam((-1.2,-23,8),(0,0,2.75),62)
def sc_h200():
    g=M(); studio((0,0,3),24); h=heatsink(g,10.2,13,6.5,30)
    with group('sxm') as c:
        rbox((14,18.6,.5),(0,0,0),g['pcbk'],.6,.05); box((13,16,1),(0,0,.7),g['blk'],.1); inst(h,(0,0,1.2)); 
        for sx in(-1,1):
            for sy in(-1,1): cyl(.55,1.6,(sx*5.9,sy*7.6,1.6),g['steel'],v=20,bev=.05)
        for i in range(12): box((.8,1.1,.4),(-5.5+i,-8.6,.4),g['chip'],.03); box((.8,1.1,.4),(-5.5+i,8.6,.4),g['copper'],.03)
    inst(c,(0,0,.4),(0,0,R(32))); cam((-5,-49,31),(0,.4,3),64)
def sc_tray():
    g=M(); studio((0,0,2),36,.8,catch=False); fo=mat('foam','#e9ddcd',.95,bump=.3,bscale=20); a=ssd(g); b=ssd(g,'cyan'); box((110,90,2),(0,0,1),fo,.2)
    for i in range(9):
        for j in range(10):
            if (i,j)!=(4,3): inst(a if (i+j)%5 else b,(-48+i*12,-29+j*8.4,2.15))
    inst(a,(0,-3.8,5.4),(R(16),R(-7),R(7))); cam((-18,-38,25),(-1,-1.5,2.5),58,1.8,(0,-4,5.4))
def sc_ware():
    g=M(); world('#f3e2d0',.75); fl=mat('conc','#b9aa9b',.28,bump=.08,bscale=.5)
    box((900,1400,2),(0,300,-1),fl); wd=mat('wood','#8a6a45',.8,bump=.2,bscale=5); beam=mat('beam','#b8371a',.45,.3); post=mat('post','#4a1715',.45,.5)
    cs=[carton(g,40,40,32,k=0),carton(g,40,40,32,k=1),carton(g,40,40,24,k=2),carton(g,60,40,32,k=0)]
    with group('pal') as pal:
        for x in(-52,-26,0,26,52): box((13,100,2),(x,0,13),wd,.2)
        for y in(-44,0,44): box((120,10,9),(0,y,7),wd,.2)
        for y in(-44,0,44): box((120,10,2),(0,y,1.5),wd,.2)
    def load(n,seed,h=3):
        random.seed(seed)
        with group('ld%d'%n) as c:
            inst(pal,(0,0,0))
            for k in range(h):
                for i in range(3):
                    for j in range(2): inst(cs[(i+j+k)%2],(-40.5+i*40.4+random.uniform(-.4,.4),-20.5+j*41+random.uniform(-.4,.4),14+k*32.2),(0,0,R(random.uniform(-1,1))))
        return c
    L=[load(0,1,3),load(1,2,2),load(2,5,4)]
    for side in(-1,1):
        for b in range(9):
            y=120+b*145
            for px in(0,): 
                for q in(0,110): box((8,8,560),(side*(170+q),y-72,280),post,.4)
            for lv in range(4):
                z=6+lv*140
                if lv: box((6,140,12),(side*170,y,z-8),beam,.4); box((6,140,12),(side*280,y,z-8),beam,.4)
                random.seed(b*7+lv+side)
                if random.random()>.12: inst(random.choice(L[:2]),(side*226,y,z),(0,0,R(90*side)))
    inst(L[0],(-62,30,0),(0,0,R(12))); inst(L[1],(74,95,0),(0,0,R(-9)))
    em=mat('tube','#000000',.5,emit='#fff0de',es=22)
    for b in range(9): box((150,5,3),(0,40+b*145,590),em)
    for b in range(5): area((0,60+b*260,570),(0,60+b*260,0),150,1.6e6,'#fff0de')
    area((-320,-260,330),(-40,40,50),160,3.2e6,'#fff3e4'); area((300,-120,160),(60,60,50),90,0.9e6,'#ffb07a')
    box((1400,6,1200),(0,1500,300),mat('bw','#efe2d3',.7,emit='#fff1e0',es=2.2))
    cam((46,-400,150),(-2,120,112),36,4,(-20,30,60))
def sc_aisle():
    g=M(); world('#4a1510',.6); s2=server2u(g,24,60)
    random.seed(21)
    drv=mat('door','#2a1f1d',.4,.8,perf=('yz',.55,.41)); frame=mat('fr','#1c1413',.35,.7); 
    with group('u1') as u1: # 1u with vents
        box((43.6,60,4.2),(0,30.6,0),g['blk'],.1); box((40,.3,3.4),(0,.3,0),g['pxz'],.05); box((3,.2,.25),(-18,.1,1.0),g['lc']); box((1,.2,.25),(17,.1,1.0),g['lg']); box((44,1.2,.3),(0,.2,-2),g['chas'])
    with group('u4') as u4: # gpu box
        box((43.6,60,17.4),(0,30.6,0),g['blk'],.15); box((42,.4,16),(0,.2,0),g['pxz'],.05)
        for i in range(8): box((4.6,.8,15.4),(-18.4+i*5.25,-.1,0),g['chas'],.1); box((3.6,.2,9),(-18.4+i*5.25,-.55,1.8),g['pxz'],.02); box((2.6,.2,.3),(-18.4+i*5.25,-.6,-5),g['lb'])
    sw,p1,p2=switch(g)
    cb=mat('cbl','#b8371a',.5); cc=mat('ccy','#6e1a14',.5)
    racks=[]
    for v in range(4):
        with group('rk%d'%v) as rk:
            for sx in(-1,1): box((5,110,212),(sx*27.5,55,106),frame,.3); box((1.2,1.2,200),(sx*24.2,1.5,106),g['steel'],.1)
            box((60,110,4),(0,55,210),frame,.3); box((60,110,8),(0,55,4),frame,.3); box((50,2,200),(0,80,106),g['dark'])
            box((.5,.4,196),(-25.6,-.3,106),g['lb'] if v%2 else g['lc'])
            z=12
            while z<196:
                k=random.choice(['2','2','4','1','s','gap']) 
                h={'2':9,'4':18,'1':4.6,'s':4.6,'gap':4.6}[k]
                if z+h>203: break
                if k!='gap': inst({'2':s2,'4':u4,'1':u1,'s':sw}[k],(0,3,z+h/2))
                if k=='s':
                    for i in range(0,16,1):
                        if random.random()<.45: continue
                        x=-17+i*2.2; tube([(x,0,z+h/2),(x,-3,z+h/2),(x+2,-4.5,z+h/2-2),(22,-3.5,z-4+random.uniform(-2,2)),(24,-2,z-14),(24.4,-1.5,z-40)],.32,random.choice([cb,cc]))
                z+=h+.2
            racks.append(rk)
    tile=mat('tile','#1f1211',.12,.1,coat=.6,bump=.02,bscale=.3); gap=mat('gap','#080404',.6)
    box((600,3000,1),(0,1200,-1.2),gap)
    for i in range(-2,3):
        for j in range(-4,34): box((59.4,59.4,1),(i*60,j*60,-.5),tile,.25)
    for side in(-1,1):
        for b in range(18):
            inst(racks[(b*3+(side>0)*2+b//4)%4],(side*92,-150+b*60.6+30,0),(0,0,R(-90) if side>0 else R(90)))
    em=mat('tube','#000000',.5,emit='#ffe2c4',es=9); emb=mat('tubeb','#000000',.5,emit='#ff5a1f',es=12)
    ce=mat('ceil','#180d0c',.7); box((700,3000,4),(0,1200,330),ce)
    for b in range(16): box((5,70,2),(0,-120+b*110,318),em)
    tr=mat('tray','#4a3a35',.4,.8)
    for s in(-1,1):
        for q in(-18,18): box((2,2400,7),(s*78+q,1000,250),tr,.2)
        for b in range(90): box((36,2,1.5),(s*78,-160+b*26,247),tr)
        for i in range(9): tube([(s*78-14+i*3.4+random.uniform(-1,1),-200+j*200,250.5+random.uniform(0,2)) for j in range(9)],1.3,random.choice([cb,cc,g['plast']]))
        box((.8,2200,.8),(s*62,960,.6),emb)
    for b in range(8): area((0,-80+b*200,312),(0,-80+b*200,0),40,1.5e5,'#ffc9a0',sy=120)
    g_=area((0,1080,130),(0,0,120),180,5e5,'#ff6a2a'); g_.visible_glossy=False
    box((600,4,400),(0,1120,150),mat('endw','#2a0c0a',.5,emit='#c9401a',es=.3))
    random.seed(77)
    fm=[mat('f0','#000000',.5,emit='#ff4a14',es=2.2),mat('f1','#000000',.5,emit='#ff8a3c',es=2.0),mat('f2','#000000',.5,emit='#ffd9b0',es=1.6),mat('f3','#000000',.5,emit='#d8300f',es=2.4)]
    for i in range(46):
        a=random.gauss(0,1); b=random.gauss(0,1); w=random.random()
        pts=[(4+a*5,1100,150+b*8),(-10+a*9,820,128+b*12),(26+a*13,600,96+b*13),(30+a*13,420,70+b*12),(-18+a*13,270,66+b*13),(-44+a*10,150,92+b*11),(-26+a*11,55,80+b*10),(22+a*14,-10,44+b*11),(48+a*20,-60,34+b*12),(70+a*26,-140,40+b*18),(90+a*30,-220,60+b*20)]
        tube(pts,random.choice([.1,.16,.22,.34]),random.choice(fm),24)
    cam((30,-128,108),(-10,300,98),25,4,(-30,90,90))

C=(1400,1050);P=(1200,900)
SC={'cat-ai':(sc_ai,*C),'cat-servers':(sc_server,*C),'cat-storage':(sc_storage,*C),'cat-networking':(sc_net,*C),'cat-components':(sc_comp,*C),'cat-consumer':(sc_consumer,*C),
'p-hgx':(sc_ai,*P),'p-r760':(sc_r760,*P),'p-rtx5090':(sc_gpu,*P),'p-pm9a3':(sc_ssd,*P),'p-cx7':(sc_nic,*P),'p-hero13':(sc_cam,*P),'p-h200':(sc_h200,*P),
'quality':(sc_tray,1600,1100),'warehouse':(sc_ware,2000,1250),'aisle':(sc_aisle,2200,1238),'hero':(sc_hero,2880,1620),'ribbon-a':(sc_ribbon_a,2600,1100),'ribbon-b':(sc_ribbon_b,2600,1040)}
if __name__=='__main__':
    scale=float(sys.argv[1]); spp=int(sys.argv[2]); import time
    for n in sys.argv[3:]:
        t=time.time(); reset(); f,w,h=SC[n]
        f(); render(OUT+'/%s%s.png'%(n,'' if scale==1 else '-t'),int(w*scale),int(h*scale),spp,{'warehouse':-.15,'aisle':.5}.get(n,.1)); print('DONE',n,round(time.time()-t,1),flush=True)
