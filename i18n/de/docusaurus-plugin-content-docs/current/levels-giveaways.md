---
title: "Level und Gewinnspiele"
---

import GuideImage from '@site/src/components/GuideImage';

Belohne Aktivität oder erstelle ein Gewinnspiel im Dashboard.

## 1. XP-Vergabe einstellen

Öffne Levels mit Premium, aktiviere das Modul und wähle Text- oder Sprachaktivität. Wähle den Hinweiskanal.

## 2. Rollenbelohnung hinzufügen

Lege Level und Rolle fest. Positioniere den Bot oberhalb der Rolle, speichere und prüfe mit `/rank`.

<GuideImage name="level-reward" alt={"Eine Belohnung verbindet Level und Discord-Rolle."}>
  Eine Belohnung verbindet Level und Discord-Rolle.
</GuideImage>

## 3. Gewinnspiel erstellen

Gib Preis, Kanal und Dauer an, erstelle das Spiel und prüfe seinen Status in der Liste.

:::note Nächste Schritte

Nutze zum Test einen privaten Kanal und prüfe Nachricht und Schaltfläche.

:::

## XP-Belohnungen und Gewinnspielablauf

Wähle berechtigte Text- und Sprachaktivitäten sowie ausgeschlossene Rollen und Kanäle. Lege den Hinweiskanal, das Level und die Belohnungsrolle fest. Prüfe die Rollenreihenfolge und kontrolliere XP mit `/rank` oder `/top`. In Nachrichten kannst du `{user}` und `{level}` verwenden.

Für ein Gewinnspiel gib Preis, Kanal und Dauer an. Überprüfe den Status unter Alle Gewinnspiele. Premium bietet geplante Starts, eigene Nachrichten, mehrere Gewinner und Teilnahmebedingungen zur Nachrichtenanzahl. Prüfe Start- und Endzeit vor dem Speichern. Siehe [Befehle](commands.md) und [Variablen](message-variables.md).

Am Ende aktualisiert der Bot die ursprüngliche Gewinnspielkarte in der eingestellten Sprache. Gewinner werden im Gewinnspielkanal in einem kurzen Hinweis mit Link zum Ergebnis erwähnt. Wurde die ursprüngliche Nachricht gelöscht, kann der Bot mit den nötigen Berechtigungen eine Ersatzkarte veröffentlichen.
