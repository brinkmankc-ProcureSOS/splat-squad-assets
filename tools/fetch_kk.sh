#!/bin/bash
# CC0 KayKit + Quaternius props (cars, trees, streetlights, holiday) -> game/kk/<name>.glb (optimized)
set -e
cd /tmp && rm -rf jra && git clone -q --depth 1 --filter=blob:none --sparse https://github.com/series-ai/jam-ready-assets.git jra && cd jra
git sparse-checkout set kaykit-city-builder kaykit-forest-nature quaternius-stylized-nature kaykit-holiday
git lfs install --local && git lfs pull --include="kaykit-city-builder/**,kaykit-forest-nature/**/Tree_*,kaykit-forest-nature/**/Bush_*,kaykit-forest-nature/**/Rock_*,kaykit-forest-nature/**/*.png,quaternius-stylized-nature/**,kaykit-holiday/**"
ls -R kaykit-city-builder | head -50
node $GITHUB_WORKSPACE/tools/kk_build.mjs /tmp/jra $GITHUB_WORKSPACE/game/kk
