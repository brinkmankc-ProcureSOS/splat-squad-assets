// Convert chosen glTF models to single optimized .glb files (textures as 512px webp)
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, textureCompress } from '@gltf-transform/functions'; import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const [src, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const all = walk(src).filter(f => f.endsWith('.gltf'));
const WANT = [/\/gltf\/(car_\w+|streetlight\w*|bench|trash_[AB]|firehydrant|dumpster|bush_[ABC]|tree_[A-E]|trafficlight_[ABC]|watertower|box_[AB])\.gltf$/,
  /\/(Tree_[1-7]_[A-C]_Color1|Tree_Bare_[12]_[A-C]_Color1|Bush_[1-4]_[A-C]_Color1|Rock_[1-3]_[A-D]_Color1)\.gltf$/,
  /quaternius-stylized-nature\/.*\/(CommonTree_[1-5]|Pine_[1-5]|TwistedTree_[1-3]|Bush_Common\w*|Fern_1|Flower_[34]_Group|Rock_Medium_[1-3]|Mushroom_Common|Plant_1_Big|Grass_Common_Tall|DeadTree_[12])\.gltf$/,
  /kaykit-holiday\/.*\/(christmas_tree_decorated|present_[A-F]_red|present_[A-F]_green|present_[A-F]_blue|gingerbread_house_decorated|lantern_decorated|candycane_large|bell_decorated|snowman\w*|snowball_pile|wreath\w*|hot_chocolate_decorated)\.gltf$/];
const man = {};
for (const f of all) { if (!WANT.some(r => r.test(f))) continue; const name = path.basename(f, '.gltf').toLowerCase().replace(/_color1$/, '');
  try { const doc = await io.read(f); await doc.transform(weld(), prune(), dedup(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 82 }));
    const o = path.join(out, name + '.glb'); await io.write(o, doc); man[name] = Math.round(fs.statSync(o).size / 1024); console.log(name, man[name] + 'KB'); } catch (e) { console.log('fail', f, e.message); } }
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(man, null, 1)); console.log(Object.keys(man).length, 'models');
