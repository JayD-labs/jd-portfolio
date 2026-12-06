export const profile = {
  name: 'Justin-Daniel Schuldt',
  role: 'Angehender DevOps Engineer',
  github: 'https://github.com/JayD-labs',
  repository: 'https://github.com/JayD-labs/jd-portfolio',
  linkedin: 'https://www.linkedin.com/in/justin-daniel-schuldt-23577b3b0/',
  learn: 'https://learn.microsoft.com/de-de/users/justindanielschuldt-7930/achievements',
  email: 'Kontakt@jd-schuldt.de',
} as const;

export type Level = 'Praxis' | 'Grundlagen' | 'Lernziel';
export interface Skill {
  category: string;
  level: Level;
  tools: string[];
  evidence: string;
  next: string;
}
export const skills: Skill[] = [
  { category: 'Linux & Operating Systems', level: 'Praxis', tools: ['Debian', 'Raspberry Pi', 'Shell'], evidence: 'Eigene Linux-Infrastruktur und selbst gehostete Dienste.', next: 'systemd, Rechte, Logs und systematische Diagnose vertiefen.' },
  { category: 'Networking', level: 'Praxis', tools: ['WireGuard', 'DNS', 'HTTPS', 'Reverse Proxy'], evidence: 'Dokumentierter privater VPN-Zugang und HTTPS-Reverse-Proxy im Vaultwarden-Projekt.', next: 'TCP/IP, Subnetting und Netzwerkdiagnose vertiefen.' },
  { category: 'Programming & Scripting', level: 'Grundlagen', tools: ['Python', 'Bash', 'HTML', 'CSS'], evidence: 'Microsoft-Learn-Nachweise zu Python und Webentwicklung; Shell-Skripte im Backup-Projekt.', next: 'Python-Tests, Fehlerbehandlung und robuste CLI-Werkzeuge.' },
  { category: 'Containers & Virtualization', level: 'Praxis', tools: ['Docker', 'Docker Compose'], evidence: 'Containerisiertes Vaultwarden- und Caddy-Setup.', next: 'Container-Netze, Ressourcenlimits und Image-Härtung; Virtualisierung ist ein Lernziel.' },
  { category: 'CI/CD & Automation', level: 'Grundlagen', tools: ['GitHub Actions', 'Shell'], evidence: 'Automatisierbare Sicherungsskripte; dieses Portfolio dient als CI/CD-Lernprojekt.', next: 'Quality Gates, reproduzierbare Builds und Rollback praktisch nachvollziehen.' },
  { category: 'Infrastructure as Code', level: 'Lernziel', tools: ['Terraform / OpenTofu', 'Ansible'], evidence: 'Noch kein bestätigter IaC-Projektnachweis.', next: 'Deklarative Konfiguration und ein isoliertes Test-Lab.' },
  { category: 'Monitoring & Observability', level: 'Lernziel', tools: ['Prometheus', 'Grafana', 'Logs'], evidence: 'Noch kein belegtes Monitoring-Stack-Projekt.', next: 'Metriken, Alerting und Dashboards in einem Lab aufbauen.' },
  { category: 'Security', level: 'Praxis', tools: ['VPN', 'TLS', 'Least Privilege', 'Backups'], evidence: 'Private Erreichbarkeit, dedizierte Container-Rechte und getrennte Konfiguration im Vaultwarden-Projekt.', next: 'Secret-Management, Supply-Chain-Sicherheit und Threat Modeling.' },
  { category: 'Databases', level: 'Grundlagen', tools: ['SQLite'], evidence: 'Erste Nutzung in Lernprojekten; SQLite-Sicherung im Backup-Konzept.', next: 'SQL, Transaktionen, Migrationen und Restore-Tests.' },
  { category: 'Version Control', level: 'Praxis', tools: ['Git', 'GitHub'], evidence: 'Versionsgeschichte und öffentliche Projektrepositories.', next: 'Pull-Request-Reviews, Release-Tags und saubere Branch-Strategien.' },
];

export const roadmap: { name: string; level: Level; focus: string; evidence: string }[] = [
  {name:'Linux Fundamentals',level:'Praxis',focus:'Dateisystem, Dienste, Rechte, Logs',evidence:'Linux-Homelab und Vaultwarden'},
  {name:'Networking',level:'Praxis',focus:'TCP/IP, DNS, VPN, HTTP(S)',evidence:'WireGuard und Reverse Proxy'},
  {name:'Python & Bash',level:'Grundlagen',focus:'Skripte, CLI, Fehlerbehandlung, Tests',evidence:'Python-Kursnachweise und Backup-Skripte'},
  {name:'Git & GitHub',level:'Praxis',focus:'Branches, Reviews, Releases',evidence:'Öffentliche GitHub-Historie'},
  {name:'Docker',level:'Praxis',focus:'Images, Compose, Netze, Volumes',evidence:'Vaultwarden-Lernprojekt'},
  {name:'CI/CD',level:'Grundlagen',focus:'Build, Test, Deployment, Rollback',evidence:'Portfolio als neues Lernprojekt'},
  {name:'Infrastructure as Code',level:'Lernziel',focus:'Terraform / OpenTofu, Ansible',evidence:'Kein bestätigter Projektnachweis'},
  {name:'Cloud Computing',level:'Lernziel',focus:'IAM, Compute, Storage, Kosten',evidence:'Kein bestätigter Cloud-Nachweis'},
  {name:'Kubernetes',level:'Lernziel',focus:'Pods, Deployments, Services',evidence:'Kein bestätigter Kubernetes-Nachweis'},
  {name:'Monitoring & Observability',level:'Lernziel',focus:'Metriken, Logs, Alerts',evidence:'Kein bestätigter Stack-Nachweis'},
  {name:'DevSecOps',level:'Lernziel',focus:'Security Gates, SBOM, Secrets',evidence:'Sicherheitsgrundlagen vorhanden; integrierte Praxis noch aufzubauen'},
  {name:'Site Reliability Engineering',level:'Lernziel',focus:'SLIs, SLOs, Incident Response',evidence:'Kein bestätigter SRE-Nachweis'},
];

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  problem: string;
  approach: string;
  stack: string[];
  flow: string[];
  challenge: string;
  learning: string;
  evidence: string;
  href?: string;
  website?: string;
}
export const projects: Project[] = [
  {slug:'axiom',title:'Axiom 🐸',category:'AI tooling / Orchestration',status:'Öffentliche Website / Wizard',summary:'Modulares persönliches KI-System mit einem Setup-Wizard für individuell autorisierte Integrationen.',problem:'KI-Werkzeuge und Integrationen sollen verständlich, datensparsam und modular eingerichtet werden.',approach:'Der öffentliche Wizard führt durch Auswahl und Export einer Einrichtungsanleitung. Installierte, verbundene und autorisierte Integrationen sind getrennte Zustände.',stack:['HTML','CSS','JavaScript','Markdown'],flow:['Konfiguration im Browser','Setup-Wizard','Einrichtungsanleitung / Export','Separat autorisierte Integrationen'],challenge:'Berechtigungen und tatsächliche Fähigkeiten sauber unterscheiden; keine automatische Installation vortäuschen.',learning:'Modularisierung, Dokumentation und klare Systemgrenzen.',evidence:'Axiom-Web-README, Release-Dokumentation Oktober 2026. Kein allgemein verfügbarer Installer oder eigenständiger KI-Dienst aus diesem Nachweis ableitbar.',href:'https://github.com/JayD-labs/axiom-web',website:'https://axiom.jd-schuldt.de/'},
  {slug:'backup',title:'JD Backup System',category:'Reliability / Automation',status:'Privates Lernprojekt',summary:'Automatisierbare Sicherungen für eigene Linux-Projekte und selbst gehostete Dienste.',problem:'Datenverlust soll durch versionierte, nachvollziehbare Sicherungen vermieden werden.',approach:'Shell-Skripte und restic bilden die Sicherungslogik; SQLite-Daten werden gesondert behandelt. Wiederherstellung ist als eigenständiger Prüfschritt zu betrachten.',stack:['Linux','Bash','restic','SQLite'],flow:['Projektdaten / Anwendungsdaten','Sicherungsskript','restic-Repository','Restore-Prüfung als nächster Schritt'],challenge:'Konsistente Datenbanksicherungen und nachweisbare Wiederherstellbarkeit.',learning:'Backup und Restore sind unterschiedliche Anforderungen; erfolgreiche Sicherung allein genügt nicht.',evidence:'Bestehendes Portfolio und vorhandenes privates Backup-Repository (Shell-Skripte). Keine öffentliche Betriebsstatistik; Repository nicht öffentlich.'},
  {slug:'vaultwarden',title:'Vaultwarden',category:'Self-hosting / Security',status:'Dokumentiertes Homelab-Projekt',summary:'Privat betriebener Passwortmanager mit Container-Isolation und kontrolliertem Remote-Zugriff.',problem:'Passwortdaten selbst betreiben, ohne den Dienst öffentlich verfügbar zu machen.',approach:'Privater VPN-Zugang, HTTPS-Reverse-Proxy und getrennte Container-Kommunikation; persistente Daten und Konfiguration werden nicht veröffentlicht.',stack:['Debian','Docker Compose','WireGuard','Caddy','Vaultwarden'],flow:['Autorisierter Client','Privater VPN-Zugang','HTTPS-Reverse-Proxy','Containerdienst','Persistente Daten'],challenge:'Zugriff und Zertifikatsvertrauen auf unterschiedlichen Endgeräten, Schutz sensibler Konfiguration.',learning:'Netzwerkgrenzen, TLS, Persistenz und Least Privilege im Zusammenspiel.',evidence:'Öffentliches Vaultwarden-README beschreibt den Aufbau und historische Client-Tests. Kein aktueller Live-Status.',href:'https://github.com/JayD-labs/vaultwarden'},
  {slug:'lifehub',title:'JD-LifeHub / AuthService',category:'Backend / API',status:'Frühes Lernprojekt',summary:'Erkundung einer serviceorientierten Python-API als Grundlage für eine persönliche Anwendung.',problem:'Eigene Dienste in klar abgegrenzten Verantwortlichkeiten entwickeln.',approach:'Ein einfacher Status-Endpunkt ist im bisherigen Portfolio dokumentiert. Authentifizierung, Datenmodell und weitere Services sind Ausbauziele, keine zugesicherten fertigen Funktionen.',stack:['Python','FastAPI','SQLite (Lernziel)'],flow:['Client','API-Status-Endpunkt','Weitere Services (geplant)'],challenge:'Sichere Authentifizierung und stabile API-Verträge vor Ausbau des Systems.',learning:'Klein anfangen und funktionsfähige Schnittstellen von Architekturideen unterscheiden.',evidence:'Bisheriges Portfolio; privates AuthService-Repository enthält eine Projektbeschreibung. Laufender Dienst nicht verifiziert.'},
  {slug:'portfolio',title:'JD Portfolio',category:'Web / Delivery',status:'Redesign / Review',summary:'Ein statisches Engineering-Portfolio, das nachvollziehbare Build- und Deployment-Prozesse dokumentiert.',problem:'Technische Nachweise, Lernfortschritt und Projektarchitektur sollen langfristig wartbar präsentiert werden.',approach:'Astro, TypeScript und CSS mit zentralen Inhaltsdaten; bestehende Assets bleiben erhalten. CI prüft die Änderung vor einer separaten Freigabe der Produktion.',stack:['Astro','TypeScript','CSS','GitHub Actions','GitHub Pages'],flow:['Git-Änderung','CI: Build / Checks','Statisches Artefakt','Freigabe / Pages Deployment'],challenge:'Bestehende Pfade, Domain und Nachweise erhalten, ohne ungeprüfte Statusversprechen.',learning:'Reproduzierbare Builds, zugängliche statische Seiten und überprüfbare Releases.',evidence:'Dieses Repository; KI-unterstützter Redesign-Auftrag. Tatsächliche Prüfergebnisse stehen in GitHub Actions.',href:'https://github.com/JayD-labs/jd-portfolio'},
  {slug:'homelab',title:'Homelab',category:'Infrastructure / Operations',status:'Dokumentierte Praxis',summary:'Private Linux-Infrastruktur als Lernumgebung für Betrieb, Netzwerk und Datensicherung.',problem:'Systemadministration und Betrieb anhand eigener Dienste praktisch verstehen.',approach:'Kleiner Linux-Server, Container-Dienste, privater Remote-Zugang und separat organisierte Sicherungen.',stack:['Raspberry Pi','Linux','Docker','WireGuard','restic'],flow:['Autorisierte Geräte','Privater Remote-Zugang','Linux-Host','Container / Skripte','Backup'],challenge:'Verfügbarkeit, Datenintegrität und sichere Grenzen ohne öffentliche Betriebsdetails.',learning:'Änderungen nachvollziehbar machen und Betriebszustand nicht mit Konzepten verwechseln.',evidence:'Bestehendes Portfolio und öffentlich dokumentiertes Vaultwarden-Projekt; kein aktueller Live-Messwert.'},
];

export const certificates = [
  { category:'Programming / Python', items:[
    {title:'Erste Schritte mit Python – Grundlagen', file:'python-grundlagen.pdf', kind:'Kursnachweis'},
    {title:'Schreiben des ersten Python-Codes', file:'python-first-code.pdf', kind:'Modul'},
    {title:'Daten in Python verarbeiten', file:'python-daten.pdf', kind:'Modul'},
    {title:'Python mit Visual Studio Code entwickeln', file:'vsc-py-pip-grundlagen.pdf', kind:'Modul'},
    {title:'Entscheidungen in Python treffen', file:'python-abfragen.pdf', kind:'Modul'},
    {title:'Python – Teil 2: Programme erstellen', file:'python2-grundlagen2.pdf', kind:'Kursnachweis'},
    {title:'Aktionen mit Schleifen wiederholen', file:'python2-schleifen.pdf', kind:'Modul'},
    {title:'Daten mit Listen und Dictionaries organisieren', file:'python2-dict-list.pdf', kind:'Modul'},
    {title:'Dateien lesen und schreiben', file:'python2-read-write.pdf', kind:'Modul'},
    {title:'Wiederverwendbaren Code mit Funktionen schreiben', file:'python2-def.pdf', kind:'Modul'},
  ]},
  { category:'Web / Accessibility',items:[
    {title:'Website erstellen mit HTML & CSS (Anfänger)',file:'html-css-anfaenger-zertifikat.pdf',kind:'Kursnachweis'},
    {title:'Erste Website mit HTML erstellen',file:'html-grundkenntnisse.pdf',kind:'Modul'},
    {title:'Verwenden von CSS auf einer Website',file:'css-grundlagen.pdf',kind:'Modul'},
    {title:'Grundlagen zur Barrierefreiheit in HTML',file:'barrierefreiheit-html.pdf',kind:'Modul'},
  ]},
  { category:'AI / Tooling',items:[
    {title:'AI Prompting',file:'microsoft-ai-prompting.pdf',kind:'Applied Skills'},
  ]},
] as const;
