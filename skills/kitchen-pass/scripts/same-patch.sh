#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 2 || $# -gt 3 ]]; then
  echo "usage: same-patch.sh <verdict SHA> <head SHA> [base ref, default origin/main]" >&2
  exit 2
fi

old=$(git rev-parse --verify "$1^{commit}")
new=$(git rev-parse --verify "$2^{commit}")
base=$(git rev-parse --verify "${3:-origin/main}^{commit}")

fail() {
  echo "New tasting needed: $*" >&2
  exit 1
}

patch_id() {
  git diff-tree -p "$(git merge-base "$base" "$1")" "$1" | git patch-id --stable | cut -d' ' -f1
}

old_id=$(patch_id "$old")
new_id=$(patch_id "$new")
[[ -n "$old_id" ]] || fail "$old has no changes against the base"
[[ "$old_id" == "$new_id" ]] || fail "the patch changed from $old to $new"

clean=$(git merge-tree --write-tree "$old" "$(git merge-base "$base" "$new")") ||
  fail "syncing $old with the base conflicts, so the conflict was resolved by hand"
[[ "$clean" == "$(git rev-parse "$new^{tree}")" ]] ||
  fail "$new holds changes that a clean sync of $old does not"

echo "Same patch: $old -> $new (patch-id $new_id)"
