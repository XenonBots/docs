---
title: "Embeds and automatic replies"
---

Use **Embed Messages** for information that should remain visible, such as rules or a support menu. Use **Auto Responder** for repeated questions.

## Create an embed

Open **Embed Messages**, create a message, fill in its title and description, and preview it. Select a channel before using the send option. Start with a test channel so you can verify the finished message.

## Create an automatic reply

Open **Auto Responder** and add a rule. Enter the trigger and reply, pick a matching mode and channel restrictions where available, and save. Test both the exact prompt and a normal message that should behave as usual.

Example reply for a help keyword:

```text
Need assistance? Open a ticket in the support channel.
```

## Publish and test a real message

In the dashboard this module is called **Components V2 Messages**. Choose the destination, then edit the title, body, color, media, fields or buttons shown by the editor. Preview what Discord will receive. Save the draft separately from sending, and verify the message in the chosen channel with an appropriate member role.

For an automated reply, use exact matching for a keyword such as `help`. Turn on partial matching only when you want the response to fire within a longer message. Optionally send it as a reply, add random responses, and restrict roles or channels. **Delete trigger message after responding** requires Manage Messages and runs after successful delivery. See [message variables](message-variables.md).
