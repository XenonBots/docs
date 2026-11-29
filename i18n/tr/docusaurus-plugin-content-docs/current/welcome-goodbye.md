---
title: "Karşılama ve veda mesajları"
---

import GuideImage from '@site/src/components/GuideImage';

Üye katıldığında veya ayrıldığında Discord’a mesaj gönderin.

## 1. Modülü açın

Sunucuyu seçin, Karşılama ve veda modülünü açın ve üstteki düğmeyi etkinleştirin.

<GuideImage name="dashboard-menu" alt={"Çerçevedeki modülü açın."}>
  Çerçevedeki modülü açın.
</GuideImage>

## 2. Karşılama mesajı ayarlayın

Karşılamayı etkinleştirin. Örneği yapıştırın ve kanal gönderimiyle `#welcome` veya kendi kanalınızı seçin.

```text
Merhaba {user}, {server} sunucusuna hoş geldin! 👋
```

<GuideImage name="welcome-message" alt={"Alttaki seçenek karşılama kanalını belirler."}>
  Alttaki seçenek karşılama kanalını belirler.
</GuideImage>

## 3. Veda mesajı ayarlayın

Vedayı etkinleştirin, metni yazın ve `#goodbye` veya kendi kanalınızı seçin.

```text
{userName} sunucudan ayrıldı. Görüşürüz!
```

<GuideImage name="goodbye-message" alt={"Veda mesajının anahtarı ve kanalı ayrıdır."}>
  Veda mesajının anahtarı ve kanalı ayrıdır.
</GuideImage>

## 4. Kaydedip kontrol edin

Kaydedin. Yeni katılım veya ayrılık ilgili kanalda mesaj göstermeli.

:::tip Beklenen sonuç

Etiket için `{user}`, düz ad için `{userName}` kullanın. [Değişkenlere](message-variables.md) bakın.

:::

## Teslimat, karşılama kartı ve roller

Özel mesaj veya sunucudaki bir kanal seçin. Discord gizlilik ayarları özel mesajı engelleyebilir. Veda mesajının kanalı ayrıdır. Karşılama kartında şeffaf arka plan, görsel veya geçiş seçin. Avatar, ad ve metni önizlemede yerleştirip kartın mesajla birlikte mi önce mi gönderileceğini ayarlayın ve kaydedin. Otomatik rollerde yeni katılanlar ve botlar için rolleri seçin. XenonBots’un Rolleri Yönet iznine ve verilen rollerden daha üstte bir role ihtiyacı vardır.

Bir katılma ve ayrılmayı deneyip hedefleri kontrol edin. [Mesaj değişkenlerine](message-variables.md) bakın.
