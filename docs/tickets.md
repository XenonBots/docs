---
title: "Set up a ticket panel"
---

import GuideImage from '@site/src/components/GuideImage';

Give members a button that opens a private support channel.

## 1. Prepare a channel, category, and role

Create `#support` for the public panel, a **Support tickets** category for new tickets, and a **Support Team** role for staff. Give the bot permission to manage channels in the category.

## 2. Set up the ticket panel

Open **Tickets → Ticket panel** and enable Ticketing. Select `#support` as the panel channel. Configure the launcher’s label, category, and staff roles. The preview shows the member-facing message.

<GuideImage name="ticket-panel" alt={"The panel destination at the top is where everyone sees the launcher. The ticket category is where new private channels open."}>
  The panel destination at the top is where everyone sees the launcher. The ticket category is where new private channels open.
</GuideImage>

## 3. Save and open a test ticket

Click **Save changes** to post or update the panel. In Discord, open `#support` and click the button. Confirm the ticket opens and the support team can reply.

:::tip What you should see

Members see the panel in `#support`. Each ticket opens separately for its creator and the assigned support team.

:::

## Panel, routing, and staff workflow

Use **Behavior & protection** for open-ticket limits, opening hours, cooldown, and automatic closing or deletion. Use **System messages** for open and close text and **Ticket logs** for staff records and transcripts. Free servers can configure up to **3 ticket types** as buttons or a Select menu, design the panel in **Components V2**, upload images up to 2 MB, and customize each type’s open and close messages. Each member can have one open ticket. The Free plan also includes staff controls, system message templates, ticket logs, and transcripts. Premium supports up to 25 types, intake questions, configurable open-ticket limits, support ratings, and automatic closing and deletion. If a category fills up, the launcher can notify the requester or use an overflow category if configured and Discord permits it. See [permissions](permissions.md) and [message variables](message-variables.md).

When staff reopen a ticket, the notice shows the ticket number, who opened it, and who reopened it. If transcripts are enabled and a destination channel is configured, closing a ticket posts a transcript card with the people involved and the HTML file. The bot needs **Attach Files** in that channel. Authorized staff can also export the transcript from the ticket.
