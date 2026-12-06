# Architektur – ADR-001

## Kontext

Ausgangscommit: `daf76d00a4087f314bab58c4c2c766f50a45faf5`. Alte statische Website mit clientseitigen fetch-Komponenten, CSS-Tokens und JavaScript. GitHub Pages und CNAME bleiben erhalten.

## Entscheidung

Astro 7, TypeScript (strict), natives CSS, Markdown. Astro 6 wurde im ersten Build erfolgreich ausprobiert, aber wegen gemeldeter kritischer Advisories im Audit verworfen; Node.js wurde auf 24 aktualisiert. Der endgültige Lockfile und die CI-Prüfläufe sind maßgeblich.

Alternative: reines HTML erfordert manuelle Synchronisation vieler Seiten; eigener Generator würde Sonderlogik statt Standardtooling schaffen. React/SSR sind für rein informative Inhalte nicht nötig. Tailwind ist möglich, aber die individuelle visuelle Sprache lässt sich mit zentralen CSS-Tokens und überschaubaren Komponenten direkter pflegen. MDX würde eine weitere Abhängigkeit ohne konkreten Bedarf hinzufügen; Markdown genügt für Dokumentation.

## Informationsarchitektur

Home, About, Skills, Projects (vier dynamisch aus Daten generierte Detailseiten), Homelab, Roadmap, Certificates, Journal, Contact; zusätzlich Legal, Vault-Info und 404. Inhalte sind von Layout getrennt.

```mermaid
flowchart TD
  A[Typed portfolio data] --> B[Astro pages and components]
  M[Markdown journal] --> B
  P[Static public directory] --> D[Static dist]
  B --> D[Static dist]
  D --> E[Checks and preview artifact]
  E --> F[Approved GitHub Pages deployment]
```

## Design

Anthrazit, dunkles Waldgrün, entsättigter heller Grün-Akzent. Systemschriften, Monospace-Metadaten, dezentes Raster im Hero. Keine Fremdschriftanfragen. Mobile-first Grid, klare Fokuszustände, reduzierte Bewegung, semantische Landmarken, CSS View Transitions als progressive Verbesserung.

## Grenzen

Die öffentliche Website ist kein Homelab-Monitoring und enthält keine privaten Endpunkte. Status und Skill-Stufen beschreiben dokumentierte Erkenntnisse. Keine CDN-Skripte, keine Cookies durch neuen Frontend-Code. Statische Hosting- und historische Inhalte müssen separat rechtlich und sicherheitstechnisch geprüft werden.

Referenz: [Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/), [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Kontakt (2026-12-06)

Das Formular erzeugt per lokalem JavaScript einen mailto-Entwurf; der Besucher sendet selbst im eigenen Mailprogramm. Kein POST, keine Formular-API, keine Speicherung und kein neuer Auftragsverarbeiter. Die CSP erlaubt ausschließlich auf /contact/ lokale Skripte und blockiert weiterhin Formular- und Netzwerkübermittlung. Direkter E-Mail-Link als Fallback. Ein echter Versand im Browser benötigt einen separaten Dienst und eine Datenschutzprüfung. Die Wohnanschrift wird auf ausdrücklichen Wunsch nicht veröffentlicht. Der rechtliche Release-Gate bleibt offen bis eine zulässige alternative Anschrift und die Rechtstexte geprüft sind.

## Repository-Bereinigung

Astro verwendet den Standardordner `public/` direkt. Die frühere Asset-Staging-Logik entfällt. Alte doppelte HTML/CSS/JS-Dateien und der überholte Portfolio-Prompt bleiben im Archivbranch und in der Git-Historie, nicht im aktuellen Quellbaum. Die öffentlichen Medien- und historischen Axiom-Downloadpfade bleiben unverändert. Das lokale Kontakt-Skript liegt unter `public/assets/contact-mail.mjs` und wird weiterhin gelintet und getestet.
