#!/bin/bash
# CC0 KayKit + Quaternius props (cars, trees, streetlights, holiday) -> game/kk/<name>.glb (optimized)
set -e
export GIT_LFS_SKIP_SMUDGE=1 GIT_TERMINAL_PROMPT=0
cd /tmp && rm -rf jra && git clone -q --depth 1 --filter=blob:none --sparse https://github.com/series-ai/jam-ready-assets.git jra && cd jra
git sparse-checkout set kaykit-city-builder kaykit-forest-nature quaternius-stylized-nature kaykit-holiday
node $GITHUB_WORKSPACE/tools/kk_dl.mjs /tmp/jra
node $GITHUB_WORKSPACE/tools/kk_build.mjs /tmp/jra $GITHUB_WORKSPACE/game/kk
