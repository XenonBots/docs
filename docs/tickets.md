---
title: "Set up a ticket panel"
---

Use **Ticketing** to publish the message members use to open support tickets. Prepare a member-facing channel for the panel, a Discord category for new tickets, and a staff role.

1. Open **Ticketing** and enable the system.
2. In the settings, select the category and staff role and review who can access new tickets.
3. In **Panel**, select the channel and write the message and button text. Save and use the panel publishing action.
4. Open a ticket in Discord to confirm staff can see it. Close it and verify the destination if ticket logs are enabled.

Suggested panel text: **Need help? Open a ticket and tell us what you need.**

If members see the panel and get an error opening tickets, check the bot's permissions on the ticket category and whether there is room for another channel.

## Panel, routing, and staff workflow

In **Ticket panel**, configure text and a launcher. Choose its category, staff roles, label, and optional emoji. Premium can use multiple launchers, a dropdown, and required questions. Save, then send the panel to a channel visible to members. Check each launcher with a member account and confirm a regular member cannot see someone else’s ticket.

Use **Behavior & protection** for open-ticket limits, opening hours, cooldown, and automatic closing or deletion. Use **System messages** for open and close text and **Ticket logs** for staff records and transcripts where available. Free servers have one button and one open ticket per member. If a category fills up, the launcher can notify the requester or use an overflow category if configured and Discord permits it. See [permissions](permissions.md) and [message variables](message-variables.md).
