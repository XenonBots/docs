---
title: "Destek talebi panelini ayarlama"
---

import GuideImage from '@site/src/components/GuideImage';

Üyelerin özel bir destek kanalı açabileceği bir düğme oluşturun.

## 1. Kanal, kategori ve rol hazırlayın

Panel için `#support`, bilet kategorisi ve destek rolü oluşturun. Bota kategoride kanalları yönetme izni verin.

## 2. Bilet panelini ayarlayın

Biletleri açıp modülü etkinleştirin. Panel kanalı olarak `#support` seçin. Açma düğmesini, kategoriyi ve destek rollerini ayarlayıp önizleyin.

<GuideImage name="ticket-panel" alt={"Panel kanalı düğmeyi gösterir. Kategori özel bilet kanallarını içerir."}>
  Panel kanalı düğmeyi gösterir. Kategori özel bilet kanallarını içerir.
</GuideImage>

## 3. Kaydedip bir bilet deneyin

Paneli yayımlamak veya güncellemek için kaydedin. Discord’da `#support` kanalındaki düğmeyi deneyin ve ekibin yanıt verebildiğini doğrulayın.

:::tip Beklenen sonuç

Panel `#support` kanalındadır. Her bilet açan üyeye ve atanan destek ekibine açıktır.

:::

## Panel, yönlendirme ve destek akışı

Davranış ve koruma bölümünden sınırları, açılış saatlerini, bekleme süresini ve otomatik kapatma ya da silmeyi düzenleyin. Açılış ve kapanış metinleri sistem mesajlarındadır. Kayıt ve dökümleri ekibe gönderin. Ücretsiz plan düğmeler veya seçim menüsüyle **3 destek talebi türüne**, **Components V2** paneline, 2 MB’a kadar görsellere ve türe göre açılış ile kapanış mesajlarına izin verir. Her üyenin bir açık talebi olabilir. Ücretsiz plan ekip araçlarını, sistem mesajlarını, talep kayıtlarını ve sohbet dökümlerini de içerir. Premium 25 türe kadar destek, açılış öncesi sorular, ayarlanabilir açık talep sınırları, destek değerlendirmeleri ve otomatik kapatma ve silme sunar. Kategori dolunca ayara göre uyarı verilir veya ek kategori kullanılır. [İzinler](permissions.md) ve [değişkenlere](message-variables.md) bakın.

Bir destek talebi yeniden açıldığında kart talep numarasını, ilk açan kişiyi ve yeniden açan görevliyi gösterir. Sohbet kayıtları etkinse ve bir hedef kanal seçildiyse kapatma işlemi, ilgili kişileri ve HTML dosyasını içeren bir kart gönderir. Botun bu kanalda **Dosya Ekle** izni olmalıdır. Yetkili ekip üyeleri sohbet kaydını talep kanalından da dışa aktarabilir.
