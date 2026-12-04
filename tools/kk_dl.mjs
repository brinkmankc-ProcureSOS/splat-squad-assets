// Replace Git LFS pointers for the wanted glTF models (and their .bin/.png) with real files via media.githubusercontent.com
import fs from 'fs'; import path from 'path';
const root = process.argv[2], BASE = 'https://media.githubusercontent.com/media/series-ai/jam-ready-assets/main/';
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const { WANT } = await import('./kk_want.mjs');
const all = walk(root).filter(f => f.endsWith('.gltf') && !/fbx|obj/.test(f)), want = all.filter(f => WANT.some(r => r.test(f)));
console.log('want', want.length);
const got = new Set();
async function dl(f) { if (got.has(f)) return; got.add(f); const rel = path.relative(root, f).split(path.sep).join('/');
  for (let i = 0; i < 3; i++) { try { const ac = new AbortController(), t = setTimeout(() => ac.abort(), 30000); const r = await fetch(BASE + rel.split('/').map(encodeURIComponent).join('/'), { signal: ac.signal }); clearTimeout(t); if (!r.ok) throw new Error('HTTP ' + r.status); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); return; } catch (e) { console.log('retry', rel, e.message); } } throw new Error('failed ' + rel); }
let ok = 0;
for (let i = 0; i < want.length; i += 8) await Promise.all(want.slice(i, i + 8).map(async f => { try { await dl(f); const j = JSON.parse(fs.readFileSync(f, 'utf8')), dir = path.dirname(f);
  for (const u of [...(j.buffers || []), ...(j.images || [])].map(b => b.uri).filter(u => u && !u.startsWith('data:'))) await dl(path.join(dir, decodeURIComponent(u))); ok++; } catch (e) { console.log('fail', f, e.message); } }));
console.log('downloaded', ok, 'models', got.size, 'files');
