from lib import *
def M():
    g={}
    g['blk']=mat('blk','#1a1716',.42,.6,bump=.05); g['chas']=mat('chas','#4a4442',.38,.85,bump=.03); g['steel']=mat('steel','#cfc8c0',.28,1); g['alu']=mat('alu','#e3ddd6',.35,1,bump=.03,bscale=200)
    g['dark']=mat('dark','#07090c',.6); g['pcb']=mat('pcb','#2b0d0d',.35,.1,coat=.3); g['pcbk']=mat('pcbk','#15100f',.38,.1,coat=.3); g['pcbg']=mat('pcbg','#4a1414',.35,.1,coat=.3)
    g['gold']=mat('gold','#d9a441',.25,1); g['chip']=mat('chip','#101114',.45); g['plast']=mat('plast','#0f1216',.5); g['white']=mat('white','#f6efe6',.5); g['grey']=mat('grey','#8d857d',.5)
    g['blue']=mat('blue','#b8371a',.4); g['cyan']=mat('cyan','#5a1616',.4); g['copper']=mat('copper','#c9774f',.28,1)
    g['lb']=mat('lb','#000000',.5,emit='#ff5a1f',es=9); g['lc']=mat('lc','#000000',.5,emit='#ffd9b0',es=8); g['lg']=mat('lg','#000000',.5,emit='#ffb469',es=8); g['la']=mat('la','#000000',.5,emit='#ffb14a',es=10)
    g['pxz']=mat('pxz','#3a3431',.4,.8,perf=('xz',4.2,.4)); g['glass']=mat('glass','#05070c',.04,0,coat=1); g['scr']=scrm()
    return g
def scrm():
    n=bpy.data.materials.new('scr'); n.use_nodes=True; nt=n.node_tree; N=nt.nodes.new; L=nt.links.new
    p=next((q for q in nt.nodes if q.type=='BSDF_PRINCIPLED'),None)
    if p is None: p=N('ShaderNodeBsdfPrincipled'); o=N('ShaderNodeOutputMaterial'); L(p.outputs[0],o.inputs[0])
    p.inputs['Base Color'].default_value=(.01,.004,.003,1); p.inputs['Roughness'].default_value=.05; p.inputs['Emission Strength'].default_value=.9
    t=N('ShaderNodeTexCoord'); w=N('ShaderNodeTexWave'); w.inputs['Scale'].default_value=.09; w.inputs['Distortion'].default_value=5; w.inputs['Detail'].default_value=0; w.inputs['Detail Scale'].default_value=.4
    r=N('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].color=hexc('#4a1212'); e[1].color=hexc('#f3c9a2'); k=e.new(.45); k.color=hexc('#b8371a'); k=e.new(.75); k.color=hexc('#e0763c')
    L(t.outputs['Generated'],w.inputs['Vector']); w.inputs['Scale'].default_value=.32; w.bands_direction='DIAGONAL'; L(w.outputs[0],r.inputs[0]); L(r.outputs[0],p.inputs['Emission Color']); return n
def bay(g,led=True):
    with group('bay') as c:  # 1.5w x 7h x 2.5" carrier, front at y=0
        box((1.46,3,7),(0,1.5,0),g['blk'],.05)
        box((1.2,.1,4.9),(0,-.03,.5),g['pxz'],.03)
        box((1.2,.3,1.0),(0,-.1,-2.75),g['chas'],.08)
        box((.5,.12,.35),(0,-.28,-2.75),g['blue'],.05)
        cyl(.09,.1,(-.35,-.05,3.18),g['lg'],'y',12); cyl(.09,.1,(.05,-.05,3.18),g['lb'],'y',12)
    return c
def server2u(g,nb=24,depth=72):
    b=bay(g)
    with group('srv') as c:
        box((43.6,depth,8.6),(0,depth/2+.6,0),g['chas'],.12)
        box((43.4,.7,8.5),(0,.5,0),g['blk'],.08)
        for i in range(nb): inst(b,(-(nb-1)*.77+i*1.54,-.1,0))
        for s in(-1,1):
            box((3.0,1.6,8.6),(s*22.4,.2,0),g['blk'],.15); box((.5,1.4,5),(s*22.6,-1.2,0),g['steel'],.2)
        cyl(.45,.2,(-21.4,-.65,2.8),g['lb'],'y',24); 
        for i in range(3): box((.5,.1,.18),(-21.4,-.62,1.4-i*.6),g['lc'])
        box((1.2,.1,.5),(21.6,-.6,2.6),g['dark']); box((1.2,.1,.5),(21.6,-.6,1.6),g['dark'])
        box((30,.05,.05),(0,20,4.31),g['dark']); box((9,2.2,.12),(0,24,4.34),g['steel'],.05)
        for i in range(2): box((12,8,.03),(-10+i*20,50,4.32),g['grey'],.0)
    return c
def heatsink(g,w,d,h,n,m='alu',along='y'):
    with group('hs') as c:
        box((w,d,.5),(0,0,.25),g[m],.04); 
        for i in range(n): box((w/n*.32,d,h),(-w/2+(i+.5)*w/n,0,h/2+.4),g[m])
    return c
def hgx(g):
    hs=heatsink(g,10.2,13,7.6,30)
    sw=heatsink(g,6,8.4,3.2,16,'alu')
    with group('hgx') as c:
        rbox((58,42,.5),(0,0,0),g['pcbk'],.8,.05); box((60,44,.9),(0,0,-.9),g['chas'],.1)
        for r in(0,1):
            for k in range(4):
                x=-21.3+k*13; y=-13+r*18
                box((11.6,15,1.0),(x,y,.7),g['blk'],.1); inst(hs,(x,y,1.2))
                for sx in(-1,1):
                    for sy in(-1,1): cyl(.45,1.2,(x+sx*5.35,y+sy*7,1.5),g['steel'],v=16)
                box((10.2,.5,1.1),(x,y-6.8,8.7),g['blk'],.1)
        for k in range(4): inst(sw,(-21.3+k*13,16.2,.3))
        for k in range(10): box((3.8,1.1,1.7),(-24+k*5.3,-21.6,.9),g['dark'],.08); 
        for k in range(10): box((3.4,.6,.2),(-24+k*5.3,-21.6,1.8),g['gold'])
        random.seed(3)
        for i in range(150):
            x=random.uniform(-28,28); y=random.choice([-3.9,-4.3,5.6,10.2,11,-20.2]); box((random.uniform(.25,.8),.3,.25),(x,y,.35),g['chip'] if i%3 else g['gold'])
    return c
def fan(g,R):
    with group('fan') as c:
        ring(R+.12,.16,(0,0,.1),g['chas']); cyl(R*.33,1.1,(0,0,-.1),g['blk'],bev=.12); cyl(R*.2,.05,(0,0,.47),g['steel'])
        me=bpy.data.meshes.new('bl'); bm=bmesh.new(); n=9
        for i in range(n):
            a0=2*math.pi*i/n; prev=None
            for j in range(9):
                t=j/8; r=R*(.3+.68*t); a=a0+.55*t; w=.30+.02*t
                v1=bm.verts.new((r*math.cos(a-w),r*math.sin(a-w),-.45)); v2=bm.verts.new((r*math.cos(a+w*.6),r*math.sin(a+w*.6),.3))
                if prev: bm.faces.new((prev[0],v1,v2,prev[1])).smooth=True
                prev=(v1,v2)
        bm.to_mesh(me); bm.free(); me.materials.append(g['plast']); o=bpy.data.objects.new('bl',me); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.1; link(o)
    return c
def gpu(g):
    f=fan(g,5.1)
    with group('gpu') as c: # lying flat, fans up; 30.4 x 13.7 x 4
        rbox((30.4,13.7,2.6),(0,0,0),g['dark'],1.1,.2)
        # fin stack
        for i in range(62): box((.13,12.6,3.1),(-14.6+i*.478,0,0),g['alu'])
        for s in(-1,1): rbox((30.6,1.15,3.9),(0,s*6.55,0),g['chas'],.5,.18)
        for s in(-1,1): rbox((1.5,13.6,3.9),(s*14.7,0,0),g['chas'],.5,.18)
        rbox((4.6,13,3.8),(0,0,.05),g['chas'],1.0,.2)
        for s in(-1,1):
            cyl(5.35,2.6,(s*8.1,0,.4),g['dark'],bev=.05); inst(f,(s*8.1,0,1.75))
            ring(5.45,.28,(s*8.1,0,1.75),g['chas'])
            for q in(-1,1): 
                box((9.5,.18,.05),(s*8.1,q*6.55,1.97),g['steel'])
        box((.08,8.5,.04),(-1.6,0,1.97),g['lb']); box((.08,8.5,.04),(1.6,0,1.97),g['lb'])
        box((9,.9,.16),(-5,-7.5,-1.1),g['gold']); box((9,.4,.18),(-5,-7.1,-1.1),g['pcbk'])
        box((.16,12.4,4.1),(-15.5,-.6,0),g['steel'],.03)
        for i in range(4): box((.1,1.7,.7),(-15.6,-4.8+i*2.6,.7),g['dark'],.05)
    return c
def ssd(g,label='blue'):
    with group('ssd') as c: # 10 x 7 x .7
        rbox((10,6.98,.68),(0,0,0),g['alu'],.25,.05); box((8.6,6.1,.02),(-.2,0,.345),g['blk']); box((8.2,5.7,.02),(-.2,0,.352),g['white'])
        box((8.2,1.25,.02),(-.2,2.2,.36),g[label])
        for i,w in enumerate((3.2,2.4,2.9,1.7)): box((w,.16,.02),(-4+w/2,1.1-i*.42,.36),g['chip'])
        random.seed(8); x=-4.0
        while x<2.4:
            w=random.choice([.05,.08,.13]); box((w,.8,.02),(x+w/2,-1.9,.36),g['chip']); x+=w+random.choice([.06,.1])
        box((1.5,1.5,.02),(2.9,-1.5,.36),g['chip'])
        for i in range(5):
            for j in range(5):
                if random.random()>.5: box((.22,.22,.02),(2.4+i*.25,-2+j*.25,.366),g['white'])
        box((.5,4.6,.42),(5.05,0,0),g['dark'],.05); box((.4,4,.08),(5.2,0,0),g['gold'])
        for sx in(-3.6,3.6):
            for sy in(-3.2,3.2): cyl(.18,.03,(sx,sy,.345),g['steel'],v=16)
    return c
def dimm(g,pcb='pcbg'):
    with group('dimm') as c: # standing, 13.3 x .13 x 3.1
        box((13.3,.13,3.1),(0,0,1.55),g[pcb],.02)
        for s in(-1,1):
            for i in range(10):
                x=-5.9+i*1.3; 
                if i in(4,): continue
                box((1.0,.12,1.05),(x+.1,s*.12,2.25),g['chip'],.02); box((1.0,.12,.0+.75),(x+.1,s*.12,1.05),g['chip'],.02)
            box((1.1,.12,1.1),(-.6,s*.12,1.7),g['chip'],.02)
            for i in range(60):
                if i in(33,34): continue
                box((.14,.02,.32),(-6.3+i*.212,s*.075,.2),g['gold'])
    return c
def cage(g):
    with group('cage') as c:
        box((1.95,3,1.0),(0,1.5,0),g['steel'],.03); box((1.72,.5,.78),(0,.1,0),g['dark'])
    return c
def plug(g,col='blue'):
    with group('plug') as c:
        box((1.7,3.6,.76),(0,-1.2,0),g['steel'],.08); box((.9,2.0,.2),(0,-3.6,.5),g[col],.08); cyl(.3,1.2,(0,-3.4,0),g['plast'],'y',16)
    return c
def switch(g,cables=True,depth=40):
    cg=cage(g); p1=plug(g,'blue'); p2=plug(g,'cyan')
    with group('sw') as c:
        box((44,depth,4.3),(0,depth/2+.4,0),g['chas'],.1); box((44,.5,4.3),(0,.3,0),g['pxz'],.05)
        for s in(-1,1): box((2.2,1,4.3),(s*23,.3,0),g['blk'],.1); 
        for i in range(16):
            for r in(-1,1):
                x=-17+i*2.2; z=r*.85; inst(cg,(x,-.35,z))
                box((.16,.06,.16),(x-.4,-.02,r*1.72),g['lg'] if (i*3+r)%4 else g['la']); box((.16,.06,.16),(x,-.02,r*1.72),g['lb'])
        for i in range(2): box((1.6,.4,1.3),(19.6,-.1,-1+i*1.9),g['steel'],.04); 
        for i in range(2): box((1.3,.2,1.0),(19.6,-.3,-1+i*1.9),g['dark'])
    return c,p1,p2
def nic(g):
    hs=heatsink(g,6.4,5,1.1,20,'alu','x'); cg=cage(g)
    with group('nic') as c: # flat; bracket at -x ; 16.7 x 6.9
        rbox((16.7,6.9,.16),(0,0,0),g['pcb'],.2,.02)
        inst(hs,(.6,.5,.1)); 
        o=inst(cg,(-9.0,.5,.62),(0,0,math.radians(-90)),1.0); box((7,2.1,1.25),(-5.2,.5,.72),g['steel'],.04); box((6,1.7,.4),(-5.2,.5,1.5),g['alu'],.03)
        for i in range(10): box((5.6,.06,.45),(-5.2,-.3+i*.18,1.8),g['alu'])
        box((.12,8,1.9),(-8.7,-.2,.7),g['steel'],.03); box((.1,1.8,.9),(-8.78,.5,.72),g['dark'],.03); box((.9,1.4,.12),(-9.1,4.0,1.6),g['steel'],.03)
        box((8.6,.7,.17),(1.5,-3.6,0),g['gold']); 
        for i in range(43): box((.05,.72,.19),(-2.8+i*.2,-3.6,0),g['pcb'])
        random.seed(5)
        for i in range(70):
            x=random.uniform(4.2,8); y=random.uniform(-2.8,3.1); box((random.uniform(.2,.7),random.uniform(.15,.5),.18),(x,y,.15),random.choice([g['chip'],g['chip'],g['grey'],g['copper']]))
        for i in range(4): box((1.1,.9,.2),(-.9+i*1.4,-2.55,.17),g['chip'],.02)
        for sx in(-2.3,3.5):
            for sy in(-1.6,2.6): cyl(.22,.5,(sx,sy,.5),g['steel'],v=16)
    return c
def board(g):
    fins=heatsink(g,4,15,3,14,'blk')
    with group('mb') as c: # 30x24
        rbox((30,26,.18),(0,0,0),g['pcbk'],.4,.03)
        box((9.4,8.6,.6),(-2,4,.35),g['steel'],.1); box((8.2,7.4,.5),(-2,4,.6),g['dark'],.05)
        box((7.2,6.4,.3),(-2,4,.85),g['pcbg'],.03); rbox((6.6,5.8,.5),(-2,4,1.2),g['alu'],.5,.12); 
        for i in range(3): box((2.6-i*.6,.12,.01),(-3+(-i*.3),5.6-i*.45,1.455),g['grey'])
        inst(fins,(-10,4,.1)); 
        o=heatsink(g,12,3,2.6,34,'blk'); inst(o,(-2,11,.1))
        for i in range(4): box((.75,14.5,1.0),(5.6+i*1.35,4.5,.55),g['plast'],.05); 
        for i in range(4):
            for s in(-1,1): box((.7,.7,1.5),(5.6+i*1.35,4.5+s*7.3,.75),g['white'] if s>0 else g['white'],.05)
        for i,m in enumerate(('steel','plast','steel')): box((10.5,.8,1.0),(-5,-4-i*3.1,.55),g[m],.08); box((9.5,.25,.05),(-5,-4-i*3.1,1.06),g['dark'])
        rbox((9,6.6,1),(8,-8,.5),g['blk'],.4,.1); box((3.6,.12,.02),(8,-7,1.01),g['lb'])
        rbox((10,2.2,.6),(-5,-5.6,.4),g['chas'],.2,.05)
        for i in range(12): cyl(.42,.95,(-7.2 if i<6 else -7.9,-1.6+i*2 if i<6 else -.6+(i-6)*2,.6),g['alu'],v=20,bev=.08)
        for i in range(14): box((1,1,.55),(-7+(i%7)*1.4 if i<7 else -8,9.2 if i<7 else 0,.35),g['grey'],.08)
        for i in range(4): box((3.6,3.2,2.6),(-14,11-i*3.8,1.4),g['steel'],.05)
        random.seed(9)
        for i in range(260):
            x=random.uniform(-12,14.5); y=random.uniform(-12.5,12.5); box((random.uniform(.12,.5),random.uniform(.1,.35),.14),(x,y,.14),random.choice([g['chip'],g['grey'],g['copper']]))
        for i in range(5): box((2.6,.9,.9),(-12+i*4,-12.3,.5),g['plast'],.05)
    return c
def camera(g):
    b=mat('cambody','#231f1e',.62,.1,bump=.25,bscale=300)
    with group('cam') as c: # 7.18 x 3.36 x 5.05 front -y
        rbox((7.18,3.0,5.05),(0,0,0),b,.6,.3,axis='y')
        rbox((3.1,.75,3.1),(1.75,-1.65,.72),g['blk'],.45,.15,axis='y'); rbox((2.55,.1,2.55),(1.75,-2.03,.72),g['glass'],.35,.03,axis='y')
        cyl(1.02,.14,(1.75,-2.05,.72),g['blk'],'y',bev=.03); cyl(.78,.1,(1.75,-2.1,.72),g['glass'],'y'); ring(.8,.05,(1.75,-2.13,.72),g['chas'],'y'); 
        ir=mat('iris','#5c1408',.05,.6,coat=1); cyl(.4,.02,(1.75,-2.16,.72),ir,'y')
        rbox((2.9,.12,2.7),(-1.65,-1.5,.75),g['glass'],.22,.03,axis='y')
        for i in range(7): rbox((6.0-(.0),.22,.13),(-.05,-1.52,-1.0-i*.19),g['blk'],.06,.02,axis='y')
        rbox((1.5,.9,.16),(-1.5,-.1,2.55),g['chas'],.4,.05); cyl(.07,.1,(-3.2,-1.5,2.1),g['lb'],'y',12)
        box((.9,.05,.28),(-2.6,-1.6,-1.8),g['blue'],.05)
        for s in(-1,0,1): box((.32,1.4,.9),(s*.65,0,-2.85),g['blk'],.1)
    return c
def phone(g,scr='scr'):
    fr=mat('phfr','#9a8f86',.25,1)
    with group('ph') as c: # upright, screen -y  7.2x15x.8
        rbox((7.2,.8,15),(0,0,0),fr,1.1,.2,axis='y'); rbox((6.95,.06,14.75),(0,-.4,0),g['glass'],1.0,.02,axis='y'); rbox((6.65,.02,14.4),(0,-.44,0),g[scr],.85,.005,axis='y')
        rbox((1.7,.02,.45),(0,-.46,6.5),g['dark'],.22,.004,axis='y')
    return c
def watch(g):
    fr=mat('phfr','#9a8f86',.25,1)
    st=mat('strap','#5a1616',.7)
    with group('wa') as c:
        rbox((4.2,1.1,4.8),(0,0,0),fr,1.1,.35,axis='y'); rbox((3.8,.1,4.4),(0,-.55,0),g['glass'],1.0,.04,axis='y'); ring(1.35,.09,(0,-.6,0),g['lc'],'y'); ring(1.0,.09,(0,-.6,0),g['lb'],'y')
        cyl(.35,.4,(2.25,0,.7),fr,'x',24,.05)
        me=bpy.data.curves.new('st','CURVE'); 
        for s in(-1,1):
            for i in range(10):
                a=i/9*2.4; box((2.6,.34,.62),(0,2.2*(1-math.cos(a))*1.0,s*(2.4+2.0*math.sin(a))),st,.12,(s*-a if s>0 else a,0,0))
    return c
def carton(g,w,d,h,tape=True,k=0):
    cb=mat('cb%d'%k,['#b98d5e','#a97e52','#c49a6b'][k],.85,bump=.15,bscale=8); tp=mat('tape','#d9c39c',.35,coat=.3)
    with group('ct') as c:
        box((w,d,h),(0,0,h/2),cb,.25); box((w+.06,5,h*.0+.06),(0,0,h),tp); box((.0+5,.06,9),(0,-d/2-.02,h-4.5),tp) if 0 else None
        box((w+.06,5,8),(0,0,h-4),tp)
        box((14,.08,9),(w*.18,-d/2-.02,h*.55),g['white']); 
        for i in range(4): box((9-i*1.7,.04,.7),(w*.18-1.5-i*.85+0,-d/2-.08,h*.55+3-i*1.5),g['chip'])
        for i in range(18): box((.25+.2*(i%3==0),.04,2),(w*.18-5.5+i*.62,-d/2-.08,h*.55-2.9),g['chip'])
    return c
