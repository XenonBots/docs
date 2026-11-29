---
title: "Gömülü mesajlar ve otomatik yanıtlar"
---

import GuideImage from '@site/src/components/GuideImage';

Sık sorulan bir soruya yanıt ayarlayın veya biçimlendirilmiş mesaj yayımlayın.

## 1. Otomatik yanıtı açın

Modülü etkinleştirin ve yanıt ekleyin.

## 2. Tetikleyici ve yanıt yazın

Tetikleyici olarak `help` girin, yanıtı yazın ve test kanalında tam eşleşme kullanın.

```text
Yardıma mı ihtiyacın var? #support kanalında bilet aç.
```

<GuideImage name="auto-reply" alt={"Üye tetikleyiciyi yazar. XenonBots yanıtı gönderir."}>
  Üye tetikleyiciyi yazar. XenonBots yanıtı gönderir.
</GuideImage>

## 3. Kaydedip deneyin

Kaydedin ve izinli kanala `help` yazın.

:::note Sonraki adım

Kalıcı duyuru için Components V2 Messages’ı açın, kanal ve metni seçin, önizleyip gönderin.

:::

## Mesajı yayımlama ve deneme

Panelde Components V2 Messages bölümünü açın. Kanalı seçip başlık, içerik, renk, medya veya düğmeleri düzenleyin. Önizlemeyi inceleyin. Taslağı kaydedip gönderin ve ilgili üye rolüyle görünürlüğünü kontrol edin.

`help` gibi bir sözcük için tam eşleşme kullanın. Sözcük bir cümlenin içindeyken de yanıt istiyorsanız kısmi eşleşmeyi açın. Rastgele yanıtlar ve rol ya da kanal kısıtları ekleyebilirsiniz. Tetikleyiciyi silmek Mesajları Yönet izni gerektirir ve yanıt gönderildikten sonra gerçekleşir. [Değişkenlere](message-variables.md) bakın.
