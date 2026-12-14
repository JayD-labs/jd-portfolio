# Migration und Freigabe · 14.12.2026

## Ausgangslage

Neues öffentliches Repo: JayD-labs/jd-portfolio. Altes Repo bleibt unverändert. JD meldet Pages mit GitHub Actions, Domain und Enforce HTTPS eingerichtet. Kein DNS-Eingriff erforderlich, solange die Konfiguration funktioniert. RPSLS Arena CI 48611717772 und Deploy 48611717879 erfolgreich. RestoreLab mangels belegtem freigabefähigem Stand nicht aufgenommen.

Letzte lesende DNS-Prüfung: A 185.199.108.153, AAAA 2606:50c0:8000::153, www CNAME jayd-labs.github.io. Hauptdomain, www, alte Worker-, Axiom- und PDF-Pfade HTTP 404; RPSLS- und Axiom-Subdomain HTTP 200. Keine direkte Einsicht in STRATO-Kontoeinstellungen. Keine Änderungen durchgeführt.

## URL-Plan

- Behalten: /, /index.html, /impressum/, /datenschutz/, /404.html, /manifest.webmanifest, /robots.txt. Hauptanker #hero, #about, #skills, #projects, #certificates, #main-content bleiben erhalten. #contact neu.
- Zusammengefasst: /about/, /skills/, /roadmap/, /projects/, /projects/axiom/, /projects/vaultwarden/, /projects/portfolio/, /projects/homelab/, /homelab/, /certificates/, /contact/, /journal/, /journal/architektur/. Bewusst keine separaten Redirect-Dateien; hilfreiche 404-Seite verweist auf aktuelle Inhalte.
- Entfernt aus neuem Portfolio: alte PDF-Sammlung, Medien, Kontakt-Skript, Vault-Zugangsseite, historische Axiom-Installer und Unterseiten, Portfolio-Prompt, alte Archivkomponenten, Sitemap. Siehe legacy-files.json. Keine Originaldateien gelöscht, keine private Serverdaten veröffentlicht. Axiom bleibt auf seiner eigenen Subdomain. Alte Pfade liefern 404. URL-Stilllegung vor Release bestätigen.

## PWA

Beide gelesenen Repository-Bäume enthielten keinen Service Worker; alte Standardpfade lieferten 404. Browserregistrierungen sind damit nicht ausgeschlossen. In einem zuvor genutzten Edge/Chromium-Profil und auf iPhone prüfen. Falls Altworker vorhanden, gezielt am ursprünglichen Pfad ablösen; nur zugehörige Caches entfernen. Der neue Worker nutzt jd-portfolio-html-* und eine explizite Allowlist. Keine historischen Axiom-Pfade, PDFs oder Fremdseiten im Cache.

## Release und Rollback

1. Öffentlicher Test-Push auf main durch JD freigegeben. Kein Produktiv-Deployment dadurch. CI und Vorschau abnehmen, iPhone/Edge-Installation manuell testen.
2. URL-Stilllegung, Rechtstexte, alternative ladungsfähige Anschrift (keine Wohnanschrift), Mailanbieter, Speicherfristen, alte Worker und Demo prüfen. Alte rechtliche Ausnahme gilt nicht automatisch für dieses Release.
3. Pages-Einstellungen, Domainverifizierung und STRATO-DNS-Ausgangszustand bestätigen. Offizielle GitHub-DNS-Referenz: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
4. A-Records 185.199.108.153 bis 185.199.111.153, AAAA 2606:50c0:8000::153 bis 2606:50c0:8003::153 und www CNAME jayd-labs.github.io gemäß aktuellen GitHub-Vorgaben prüfen; nur nötige Website-Records ändern. MX, SPF, DKIM, DMARC, Nameserver und andere Subdomains unverändert lassen.
5. Erst nach Freigabe und tatsächlicher Prüfung alle erforderlichen Flags in release-policy.json setzen, robots.txt zur Indexierung anpassen, Repository-Variable PORTFOLIO_RELEASE_APPROVED=true setzen und Deploy-Workflow manuell auf main starten. GitHub Pages Environment auf main beschränken, falls verfügbar mit Review. CI muss erfolgreich sein.
6. HTTPS, www-Weiterleitung, URLs, dokumentierte 404s, Offline und Installation prüfen. Bei Fehler letzten geprüften Release wiederherstellen und nur tatsächlich geänderte DNS-Einträge zurücksetzen. Das alte Repo ist privat; Wiederherstellung des alten Live-Standes ist nicht als funktionsfähig belegt. Kein Force-Push oder ungefragter Sichtbarkeitswechsel.

## Teststatus vor Push

Lokale statische Prüfungen der Clean Edition erfolgreich. Chromium-Navigation lokal durch Systemrichtlinie blockiert, Lighthouse-Download wegen DNS-Auflösung der npm-Registry nicht möglich. CI soll die vollständigen Tests ausführen. Echte iPhone- und Edge-Installation offen. Release-Flags bleiben false. Icons wurden für den API-Transfer auf vier Farben optimiert, bei gleichen Abmessungen.

## Initial release approval · 14.12.2026

JD explicitly approved the live deployment despite the disclosed address gap. No private address is published; legalReviewed stays false. The owner reported successful Pages DNS check and HTTPS configuration; independent ownership and browser checks remain outstanding. A one-time push-triggered release is restricted to the preceding commit 4cb53c71f346ac1311ef46ef7229eb001e10c127, with full CI required. Future deployments remain manual with the strict gate and repository variable. Indexing is enabled and checked by Lighthouse. DNS and the old repo remain untouched.

## Redesign · 14.12.2026

JD requested a complete redesign and deployment after green CI. One commit-bound release approval is recorded; legal review remains false and no address is published. JD Design System v1.1 with #0B6406, original portrait, truthful learning levels, featured RPSLS project, responsive layouts and no added runtime dependencies. CI now also checks tap targets and the revised learning sections. SW cache v4. Previous production release 5812175dee862fee206d3f721310a209b8bfd2f0 remains the rollback reference; revert via a new reviewed commit and re-run approved deployment, no force push. Before redesign the apex returned HTTP 200, www HTTP 404, RPSLS and Axiom subdomains HTTP 200. No DNS changes. www mapping still needs independent verification. Manual iPhone/Edge installation remains open.
