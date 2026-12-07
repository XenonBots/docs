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

Ücretsiz ve Premium planlarda en fazla **25 destek talebi türü**, tür başına en fazla **beş soru** içeren formlar, ekip araçları, çalışma saatleri, kayıtlar ve sohbet dökümleri bulunur. Ücretsiz planda her üye bir talebi açık tutabilir ve pano görselleri en fazla 2 MB olabilir. Premium, ayarlanabilir sınırlar, değerlendirmeler, talep yaşına, hareketsizliğe veya talebi açan üyenin ayrılmasına göre kapatma ve kapalı talepleri otomatik silme ekler.

Başka bir pano yayımlamak için destek talebi panosu sayfasından **Additional ticket panels → New panel** seçeneğini açın. Kanalı seçin, başlık ve açıklama girin, ardından düğme veya seçim menüsü olarak gösterilecek kayıtlı türleri belirleyin. Discord mesajını güncellemek için **Edit**, kaldırmak için **Remove** seçeneğini kullanın. Her pano, türlerin yapılandırılmış kategorilerini ve destek rollerini kullanır.

Kategori dolunca ayara göre uyarı verilir veya ek kategori kullanılır. [İzinler](permissions.md) ve [değişkenlere](message-variables.md) bakın.

Bir destek talebi yeniden açıldığında kart talep numarasını, ilk açan kişiyi ve yeniden açan görevliyi gösterir. Sohbet kayıtları etkinse ve bir hedef kanal seçildiyse kapatma işlemi, ilgili kişileri ve HTML dosyasını içeren bir kart gönderir. Botun bu kanalda **Dosya Ekle** izni olmalıdır. Yetkili ekip üyeleri sohbet kaydını talep kanalından da dışa aktarabilir.
