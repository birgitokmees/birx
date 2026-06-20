#!/usr/bin/env bash
set -euo pipefail

export PATH="/Library/Developer/CommandLineTools/usr/bin:${PATH}"

cd "$(dirname "$0")/.."

gh auth setup-git

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  git init -b main
  git remote add origin git@github.com:birgitokmees/birx.git 2>/dev/null || git remote set-url origin git@github.com:birgitokmees/birx.git
fi

npm run build

git add -A
git status

if git diff --staged --quiet; then
  echo "No changes to commit."
else
  git commit -m "chore: deploy to Cloudflare Pages"
fi

git push -u origin main

echo ""
echo "GitHub Actions will deploy to: https://birx.pages.dev"
echo "Check status: gh run list --repo birgitokmees/birx"
