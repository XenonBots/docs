---
title: "Befehlsreferenz"
---

## Die Befehlstabelle lesen

Tippe `/` in Discord und wähle XenonBots, wenn mehrere Bots den Befehl anbieten. Die Tabelle zeigt die englischen Namen. Discord kann übersetzte Namen oder Aliasse anzeigen. Felder in `[]` sind Pflichtfelder, Felder in `()` sind optional. Wähle Mitglieder und Kanäle mit der Discord-Auswahl.

## Öffentliche Befehle

| Befehl | Funktion |
| --- | --- |
| `/help` | Hilfe und Links öffnen |
| `/ping` | Bot-Latenz prüfen |
| `/user (user)` | Mitgliedsdaten anzeigen |
| `/server` | Serverdetails anzeigen |
| `/avatar (user)` | Avatar anzeigen |
| `/banner (user)` | Profilbanner anzeigen, wenn vorhanden |
| `/profile (user)` | Level- und XP-Profil anzeigen |
| `/rank (user)` | Level- und XP-Karte anzeigen |
| `/top` | Die zehn besten nach Gesamt-XP anzeigen |
| `/daily` | 100 XP alle 24 Stunden abholen |
| `/rep [user]` | Einem anderen Mitglied Reputation geben |
| `/roll (sides)` | Einen Würfel werfen, standardmäßig mit sechs Seiten |
| `/moveme [channel]` | In einen anderen Sprachkanal wechseln |
| `/vote` | Abstimmungslink abrufen |

## Team-Befehle

| Befehl | Funktion |
| --- | --- |
| `/ban [member] (reason) (delete_days)` | Mitglied bannen und optional neuere Nachrichten löschen |
| `/unban [user_id] (reason)` | Bann mithilfe der Discord-ID aufheben |
| `/kick [member] (reason)` | Mitglied vom Server entfernen |
| `/timeout [member] [minutes] (reason)` | Ein Discord-Timeout setzen |
| `/untimeout [member] (reason)` | Discord-Timeout aufheben |
| `/clear [amount]` | Bis zu 100 neuere Nachrichten im aktuellen Kanal löschen |
| `/purge [amount]` | Neuere Nachrichten im aktuellen Kanal gesammelt löschen |
| `/announce [message] (channel)` | Formatierte Ankündigung senden |
| `/roles [member] [role] (reason)` | Einem Mitglied eine vorhandene Rolle geben |
| `/lock` | Dem Ersteller eines offenen Tickets das Senden von Nachrichten und Dateien verwehren |
| `/ticket-blacklist add [member] (reason)` | Einem Mitglied das Eröffnen von Tickets sperren |
| `/ticket-blacklist remove [member]` | Tickets für ein Mitglied wieder erlauben |
| `/ticket-blacklist check [member]` | Ticketsperre eines Mitglieds prüfen |
| `/ticket-blacklist list` | Neueste Einträge der Sperrliste anzeigen |
| `/giveaway start [prize] (duration_minutes) (winners) (channel)` | Ein Gewinnspiel starten |
| `/giveaway end [id]` | Ein aktives Gewinnspiel per Gewinnspiel- oder Nachrichten-ID beenden |

## Beispiele

Nutze `/rank`, um deine XP zu prüfen. Teste `/clear` mit `amount` gleich `5` in einem Testkanal. Discord überspringt Nachrichten, die sich nicht gesammelt löschen lassen. Starte mit `/giveaway start`, `prize` gleich `Test` und dem Testkanal ein Testgewinnspiel. Bei Fehlern hilft die Anleitung zum [Befehlszugriff](command-settings.md).

Gewinnspielbefehle benötigen **Server verwalten**. Ticket-Sperrbefehle benötigen **Server verwalten** oder eine eingestellte Verwaltungsrolle. Das jeweilige Modul muss aktiv sein.
