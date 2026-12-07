# Pull extra CC0 Poly Haven textures (1k), convert to 1024px webp maps in game/tex as <role>_diff / _nor / _arm.
import json, io, sys, urllib.request
from PIL import Image
UA = {'User-Agent': 'splat-squad-asset-fetch/1.0'}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
WANT = {'bark': ['bark_brown_02', 'bark_brown_01', 'bark_willow', 'pine_bark', 'bark']}
tex = json.loads(get('https://api.polyhaven.com/assets?t=textures')); ids = sorted(tex)
for role, kws in WANT.items():
    pick = None
    for kw in kws:
        c = [i for i in ids if i == kw] or [i for i in ids if kw in i]
        if c: pick = sorted(c, key=lambda i: -tex[i].get('download_count', 0))[0]; break
    if not pick: print('no texture for', role); continue
    files = json.loads(get('https://api.polyhaven.com/files/' + pick)); print(role, '<-', pick)
    for mapn, keys in [('diff', ['Diffuse', 'diff']), ('nor', ['nor_gl']), ('arm', ['arm'])]:
        node = next((files[k] for k in keys if k in files), None)
        if not node: print('  missing', mapn); continue
        d = get(node['1k']['jpg']['url']); im = Image.open(io.BytesIO(d)).convert('RGB').resize((1024, 1024) if mapn != 'arm' else (512, 512), Image.LANCZOS)
        im.save(f'game/tex/{role}_{mapn}.webp', 'WEBP', quality=82); print('  saved', mapn)
open('game/tex/extra_credits.txt', 'a').write(f'bark: Poly Haven ({pick}) CC0\n')
