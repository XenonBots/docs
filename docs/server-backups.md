---
title: "Server backups and restore"
---

Server backups are a [XenonBots Premium](premium.md) feature. As the Discord server owner, open the [dashboard](https://xenonbots.com/dashboard), select your server, then open **Logs & Actions → Backups**.

## What a backup saves

A snapshot saves supported server settings, categories, channels, roles, their positions, and permissions. To also save which members have each role, turn on **Include members’ role assignments in new snapshots** before creating the backup. Messages and attachments are excluded.

## Schedule and limits

- **Automatic backups** are enabled for existing and newly subscribed Premium servers. The first backup is due at the next scheduled slot. Backups are scheduled at **00:00 and 12:00 UTC** every day. The dashboard shows the next backup in your local time.
- **Pause schedule** stops automatic backups. Scheduling also stops if Premium expires and resumes when Premium returns, provided you haven’t paused it manually.
- **Retention** is seven days. You can have up to **14 automatic and 2 manual backups** per server. Once a new copy is saved, it replaces the oldest copy of the same type if that type has reached its limit.
- **Back up now** allows up to **two successful manual backups in any rolling 24 hours**, with at least **one hour between accepted attempts**. A failed attempt counts toward the cooldown. Only successful manual backups count toward the 24-hour limit. The dashboard shows the remaining allowance and the next available time.

Only one backup or restore can be queued or in progress for a server at a time. Scheduled backups and temporary copies created before restoration are separate from your manual allowance.

## Restore from a backup

1. Under **Saved snapshots**, click **Select** beside the backup you want. This loads the restore options without changing the server.
2. Set **Restore scope** to **Full server structure**, **One category**, **One channel**, or **One role**. A category restore includes its saved channels. For a full restore or a single role, you can reapply saved roles to members who are still in the server if the snapshot includes their assignments.
3. Click **Preview restore** to review what XenonBots will create, update, or skip. Check the bot’s access and role position if the preview flags permissions.
4. Click **Confirm restore** to queue the changes. Check the dashboard for progress and skipped items.

A full restore recreates missing items and updates supported settings on existing ones. Channels and roles added after the backup are kept. Discord gives newly recreated channels and roles new IDs, so check any external integrations that reference the old IDs.

XenonBots saves a temporary copy before applying a restore. It is kept for up to 24 hours after the restore finishes and is hidden from the saved snapshots list. If you open Backups from a Premium [Anti-Nuke](automod-antinuke.md) alert, XenonBots selects the newest available backup taken before the incident, when one exists.
