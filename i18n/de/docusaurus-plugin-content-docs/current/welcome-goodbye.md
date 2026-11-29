---
title: "Begrüßungs- und Abschiedsnachrichten"
---

import GuideImage from '@site/src/components/GuideImage';

Sende bei Beitritt und Austritt eine Nachricht in Discord.

## 1. Modul öffnen

Wähle den Server, öffne Begrüßung und Abschied und aktiviere den Schalter oben.

<GuideImage name="dashboard-menu" alt={"Öffne das markierte Modul."}>
  Öffne das markierte Modul.
</GuideImage>

## 2. Begrüßung einrichten

Aktiviere die Begrüßungsnachricht, füge das Beispiel ein und wähle den Versand nach `#welcome` oder in deinen Kanal.

```text
Hallo {user}, willkommen auf {server}! 👋
```

<GuideImage name="welcome-message" alt={"Der untere Selektor bestimmt den Begrüßungskanal."}>
  Der untere Selektor bestimmt den Begrüßungskanal.
</GuideImage>

## 3. Abschied einrichten

Aktiviere die Abschiedsnachricht, gib den Text ein und wähle `#goodbye` oder deinen Kanal.

```text
{userName} hat den Server verlassen. Mach’s gut!
```

<GuideImage name="goodbye-message" alt={"Der Abschied hat einen eigenen Schalter und Kanal."}>
  Der Abschied hat einen eigenen Schalter und Kanal.
</GuideImage>

## 4. Speichern und prüfen

Speichere. Ein neuer Beitritt oder Austritt sollte die passende Nachricht im gewählten Kanal auslösen.

:::tip Erwartetes Ergebnis

Nutze `{user}` für eine Erwähnung und `{userName}` für den Namen. Siehe [Variablen](message-variables.md).

:::

## Versand, Begrüßungskarte und Rollen

Wähle eine Direktnachricht oder einen öffentlichen Kanal. Discord-Datenschutzeinstellungen können DMs blockieren. Für den Abschied legst du einen eigenen Kanal fest. Wähle bei der Willkommenskarte einen transparenten Hintergrund, ein Bild oder einen Verlauf. Positioniere Avatar, Name und Text in der Vorschau und speichere, ob die Karte mit oder vor der Nachricht gesendet wird. Wähle automatische Rollen für Beitritte und zusätzliche Bot-Rollen. XenonBots braucht Rollen verwalten und muss oberhalb der Zielrollen stehen.

Teste Beitritt und Austritt und prüfe beide Ziele. Siehe [Variablen](message-variables.md).
