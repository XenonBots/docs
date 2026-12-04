---
title: "Invite tracking and boost alerts"
---

## Review Discord invites

Open **Security → Invite Tracker**, enable tracking, and save. Give XenonBots **Manage Server** so it can read invite usage. The invite links table shows the codes, creators, usage counts, and expiry dates available from Discord.

The **Tracked joins** count and the inviter leaderboard use confirmed joins observed after tracking starts. The links table shows Discord’s total uses for each available link, including uses before tracking started. When several links change at once or a single-use link disappears, the bot gives credit only if it can match the join with confidence.

Enable the invite log and select a channel to see confirmed referrals. With Premium, you can configure role rewards and choose how to credit confirmed referrals on repeat joins. Move the bot’s highest role above each reward role and give it **Manage Roles**. See [bot permissions](permissions.md) if the list is empty or a reward is missing.

## Configure boost alerts

Open **Security → Boost alerts** to enable monitoring and optionally select a fallback text or announcement channel. The server owner receives the alert by DM. If Discord refuses the DM, the bot can use the configured channel with the required permissions.

A drop to 14 can trigger a warning. A drop below 14 or the loss of Level 3 triggers a critical alert. Recovery alerts are optional. The card shows the previous and current boost counts when available, the Level 3 target, the server level, and an **Open server** button. Use the preview to see each state in the bot’s language for the server. Saving starts monitoring future changes.
