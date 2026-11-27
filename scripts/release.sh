#!/usr/bin/env bash
# Rilis isi branch dev ke main sebagai SATU commit berjudul v1.x.
# Pakai: npm run release -- v1.2
set -euo pipefail
version="${1:-}"
note="${2:-}"
fail() { echo "GAGAL: $1" >&2; exit 1; }

[[ $version =~ ^v1\.[0-9]+$ ]] || fail "versi harus berformat v1.x, misalnya v1.2"
[ -z "$(git status --porcelain)" ] || fail "masih ada perubahan yang belum di-commit"
[ "$(git symbolic-ref --quiet --short HEAD)" != "main" ] || fail "pindah dulu ke dev: git switch dev"
git rev-parse --verify --quiet "refs/tags/$version" >/dev/null && fail "tag $version sudah ada"

old=$(git rev-parse --verify refs/heads/main)
tree=$(git rev-parse 'refs/heads/dev^{tree}')
main_tree=$(git rev-parse "$old^{tree}")
[ "$tree" != "$main_tree" ] || fail "tidak ada perubahan baru di dev"
# Cegah perubahan yang hanya ada di main (misalnya hotfix) ikut tertimpa.
dev_trees=$(git log --format=%T refs/heads/dev)
grep -qx "$main_tree" <<<"$dev_trees" || fail "main berisi perubahan yang tidak ada di dev; samakan dulu"

message=(-m "$version")
[ -z "$note" ] || message+=(-m "$note")
new=$(git commit-tree "$tree" -p "$old" "${message[@]}")
git update-ref refs/heads/main "$new" "$old"
git tag "$version" "$new"
echo "main sekarang di $version. Kirim dengan: git push origin main $version"
