#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
version=$(cut -d: -f2 lean-toolchain)
lean --version | grep -F "version ${version#v},"
node --check docs/atlas.js
node check.cjs
git ls-files -z '*.lean' | while IFS= read -r -d '' file; do
  echo "Checking $file"
  if grep -nE '\b(sorry|admit|axiom|unsafe|native_decide)\b' "$file"; then
    echo "Review forbidden proof escape or assumption"
    exit 1
  fi
  lean -DwarningAsError=true "$file"
done
