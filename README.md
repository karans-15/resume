# Karan Shah — Resume (LaTeX)

Single-source LaTeX resume with versioned PDF exports and automated builds.

## Repository layout

```
.
├── main.tex                 # Current resume source (edit this)
├── fullpage.sty             # Local fallback for BasicTeX
├── Makefile                 # Build, export, and setup targets
├── scripts/setup-latex.sh   # One-time macOS LaTeX toolchain setup
├── exports/                 # Dated PDF snapshots (audit trail)
│   └── karan-shah-resume-YYYY-MM-DD.pdf
├── build/                   # Generated PDF and aux files (gitignored)
└── private/                 # Local-only files (gitignored)
```

## Naming conventions

| Artifact | Convention | Example |
|----------|------------|---------|
| Source file | `main.tex` | Always the live draft |
| Build output | `build/main.pdf` | Ephemeral compile output |
| Exported PDF | `exports/karan-shah-resume-YYYY-MM-DD.pdf` | Flat file with ISO date |
| Git tag (optional) | `export/YYYY-MM-DD` | Tag when archiving a snapshot |
| Commit messages | Imperative, scoped | `Update Atlassian experience for Jul 2026` |

## Workflow

### First-time setup (macOS)

```bash
make setup    # Installs BasicTeX + required packages (requires sudo)
make pdf      # Verify build succeeds
```

In Cursor, install the **LaTeX Workshop** extension. Workspace settings in `.vscode/settings.json` enable auto-build on save.

### Edit and build

```bash
make pdf
open build/main.pdf
```

Or in Cursor: save `main.tex` (auto-build) or `Cmd+Option+B`.

### Archive a new version

When you are happy with a resume version:

```bash
make export DATE=2026-07-30
git add main.tex exports/karan-shah-resume-2026-07-30.pdf
git commit -m "Export resume snapshot for 2026-07-30"
git tag export/2026-07-30
```

Use `YYYY-MM-01` when the exact day is unknown. For job applications, copy from `exports/` or rename locally as needed.

## Private files

Do **not** commit performance reviews, offer letters, or other sensitive documents. Place them in `private/` (gitignored).

## CI

GitHub Actions builds `main.tex` on every push to `main` and uploads the PDF as a workflow artifact.
