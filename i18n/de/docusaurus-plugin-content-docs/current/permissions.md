---
title: "Bot-Berechtigungen und Reihenfolge der Rollen"
---

Bei Bot-Aktionen gelten sowohl die Rollenreihenfolge als auch die Berechtigungen des jeweiligen Discord-Kanals.

| Funktion | Darauf solltest du achten |
| --- | --- |
| Nachrichten und Protokolle | Der Bot kann den Zielkanal sehen und dort schreiben. Erlaube bei Bedarf Embeds oder Anhänge. |
| Tickets und temporäre Kanäle | Der Bot kann die Kanäle in der ausgewählten Kategorie verwalten. Team und Mitglieder sehen die für sie vorgesehenen Kanäle. |
| Rollenbelohnungen und Moderation | Die Bot-Rolle steht über den Rollen, die er vergeben oder verwalten soll. Prüfe auch seine Moderationsrechte. |
| Schutz mit Audit-Log | Der Bot kann das Audit-Log lesen und die eingerichtete Aktion ausführen. |

## Einen Kanal prüfen

Öffne seine Berechtigungen in Discord und prüfe die Rolle von XenonBots. Bei synchronisierten Kanälen kontrollierst du auch die Kategorie. Verwende für private Protokolle einen Teamkanal.

## Berechtigungen prüfen

Prüfe zuerst, ob der Bot den Kanal sieht. Kontrolliere dann das Recht für die Aktion, etwa Senden, Links einbetten, Dateien anhängen, Rollen verwalten oder Mitglieder verschieben. Kontrolliere Kanalüberschreibungen und die Kategorie bei Synchronisation. Prüfe bei Mitgliedern und Rollen zusätzlich die Hierarchie.

## Zugriff des Benutzers prüfen

Prüfe die [Befehlsrollen](command-settings.md) und die [Dashboard-Zugriffsregeln](bot-settings.md). Teste mit der vorgesehenen Rolle.
