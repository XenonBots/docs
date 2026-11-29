---
title: "Temporäre Sprachkanäle"
---

import GuideImage from '@site/src/components/GuideImage';

Erlaube Mitgliedern, beim Betreten eines Sprachkanals einen Raum zu erstellen. Premium ist erforderlich.

## 1. Kanäle vorbereiten

Lege eine Kategorie, einen Ausgangssprachkanal und einen Textkanal wie `#room-controls` an.

## 2. Kanäle auswählen

Aktiviere temporäre Kanäle und wähle Kategorie, Ausgangskanal und Kanal für die Steuerung.

<GuideImage name="voice-settings" alt={"Hier bestimmst du, wo Räume und ihre Bedienelemente erscheinen."}>
  Hier bestimmst du, wo Räume und ihre Bedienelemente erscheinen.
</GuideImage>

## 3. Speichern, senden und testen

Speichere und sende die Oberfläche. Betritt den Ausgangskanal. Der Bot sollte einen Raum erstellen und dich dorthin verschieben.

:::tip Erwartetes Ergebnis

Prüfe bei Problemen die [Berechtigungen](permissions.md).

:::

## Raumsteuerung veröffentlichen

Wähle Ausgangssprachkanal, Kategorie und einen Textkanal für die Oberfläche. Lege Namensvorlage, Kapazität, Privatsphäre und Löschverzögerung fest. Speichere und sende Schaltflächen oder ein Menü.

## Erstellung und Aufräumen testen

Tritt als Mitglied dem Ausgangskanal bei. Teste Umbenennen, Kapazität oder Privatsphäre. Der Bot muss Kanäle verwalten und Mitglieder verschieben können. Lass den Raum für die eingestellte Dauer leer. Das Modul benötigt Premium. Siehe [Variablen](message-variables.md).
