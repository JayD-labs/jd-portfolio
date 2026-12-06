# Architektur – ADR-001

## Kontext

Ausgangscommit: `daf76d00a4087f314bab58c4c2c766f50a45faf5`. Alte statische Website mit clientseitigen fetch-Komponenten, CSS-Tokens und JavaScript. GitHub Pages und CNAME bleiben erhalten.

## Entscheidung

Astro 7, TypeScript (strict), natives CSS, Markdown. Astro 6 wurde im ersten Build erfolgreich ausprobiert, aber wegen gemeldeter kritischer Advisories im Audit verworfen; Node.js wurde auf 24 aktualisiert. Der endgültige Lockfile und die CI-Prüfläufe sind maßgeblich.

Alternative: reines HTML erfordert manuelle Synchronisation vieler Seiten; eigener Generator würde Sonderlogik statt Standardtooling schaffen. React/SSR sind für rein informative Inhalte nicht nötig. Tailwind ist möglich, aber die individuelle visuelle Sprache lässt sich mit zentralen CSS-Tokens und überschaubaren Komponenten direkter pflegen. MDX würde eine weitere Abhängigkeit ohne konkreten Bedarf hinzufügen; Markdown genügt für Dokumentation.

## Informationsarchitektur

Home, About, Skills, Projects (sechs dynamisch aus Daten generierte Detailseiten), Homelab, Roadmap, Certificates, Journal, Contact; zusätzlich Legal, Vault-Info und 404. Inhalte sind von Layout getrennt.

```mermaid
flowchart TD
  A[Typed portfolio data] --> B[Astro pages and components]
  M[Markdown journal] --> B
  P[Original public assets] --> C[Asset staging]
  B --> D[Static dist]
  C --> D
  D --> E[Checks and preview artifact]
  E --> F[Approved GitHub Pages deployment]
```

## Design

Anthrazit, dunkles Waldgrün, entsättigter heller Grün-Akzent. Systemschriften, Monospace-Metadaten, dezentes Raster im Hero. Keine Fremdschriftanfragen. Mobile-first Grid, klare Fokuszustände, reduzierte Bewegung, semantische Landmarken, CSS View Transitions als progressive Verbesserung.

## Grenzen

Die öffentliche Website ist kein Homelab-Monitoring und enthält keine privaten Endpunkte. Status und Skill-Stufen beschreiben dokumentierte Erkenntnisse. Keine CDN-Skripte, keine Cookies durch neuen Frontend-Code. Statische Hosting- und historische Inhalte müssen separat rechtlich und sicherheitstechnisch geprüft werden.

Referenz: [Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/), [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
