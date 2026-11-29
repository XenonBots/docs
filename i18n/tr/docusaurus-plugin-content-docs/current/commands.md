---
title: "Komut başvuru kılavuzu"
---

## Komut tablosunu okuma

Discord’da `/` yazın ve aynı komut birkaç botta varsa XenonBots’u seçin. Tabloda İngilizce adlar kullanılır. Discord çevrilmiş adlar veya takma adlar gösterebilir. `[]` içindeki alanlar zorunlu, `()` içindekiler isteğe bağlıdır. Üye ve kanalları Discord seçicisinden seçin.

## Genel komutlar

| Komut | İşlev |
| --- | --- |
| `/help` | Yardım ve bağlantıları açar |
| `/ping` | Bot gecikmesini ölçer |
| `/user (user)` | Üye ve hesap bilgilerini gösterir |
| `/server` | Sunucu bilgilerini gösterir |
| `/avatar (user)` | Kullanıcının avatarını gösterir |
| `/banner (user)` | Varsa profil afişini gösterir |
| `/profile (user)` | Seviye ve XP profilini gösterir |
| `/rank (user)` | Seviye kartını ve XP’yi gösterir |
| `/top` | Toplam XP’ye göre ilk on üyeyi gösterir |
| `/daily` | 24 saatte bir 100 XP alır |
| `/rep [user]` | Başka üyeye itibar verir |
| `/roll (sides)` | Varsayılan altı yüzlü zar atar |
| `/moveme [channel]` | Sizi mevcut ses kanalından başka bir ses kanalına taşır |
| `/vote` | XenonBots oy bağlantısını gösterir |

## Yetkili komutları

| Komut | İşlev |
| --- | --- |
| `/ban [member] (reason) (delete_days)` | Üyeyi yasaklar ve istenirse son mesajlarını siler |
| `/unban [user_id] (reason)` | Discord kimliğiyle yasağı kaldırır |
| `/kick [member] (reason)` | Üyeyi sunucudan çıkarır |
| `/timeout [member] [minutes] (reason)` | Discord zaman aşımı uygular |
| `/untimeout [member] (reason)` | Zaman aşımını kaldırır |
| `/clear [amount]` | Mevcut kanaldaki 100’e kadar yeni mesajı siler |
| `/purge [amount]` | Mevcut kanaldaki son mesajları topluca siler |
| `/announce [message] (channel)` | Biçimlendirilmiş duyuru gönderir |
| `/roles [member] [role] (reason)` | Üyeye mevcut bir rolü verir |
| `/lock` | Açık biletin sahibinin mesaj veya dosya göndermesini engeller |
| `/ticket-blacklist add [member] (reason)` | Üyenin bilet açmasını engeller |
| `/ticket-blacklist remove [member]` | Üyenin bilet açma engelini kaldırır |
| `/ticket-blacklist check [member]` | Üyenin bilet engelini kontrol eder |
| `/ticket-blacklist list` | Son engel kayıtlarını listeler |
| `/giveaway start [prize] (duration_minutes) (winners) (channel)` | Çekiliş başlatır |
| `/giveaway end [id]` | Çekiliş veya mesaj kimliğiyle etkin çekilişi bitirir |

## Örnekler

Kendi XP’nizi `/rank` ile görüntüleyin. Test kanalında `/clear` için `amount` değerini `5` yapın. Discord topluca silinemeyen mesajları atlar. Test çekilişi için `/giveaway start` komutunda `prize` alanına `Test` yazıp test kanalını seçin. Ret durumunda [komut erişimini](command-settings.md) kontrol edin.

Çekiliş komutları **Sunucuyu Yönet** izni gerektirir. Bilet engel listesi için bu izin veya ayarlanmış yönetici rolü gerekir. İlgili modül etkin olmalıdır.
