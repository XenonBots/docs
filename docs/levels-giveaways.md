---
title: "Levels and giveaways"
---

import GuideImage from '@site/src/components/GuideImage';

Give active members role rewards or run a giveaway from the dashboard.

## 1. Choose how members earn XP

Open **Levels** with Premium active. Enable the module, select the text or voice activity you want to count, and choose a level-up channel.

## 2. Add one level reward

Open **Rewards**. Pick a level and role, such as Member at level 5. Move the bot’s role above the reward role. Save and check progress with `/rank`.

<GuideImage name="level-reward" alt={"A reward links a level to a Discord role."}>
  A reward links a level to a Discord role.
</GuideImage>

## 3. Create a giveaway

Open **Giveaway → Create giveaway**. Enter the prize, channel and duration, then create it. Open **All giveaways** to verify its status.

:::note Next steps

For a first test, use a private channel where your team can check the giveaway message and entry button.

:::

## XP rewards and giveaway lifecycle

In the leveling module, configure eligible text and voice activity and add exclusions for roles or channels that should receive no XP. Pick a level-up channel or configure the available delivery option. Add a role reward with a level, check the bot’s role order, and compare the result with `/rank` or `/top`. For the notification use `{user}` and `{level}`.

In **Create giveaway**, set a prize, channel and duration. Use **All giveaways** to check its status. Premium also offers scheduled starts, custom giveaway messages, multiple winners and message-count requirements. Check the displayed start and end times before saving a scheduled giveaway. See the [command reference](commands.md) and [message variables](message-variables.md).

When the giveaway ends, the bot updates the original card with the result in the bot’s language for the server. Winners are mentioned in a short message in the giveaway channel that links to the result. If the original post was deleted, the bot can post a replacement card when it has permission.
