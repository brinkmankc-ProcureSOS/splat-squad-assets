# List every Poly Haven model (id, polycount, categories, tags) so we can pick upgrades
import json, urllib.request
UA = {'User-Agent': 'splat-squad-asset-fetch/1.0'}
a = json.loads(urllib.request.urlopen(urllib.request.Request('https://api.polyhaven.com/assets?t=models', headers=UA), timeout=120).read())
with open('free/ph_catalog.txt', 'w') as f:
    for k in sorted(a): v = a[k]; f.write(f"{k}\t{v.get('polycount')}\t{','.join(v.get('categories', []))}\t{','.join(v.get('tags', [])[:8])}\n")
print(len(a))
