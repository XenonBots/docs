---
title: "Temporary voice channels"
---

import GuideImage from '@site/src/components/GuideImage';

Let members create a personal voice room by joining one voice channel. This module requires Premium.

## 1. Set up the destination

Create a **Voice rooms** category, a **Join to create** voice channel, and a text channel such as `#room-controls`.

## 2. Choose all three in the dashboard

Open **Temporary Channels**, turn it on, and select the category, voice trigger, and interface channel.

<GuideImage name="voice-settings" alt={"From Basic settings, choose where rooms are created and where controls are posted."}>
  From Basic settings, choose where rooms are created and where controls are posted.
</GuideImage>

## 3. Save, send the interface, and join

Save the settings. Use **Send interface** to post the controls. Join the trigger channel to confirm the bot creates and moves you into a room.

:::tip What you should see

If it does not move you, check [channel permissions](permissions.md), including Manage Channels and Move Members.

:::

## Publish the room controls

Select the voice trigger and the category for new rooms. Then choose a text channel for the control message. Set a room-name template, default user limit, privacy, and how long a room may stay empty before cleanup. Save and use **Send interface** to post the controls. Select buttons or a dropdown and enable the actions members should see.

## Test room creation and cleanup

Join the trigger channel as a member. Use the control message to test permitted actions, such as renaming the room, changing capacity, or toggling privacy. Make sure the bot can manage channels and move members under the chosen category. Leave the room empty and wait for the configured deletion delay. The module requires Premium. See [room name variables](message-variables.md).
