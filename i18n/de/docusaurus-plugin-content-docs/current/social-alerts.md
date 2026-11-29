---
title: "Benachrichtigungen für soziale Netzwerke"
---

import GuideImage from '@site/src/components/GuideImage';

Melde neue öffentliche YouTube-Videos in Discord. Die Hinweise benötigen Premium.

## 1. YouTube-Hinweise öffnen

Wähle den Server und öffne die YouTube-Hinweise.

## 2. Quelle und Ziel wählen

Gib die öffentliche Kanaladresse oder den Handle ein. Wähle `#video-alerts` und aktiviere den Hinweis.

<GuideImage name="youtube-alert" alt={"Die Quelle liegt auf YouTube. Der Hinweiskanal liegt in Discord."}>
  Die Quelle liegt auf YouTube. Der Hinweiskanal liegt in Discord.
</GuideImage>

## 3. Speichern und prüfen

Nutze `{title}` und `{url}`, speichere und prüfe beim nächsten öffentlichen Video.

:::note Nächste Schritte

Mit Demnächst markierte Anbieter warten auf Freigabe. Siehe [Variablen](message-variables.md).

:::

## Nachricht und Zustellung

Nutze `{title}` und `{url}` in der Nachricht oder den angebotenen Feldern. Siehe [Variablen](message-variables.md). Für `@everyone` oder `@here` prüfst du die Berechtigung des Bots. Fehlt der Hinweis, prüfe Quelle, Kanal, Premium und Berechtigungen. Prüfe ein neues öffentliches Video der Quelle.
