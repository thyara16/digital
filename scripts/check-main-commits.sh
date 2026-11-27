#!/usr/bin/env bash
# Memeriksa bahwa setiap commit dalam rentang berjudul v1.<angka>.
# Contoh: bash scripts/check-main-commits.sh origin/main
set -euo pipefail
commits=$(git rev-list "$@")
bad=0
for c in $commits; do
  subject=$(git log -1 --format=%s "$c")
  if ! [[ $subject =~ ^v1\.[0-9]+$ ]]; then
    echo "DITOLAK: commit ${c:0:7} berjudul \"$subject\" (harus v1.x, misalnya v1.2)" >&2
    bad=1
  fi
done
exit $bad
