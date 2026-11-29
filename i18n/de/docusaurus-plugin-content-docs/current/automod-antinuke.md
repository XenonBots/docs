---
title: "AutoMod und Anti-Nuke"
---

import GuideImage from '@site/src/components/GuideImage';

Nutze AutoMod für Nachrichten und Serverschutz für Verwaltungsaktionen.

## 1. Eine AutoMod-Regel einrichten

Öffne AutoMod unter Sicherheit, aktiviere es und wähle eine Regel. Bearbeite die Aktion und speichere.

<GuideImage name="automod-rules" alt={"Der Schalter aktiviert die Regel. Bearbeiten öffnet ihre Einstellungen."}>
  Der Schalter aktiviert die Regel. Bearbeiten öffnet ihre Einstellungen.
</GuideImage>

## 2. Ergebnis prüfen

Lege bei Bedarf einen Hinweiskanal fest und teste mit einer betroffenen Rolle.

## 3. Serverschutz einrichten

Öffne den Serverschutz und aktiviere die benötigten Regeln. Prüfe Audit-Log und Rechte für die Aktion.

:::note Nächste Schritte

Siehe [Logs](logs.md) und [Server-Bots](server-bots.md).

:::

## Regeln, Hinweise und Tarife

Wähle in AutoMod Regel, gegebenenfalls Schwelle, Aktion und Ausnahmen für Rollen oder Kanäle. Setze einen Hinweiskanal und aktiviere Hinweise für die gewünschten Regeln. Kostenlos sind Spam, doppelte Texte, Massenerwähnungen und Discord-Einladungen. Benutzerdefinierte Wortfilter, externe Links und Profilprüfungen sind Premium-Optionen.

Konfiguriere Grenzwertregeln und sofortige Regeln im Serverschutz getrennt. Anti Ban, Anti Kick und Anti Bot Add sind kostenlos. Prüfe Audit-Log-Zugriff, Aktionsrechte und [erlaubte Bots](server-bots.md) vor der Aktivierung. Der [Moderationsverlauf](moderation-history.md) zeigt gespeicherte Aktionen.
