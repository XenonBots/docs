---
title: "Send event logs to staff"
---

Use **Logs** to send useful server events to channels your team can review.

1. Create a staff-only channel such as `#staff-logs`.
2. Open **Logs** in your server's dashboard and enable the event types you want.
3. Set the destination for each selected group or event and save.
4. Trigger an ordinary test event, such as editing a message in an agreed test channel, when that type is enabled.

For a large server, route moderation and member events to different channels. If an event is missing, check its own setting and the destination's [permissions](permissions.md).

## Choose events and review delivery

Start with a private staff channel. Give the bot **View Channel**, **Send Messages**, and **Embed Links**, then enable Logs and choose the channel and color for each event you need. Free covers core moderation, member and message events. Open [moderation history](moderation-history.md) to review activity in the dashboard.

## Fix paused events

A log event can pause when its channel is missing or unsuitable. Select an available channel and save to resume. Run a test event after saving and check its channel, permissions and toggle. Staff channels for message edit and delete logs should have restricted access because the entries can include message content.
