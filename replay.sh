#!/usr/bin/env bash
# Run from the fixed Cherry Studio checkout with dependencies and Playwright Chromium installed.
set -eu
root=$(git rev-parse --show-toplevel)
work=$(mktemp -d)
work=$(cd "$work" && pwd -P)
cp -R "$(dirname "$0")/browser/." "$work/"
ln -s "$root/node_modules" "$work/node_modules"
cd "$root"
file=src/renderer/pages/extensions/ExtensionsScanPage.tsx
git show e91b1586bf:"$file" > "$work/before.tsx"
cp "$file" "$work/after.tsx"
cd "$work"
for file in main.tsx vite.config.mjs ui.ts; do
  sed "s|REPO_ROOT|$root|g;s|REPLAY_ROOT|$work|g" "$file" > "$file.tmp"
  mv "$file.tmp" "$file"
done
echo "Replay directory $work"
node run.mjs before
mv dist "$(mktemp -d)/baseline"
node run.mjs after
