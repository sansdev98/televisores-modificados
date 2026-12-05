# TV modifications

A device-oriented repository documenting modifications, sources, tests, and observed release history for:

- [LG 55QNED85ASG](LG-55QNED85ASG/README.md) — webOS, Homebrew, CleanYourTV, and Xuper.
- [Samsung UN49RU7300KXZL](Samsung-UN49RU7300KXZL/README.md) — Tizen and Xuper.

Each device has its own `README.md`, `CHANGELOG.md`, `src/`, `tests/`, and `releases/` where applicable. Historical device state and private material remain in the ignored `local/ESTADO-TV.md` and `local/` directories and are not present in a public clone. Read the relevant local state before operating a TV. Each source file retains its upstream license and provenance.

To add a TV, create its own device folder and README; `.gitignore` denies other files by default until they are reviewed and explicitly allowed. Never commit keys, certificates, signed packages, sessions, or private logs. Historic package hashes in release inventories identify existing packages; they do not imply that a reproducible or redistributable binary exists.

The [architecture diagram](docs/architecture.html) is a standalone interactive HTML file; download it and open it locally to explore it (GitHub displays HTML as source). Its editable [Archify specification](docs/architecture.json) records the source revision. The [architecture review](docs/architecture-review.md) inventories the latest static complexity signals, and the [baseline findings](docs/architecture-findings.md) preserve the original analysis.
