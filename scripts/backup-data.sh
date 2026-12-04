#!/bin/sh
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="${DATA_DIR:-$ROOT/data}"
STAMP="$(date +%Y%m%d-%H%M%S)"
DEST="$ROOT/backups/$STAMP"
mkdir -p "$DEST"
for f in quotes.json stats.json bookings.json inventory.json notification-settings.json; do
  if [ -f "$SOURCE/$f" ]; then cp "$SOURCE/$f" "$DEST/$f"; fi
done
chmod -R go-rwx "$DEST"
echo "Backup saved to $DEST (source: $SOURCE)"