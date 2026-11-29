---
title: "Embeds und automatische Antworten"
---

import GuideImage from '@site/src/components/GuideImage';

Antworte automatisch auf wiederkehrende Fragen oder veröffentliche formatierte Nachrichten.

## 1. Auto-Antworten öffnen

Aktiviere den Bereich und füge eine Antwort hinzu.

## 2. Auslöser und Antwort eintragen

Verwende `help` als Auslöser, schreibe die Antwort und nutze eine exakte Übereinstimmung in einem Testkanal.

```text
Brauchst du Hilfe? Öffne ein Ticket in #support.
```

<GuideImage name="auto-reply" alt={"Das Mitglied schreibt den Auslöser. XenonBots sendet die Antwort."}>
  Das Mitglied schreibt den Auslöser. XenonBots sendet die Antwort.
</GuideImage>

## 3. Speichern und testen

Speichere und schreibe `help` in den erlaubten Kanal.

:::note Nächste Schritte

Für einen dauerhaften Hinweis öffne Components V2 Messages. Wähle den Kanal, schreibe den Text, prüfe die Vorschau und sende ihn.

:::

## Nachricht veröffentlichen und testen

Öffne Components V2 Messages. Wähle den Zielkanal und bearbeite Titel, Inhalt, Farbe, Medien und verfügbare Schaltflächen. Prüfe die Vorschau und speichere den Entwurf vor dem Versand. Kontrolliere den Kanal mit der passenden Rolle.

Für `help` nutze eine exakte Übereinstimmung. Teilübereinstimmung reagiert auch innerhalb eines Satzes. Du kannst zufällige Antworten und Einschränkungen für Rollen und Kanäle festlegen. Das Löschen der auslösenden Nachricht braucht Nachrichten verwalten und geschieht nach erfolgreicher Antwort. Siehe [Variablen](message-variables.md).
