---
layout: ../../layouts/Journal.astro
title: "ADR-001: Warum ein statisches Portfolio?"
description: "Die Architekturentscheidung hinter dem DevOps-Redesign – Astro, TypeScript, zentrale Inhaltsdaten und ein überprüfbarer Delivery-Prozess."
date: "2026-12-06"
draft: false
---
## Ausgangslage

Das bisherige Portfolio besteht aus HTML, CSS und JavaScript. Header und Footer werden im Browser geladen. Für mehrere technische Seiten, wiederverwendbare Komponenten und automatisierte Prüfungen soll die Website eine einheitliche Build-Struktur erhalten.

## Entscheidung

Für das Redesign wird Astro als statischer Site-Generator eingesetzt. Inhalte werden typisiert gepflegt, Markdown wird für technische Beiträge verwendet. Das Design nutzt eigenes CSS und zentrale Tokens, ohne zusätzliches UI-Framework.

## Warum?

- Die öffentliche Website benötigt kein eigenes Backend und keine Datenbank.
- Statisches HTML bleibt ohne Client-JavaScript lesbar.
- Wiederverwendbare Layouts und datenbasierte Case Studies vereinfachen die Pflege.
- GitHub Pages kann statische Build-Artefakte unter der bisherigen Domain ausliefern.

## Konsequenzen

Ein reproduzierbarer Build, Prüfungen in CI und eine dokumentierte Freigabe werden Teil des Projekts. Das bestehende Portfolio und die PDF-Nachweise bleiben erhalten. Die Migration auf Actions-basiertes Pages-Hosting benötigt eine bewusste Freigabe.

Diese ADR dokumentiert die tatsächliche Entscheidung im KI-unterstützten Redesign; sie stellt keine unabhängige Berufserfahrung oder abgeschlossene Produktionsmigration dar.
