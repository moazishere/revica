"""Puts the rendered blocks over an animated halftone dot field on Revica ink. python3 video/composite.py <in> <out>"""
import sys, os, glob, numpy as np
from multiprocessing import Pool
from PIL import Image
SRC, DST = sys.argv[1:3]; os.makedirs(DST, exist_ok=True)
INK = np.array([14, 14, 18], float); BLUE = np.array([35, 64, 240], float); PINK = np.array([244, 184, 203], float)
def one(p):
    f = int(os.path.basename(p)[:4]); th = f / 300 * 2 * np.pi
    im = np.asarray(Image.open(p).convert('RGBA'), float); H, W = im.shape[:2]
    y, x = np.mgrid[0:H, 0:W].astype(float); k = W / 1600; c = 18 * k
    u, v = (x + y) / 1.41421, (x - y) / 1.41421  # 45 degree screen, as in print
    gu, gv = (np.floor(u / c) + .5) * c, (np.floor(v / c) + .5) * c
    cx, cy = (gu + gv) / 1.41421, (gu - gv) / 1.41421
    nx, ny = (cx - W / 2) / (W * .43), (cy - H * .5) / (H * .47)
    r = np.sqrt(nx ** 2 + ny ** 2)
    fall = np.clip(1 - r, 0, 1) ** .8
    wave = .55 + .45 * np.sin(r * 7 - 3 * th)
    rad = c * .5 * np.clip(fall * (.35 + .75 * wave), 0, 1)
    a = np.clip(rad - np.hypot(u - gu, v - gv) + .5, 0, 1)[..., None] * (rad > .6 * k)[..., None]
    mixc = np.clip(.5 + .5 * np.sin(nx * 2.2 + th), 0, 1)[..., None] ** 3 * .55
    bg = INK + (BLUE * (1 - mixc) + PINK * mixc - INK) * a * .8
    al = im[..., 3:] / 255
    # tight dark edge so the blocks sit in front of the dots
    out = bg * (1 - al) + im[..., :3] * al
    Image.fromarray(out.clip(0, 255).astype('uint8')).save(f'{DST}/{f:04d}.png', compress_level=1)
if __name__ == '__main__':
    with Pool(8) as pool: pool.map(one, sorted(glob.glob(SRC + '/*.png')))
