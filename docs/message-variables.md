---
title: "Message variables"
---

Copy a variable with its braces and capitalization. XenonBots replaces it when the relevant event occurs. Use the variables for the specific message you are editing.

| Message | Variables | Value |
| --- | --- | --- |
| [Welcome and goodbye](welcome-goodbye.md) | `{user}`, `{userName}`, `{memberCount}`, `{server}` | Mention, plain username, member count, server name |
| [Auto Responder](embeds-auto-responder.md) | `{user}`, `{userName}`, `{server}` | Mention, plain username and server name |
| [Level-up message](levels-giveaways.md) | `{user}`, `{userName}`, `{level}`, `{xp}`, `{server}` | Member identity, level, total XP and server name |
| [Giveaway message](levels-giveaways.md) | `{prize}`, `{winners}`, `{entries}`, `{host}`, `{guild}`, `{startsAt}`, `{endsAt}`, `{giveawayId}` | Prize, counts, host, server, timestamps and ID |
| [Ticket system messages](tickets.md) | `{user}`, `{userName}`, `{ticket}`, `{category}`, `{staff}` | Opener, ticket number, type and staff where available |
| [AutoMod alert](automod-antinuke.md) | `{user}`, `{rule}`, `{action}`, `{reason}` | Member, rule, action and cause |
| [YouTube alert](social-alerts.md) | `{title}`, `{url}`, `{source}`, `{provider}`, `{guild}` | Video title, link, source, provider and server |
| [Voice room name](temporary-channels.md) | `{user}`, `{username}` | Display name and username |

## Examples

```text
Welcome {user} to {server}! You are member {memberCount}.
```

```text
{user}, you reached level {level}!
```

```text
New video from {source}
{title}
{url}
```

## Find a variable that stays as text

Check spelling and the message type. Save and run a new event to check the result in Discord. For template fields that also accept normal text, keep just the variables you need.
