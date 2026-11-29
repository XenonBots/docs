---
title: "Social alerts"
---

import GuideImage from '@site/src/components/GuideImage';

Post a message in Discord when a YouTube channel uploads a public video. YouTube alerts require Premium on this server.

## 1. Open YouTube Alerts

Choose the server, then open **Social Alerts → YouTube Alerts**.

## 2. Set the source and destination

Enter the public YouTube channel URL or handle. Select a channel such as `#video-alerts`, and enable the alert.

<GuideImage name="youtube-alert" alt={"The source field is the YouTube channel. The alert channel is where Discord will receive the post."}>
  The source field is the YouTube channel. The alert channel is where Discord will receive the post.
</GuideImage>

## 3. Save and verify a new upload

Use `{title}` and `{url}` in the notification, then save. Look for the next public upload in the selected channel.

:::note Next steps

Other providers marked Coming Soon are awaiting release. See [message variables](message-variables.md) to personalize the alert.

:::

## Message and delivery

Use `{title}` and `{url}` in the message or the available formatted fields. Check [message variables](message-variables.md) for more. Choose whether to mention `@everyone` or `@here` and confirm the bot has permission for any mention. For a missing notification, check the source, destination, entitlement, and channel permissions. Check with a fresh public video from the selected source.
