---
title: "Server-Backups und Wiederherstellung"
---

Server-Backups sind Teil von [XenonBots Premium](premium.md). Wähle als Serverinhaber deinen Server im [Dashboard](https://xenonbots.com/de/dashboard) und öffne **Backups** im Menü für Protokolle und Aktionen.

## Was ein Backup speichert

Ein Backup speichert unterstützte Servereinstellungen, Kategorien, Kanäle und Rollen sowie deren Reihenfolge und Berechtigungen. Aktiviere vor der Sicherung die Option für Rollenzuweisungen, wenn du auch speichern möchtest, welche Mitglieder welche Rollen haben. Nachrichten und Anhänge sind ausgeschlossen.

## Zeitplan und Limits

- Automatische Backups sind für bestehende und neu abonnierte Premium-Server standardmäßig aktiv. Die erste Sicherung ist zum nächsten Termin fällig. Die Termine liegen täglich um **00:00 und 12:00 UTC**. Das Dashboard zeigt den nächsten Termin in deiner Ortszeit.
- Du kannst den Zeitplan pausieren. Bei Ablauf von Premium wird er ausgesetzt und nach der Reaktivierung fortgesetzt, sofern du ihn nicht manuell pausiert hast.
- Die Aufbewahrungsdauer beträgt **7 Tage**. Pro Server sind bis zu **14 automatische und 2 manuelle Backups** verfügbar. Sobald ein neues Backup gespeichert wurde, ersetzt es das älteste desselben Typs, falls dessen Limit erreicht wurde.
- **Back up now** erlaubt bis zu **2 erfolgreiche manuelle Backups innerhalb jedes gleitenden 24-Stunden-Zeitraums**. Zwischen angenommenen Versuchen liegt **mindestens eine Stunde**. Auch ein fehlgeschlagener Versuch löst die Wartezeit aus. Nur erfolgreiche Sicherungen zählen zum 24-Stunden-Limit. Das Dashboard zeigt das verbleibende Kontingent und den nächsten möglichen Zeitpunkt.

Pro Server kann jeweils ein Vorgang in der Warteschlange stehen oder laufen. Automatische Backups und die temporäre Sicherung vor der Wiederherstellung zählen getrennt vom manuellen Kontingent.

## Ein Backup wiederherstellen

1. Klicke neben dem gewünschten Backup auf **Select**. Dadurch öffnen sich die Optionen, ohne den Server zu ändern.
2. Wähle die gesamte Serverstruktur, eine Kategorie, einen Kanal oder eine Rolle. Eine Kategorie umfasst ihre gesicherten Kanäle. Bei einer vollständigen Wiederherstellung oder der Wiederherstellung einer einzelnen Rolle kannst du vorhandenen Mitgliedern gesicherte Rollen erneut zuweisen, sofern das Backup diese Zuweisungen enthält.
3. Klicke auf **Preview restore**. Prüfe, welche Elemente erstellt, geändert oder übersprungen werden. Prüfe bei Zugriffsproblemen die Berechtigungen und die Position der Bot-Rolle.
4. Klicke auf **Confirm restore** und verfolge den Fortschritt im Dashboard.

Eine vollständige Wiederherstellung legt fehlende Elemente neu an, aktualisiert unterstützte Einstellungen und erhält später hinzugefügte Kanäle und Rollen. Discord vergibt neue IDs für neu angelegte Elemente. Prüfe externe Integrationen, die noch auf die alten IDs verweisen.

Vor der Wiederherstellung erstellt XenonBots eine temporäre Kopie. Sie erscheint nicht in der Backup-Liste und bleibt bis zu 24 Stunden nach Abschluss der Wiederherstellung erhalten. Öffnest du die Seite über eine Premium-[Anti-Nuke](automod-antinuke.md)-Meldung, wird das neueste verfügbare Backup von vor dem Vorfall ausgewählt, sofern eines vorhanden ist.
