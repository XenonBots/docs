---
title: "Troubleshooting and support"
---

| Symptom | First check |
| --- | --- |
| Server unavailable in the dashboard | Confirm the signed-in Discord account and your server permissions. |
| Message or log never appears | Check the feature toggle, saved destination and channel permissions. |
| Bot cannot assign a role | Put the bot role above the role it should assign, and check its permissions. |
| Ticket panel loads but a ticket fails to open | Check the category permissions and whether the bot can create another channel there. |
| Premium still processing | Confirm Tebex completed the payment and refresh Subscriptions for the selected server. |

[Open a public bug report](https://github.com/XenonBots/community/issues/new/choose) for a reproducible issue. Use [Discord support](https://discord.gg/hp74f9JFA4) for account, billing, or server-specific assistance. Share private details only with support through the appropriate private channel.

## Reproduce the problem with a fresh event

Check the server, feature and event toggles, then save. Use a test channel and trigger a new join, command, ticket or message as appropriate. If a rule excludes a staff role, test with the intended member role. Note the expected result and Discord’s actual response.

## Find commands and share details safely

If a slash command is missing, select XenonBots in Discord’s app picker and check that the bot and command are available in that channel. Review [command access](command-settings.md). For support, send the server ID, feature, steps, approximate time, and a redacted screenshot. See the [FAQ](faq.md) for common account and plan questions.
