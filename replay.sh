#!/usr/bin/env bash
# Run from the fixed Cherry Studio checkout with dependencies and Playwright Chromium installed.
set -eu
root=$(git rev-parse --show-toplevel)
work=$(mktemp -d)
work=$(cd "$work" && pwd -P)
cp -R "$(dirname "$0")/browser/." "$work/"
ln -s "$root/node_modules" "$work/node_modules"
cd "$root"
file=src/renderer/components/UserProfileEditor.tsx
git show 8ab217b252:"$file" > "$work/editor.tsx"
cd "$work"
for src in main.tsx vite.config.mjs ui.ts; do
  sed "s|REPO_ROOT|$root|g;s|REPLAY_ROOT|$work|g" "$src" > "$src.tmp"
  mv "$src.tmp" "$src"
done
echo "Replay directory $work"
sed -i.bak "s|from './EmojiPicker'|from 'real-emoji-picker'|" editor.tsx
node run.mjs baseline
cp "$root/$file" editor.tsx
sed -i.bak "s|from './EmojiPicker'|from 'real-emoji-picker'|" editor.tsx
node run.mjs fixed
