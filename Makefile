# Resume build automation
# Usage:
#   make pdf              Build PDF to build/main.pdf
#   make export DATE=2026-07   Snapshot PDF to exports/2026-07/
#   make clean            Remove LaTeX auxiliary files
#   make setup            Install local LaTeX toolchain (macOS)

TEX      := main
OUTDIR   := build
LATEXMK  := latexmk
PDF      := $(OUTDIR)/$(TEX).pdf
DATE     ?=

.PHONY: pdf clean distclean export setup

pdf: $(PDF)

$(PDF): $(TEX).tex fullpage.sty
	@mkdir -p $(OUTDIR)
	$(LATEXMK) -synctex=1 -interaction=nonstopmode -file-line-error -pdf -outdir=$(OUTDIR) $(TEX).tex

clean:
	$(LATEXMK) -c -outdir=$(OUTDIR) $(TEX).tex

distclean:
	rm -rf $(OUTDIR)

export: pdf
ifndef DATE
	$(error DATE is required. Example: make export DATE=2026-07)
endif
	@mkdir -p exports/$(DATE)
	cp $(PDF) exports/$(DATE)/karan-shah-resume.pdf
	@echo "Exported: exports/$(DATE)/karan-shah-resume.pdf"

setup:
	./scripts/setup-latex.sh
