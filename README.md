# JD Portfolio – Clean HTML

Persönliches DevOps-Lernportfolio. Eine Startseite, zwei Rechtstexte und eine 404-Seite. Kein Framework, kein npm-Build, kein Backend. Das alte Repo bleibt ein separates Archiv.

## Dateien ändern

- `site/index.html`: Texte, Links, Projektkarten, Skills und Nachweise.
- `site/jd-design-tokens.css`: JD Design System v1.1, zentrale Farben und Theme-Werte.
- `site/style.css`: Layout und responsive Regeln.
- `site/assets/images/profile-BnW.jpg`: Schwarz-Weiß-Porträt.
- `site/script.js`: optionaler Hell/Dunkel-Schalter und PWA-Registrierung.
- `site/sw.js`: Offline-Cache; bei Änderung an Offline-Dateien Versionsnummer erhöhen.
- `site/manifest.webmanifest`, `site/assets/icons/`: Web-App-Name und Icons.
- `site/impressum/index.html`, `site/datenschutz/index.html`: Rechtstexte (Entwurf, Prüfung offen).
- `docs/migration.md`: URL-Plan, DNS, Freigabe und Rollback.

## Lokal öffnen (Windows)

In PowerShell im Projektordner:

```powershell
py -m http.server 8080 --bind 127.0.0.1 --directory site
```

Im Browser http://localhost:8080/ öffnen. Stoppen mit Strg+C. Python dient nur zur lokalen Vorschau; GitHub Pages braucht keinen Server oder Build.

## Tests

```powershell
py tests/check.py
py -m pip install playwright==1.51.0
py -m playwright install chromium
py tests/browser.py
py tests/lighthouse.py
```

CI prüft statische Dateien, responsive Darstellung, PWA und Lighthouse. Kein automatischer Deploy. Veröffentlichung nur nach gesonderter Freigabe.
