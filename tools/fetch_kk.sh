#!/bin/bash
# CC0 KayKit + Quaternius props (cars, trees, streetlights, holiday) -> game/kk/<name>.glb (optimized)
set -e
export GIT_LFS_SKIP_SMUDGE=1
cd /tmp && rm -rf jra && git clone -q --depth 1 --filter=blob:none --sparse https://github.com/series-ai/jam-ready-assets.git jra && cd jra
git sparse-checkout set kaykit-city-builder kaykit-forest-nature quaternius-stylized-nature kaykit-holiday
git lfs install --local --skip-smudge && for d in kaykit-city-builder kaykit-forest-nature quaternius-stylized-nature kaykit-holiday; do echo "== $d"; timeout 600 git lfs pull --include="$d/**/*.gltf,$d/**/*.bin,$d/**/*.png" || echo "lfs fail $d"; done
du -sh . ; find . -name "*.gltf" | wc -l
ls -R kaykit-city-builder | head -50
node $GITHUB_WORKSPACE/tools/kk_build.mjs /tmp/jra $GITHUB_WORKSPACE/game/kk
