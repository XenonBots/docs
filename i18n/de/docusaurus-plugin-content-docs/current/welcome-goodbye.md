---
title: "Begrüßungs- und Abschiedsnachrichten"
---

Sende eine Nachricht in Discord, wenn ein Mitglied deinem Server beitritt oder ihn verlässt.

1. Wähle deinen Server aus, öffne **Begrüßung und Abschied** und aktiviere das Modul.
2. Aktiviere die **Begrüßungsnachricht**, wähle den Versand in einen Kanal und lege den Zielkanal fest.
3. Aktiviere die **Abschiedsnachricht** und richte Text und Zielkanal separat ein.
4. Klicke auf **Änderungen speichern**.

## Beispiele zum Kopieren

~~~text
Hallo {user}, willkommen auf {server}! 👋
~~~

~~~text
{userName} hat den Server verlassen. Mach’s gut!
~~~

`{user}` zeigt eine Discord-Erwähnung an, `{userName}` einen Namen ohne Erwähnung und `{server}` den Servernamen. Fehlt die Abschiedsnachricht, prüfe ihren eigenen Schalter, den Zielkanal und die Sendeberechtigung des Bots.

## Versand, Begrüßungskarte und Rollen

Wähle eine Direktnachricht oder einen öffentlichen Kanal. Discord-Datenschutzeinstellungen können DMs blockieren. Für den Abschied legst du einen eigenen Kanal fest. Wähle bei der Willkommenskarte einen transparenten Hintergrund, ein Bild oder einen Verlauf. Positioniere Avatar, Name und Text in der Vorschau und speichere, ob die Karte mit oder vor der Nachricht gesendet wird. Wähle automatische Rollen für Beitritte und zusätzliche Bot-Rollen. XenonBots braucht Rollen verwalten und muss oberhalb der Zielrollen stehen.

Teste Beitritt und Austritt und prüfe beide Ziele. Siehe [Variablen](message-variables.md).
