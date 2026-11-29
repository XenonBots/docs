---
title: "Nachrichtenvariablen"
---

Kopiere die Variable mit Klammern und unveränderter Großschreibung. XenonBots ersetzt sie beim passenden Ereignis. Nutze die Variablen der Nachricht, die du bearbeitest.

| Nachricht | Variablen | Wert |
| --- | --- | --- |
| [Begrüßung und Abschied](welcome-goodbye.md) | `{user}`, `{userName}`, `{memberCount}`, `{server}` | Erwähnung, Benutzername, Mitgliederzahl und Server |
| [Auto-Antworten](embeds-auto-responder.md) | `{user}`, `{userName}`, `{server}` | Erwähnung, Benutzername und Server |
| [Levelaufstieg](levels-giveaways.md) | `{user}`, `{userName}`, `{level}`, `{xp}`, `{server}` | Mitglied, Level, Gesamt-XP und Server |
| [Gewinnspielnachricht](levels-giveaways.md) | `{prize}`, `{winners}`, `{entries}`, `{host}`, `{guild}`, `{startsAt}`, `{endsAt}`, `{giveawayId}` | Preis, Zähler, Leitung, Server, Zeitpunkte und ID |
| [Ticket-Systemnachrichten](tickets.md) | `{user}`, `{userName}`, `{ticket}`, `{category}`, `{staff}` | Ersteller, Nummer, Typ und Teammitglied soweit verfügbar |
| [AutoMod-Hinweis](automod-antinuke.md) | `{user}`, `{rule}`, `{action}`, `{reason}` | Mitglied, Regel, Aktion und Grund |
| [YouTube-Hinweis](social-alerts.md) | `{title}`, `{url}`, `{source}`, `{provider}`, `{guild}` | Titel, Link, Quelle, Plattform und Server |
| [Name des Sprachraums](temporary-channels.md) | `{user}`, `{username}` | Anzeigename und Benutzername |

## Beispiele

```text
Willkommen auf {server}, {user}! Du bist Mitglied {memberCount}.
```

```text
{user}, du hast Level {level} erreicht!
```

```text
Neues Video von {source}
{title}
{url}
```

## Variable bleibt als Text stehen

Prüfe Schreibweise und Nachrichtentyp. Speichere und löse ein neues Ereignis in Discord aus. Nutze in jedem Feld die benötigten Variablen.
