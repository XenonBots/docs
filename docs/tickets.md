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

Free and Premium both include up to **25 ticket types**, intake forms with up to **five questions per type**, staff controls, opening hours, logs, and transcripts. Free allows one open ticket per member and panel images up to 2 MB. Premium adds configurable ticket limits, support ratings, closing by age or inactivity, closing when the opener leaves, and automatic deletion of closed tickets.

To publish another launcher, open **Additional ticket panels → New panel** in the ticket panel page. Choose a channel, enter a title and description, and select the saved ticket types to show as buttons or as a Select menu. Use **Edit** to update the Discord message or **Remove** to unpublish it. Each panel uses the server’s ticket types and their configured categories and support roles.

If a category fills up, the launcher can notify the requester or use an overflow category if configured and Discord permits it. See [permissions](permissions.md) and [message variables](message-variables.md).

When staff reopen a ticket, the notice shows the ticket number, who opened it, and who reopened it. If transcripts are enabled and a destination channel is configured, closing a ticket posts a transcript card with the people involved and the HTML file. The bot needs **Attach Files** in that channel. Authorized staff can also export the transcript from the ticket.
