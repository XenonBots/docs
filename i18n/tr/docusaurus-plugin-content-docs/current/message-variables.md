---
title: "Mesaj değişkenleri"
---

Değişkeni süslü ayraçları ve harf biçimiyle birlikte kopyalayın. XenonBots ilgili olayda değerini yerleştirir. Düzenlediğiniz mesaja ait değişkenleri kullanın.

| Mesaj | Değişkenler | Değer |
| --- | --- | --- |
| [Karşılama ve veda](welcome-goodbye.md) | `{user}`, `{userName}`, `{memberCount}`, `{server}` | Etiket, kullanıcı adı, üye sayısı ve sunucu |
| [Otomatik yanıt](embeds-auto-responder.md) | `{user}`, `{userName}`, `{server}` | Etiket, kullanıcı adı ve sunucu |
| [Seviye mesajı](levels-giveaways.md) | `{user}`, `{userName}`, `{level}`, `{xp}`, `{server}` | Üye kimliği, seviye, toplam XP ve sunucu |
| [Çekiliş mesajı](levels-giveaways.md) | `{prize}`, `{winners}`, `{entries}`, `{host}`, `{guild}`, `{startsAt}`, `{endsAt}`, `{giveawayId}` | Ödül, sayılar, düzenleyen, sunucu, zaman ve kimlik |
| [Bilet sistemi mesajları](tickets.md) | `{user}`, `{userName}`, `{ticket}`, `{category}`, `{staff}` | Açan üye, numara, tür ve varsa yetkili |
| [AutoMod uyarısı](automod-antinuke.md) | `{user}`, `{rule}`, `{action}`, `{reason}` | Üye, kural, işlem ve neden |
| [YouTube uyarısı](social-alerts.md) | `{title}`, `{url}`, `{source}`, `{provider}`, `{guild}` | Başlık, bağlantı, kaynak, platform ve sunucu |
| [Ses odası adı](temporary-channels.md) | `{user}`, `{username}` | Görünen ad ve kullanıcı adı |

## Örnekler

```text
{user}, {server} sunucusuna hoş geldin! {memberCount}. üyemizsin.
```

```text
{user}, {level}. seviyeye ulaştın!
```

```text
{source} yeni bir video yayımladı
{title}
{url}
```

## Değişken metin olarak görünüyorsa

Yazımı ve mesaj türünü kontrol edin. Kaydedip sonucu görmek için Discord’da yeni bir olay tetikleyin. Yalnızca gerekli değişkenleri kullanın.
