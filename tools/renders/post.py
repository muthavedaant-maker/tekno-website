
import sys,numpy as np
from PIL import Image,ImageFilter
src,dst,w=sys.argv[1],sys.argv[2],int(sys.argv[3]); im=Image.open(src)
if im.mode=='RGBA' and np.asarray(im)[...,3].min()<250:
    a=np.asarray(im).astype('float32')/255; rgb,al=a[...,:3],a[...,3]
    sh=np.clip(1-rgb.max(-1)/.05,0,1)*(al<.97)   # shadow-only pixels
    H,W=al.shape; m=.17
    e=np.minimum.reduce([np.linspace(0,1,W)[None].repeat(H,0),np.linspace(1,0,W)[None].repeat(H,0),np.linspace(1,0,H)[:,None].repeat(W,1)])/m
    e=np.clip(e,0,1); e=e*e*(3-2*e)
    rgb=rgb*(1-sh[...,None])+np.array([.36,.17,.10])*sh[...,None]; al=np.where(sh>0,al*(1-sh+sh*e*.72),al)
    al=np.clip((al-.012)/.988,0,1)
    im=Image.fromarray((np.dstack([rgb,al])*255+.5).astype('uint8'),'RGBA')
im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS); im.save(dst,quality=84,alpha_quality=88,method=6); print(dst,im.size)
