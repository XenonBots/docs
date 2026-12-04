---
title: "Seviyeler ve çekilişler"
---

import GuideImage from '@site/src/components/GuideImage';

Etkin üyeleri ödüllendirin veya panelde çekiliş düzenleyin.

## 1. XP kazanımını ayarlayın

Premium ile seviyeleri açın ve modülü etkinleştirin. Metin veya ses etkinliği ve bildirim kanalı seçin.

## 2. Rol ödülü ekleyin

Ödüllerden seviye ve rol seçin. Botu rolün üstüne alıp kaydedin ve `/rank` ile kontrol edin.

<GuideImage name="level-reward" alt={"Ödül, seviyeyi Discord rolüne bağlar."}>
  Ödül, seviyeyi Discord rolüne bağlar.
</GuideImage>

## 3. Çekiliş oluşturun

Ödül, kanal ve süre girip çekiliş oluşturun. Listeden durumunu doğrulayın.

:::note Sonraki adım

Özel kanalda mesajı ve katılma düğmesini deneyin.

:::

## XP ödülleri ve çekiliş akışı

XP kazandıran yazılı ve sesli etkinlikleri seçin. Hariç tutulacak rol ve kanalları belirleyin. Bildirim kanalı, seviye ve ödül rolünü seçin. Rol sırasını kontrol edip `/rank` veya `/top` ile XP’ye bakın. Seviye mesajında `{user}` ve `{level}` kullanabilirsiniz.

Çekiliş oluştururken ödülü, kanalı ve süreyi belirleyin. Durumu Tüm çekilişler bölümünden izleyin. Premium zamanlama, özel mesaj, birden fazla kazanan ve mesaj sayısı koşulları sunar. Kaydetmeden önce başlangıç ve bitiş saatlerini kontrol edin. [Komutlara](commands.md) ve [değişkenlere](message-variables.md) bakın.

Çekiliş bittiğinde bot ilk kartı seçili dildeki sonuçla günceller. Kazananlar, çekiliş kanalındaki kısa bir mesajda sonuç bağlantısıyla birlikte etiketlenir. Asıl mesaj silindiyse bot, izni varsa yeni bir sonuç kartı gönderebilir.
