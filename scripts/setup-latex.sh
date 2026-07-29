#!/usr/bin/env bash
# One-time setup for compiling main.tex locally (run in Terminal).

set -euo pipefail

TEXBIN="/Library/TeX/texbin"

echo "==> Installing BasicTeX (requires your Mac password)..."
if [[ -x "${TEXBIN}/pdflatex" ]]; then
  echo "BasicTeX already installed, skipping brew step."
else
  brew install --cask basictex
fi

echo "==> Refreshing PATH..."
eval "$(/usr/libexec/path_helper)"

echo "==> Updating TeX Live package manager..."
sudo tlmgr update --self

echo "==> Installing LaTeX packages used by main.tex..."
# fullpage.sty is in the preprint package (there is no package named fullpage)
if ! sudo tlmgr install \
  enumitem \
  fancyhdr \
  fontawesome5 \
  preprint \
  marvosym \
  titlesec \
  latexmk \
  collection-fontsrecommended; then
  echo
  echo "Warning: tlmgr reported an error. If only preprint failed,"
  echo "main.tex can still compile using the bundled fullpage.sty in this folder."
fi

echo
echo "Done. Verify with:"
echo "  pdflatex --version"
echo "  latexmk --version"
echo
echo "Then in Cursor, open main.tex and press Cmd+Option+B to build,"
echo "or save the file (auto-build is enabled in .vscode/settings.json)."
