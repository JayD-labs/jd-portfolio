# JD Engineering · Portfolio

[![Portfolio checks](https://github.com/JayD-labs/jd-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/JayD-labs/jd-portfolio/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/JayD-labs/jd-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/JayD-labs/jd-portfolio/actions/workflows/deploy.yml)

**Mein Weg in die IT – mit eigenen Projekten, praktischer Erfahrung und dem Ziel DevOps Engineering.**

Ich bin Justin-Daniel Schuldt und beschäftige mich mit Linux, Container-Technologien, Automatisierung und Webentwicklung. Dieses Portfolio dokumentiert meine Projekte, meinen Lernstand und meine nächsten Schritte. Dabei ist mir wichtig, technische Zusammenhänge zu verstehen und auch KI-unterstützten Code selbst nachvollziehen zu können.

**[Portfolio besuchen →](https://jd-schuldt.de)**

## Projekte

| Projekt | Schwerpunkt | Links |
| --- | --- | --- |
| RPSLS Battle Arena | Browsergame, Spiellogik und lokale Spielstände | [Live-Demo](https://rpsls.jd-schuldt.de/) · [Code](https://github.com/JayD-labs/rpsls-battle-arena) |
| Vaultwarden | Self-Hosting, Docker und privater VPN-Zugang | [Projekt](https://github.com/JayD-labs/vaultwarden) |
| Axiom | KI-Integrationen und Automatisierung | [Website](https://axiom.jd-schuldt.de/) · [Code](https://github.com/JayD-labs/axiom-web) |
| JD Portfolio | Statische Webentwicklung, PWA und automatisierte Qualitätssicherung | [CI-Nachweise](https://github.com/JayD-labs/jd-portfolio/actions) |

## Mein Lernstand

| Praxis | Grundlagen | Lernziele |
| --- | --- | --- |
| Linux, Git, Docker Compose, VPN, Self-Hosting | Python, Bash, HTML, CSS | SQLite, CI/CD, Infrastructure as Code, Monitoring, Cloud und Kubernetes |

Meine abgeschlossenen Lerninhalte sind auf [Microsoft Learn](https://learn.microsoft.com/de-de/users/justindanielschuldt-7930/achievements) dokumentiert.

## Über dieses Repository

Das Portfolio ist bewusst einfach aufgebaut: HTML, CSS und Vanilla JavaScript, ohne Framework, Backend oder Build-Schritt. Das eigene JD Design System v1.1 verwendet die Markenfarbe `#0B6406` mit einem kontrastorientierten Hell- und Dunkelmodus.

- Responsive Oberfläche für Smartphone, Tablet und Desktop
- Tastaturbedienung und semantisches HTML
- Installierbare Web-App (PWA) mit Offline-Unterstützung
- Keine Tracking- oder Analysedienste
- Automatisierte Tests und Veröffentlichung über GitHub Actions und GitHub Pages

## Projektstruktur

```text
site/
├── index.html              # Portfolio-Inhalte
├── jd-design-tokens.css    # Farben und Themes
├── style.css               # Layout und Komponenten
├── script.js               # Theme-Wechsel und PWA
├── sw.js                   # Offline-Cache
├── manifest.webmanifest    # Web-App-Konfiguration
├── assets/                 # Porträt und App-Icons
├── impressum/
├── datenschutz/
└── 404.html
tests/                      # Automatisierte Qualitätsprüfungen
scripts/                    # Release-Prüfung
.github/workflows/          # CI und Pages-Deployment
docs/                       # Technische Dokumentation
```

## Lokal starten

Voraussetzung: Python 3. Im geklonten Repository:

```bash
python -m http.server 8080 --bind 127.0.0.1 --directory site
```

Unter Windows kann alternativ `py` verwendet werden. Anschließend [localhost:8080](http://localhost:8080/) öffnen.

## Qualitätssicherung

Die CI prüft HTML-Struktur, interne Links, JavaScript-Syntax, Dateigrößen, Chromium bei neun Bildschirmbreiten (320–1920 px), Hell- und Dunkelmodus, Tastaturbedienung sowie PWA-Offline- und Update-Verhalten.

Lighthouse prüft Mobil- und Desktop-Performance (mindestens 90), Accessibility (95), Best Practices (90) und SEO (90). Die Berichte und Screenshots stehen als Actions-Artefakte bereit.

Für lokale Tests werden Python, Node.js, npm und Playwright benötigt:

```bash
python tests/check.py
python -m pip install playwright==1.51.0
python -m playwright install chromium
python tests/browser.py
python tests/lighthouse.py
```

Produktiv-Deployments erfolgen erst nach ausdrücklicher Freigabe und erfolgreicher CI im Deployment-Workflow. Weitere technische Hinweise: [Migration und Release](docs/migration.md).

## Kontakt

- Website: [jd-schuldt.de](https://jd-schuldt.de)
- GitHub: [JayD-labs](https://github.com/JayD-labs)
- LinkedIn: [Justin-Daniel Schuldt](https://www.linkedin.com/in/justin-daniel-schuldt-23577b3b0/)
- E-Mail: [kontakt@jd-schuldt.de](mailto:kontakt@jd-schuldt.de)

---

*Verstehen. Umsetzen. Weiterlernen.*
