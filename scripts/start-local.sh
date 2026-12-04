#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if [ -f .env.local ]; then
  set -a
  . ./.env.local
  set +a
fi
: "${ADMIN_TOKEN:?Set ADMIN_TOKEN in .env.local}"
export DATA_DIR="${DATA_DIR:-$(pwd)/data}"
npm start