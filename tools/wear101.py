"""Build linear material data, RGB = fissure, oxidation field, fine relief.
Optional offline generator only. Runtime uses the shipped lossless texture."""
import numpy as np
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
import subprocess
rng=np.random.default_rng(101)
N=512
y,x=np.mgrid[:N,:N]/N
def noise(freq):
    a=rng.standard_normal((freq,freq))
    return map_coordinates(a,[y*freq,x*freq],order=3,mode='grid-wrap')
def field():
    return sum(noise(k)*v for k,v in [(4,.64),(9,.38),(24,.24),(66,.15),(140,.10)])
def sat(a):
    return np.clip(a,0,1)
def bends():
    return noise(5)*.013+noise(21)*.004+noise(76)*.0017
points=np.stack([(x+bends())%1,(y+bends())%1],axis=-1)
dist=cKDTree(rng.random((29,2)),boxsize=1).query(points,2)[0]
grain=rng.standard_normal(x.shape)
crack=np.exp(-240*(dist[...,1]-dist[...,0]))*sat(.37+field()*.99)
oxide=sat(.48+.26*field()+.07*grain)
relief=sat(.5+.12*noise(82)+grain*.135+.09*noise(22)-crack*.56)
pixels=np.rint(np.stack([crack,oxide,relief],axis=-1)*255).astype('uint8')
subprocess.run(['convert','-size',f'{N}x{N}','-depth','8','rgb:-','-define','webp:lossless=true','assets/u_wear101.webp'],input=pixels.tobytes(),check=True)
