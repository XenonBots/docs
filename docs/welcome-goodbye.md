---
title: "Welcome & Goodbye"
---

Send a welcome or goodbye message to a Discord channel when a member joins or leaves.

1. Select your server, open **Welcome & Goodbye**, and turn on the module.
2. Enable **Welcome message**, choose **Send to a channel**, and select your channel.
3. Enable **Goodbye message**, select a destination, and set the text independently.
4. Click **Save changes**.

## Copyable messages

Welcome:

```text
Hey {user}, welcome to {server}! 👋
```

Goodbye:

```text
{userName} has left the server. Take care!
```

Use `{user}` to render a Discord mention, `{userName}` for a plain name, and `{server}` for the server name. If the goodbye message is missing, check that its own toggle and destination are set and that the bot can send there.

## Delivery, cards, and join roles

Select **Send as DM** to greet members privately or **Send to a channel** for a public welcome. A member’s Discord privacy settings can block DMs. The goodbye message always has its own channel. In **Welcome card**, select a transparent background, image, or gradient. Enable and position the avatar, username, and text in the preview. Choose whether to send the card with the welcome message or before it, then save. For **Auto roles**, set the roles for all joins and any additional bot roles. XenonBots needs **Manage Roles** and must be above each assigned role.

Test with a new join and a departure. Check the welcome and goodbye toggles and destinations separately. See [message variables](message-variables.md) for copyable templates.
