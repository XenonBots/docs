---
title: "Send event logs to staff"
---

import GuideImage from '@site/src/components/GuideImage';

Send important events to a private staff channel.

## 1. Set up your log channel

Create `#staff-logs` and give XenonBots View Channel, Send Messages, and Embed Links.

## 2. Choose what to log

Open **Security → Logs**. Turn on logs, enable the events you want, and select `#staff-logs` for each one.

<GuideImage name="logs-events" alt={"Each event has a switch and its own destination. The sample enables Member Banned."}>
  Each event has a switch and its own destination. The sample enables Member Banned.
</GuideImage>

## 3. Save and check a safe event

Enable a message edit event, then edit a message in a test channel. A log entry should appear in `#staff-logs`.

:::tip What you should see

If no log arrives, reopen the event and check its switch, channel, and permissions.

:::

## Choose events and review delivery

Start with a private staff channel. Give the bot **View Channel**, **Send Messages**, and **Embed Links**, then enable Logs and choose the channel and color for each event you need. Free covers core moderation, member and message events. Open [moderation history](moderation-history.md) to review activity in the dashboard.

Event logs and protection alerts use custom XenonBots icons to identify the event, people involved, and action taken. For changes such as a nickname or channel name, compare the previous and new values in the card.

## Fix paused events

A log event can pause when its channel is missing or unsuitable. Select an available channel and save to resume. Run a test event after saving and check its channel, permissions and toggle. Staff channels for message edit and delete logs should have restricted access because the entries can include message content.
