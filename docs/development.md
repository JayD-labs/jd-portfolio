# Entwicklung

## Start

Node-Version aus `.nvmrc` verwenden. `npm ci` installiert exakt die aufgelösten Abhängigkeiten. `npm run dev` erzeugt das Asset-Staging und startet Astro. `ASTRO_TELEMETRY_DISABLED=1` kann auch lokal gesetzt werden.

## Inhalte ergänzen

- Skills und Roadmap: `src/data/portfolio.ts`. Status ausschließlich nach belastbarem Nachweis aktualisieren.
- Projekte: neuer Eintrag mit eindeutigem Slug, Problem, Lösung, Stack, Architekturfolge, Herausforderungen, Lernfeldern und Quelle. Keine Links zu privaten Repositories ohne Freigabe.
- Zertifikate: Original-PDF in `assets/certificates/` und Eintrag in passender Gruppe; Tests an neue nachgewiesene Anzahl anpassen. PDF-Inhalt und Metadaten vor Veröffentlichung prüfen.
- Journal: Markdown-Datei unter `src/pages/journal/` mit Layout, title, description, date und draft=false. Unfertige oder vertrauliche Artikel außerhalb von `src/pages` speichern; draft=true entfernt nur den Indexeintrag und setzt noindex, verhindert aber nicht die Ausgabe der Route. Sitemap bei neuen Veröffentlichungen ergänzen.
- Design-Tokens in `src/styles/tokens.css`, Komponenten in `src/components/`.

## Testreihenfolge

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

Static Tests prüfen lokale Pfade und Fragmente, Original-PDF-Bytes, CSP, 404, Sitemap und fehlende private Endpunkte. Playwright testet 19 Routen auf Desktop und Mobile sowie Navigation, PDF-Abruf und acht WCAG-Scans je Gerätekonfiguration. Lighthouse prüft Home, Projects und Certificates. CI-Berichte sind die maßgebliche Evidenz; keine Bewertung aus unvollständigen Runs ableiten.

## Docker

`docker compose up --build` startet eine lokale Vorschau mit Healthcheck und Bindung an localhost. Nur für Entwicklung/Review, keine öffentliche Bereitstellung. `docker compose down` beendet die Vorschau. Container-Build und Healthcheck vor produktiver Nutzung separat verifizieren.
