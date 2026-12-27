#!/usr/bin/env bash
# Publishes the website to GitHub Pages (branch gh-pages). Usage: scripts/deploy-web.sh "what changed"
# Builds the committed code, records any text that has no audio yet, and keeps the audio already
# published. Never replace the branch by hand with dist-web alone: that would delete the recordings.
# SKIP_AUDIO=1 publishes without recording; those texts use the browser's voice until they are recorded.
# LESSONS="regex" records only the lessons whose id matches.
set -euo pipefail
cd "$(dirname "$0")/.."
message=${1:?say what changed}
git fetch -q origin main
git merge-base --is-ancestor origin/main HEAD || { echo "Merge origin/main first: publishing now would undo someone else's work."; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first."; exit 1; }
site=${SITE_DIR:-$HOME/.cache/fluentpath-site}
if [ -d "$site/.git" ]; then
  git -C "$site" fetch -q --depth 1 origin gh-pages && git -C "$site" reset -q --hard FETCH_HEAD
else
  git clone -q --depth 1 --branch gh-pages "$(git remote get-url origin)" "$site"
fi
npm run build:web
[ -n "${SKIP_AUDIO:-}" ] || scripts/audio/generate.sh "$site/audio"
find "$site" -mindepth 1 -maxdepth 1 ! -name .git ! -name .nojekyll ! -name audio -exec rm -rf {} +
cp -r dist-web/. "$site/"
git -C "$site" add -A
git -C "$site" commit -q -m "Deploy: $message"
git -C "$site" push origin HEAD:gh-pages
