import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix
random.seed(4)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global S,_mesh; S=bpy.context.scene; _mesh={}
    w=bpy.data.worlds.new('w'); S.world=w
    return S
def hexc(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(((x/12.92) if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def world(col,s=1):
    w=S.world; w.use_nodes=True
    b=next((n for n in w.node_tree.nodes if n.type=='BACKGROUND'),None)
    if b is None:
        b=w.node_tree.nodes.new('ShaderNodeBackground'); o=w.node_tree.nodes.new('ShaderNodeOutputWorld'); w.node_tree.links.new(b.outputs[0],o.inputs[0])
    b.inputs[0].default_value=hexc(col); b.inputs[1].default_value=s
_m={}
def mat(name,col,rough=.4,metal=0,emit=None,es=0,coat=0,bump=0,bscale=60,perf=None,trans=0):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree
    p=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if p is None:
        p=nt.nodes.new('ShaderNodeBsdfPrincipled'); o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(p.outputs[0],o.inputs[0])
    p.inputs['Base Color'].default_value=hexc(col); p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
    p.inputs['Coat Weight'].default_value=coat; p.inputs['Transmission Weight'].default_value=trans
    if emit: p.inputs['Emission Color'].default_value=hexc(emit); p.inputs['Emission Strength'].default_value=es
    if bump:
        t=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale
        b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=.02
        nt.links.new(t.outputs['Object'],n.inputs['Vector']); nt.links.new(n.outputs[0],b.inputs['Height']); nt.links.new(b.outputs[0],p.inputs['Normal'])
    if perf:  # (axes 'xz', scale, radius)
        ax,sc,r=perf; N=nt.nodes.new; L=nt.links.new
        t=N('ShaderNodeTexCoord'); s=N('ShaderNodeSeparateXYZ'); L(t.outputs['Object'],s.inputs[0])
        def M(op,a,b=None):
            n=N('ShaderNodeMath'); n.operation=op
            for i,v in enumerate((a,b)):
                if v is None: continue
                if isinstance(v,(int,float)): n.inputs[i].default_value=v
                else: L(v,n.inputs[i])
            return n.outputs[0]
        u=M('MULTIPLY',s.outputs['XYZ'.index(ax[0].upper())],sc); v=M('MULTIPLY',s.outputs['XYZ'.index(ax[1].upper())],sc*1.1547)
        row=M('FLOOR',v); u2=M('ADD',u,M('MULTIPLY',M('FLOORED_MODULO',row,2),.5))
        fu=M('SUBTRACT',M('FRACT',u2),.5); fv=M('MULTIPLY',M('SUBTRACT',M('FRACT',v),.5),.866)
        d=M('SQRT',M('ADD',M('MULTIPLY',fu,fu),M('MULTIPLY',fv,fv))); hole=M('LESS_THAN',d,r)
        mx=N('ShaderNodeMix'); mx.data_type='RGBA'; L(hole,mx.inputs[0]); mx.inputs[6].default_value=hexc(col); mx.inputs[7].default_value=(.0008,.001,.002,1)
        L(mx.outputs[2],p.inputs['Base Color'])
        L(M('MULTIPLY',M('SUBTRACT',1,hole),metal),p.inputs['Metallic']); L(M('MAXIMUM',rough,hole),p.inputs['Roughness'])
        L(M('MULTIPLY',M('SUBTRACT',1,hole),.5),p.inputs['Specular IOR Level'])
    return m
CUR=[None]
def link(o):
    (CUR[0] or S.collection).objects.link(o); return o
def box(sz,loc,m,bev=.0,rot=None,seg=2):
    k=('b',tuple(round(x,4) for x in sz),bev,seg,m.name)
    if k not in _mesh:
        me=bpy.data.meshes.new('b'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
        bmesh.ops.scale(bm,vec=sz,verts=bm.verts)
        if bev: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,min(sz)*.49),segments=seg,affect='EDGES',profile=.5)
        for f in bm.faces: f.smooth=bool(bev)
        bm.to_mesh(me); bm.free(); me.materials.append(m)
        _mesh[k]=me
    o=bpy.data.objects.new('b',_mesh[k]); o.location=loc
    if rot: o.rotation_euler=rot
    if bev:
        md=o.modifiers.new('wn','WEIGHTED_NORMAL'); md.keep_sharp=False
    return link(o)
def rbox(sz,loc,m,r,bev=.03,rot=None,axis='z',seg=10):
    """rounded-rectangle plate: corner radius r in the plane normal to axis, soft edge bev"""
    me=bpy.data.meshes.new('r'); bm=bmesh.new()
    if axis=='z': w,h,d=sz[0],sz[1],sz[2]
    else: w,h,d=sz[0],sz[2],sz[1]
    pts=[]
    for cx,cy,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(seg+1):
            a=math.radians(a0+90*i/seg); pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    n=len(pts); rings=[]
    for z,ins in ((-d/2,bev),(-d/2+bev*.3,bev*.3),(-d/2+bev,0),(d/2-bev,0),(d/2-bev*.3,bev*.3),(d/2,bev)):
        ring=[]
        for x,y in pts:
            k=1-ins/max(w,h)*2; ring.append(bm.verts.new((x*(1-2*ins/w),y*(1-2*ins/h),z)))
        rings.append(ring)
    for a,b in zip(rings,rings[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i])).smooth=True
    bm.faces.new(rings[-1]); bm.faces.new(rings[0][::-1])
    bm.to_mesh(me); bm.free(); me.materials.append(m)
    if axis=='y': me.transform(Matrix.Rotation(math.radians(90),4,'X'))
    o=bpy.data.objects.new('r',me); o.location=loc
    if rot:o.rotation_euler=rot
    return link(o)
def cyl(r,h,loc,m,axis='z',v=48,bev=0,r2=None):
    k=('c',r,h,axis,v,bev,r2,m.name)
    if k not in _mesh:
        me=bpy.data.meshes.new('c'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=v,radius1=r,radius2=r if r2 is None else r2,depth=h)
        if bev:
            e=[e for e in bm.edges if any(len(f.verts)>4 for f in e.link_faces)]
            bmesh.ops.bevel(bm,geom=e,offset=bev,segments=3,affect='EDGES',profile=.5)
        for f in bm.faces: f.smooth=len(f.verts)<=4
        bm.to_mesh(me); bm.free()
        if axis=='x': me.transform(Matrix.Rotation(math.radians(90),4,'Y'))
        if axis=='y': me.transform(Matrix.Rotation(math.radians(90),4,'X'))
        me.materials.append(m); _mesh[k]=me
    o=bpy.data.objects.new('c',_mesh[k]); o.location=loc; return link(o)
def ring(R,r,loc,m,axis='z',v=64):
    me=bpy.data.meshes.new('t'); bm=bmesh.new(); g=[]
    for i in range(v):
        a=2*math.pi*i/v; g.append([bm.verts.new(((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b))) for b in [2*math.pi*j/12 for j in range(12)]])
    for i in range(v):
        for j in range(12): bm.faces.new((g[i][j],g[(i+1)%v][j],g[(i+1)%v][(j+1)%12],g[i][(j+1)%12])).smooth=True
    bm.to_mesh(me); bm.free(); me.materials.append(m)
    if axis=='y': me.transform(Matrix.Rotation(math.radians(90),4,'X'))
    o=bpy.data.objects.new('t',me); o.location=loc; return link(o)
def tube(pts,r,m,res=16):
    c=bpy.data.curves.new('cu','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=4; c.resolution_u=res
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u=True; s.order_u=4
    for p,q in zip(s.points,pts): p.co=(*q,1)
    c.materials.append(m); o=bpy.data.objects.new('cu',c); return link(o)
class group:
    def __init__(s,name): s.c=bpy.data.collections.new(name)
    def __enter__(s): s.p=CUR[0]; CUR[0]=s.c; return s.c
    def __exit__(s,*a): CUR[0]=s.p
def inst(c,loc,rot=(0,0,0),sc=1):
    o=bpy.data.objects.new('i',None); o.instance_type='COLLECTION'; o.instance_collection=c; o.location=loc; o.rotation_euler=rot; o.scale=(sc,)*3; return link(o)
def look(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def area(loc,tgt,sz,e,col='#ffffff',sy=None):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.color=hexc(col)[:3]; l.size=sz
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('l',l); o.location=loc; look(o,tgt); return link(o)
def cam(loc,tgt,lens=50,f=None,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.clip_end=6000; o=bpy.data.objects.new('c',c); o.location=loc; look(o,tgt); S.collection.objects.link(o); S.camera=o
    if f: c.dof.use_dof=True; c.dof.aperture_fstop=f; c.dof.focus_distance=(Vector(focus or tgt)-Vector(loc)).length
    return o
def floor(col,rough=.5,z=0,back=None,coat=0):
    m=mat('floor',col,rough,coat=coat)
    n=24; me=bpy.data.meshes.new('f'); bm=bmesh.new(); prof=[(-80,0)]+[( (back or 30)+12*math.sin(math.radians(a)),12-12*math.cos(math.radians(a))) for a in range(0,91,6)]+[((back or 30)+12,90)]
    rows=[[bm.verts.new((x,y,z+h)) for x in (-150,150)] for y,h in prof]
    for a,b in zip(rows,rows[1:]): bm.faces.new((a[0],a[1],b[1],b[0])).smooth=True
    bm.to_mesh(me); bm.free(); me.materials.append(m); link(bpy.data.objects.new('f',me))
def render(path,w,h,spp=64,exposure=0,look_='None'):
    r=S.render; r.engine='CYCLES'; c=S.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.02
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=6; c.diffuse_bounces=3; c.glossy_bounces=4; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=4
    r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100; r.image_settings.file_format='PNG'; r.filepath=path
    S.view_settings.view_transform='Khronos PBR Neutral'
    try: S.view_settings.look=look_
    except Exception as e: print(e)
    S.view_settings.exposure=exposure
    bpy.ops.render.render(write_still=True)
