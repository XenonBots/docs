---
title: "Welcome & Goodbye"
---

import GuideImage from '@site/src/components/GuideImage';

Send a message in Discord when someone joins or leaves your server.

## 1. Open the module

Select your server, open **Welcome & Goodbye** in the sidebar, and turn on the switch at the top.

<GuideImage name="dashboard-menu" alt={"Open the highlighted module to find the top switch."}>
  Open the highlighted module to find the top switch.
</GuideImage>

## 2. Set up the welcome message

Turn on **Welcome message**. Paste the example, choose **Send to a channel**, and select `#welcome` or your own channel.

```text
Hey {user}, welcome to {server}! 👋
```

<GuideImage name="welcome-message" alt={"The bottom selector chooses the destination for new-member messages."}>
  The bottom selector chooses the destination for new-member messages.
</GuideImage>

## 3. Set up the goodbye message

Turn on **Goodbye message**, enter the text and select `#goodbye` or your own channel.

```text
{userName} has left the server. Take care!
```

<GuideImage name="goodbye-message" alt={"The goodbye switch and channel are configured separately."}>
  The goodbye switch and channel are configured separately.
</GuideImage>

## 4. Save and check in Discord

Click **Save changes**. A new member joining should receive a welcome in the selected channel. When someone leaves, the goodbye message should appear in its own channel.

:::tip What you should see

Use `{user}` for a mention and `{userName}` for a plain name. See [more message variables](message-variables.md).

:::

## Delivery, cards, and join roles

Select **Send as DM** to greet members privately or **Send to a channel** for a public welcome. A member’s Discord privacy settings can block DMs. The goodbye message always has its own channel. In **Welcome card**, select a transparent background, image, or gradient. Enable and position the avatar, username, and text in the preview. Choose whether to send the card with the welcome message or before it, then save. For **Auto roles**, set the roles for all joins and any additional bot roles. XenonBots needs **Manage Roles** and must be above each assigned role.

Test with a new join and a departure. Check the welcome and goodbye toggles and destinations separately. See [message variables](message-variables.md) for copyable templates.
