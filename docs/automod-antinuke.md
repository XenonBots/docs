---
title: "AutoMod and Anti-Nuke"
---

import GuideImage from '@site/src/components/GuideImage';

Use AutoMod for messages and Server Protection for administrative actions.

## 1. Start with one AutoMod rule

Open **Security → Automod** and enable it. Choose a rule such as **Message Burst**. Open **Edit**, set the action, and save.

<GuideImage name="automod-rules" alt={"The switch turns on the rule. Edit opens the rule’s own settings."}>
  The switch turns on the rule. Edit opens the rule’s own settings.
</GuideImage>

## 2. Check the result

Select a staff alert channel if you need alerts. Test in a dedicated channel using a role subject to the rule.

## 3. Configure Server Protection separately

Open **Server Protection**, then enable only the rules you need. Verify the bot can view the audit log and perform the selected actions.

:::note Next steps

Review [Logs](logs.md) and [Server bots](server-bots.md) for alerts and approved integrations.

:::

## Rules, alerts, and plan availability

For AutoMod, select a rule, set its threshold where available, choose the action and review channel or role exemptions. Set an alert destination and enable alerts on the relevant rules. Free includes spam, duplicate text, mass mentions, and Discord-invite protections. Additional rules such as custom word filters, external-link filters, and member-profile checks use Premium options.

In **Server Protection**, configure Anti-Nuke’s rate-limited and instant rules independently. Free includes Anti Ban, Anti Kick, and Anti Bot Add. Check the audit-log permission, ability to apply the selected action, and [which bots are allowed](server-bots.md) before enabling enforcement on a live server. For missed alerts check the rule toggle, destination, event permissions and exemptions. See [moderation history](moderation-history.md).
