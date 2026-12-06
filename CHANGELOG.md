# Changelog

## [2.0.0] – Review (2026-12-06)

### Added
- Lokales Kontaktformular mit E-Mail-Entwurf, explizitem Mailprogramm-Hinweis und Tests; keine externe Formularverarbeitung.
- Engineering-Profil mit neun Hauptbereichen, sechs Case Studies, abstrahierten Architekturdiagrammen und rechtlichen Entwürfen.
- Typisierte Inhaltsdaten, zentrales Dark-Mode-Designsystem und Markdown-ADR.
- Statischer Build, Lint, Type Check, Link-/Asset-Tests, Playwright und axe, Lighthouse, Dependency- und Quellcodeprüfungen.
- Feature-Branch-Review, Pages-Delivery-Gate, Dependabot, lokale Docker-Vorschau und Entwicklungsdokumentation.

### Changed
- Berufliches Ziel von allgemeinem IT-Support auf DevOps Engineering ausgerichtet.
- Browserseitig geladene Layouts durch statisch generierte Komponenten ersetzt (V2).
- Private Dienstabfrage durch eine statische, abstrahierte Informationsseite ersetzt.
- Historische Axiom-Installer nicht als aktuelle Veröffentlichung beworben.

### Preserved
- Originalzertifikate, Bilder, Domain-Konfiguration und alte Axiom-Kompatibilitätspfade.
- Alte Website-Quelldateien und Ausgangscommit als Rückfalloption.

### Release
- Eigentümerfreigabe erteilt; Pages-Quelle laut Eigentümer auf GitHub Actions umgestellt. Rechtstexte technisch konkretisiert. Dokumentierte versionsbezogene Freigabe trotz offener rechtlicher Prüfung und fehlender ladungsfähiger Anschrift. Veröffentlichung nur nach erfolgreicher CI.

### Portfolio cleanup (2026-12-06)
- JD-LifeHub / AuthService and JD Backup System removed from the public project catalog, generated detail pages, navigation and project evidence at the owner's request. Backup is a learning goal, not a finished system. Original repositories and historical Git records remain unchanged.

### Repository cleanup (2026-12-06)
- Removed obsolete duplicate HTML/CSS/JS and old portfolio prompt from main (preserved in archive/history).
- Moved static resources to Astro's standard public/ directory without changing public URLs or original asset bytes; removed custom staging script.
- Updated documentation and checks; no design changes, dependency upgrades or branch deletions.
