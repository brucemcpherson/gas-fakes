#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
REPO_ROOT="$(cd .. && pwd)"
LSN_DIR="$REPO_ROOT/src/support/lsn"

node ./lsn-drive-analyzer.js --root "$REPO_ROOT" --lsn-dir "$LSN_DIR" --include-shared
node ./lsn-drive-render.js --root "$REPO_ROOT"