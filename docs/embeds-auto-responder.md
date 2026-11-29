---
title: "Embeds and automatic replies"
---

import GuideImage from '@site/src/components/GuideImage';

Set up a reply for a repeated question, or publish a formatted message you can keep in a channel.

## 1. Open Auto Responder

Select **Auto Responder** in the sidebar, enable it, then click **Add response**.

## 2. Enter a keyword and response

Enter `help` in Trigger and write a reply. Use exact matching and choose a test channel for your first rule.

```text
Need help? Open a ticket in #support.
```

<GuideImage name="auto-reply" alt={"The trigger is what a member types. The response is what XenonBots sends."}>
  The trigger is what a member types. The response is what XenonBots sends.
</GuideImage>

## 3. Save and type the trigger

Save. Type `help` in the enabled channel and confirm the reply arrives.

:::note Next steps

For a message you want members to refer back to, use **Components V2 Messages**. Choose a channel, fill in the title and body, preview it, and send.

:::

## Publish and test a real message

In the dashboard this module is called **Components V2 Messages**. Choose the destination, then edit the title, body, color, media, fields or buttons shown by the editor. Preview what Discord will receive. Save the draft separately from sending, and verify the message in the chosen channel with an appropriate member role.

For an automated reply, use exact matching for a keyword such as `help`. Turn on partial matching only when you want the response to fire within a longer message. Optionally send it as a reply, add random responses, and restrict roles or channels. **Delete trigger message after responding** requires Manage Messages and runs after successful delivery. See [message variables](message-variables.md).
