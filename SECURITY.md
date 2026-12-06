# Security Policy

Sicherheitsprobleme bitte nicht mit sensiblen Details öffentlich als Issue melden. Kontakt: Kontakt@jd-schuldt.de. Keine Passwörter, privaten Daten, Tokens oder interne Netzpläne übermitteln.

## Modell
- V2 erzeugt statisches HTML und lokale Styles; keine öffentlich bereitgestellte API oder Zugangsdaten.
- Restriktive CSP-Meta-Policy auf neuen Seiten; nur ein lokales Kontakt-Skript auf der Kontaktseite, keine Tracking-Integrationen oder eingebetteten Drittanbieter in der neuen Oberfläche.
- Minimale Workflow-Berechtigungen; GitHub Actions sind auf überprüfte Commit-SHAs gepinnt.
- Lockfile, npm audit und Dependabot; Source-Pattern-Tests für typische Secrets und private Netzwerkdaten.
- Keine automatische Anfrage an den privaten Passwortmanager aus dem öffentlichen Frontend.

## Grenzen
Die Pattern-Tests sind kein vollständiger Secret Scanner. Ein Dependency-Audit findet nur bekannte Advisories. CSP per Meta kann bestimmte Header-Direktiven (etwa frame-ancestors) nicht ersetzen; GitHub Pages bietet keine frei konfigurierbaren Response-Header. Der historische Axiom-Installerbestand ist gesondert zu prüfen, wird unverändert archiviert und nicht als aktuelle Freigabe empfohlen. Vor Produktivfreigabe PDF-/Bild-Metadaten und Altinhalte auf ungewollte private Angaben prüfen.
