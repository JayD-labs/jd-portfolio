# Delivery & Rollback

## Branches

- `main`: bisherige Produktion; nicht ohne ausdrückliche Freigabe ändern.
- `archive/pre-devops-v2-20261206`: Sicherung des Ausgangscommits.
- `feat/devops-portfolio-v2`: V2-Review.

## Preview

Feature-Pushes und Pull Requests führen die Qualitätsprüfung durch. Das Artefakt **portfolio-preview** ist der verifizierte statische Build. Auspacken, im extrahierten Verzeichnis einen lokalen HTTP-Server starten, z. B. `python3 -m http.server 8080 --bind 127.0.0.1`, und http://localhost:8080 öffnen. Pfade sind auf die eigene Domainwurzel ausgelegt. Keine öffentliche Preview-Deployment-Umgebung wird eingerichtet.

## Produktionsmigration (erst nach Freigabe)

1. Review von Layout, Inhalten, Originalnachweisen, Altpfaden und rechtlichen Angaben durchführen. Impressum/Datenschutz abschließen; Anwendbarkeit insbesondere von §5 DDG und Art. 13 DSGVO prüfen.
2. Main-Branch-Schutz/Ruleset einrichten: Pull Requests, erfolgreiche Verify-Checks und angemessene Review-Regeln. Der Ausgangsbranch war ungeschützt; keine Änderung ohne Freigabe vorgenommen.
3. Bestehende Pages-Quelle und Custom-Domain-Einstellungen in Settings > Pages dokumentieren. Domain und DNS nicht ändern. CNAME unverändert behalten.
4. `release-policy.json`: legalReviewed und ownerApproved erst nach tatsächlicher Zustimmung auf true setzen, als nachvollziehbaren Commit. PR nach Freigabe mergen.
5. GitHub Settings > Pages > Build and deployment > Source auf **GitHub Actions** setzen (Zeitpunkt koordinieren). Environment `github-pages` auf main beschränken; optional erforderliche Reviewer konfigurieren, wenn im Plan verfügbar.
6. CI auf main neu ausführen (workflow_dispatch oder Main-Push), falls erster Lauf noch die alte Pages-Quelle vorfindet. Verify muss erfolgreich sein. Deploy-Job besitzt Pages/ID-Token-Schreibrechte; Feature-Branches deployen nicht.
7. Live-Domain per HTTPS prüfen: Home, Unterseiten, PDF-Dateien, alte Axiom-URLs, 404, Datenschutz und Links. Den tatsächlichen Actions-Run und Git-Commit dokumentieren. Keine ungeprüfte Live-Erfolgsmeldung.

## Rollback

- Wenn die Migration noch nicht freigegeben ist, bleibt die alte Main-Seite unverändert.
- Für V2-Releases: fehlerhafte Merge- oder Release-Commits per Revert (kein Reset/Force-Push) zurücknehmen. Bei notwendiger Rückkehr auf die alte statische Website: Pages-Quelle nach dokumentierten alten Einstellungen zurück auf Branch/Root umstellen und Ausgangsstand bzw. archivierten Commit über einen geprüften Revert-PR wiederherstellen. Domain/DNS beibehalten; Vorher-/Nachher-Stand dokumentieren.
- Nach jedem Rollback HTTP, TLS, Assets, Navigation und tatsächlichen Pages-Deploymentstatus prüfen.

## Quellen

- [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [§5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html)
- [DSGVO, Art. 13](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679)

## Release decision 2026-12-06

The owner explicitly requested public deployment of 2.0.0 after being informed that the address requirement and legal review remain outstanding. The owner prohibits publication of their home address. The legal pages now reflect the documented technical implementation and acknowledge remaining gaps. No address has been invented and no legal approval is asserted. The release gate retains legalReviewed=false and permits only the explicitly documented version-specific exception, alongside ownerApproved=true. A future version needs its own approval or completed legal review. This exception is not a determination of compliance; a valid alternative service address, provider details, retention practices and legal review remain necessary. The owner confirmed Pages source was switched to GitHub Actions. Production still requires successful CI and deployment.
