#!/bin/sh
set -eu
ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
PHASE="${1:-manual}"
case "$PHASE" in pre|post|manual) ;; *) echo "Usage: npm run backup:release -- [pre|post|manual]" >&2; exit 2 ;; esac
cd "$ROOT"
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "A Git working tree is required." >&2; exit 1; }
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
DEST="$ROOT/backups/releases/$PHASE-$STAMP"
mkdir -p "$DEST/data"
chmod 700 "$ROOT/backups" "$ROOT/backups/releases" "$DEST"
git rev-parse HEAD > "$DEST/HEAD.txt"
git status --short --branch > "$DEST/git-status.txt"
git diff HEAD > "$DEST/uncommitted-changes.patch"
git ls-files --others --exclude-standard > "$DEST/untracked-files.txt"
git bundle create "$DEST/repository-history.bundle" --all
tar -czf "$DEST/source-working-tree.tar.gz" \
  --exclude='./.git' --exclude='./node_modules' --exclude='./backups' \
  --exclude='./data' --exclude='./public/assets' --exclude='./.env' \
  --exclude='./.env.*' .
DATA_SOURCE="${DATA_DIR:-$ROOT/data}"
if [ -d "$DATA_SOURCE" ]; then
  for FILE in "$DATA_SOURCE"/*.json; do
    [ -f "$FILE" ] || continue
    cp "$FILE" "$DEST/data/"
  done
fi
chmod -R go-rwx "$DEST"
find "$DEST" -type f ! -name SHA256SUMS -exec shasum -a 256 {} \; > "$DEST/SHA256SUMS"
chmod -R go-rwx "$DEST"
printf 'Release backup created: %s\n' "$DEST"
printf 'Phase: %s | Commit: %s\n' "$PHASE" "$(git rev-parse --short HEAD)"
printf 'Includes source archive, Git history, worktree status/diff and local JSON data snapshot.\n'
printf 'Remote-host data is not included; see RELEASE-BACKUP-PROCEDURE.md.\n'
