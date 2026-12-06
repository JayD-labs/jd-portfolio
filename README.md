# JD Portfolio – DevOps Engineering

Persönliches Engineering-Portfolio von Justin-Daniel Schuldt. Es dokumentiert den IT-Quereinstieg, eigene Praxisprojekte, Nachweise und die DevOps-Lernroadmap.

[Produktive Website](https://jd-schuldt.de/) · [GitHub Actions – tatsächliche Prüfläufe](https://github.com/JayD-labs/jd-portfolio/actions) · [Microsoft Learn](https://learn.microsoft.com/de-de/users/justindanielschuldt-7930/achievements)

> **V2.0 Review:** Diese Version ist für einen separaten Feature-Branch vorgesehen. Die bestehende Produktion bleibt bis zur Eigentümerfreigabe unverändert. Kein Live-Status wird simuliert. Entwicklung und Redesign erfolgen KI-unterstützt; die persönliche Einarbeitung und Nachvollziehbarkeit der Implementierung bleiben Teil des Lernwegs.

![Engineering CI – Feature-Branch](https://github.com/JayD-labs/jd-portfolio/actions/workflows/ci.yml/badge.svg?branch=feat%2Fdevops-portfolio-v2)

## Stack

Astro (statisch), TypeScript, eigenes CSS, Markdown, npm-Lockfile, ESLint, Playwright, axe-core, Lighthouse und GitHub Actions. Node.js-Version siehe `.nvmrc`. Kein öffentliches Backend, kein eigenes Analytics oder Kontaktformular.

## Lokal starten

```bash
nvm use
npm ci
npm run dev
```

Die lokale Entwicklung läuft standardmäßig auf Port 4321. Für einen produktionsähnlichen Build:

```bash
npm run build
npm run preview
```

## Qualitätssicherung

```bash
npm run lint
npm run check
npm test
npm run security
node scripts/security-check.mjs
npx playwright install chromium
npm run test:browser
npm run lighthouse
```

Vor `npm test` und Browsertests muss `npm run build` ausgeführt werden. Auf Linux können Chromium-Systembibliotheken erforderlich sein. CI installiert sie. Lighthouse prüft drei Routen gegen 90/100 je Kategorie; automatisierte Accessibility-Tests ersetzen keine manuelle Prüfung.

Docker für lokale Vorschau: `docker compose up --build` (nur localhost). Node-Image und Workflow-Aktionen werden versioniert gepflegt; Docker-Build ist zusätzlich separat zu verifizieren.

## Aufbau

| Pfad | Zweck |
| --- | --- |
| `src/pages/` | Statische Routen, Case Studies, Markdown-Journal |
| `src/layouts/`, `src/components/` | Wiederverwendbare Layouts und Bausteine |
| `src/data/portfolio.ts` | Projekt-, Skill-, Roadmap- und Zertifikatsdaten |
| `src/styles/` | Zentrale Design-Tokens und CSS |
| `assets/`, `axiom/` | Bestehende Medien, Nachweise und historische Kompatibilitätspfade |
| `scripts/`, `tests/` | Build-Staging, Sicherheits- und Qualitätsprüfungen |
| `dist/` | Generiertes, auslieferbares Artefakt (nicht committen) |
| `.github/` | CI/CD, Dependabot und Vorlagen |
| `docs/` | Architektur, Entwicklung, Deployment, Roadmap |

Die alten HTML/CSS/JS-Quelldateien bleiben für die Übergangsphase im Repository. Astro baut die neue Oberfläche aus `src/` und kopiert nur die ausgewählten öffentlichen Ressourcen. Der alte Vault-Live-Check wird nicht in das neue Artefakt übernommen. Historische Axiom-Installer bleiben an ihren vorhandenen Pfaden unverändert, werden aber nicht als aktuelle öffentliche Freigabe dargestellt.

## Veröffentlichung

Der Workflow prüft Feature-Branches und Pull Requests. Nur ein erfolgreicher Main-Lauf darf ein Pages-Artefakt deployen, wenn die expliziten Flags in `release-policy.json` nach Prüfung und Eigentümerfreigabe gesetzt wurden. Die GitHub-Pages-Quelle muss nach Freigabe auf **GitHub Actions** eingestellt werden. Siehe [Deployment](docs/deployment.md).

## Dokumentation

[Architektur](docs/architecture.md) · [Entwicklung](docs/development.md) · [Deployment und Rollback](docs/deployment.md) · [Roadmap](docs/roadmap.md) · [Audit und Quellen](docs/repository-audit.md) · [Mitwirken](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

## Inhalte & Verantwortung

Keine erfundene Berufserfahrung, kein simuliertes Monitoring und keine privaten Infrastrukturadressen in neuen Seiten. Die PDF-Nachweise und Bilder sind personenbezogene Originalressourcen; ihre Bereitstellung dient der persönlichen Präsentation. Bestehende Nachweise und Referenzen werden nicht in neue Qualifikationen umgedeutet. Impressum und Datenschutz sind bis zur rechtlichen Prüfung ausdrücklich Entwürfe. Keine allgemeine Lizenz für personenbezogene Medien angenommen.
