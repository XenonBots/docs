---
title: "Command reference"
---

## Read the command table

Type `/` in Discord and choose the XenonBots app when several bots expose the same command. The table uses English command and option names. Discord may display localized names or a server alias. Fields inside `[]` are required, and fields inside `()` are optional. Select members and channels using Discord’s picker.

## General commands

| Command | What it does |
| --- | --- |
| `/help` | Open XenonBots help and links |
| `/ping` | Check bot latency |
| `/user (user)` | Show member and account details |
| `/server` | Show details about this server |
| `/avatar (user)` | Show a user’s avatar |
| `/banner (user)` | Show an available profile banner |
| `/profile (user)` | Show a member’s level and XP profile |
| `/rank (user)` | Show a member’s XP and level card |
| `/top` | Show the ten leading members by total XP |
| `/daily` | Claim 100 XP once per 24 hours |
| `/rep [user]` | Give reputation to another member |
| `/roll (sides)` | Roll a die, with six sides by default |
| `/moveme [channel]` | Move yourself to a voice channel from your current voice channel |
| `/vote` | Get the XenonBots voting link |

## Staff commands

| Command | What it does |
| --- | --- |
| `/ban [member] (reason) (delete_days)` | Ban a member and optionally delete recent messages |
| `/unban [user_id] (reason)` | Remove a ban using the user’s Discord ID |
| `/kick [member] (reason)` | Remove a member from the server |
| `/timeout [member] [minutes] (reason)` | Apply a Discord timeout |
| `/untimeout [member] (reason)` | Remove a Discord timeout |
| `/clear [amount]` | Bulk delete up to 100 recent messages from the current channel |
| `/purge [amount]` | Bulk delete recent messages from the current channel |
| `/announce [message] (channel)` | Send a formatted announcement |
| `/roles [member] [role] (reason)` | Assign an existing role to a member |
| `/lock` | Prevent the opener from sending messages or files in an open ticket |
| `/ticket-blacklist add [member] (reason)` | Block a member from opening tickets |
| `/ticket-blacklist remove [member]` | Restore a member’s ability to open tickets |
| `/ticket-blacklist check [member]` | Check a member’s ticket blacklist status |
| `/ticket-blacklist list` | List recent blacklist entries |
| `/giveaway start [prize] (duration_minutes) (winners) (channel)` | Start a giveaway |
| `/giveaway end [id]` | End an active giveaway by giveaway or message ID |

## Examples

Try `/rank` to check your own XP. To clean a test channel, choose `/clear` and set `amount` to `5`. The command skips messages Discord cannot bulk-delete. To start a test giveaway, choose `/giveaway start`, set `prize` to `Test`, and choose your test channel. See [command access](command-settings.md) if an action is denied.

Giveaway commands require **Manage Server**. Ticket blacklist commands require **Manage Server** or a configured blacklist manager role. The relevant module must be enabled.
