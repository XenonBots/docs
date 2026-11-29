---
title: "Bot permissions and role order"
---

Discord applies role order and channel permissions to bot actions.

| Feature | What to check |
| --- | --- |
| Messages and logs | The bot can view and send in the destination channel. Allow embeds or attachments when the message requires them. |
| Tickets and temporary channels | The bot can manage channels in the selected category. Staff and members can see the channels intended for them. |
| Role rewards and moderation | Move the bot's role above the roles it should assign or manage. Review relevant moderation permissions. |
| Audit-log-based protections | Confirm the bot can view the audit log and perform the configured action. |

## Check a single channel

Open its permissions in Discord and inspect the XenonBots role. If the channel follows its category permissions, check the category too. Use a staff-only channel for private logs.
