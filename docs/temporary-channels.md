---
title: "Temporary voice channels"
---

Let members open temporary rooms from a designated voice channel.

1. Create a voice channel for members to join to create a room, and choose the category where rooms should appear.
2. Open **Temporary Channels**. Select the trigger channel and category, review the available settings, and save.
3. Join the trigger channel and check that a room opens in the selected category.

If no room appears, check the selected trigger and that XenonBots can manage channels and move members in the relevant area. See [permissions](permissions.md).

## Publish the room controls

Select the voice trigger and the category for new rooms. Then choose a text channel for the control message. Set a room-name template, default user limit, privacy, and how long a room may stay empty before cleanup. Save and use **Send interface** to post the controls. Select buttons or a dropdown and enable the actions members should see.

## Test room creation and cleanup

Join the trigger channel as a member. Use the control message to test permitted actions, such as renaming the room, changing capacity, or toggling privacy. Make sure the bot can manage channels and move members under the chosen category. Leave the room empty and wait for the configured deletion delay. The module requires Premium. See [room name variables](message-variables.md).
