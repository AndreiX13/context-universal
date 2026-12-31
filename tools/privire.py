#!/usr/bin/env python3
"""Where does the eye go? Two sheets, for canon/color.md ("Colour that leads the eye").

  privire.py imagini out.jpg a.jpg b.png ...   each image next to its one-glance version (48 px wide, blurred)
        --cols 3          images per row (default 4)
  privire.py clip out.png a.mp4 b.mp4 ...      one row per clip: the average colour of each half second
        --accent C0392B   also prints how long the accent fills the frame, and when that starts

Needs Pillow, numpy, scikit-image. ffmpeg: from PATH, or FFMPEG=/path/to/ffmpeg.
"""
import os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from skimage.color import rgb2lab

FPS, W, H = 2, 36, 64

def imagini(out, files, w=260, cols=4):
    h, cells = w * 5 // 4, []
    for f in files:
        a = ImageOps.fit(ImageOps.exif_transpose(Image.open(f)).convert('RGB'), (w, h), Image.LANCZOS)
        b = a.resize((48, 60), Image.LANCZOS).filter(ImageFilter.GaussianBlur(.8)).resize((w, h), Image.BICUBIC)
        c = Image.new('RGB', (2 * w + 6, h), 'white'); c.paste(a, (0, 0)); c.paste(b, (w + 6, 0)); cells.append(c)
    cols = min(cols, len(cells)); cw = 2 * w + 30; ch = h + 24
    s = Image.new('RGB', (cols * cw, -(-len(cells) // cols) * ch), 'white')
    for i, c in enumerate(cells): s.paste(c, (i % cols * cw, i // cols * ch))
    s.save(out, quality=90)

def cadre(f):
    ff = os.environ.get('FFMPEG') or shutil.which('ffmpeg') or sys.exit('ffmpeg not found: set FFMPEG=/path/to/ffmpeg')
    f, ff = os.path.abspath(f), os.path.abspath(ff)
    r = subprocess.run([ff, '-v', 'error', '-threads', '1', '-i', f, '-an', '-r', str(FPS), '-vf', f'scale={W}:{H}', '-pix_fmt', 'rgb24',
                        '-c:v', 'rawvideo', '-f', 'image2pipe', '-'], cwd=os.path.dirname(ff), capture_output=True,
                       env={**os.environ, 'DYLD_LIBRARY_PATH': '.'})
    n = len(r.stdout) // (W * H * 3)
    if not n: sys.exit(f'no frames from {f}: {r.stderr.decode()[:200]}')
    return np.frombuffer(r.stdout, np.uint8)[:n * W * H * 3].reshape(n, H, W, 3)

def clip(out, files, accent=None):
    with ThreadPoolExecutor(5) as e: A = list(e.map(cadre, files))
    s = Image.new('RGB', (1500, 40 * len(files)), 'white'); d = ImageDraw.Draw(s)
    for i, (f, a) in enumerate(zip(files, A)):
        row = a.reshape(len(a), -1, 3).mean(1).astype(np.uint8)[None]
        s.paste(Image.fromarray(row).resize((1200, 34), Image.NEAREST), (300, 40 * i))
        nume = os.path.join(os.path.basename(os.path.dirname(os.path.abspath(f))), os.path.basename(f))
        d.text((4, 40 * i + 10), nume[:48].encode('ascii', 'ignore').decode(), fill='black')
        L = rgb2lab(a / 255.); C = np.hypot(L[..., 1], L[..., 2]).mean((1, 2))
        t = f'{nume[:48]:48s} {len(a) / FPS:5.1f}s  chroma: median {np.median(C):4.1f}, peak {C.max():4.1f} at {100 * C.argmax() / len(C):3.0f}%'
        if accent is not None:
            p = (np.linalg.norm(L - accent, axis=-1) < 18).mean((1, 2)) > .5
            t += f'  | accent fills the frame {p.sum() / FPS:4.1f}s' + (f', from {100 * p.argmax() / len(p):3.0f}%' if p.any() else '')
        print(t)
    s.save(out)

if __name__ == '__main__':
    a = sys.argv[1:]; acc = None; cols = 4
    if '--cols' in a: i = a.index('--cols'); cols = int(a[i + 1]); del a[i:i + 2]
    if '--accent' in a:
        i = a.index('--accent'); h = a[i + 1].lstrip('#'); del a[i:i + 2]
        acc = rgb2lab(np.array([[[int(h[k:k + 2], 16) for k in (0, 2, 4)]]]) / 255.)[0, 0]
    if len(a) < 3 or a[0] not in ('imagini', 'clip'): sys.exit(__doc__)
    imagini(a[1], a[2:], cols=cols) if a[0] == 'imagini' else clip(a[1], a[2:], acc)
    print(a[1])
