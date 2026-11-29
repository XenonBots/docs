---
title: "متغيرات الرسائل"
---

انسخ المتغير مع الأقواس وحالة الأحرف. يستبدل XenonBots المتغير بالقيمة المناسبة عند وقوع الحدث. استخدم المتغيرات الخاصة بالرسالة التي تعدّلها.

| الرسالة | المتغيرات | القيمة |
| --- | --- | --- |
| [الترحيب والمغادرة](welcome-goodbye.md) | `{user}`, `{userName}`, `{memberCount}`, `{server}` | منشن واسم المستخدم وعدد الأعضاء واسم السيرفر |
| [الرد التلقائي](embeds-auto-responder.md) | `{user}`, `{userName}`, `{server}` | منشن واسم المستخدم واسم السيرفر |
| [رسالة المستوى](levels-giveaways.md) | `{user}`, `{userName}`, `{level}`, `{xp}`, `{server}` | هوية العضو والمستوى ومجموع XP واسم السيرفر |
| [رسالة السحب](levels-giveaways.md) | `{prize}`, `{winners}`, `{entries}`, `{host}`, `{guild}`, `{startsAt}`, `{endsAt}`, `{giveawayId}` | الجائزة والأعداد والمنظّم والسيرفر والأوقات والمعرّف |
| [رسائل نظام التذاكر](tickets.md) | `{user}`, `{userName}`, `{ticket}`, `{category}`, `{staff}` | صاحب التذكرة ورقمها ونوعها وعضو الفريق عند توفره |
| [تنبيه AutoMod](automod-antinuke.md) | `{user}`, `{rule}`, `{action}`, `{reason}` | العضو والقاعدة والإجراء والسبب |
| [تنبيه YouTube](social-alerts.md) | `{title}`, `{url}`, `{source}`, `{provider}`, `{guild}` | عنوان الفيديو ورابطه والمصدر والمنصّة والسيرفر |
| [اسم الغرفة الصوتية](temporary-channels.md) | `{user}`, `{username}` | الاسم الظاهر واسم المستخدم |

## أمثلة

```text
أهلًا {user} في {server}! أنت العضو رقم {memberCount}.
```

```text
{user} وصلت إلى المستوى {level}!
```

```text
فيديو جديد من {source}
{title}
{url}
```

## حل مشكلة ظهور المتغير كنص

تحقّق من كتابة المتغير ومن نوع الرسالة. احفظ ثم جرّب بحدث جديد لترى النتيجة في Discord. استخدم المتغيرات التي تحتاجها في كل حقل.
