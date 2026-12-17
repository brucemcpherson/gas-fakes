#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
REPO_ROOT="$(cd .. && pwd)"
GRIST_DIR="$REPO_ROOT/src/support/grist"

node ./lsn-spreadsheet-grist-analyzer.js --root "$REPO_ROOT" --grist-dir "$GRIST_DIR" --include-shared
node ./lsn-spreadsheet-grist-render.js --root "$REPO_ROOT"