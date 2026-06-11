#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  git init -b main
  git remote add origin git@github.com:marttiku/birx.git 2>/dev/null || git remote set-url origin git@github.com:marttiku/birx.git
fi

npm run build:pages

git add -A
git status

if git diff --staged --quiet; then
  echo "No changes to commit."
else
  git commit -m "chore: deploy to GitHub Pages"
fi

git push -u origin main

echo ""
echo "GitHub Actions will deploy to: https://marttiku.github.io/birx/"
echo "Check status: gh run list --repo marttiku/birx"
