# Resume build automation
# Usage:
#   make pdf                        Build PDF to build/main.pdf
#   make export DATE=2026-07-30     Snapshot PDF to exports/
#   make clean                      Remove LaTeX auxiliary files
#   make setup                      Install local LaTeX toolchain (macOS)

TEX          := main
OUTDIR       := build
LATEXMK      := latexmk
PDF          := $(OUTDIR)/$(TEX).pdf
DATE         ?=
RESUME_NAME  := karan-shah-resume
EXPORT_PDF   := exports/$(RESUME_NAME)-$(DATE).pdf

.PHONY: pdf clean distclean export setup web-resume web-dev web-build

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
	$(error DATE is required. Example: make export DATE=2026-07-30)
endif
	@mkdir -p exports
	cp $(PDF) $(EXPORT_PDF)
	@echo "Exported: $(EXPORT_PDF)"

setup:
	./scripts/setup-latex.sh

# Profile site (web/)
web-resume:
ifndef DATE
	$(error DATE is required. Example: make web-resume DATE=2026-07-30)
endif
	cp exports/$(RESUME_NAME)-$(DATE).pdf web/public/resume.pdf
	@echo "Updated: web/public/resume.pdf"

web-dev:
	cd web && npm run dev

web-build:
	cd web && npm run build
