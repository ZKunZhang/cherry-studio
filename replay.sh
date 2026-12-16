#!/usr/bin/env bash
# Run from the fixed Cherry Studio checkout with dependencies and Playwright Chromium installed.
set -eu
root=$(git rev-parse --show-toplevel)
work=$(mktemp -d)
work=$(cd "$work" && pwd -P)
cp -R "$(dirname "$0")/replay/." "$work/"
ln -s "$root/node_modules" "$work/node_modules"
cd "$root"
action=src/renderer/windows/selection/action
git show 3597dee8f6:"$action/ActionWindow.tsx" > "$work/before.tsx"
cp "$action/ActionWindow.tsx" "$work/after.tsx"
cp "$action"/components/{WindowFooter,ResultReadAloudButton,ResultSaveToNotesButton}.tsx "$work/components/"
cp src/renderer/components/StreamText/StreamFollow.tsx "$work/"
cd "$work"
for file in main.tsx ui.ts vite.config.mjs; do
  sed "s|REPO_ROOT|$root|g;s|REPLAY_ROOT|$work|g" "$file" > "$file.tmp"
  mv "$file.tmp" "$file"
done
echo "Replay directory $work"
node run.mjs before
node run.mjs after
