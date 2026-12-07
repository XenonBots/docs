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

Free und Premium umfassen bis zu **25 Tickettypen**, Formulare mit bis zu **fünf Fragen pro Typ**, Teamfunktionen, Öffnungszeiten, Protokolle und Transkripte. Im kostenlosen Tarif kann jedes Mitglied ein offenes Ticket haben. Panelbilder dürfen bis zu 2 MB groß sein. Premium bietet einstellbare Limits, Supportbewertungen, Schließen nach Alter, Inaktivität oder Austritt des Erstellers und das automatische Löschen geschlossener Tickets.

Öffne auf der Ticketpanel-Seite **Additional ticket panels → New panel**, um ein weiteres Panel zu veröffentlichen. Wähle den Kanal, gib einen Titel und eine Beschreibung ein und wähle gespeicherte Tickettypen für Schaltflächen oder ein Auswahlmenü. Mit **Edit** aktualisierst du die Discord-Nachricht, mit **Remove** entfernst du sie. Jedes Panel verwendet die Kategorien und Supportrollen seiner Tickettypen.

Bei voller Kategorie kann der Bot benachrichtigen oder eine Ausweichkategorie nutzen. Siehe [Berechtigungen](permissions.md) und [Variablen](message-variables.md).

Bei einer Wiedereröffnung zeigt die Karte die Ticketnummer und wer das Ticket geöffnet und erneut geöffnet hat. Wenn Transkripte aktiviert sind und ein Zielkanal festgelegt wurde, erscheint dort beim Schließen eine Karte mit den beteiligten Personen und der HTML-Datei. Der Bot braucht in diesem Kanal **Dateien anhängen**. Berechtigte Supportmitglieder können das Transkript auch im Ticket exportieren.
