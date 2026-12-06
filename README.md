# JD Portfolio – DevOps Engineering

Persönliches Engineering-Portfolio von Justin-Daniel Schuldt: IT-Quereinstieg, Praxisprojekte, Nachweise und DevOps-Lernroadmap.

[Website](https://jd-schuldt.de/) · [CI/CD](https://github.com/JayD-labs/jd-portfolio/actions) · [Microsoft Learn](https://learn.microsoft.com/de-de/users/justindanielschuldt-7930/achievements)

![Engineering CI](https://github.com/JayD-labs/jd-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)

## Stack

Astro, TypeScript, CSS, Markdown, GitHub Actions und GitHub Pages. Statisches Hosting ohne eigenes Backend. Kontaktformular bereitet lokal eine E-Mail vor. Entwicklung KI-unterstützt; persönliche Einarbeitung bleibt Teil des Lernwegs.

## Lokal starten

```bash
nvm use
npm ci
npm run dev
```

Entwicklung: http://localhost:4321. Produktionsbuild: `npm run build && npm run preview`.

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `src/` | Seiten, Layouts, Komponenten, Inhaltsdaten, CSS |
| `public/` | Zertifikate, Bilder, Icons, Domain, Kontakt-Skript und historische Axiom-URLs |
| `scripts/` | Sicherheits-, Lighthouse- und Release-Prüfungen |
| `tests/` | Statische Tests und Browser-/Accessibility-Tests |
| `docs/` | Architektur, Entwicklung, Deployment, Audit und Roadmap |
| `.github/` | CI/CD, Dependabot und Vorlagen |
| `dist/` | Generierter Build (nicht committen) |

Die alte Website bleibt in [archive/pre-devops-v2-20261206](https://github.com/JayD-labs/jd-portfolio/tree/archive/pre-devops-v2-20261206) verfügbar. Ihre doppelten HTML/CSS/JS-Dateien sind aus main entfernt. Astro übernimmt öffentliche Ressourcen direkt aus `public/`, ohne separates Asset-Staging. Bestehende URLs für Medien, Nachweise und historische Axiom-Dateien bleiben gleich.

## Prüfungen

```bash
npm run lint
npm run check
npm run build
npm test
npm run security
node scripts/security-check.mjs
npx playwright install chromium
npm run test:browser
npm run lighthouse
```

CI installiert die nötigen Browser-Systembibliotheken und blockiert ein Deployment bei fehlgeschlagenen Prüfungen. Docker-Vorschau: `docker compose up --build` (localhost; Container-Build separat zu prüfen).

## Deployment

GitHub Pages nutzt GitHub Actions. Nur erfolgreiche Main-Läufe mit dokumentierter Eigentümerfreigabe dürfen veröffentlichen. Die versionsbezogene Ausnahme bei offener rechtlicher Prüfung ist in `release-policy.json` dokumentiert und keine Bestätigung der Rechtskonformität. Die private Wohnanschrift wird nicht veröffentlicht.

## Dokumentation

[Architektur](docs/architecture.md) · [Entwicklung](docs/development.md) · [Deployment und Rollback](docs/deployment.md) · [Roadmap](docs/roadmap.md) · [Audit](docs/repository-audit.md) · [Mitwirken](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

Keine simulierten Betriebsdaten, keine privaten Infrastrukturadressen und keine erfundenen Qualifikationen. Historische Axiom-Installer und Originalmedien sind nicht umfassend sicherheits- bzw. datenschutzgeprüft.
