---
title: "Sunucu yedekleme ve geri yükleme"
---

Sunucu yedekleme, [XenonBots Premium](premium.md) özelliğidir. Sunucu sahibi olarak [kontrol panelinde](https://xenonbots.com/tr/dashboard) sunucunu seç, ardından kayıtlar ve işlemler menüsünden **Backups** sayfasını aç.

## Neler yedeklenir?

Yedek, desteklenen sunucu ayarlarını, kategorileri, kanalları ve rolleri, bunların sırasını ve izinlerini kaydeder. Hangi üyelerin hangi rollere sahip olduğunu da kaydetmek için yeni bir yedek oluşturmadan önce üye rol atamalarını dahil etme seçeneğini aç. Mesajlar ve ekler yedekleme kapsamı dışındadır.

## Zamanlama ve sınırlar

- Otomatik zamanlama mevcut ve yeni Premium sunucular için etkinleşir. İlk yedek bir sonraki zaman diliminde planlanır. Yedekler her gün **00:00 ve 12:00 UTC** saatlerinde planlanır. Kontrol paneli sonraki zamanı yerel saatine göre gösterir.
- Zamanlamayı duraklatabilirsin. Premium sona erdiğinde zamanlama durur. Elle duraklatmadıysan Premium yeniden etkinleştiğinde devam eder.
- Yedekler **7 gün** saklanır. Her sunucuda en fazla **14 otomatik ve 2 manuel yedek** tutulur. Sınır dolduysa yeni yedek kaydedildikten sonra aynı türdeki en eski yedeğin yerini alır.
- **Back up now** ile **herhangi bir 24 saatlik kayan zaman aralığında en fazla 2 başarılı manuel yedek** oluşturabilirsin. Kabul edilen denemeler arasında **en az bir saat** olmalıdır. Başarısız denemede de bekleme süresi uygulanır. Yalnızca başarılı yedekler 24 saatlik sınıra sayılır. Kontrol paneli kalan hakkı ve bir sonraki uygun zamanı gösterir.

Sunucu başına aynı anda kuyrukta veya yürütülmekte olan tek işlem bulunabilir. Otomatik yedekler ve geri yükleme öncesi geçici kopyalar manuel kotadan bağımsızdır.

## Yedekten geri yükleme

1. Sunucuyu değiştirmeden seçenekleri açmak için istediğin yedeğin yanındaki **Select** düğmesine bas.
2. Sunucu yapısının tamamını, bir kategoriyi, bir kanalı veya bir rolü seç. Kategori, kaydedilmiş kanallarıyla birlikte geri yüklenir. Tam geri yüklemede veya tek rolü geri yüklerken yedekte rol atamaları varsa sunucuda kalan üyelere kaydedilen rolleri yeniden atayabilirsin.
3. Hangi öğelerin oluşturulacağını, güncelleneceğini veya atlanacağını görmek için **Preview restore** düğmesine bas. Erişim sorunu görünüyorsa botun izinlerini ve rol sırasını kontrol et.
4. **Confirm restore** düğmesine bas ve ilerlemeyi kontrol panelinden takip et.

Tam geri yükleme eksik öğeleri yeniden oluşturur, desteklenen ayarları günceller ve yedekten sonra eklenen kanal ve rolleri korur. Discord yeniden oluşturulan öğelere yeni kimlikler verir. Eski kimlikleri kullanan dış entegrasyonları kontrol et.

XenonBots geri yüklemeden önce geçici bir kopya oluşturur. Kopya yedek listesinde gösterilmez ve işlem tamamlandıktan sonra en fazla 24 saat saklanır. Premium [Anti-Nuke](automod-antinuke.md) uyarısından geldiğinde, varsa olaydan önce alınmış en yeni yedek seçilir.
