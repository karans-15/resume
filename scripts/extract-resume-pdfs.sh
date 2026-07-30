#!/usr/bin/env bash
# Dev-only: extract text from exports/*.pdf into web/content-drafts/ for manual curation.
# Never commit content-drafts/ or paste raw output onto the site.

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/web/content-drafts"
mkdir -p "$OUT"

if ! command -v pdftotext >/dev/null 2>&1; then
  echo "pdftotext not found. Install poppler (brew install poppler)." >&2
  exit 1
fi

for pdf in "$ROOT"/exports/karan-shah-resume-*.pdf; do
  base=$(basename "$pdf" .pdf)
  pdftotext "$pdf" "$OUT/${base}.txt"
  echo "Wrote $OUT/${base}.txt"
done

echo "Done. Curate manually into web/src/data/*.ts"
