---
title: "Ein Ticket-Panel einrichten"
---

import GuideImage from '@site/src/components/GuideImage';

Gib Mitgliedern eine Schaltfläche zum Öffnen eines privaten Supportkanals.

## 1. Kanal, Kategorie und Rolle vorbereiten

Erstelle `#support` für das Panel, eine Ticket-Kategorie und eine Supportrolle. Erlaube dem Bot, Kanäle in der Kategorie zu verwalten.

## 2. Ticket-Panel einrichten

Öffne Tickets, aktiviere das Modul und wähle `#support` als Panel-Kanal. Lege Schaltfläche, Kategorie und Teamrollen fest. Prüfe die Vorschau.

<GuideImage name="ticket-panel" alt={"Der Panel-Kanal zeigt die Schaltfläche. Die Kategorie enthält neue private Tickets."}>
  Der Panel-Kanal zeigt die Schaltfläche. Die Kategorie enthält neue private Tickets.
</GuideImage>

## 3. Speichern und testen

Speichere, um das Panel zu senden oder zu aktualisieren. Öffne in Discord `#support`, teste die Schaltfläche und prüfe, ob das Team antworten kann.

:::tip Erwartetes Ergebnis

Das Panel ist in `#support` sichtbar. Jeder Ticket-Kanal ist für den Ersteller und das zugewiesene Team bestimmt.

:::

## Panel, Zuweisung und Supportablauf

Verwalte Limits, Öffnungszeiten, Wartezeiten und automatisches Schließen oder Löschen in den Schutzeinstellungen. Setze Systemnachrichten für Öffnen und Schließen. Leite Protokolle und Transkripte an das Team weiter. Der kostenlose Tarif bietet bis zu **3 Tickettypen** als Schaltflächen oder Auswahlmenü, ein **Components V2**-Panel, Bilder bis 2 MB sowie eigene Nachrichten zum Öffnen und Schließen je Typ. Jedes Mitglied kann ein offenes Ticket haben. Der kostenlose Tarif enthält auch Teamfunktionen, Systemnachrichten, Ticketprotokolle und Transkripte. Premium bietet bis zu 25 Typen, Fragen vor dem Öffnen, konfigurierbare Limits für offene Tickets, Supportbewertungen und automatisches Schließen und Löschen. Bei voller Kategorie kann der Bot benachrichtigen oder eine Ausweichkategorie nutzen. Siehe [Berechtigungen](permissions.md) und [Variablen](message-variables.md).

Bei einer Wiedereröffnung zeigt die Karte die Ticketnummer und wer das Ticket geöffnet und erneut geöffnet hat. Wenn Transkripte aktiviert sind und ein Zielkanal festgelegt wurde, erscheint dort beim Schließen eine Karte mit den beteiligten Personen und der HTML-Datei. Der Bot braucht in diesem Kanal **Dateien anhängen**. Berechtigte Supportmitglieder können das Transkript auch im Ticket exportieren.
