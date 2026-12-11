# IRON REALMS — Çalışma günlüğü

Bu dosya yeni sohbetlerde proje hafızasıdır. Tarihler Türkiye saati (UTC+3). Git commit geçmişi tüm kod değişikliklerinin otomatik kaydıdır; aşağıda kullanıcı kararları, işlevsel değişiklikler, testler ve sıradaki işler ayrıca tutulur. Yeni kayıtları en üste ekle; eski kayıtları silme.

## Güncel durum — 11 Aralık 2026
- Proje: `dogandelibalta1-del/iron-realms`, main, GitHub Pages.
- Sabit oyun adresi: https://dogandelibalta1-del.github.io/iron-realms/
- Son oyun build: `2026121103`. Son oyun değişikliği: `1a47ef8`; yayın durumu henüz doğrulanmadı.
- Aktif dosyalar: `index.html` (mobil arayüz/CSS ve sürüm kontrolü), `game-v4.js` (oyun kuralları), `ui-v4.js` (ekranlar/kayıt), `swords.webp` (4 sütun × 5 satır silah atlası).
- Yerel kayıt anahtarı: `iron-realms-v4`. Eski prototip `iron-realms-v1` ayrı. Mevcut kayıtları silme; gerekiyorsa veri göçü yap.
- Karakter: Savaşçı (kılıç), Okçu (yay), Sihirbaz (asa). İlk girişte isim/sınıf, sınıfa özel en basit silah envantere ücretsiz. Gerçek çevrim içi hesap henüz yok.
- 60 silah (20'şer), 75 zırh (5 set × 5 parça × 3 sınıf), toplam 135 eşya. Yuvalar: silah, kafalık, göğüslük, pantolon, kolluk, ayaklık. Eşyaların ayrı UID ve + seviyesi var; aynı türden çoklu eşya mümkün. Karakter giydirme/ana karakter animasyonu terk edildi.
- 6 harita, 24 canavar, level 1–100. Canavara özel bağımsız drop oranları, her kesimde XP ve altın. 135 eşyanın tamamı en az bir drop tablosunda bulunuyor. Diğer sınıfın eşyası da düşebilir.
- Ekipman drop oranları tüm 24 canavarda %90 azaltıldı (eski ihtimal ×0,1); normal, nadir boss ve ek drop kayıtlarının tümü dahil. Pot/parşömen, XP, altın değişmedi. 135/135 eşya hâlâ elde edilebilir.
- Otomatik farm: 2 saniyelik tur, en fazla 2 saatlik oturum; arka planda geçen süre geri dönüşte hesaplanır. Can sıfırlanınca durur; mana biterse normal saldırı. Oturum sonunda oyuncu tekrar başlatmalı. Otomatik HP/MP potu eşikleri başlangıçta %40/%25; ayarlanabilir.
- Sınıf başına 3 skill; 1, 15, 40 seviyelerinde açılır. Normal saldırı mana tüketmez.
- XP eşiği: floor(28 × level^1.65 + 1.15 × level²). Denge henüz test amaçlı.
- Kadim Örs: item + geliştirme parşömeni → sonuç (başarısızsa item görseli sonuç kutusunda gösterilmez, hata mesajı kalır). Altın ve parşömen maliyeti; başarı oranları sırasıyla %100,95,85,75,65,50,35,25,15,10. Mevcut +6 veya üstünde başarısızlık −1 seviye, altındaysa aynı; eşya yanmaz. Eski taş adedi `s.stone` olarak korunuyor, arayüzde parşömen.
- Envanter: üstte 6 kompakt kuşanılan eşya yuvası, pot/parşömen özeti, 5 filtre (Tümü, Sınıfım, Silah, Zırh, Kuşanılı), iki sütunlu eşya kartları; kuşanma/çıkarma/satış korunur.
- Pazar: NPC pot satışı çalışıyor. Oyuncular arası gerçek pazar ekranı yer tutucu; gerçek kayıt, sunucu, ticaret yok.
- Görseller: 20 kılıç atlası yayında, yay/asa/zırh/harita/canavarlar geçici ikon. `atelier.html` ve `character-assets.js` eski giydirme denemelerinden kalma; aktif oyun bunları kullanmıyor.
- iPhone ana ekran uygulaması: yakınlaştırma engelleme ve otomatik sürüm kontrolü (açılış, geri dönüş, 60 saniye, Profil butonu). Yeni sürümde kayıt sonrası yenileme. Gerçek iPhone testi henüz doğrulanmadı.

## Açık işler / kaldığımız yer
1. Yeni çalışma günlüğü ve AGENTS.md talimatları oluşturuldu; bundan sonraki her değişikliği kaydet.
2. Kullanıcı Kadim Örs üç kutu düzenini iPhone ekranında gösterdi. Yeni envanter ve başarısız sonuç görünümünü, otomatik güncellemenin yeni build'e geçişini canlı doğrula.
3. Online pazar hedefi: Cloudflare Workers + D1 veya eşdeğer güvenli backend. Hesap/oturum, sunucuda otoriter envanter ve altın, XP/farm/drop/upgrade işlemleri, pazar ilanı/alım/satım/iptal için atomik işlemler. Yerel test kayıtları güvenilir sunucu varlığı sayılmaz; geçiş planı gerekiyor. Henüz kurulmuş değil.
4. Eksik görseller: 20 yay, 20 asa, 75 zırh parçası ve harita/canavar görselleri. Üretim sırası kullanıcıyla netleştirilecek.
5. Ekonomi ve uzun farm dengesi, XP eğrisi, drop yüzdeleri, pot maliyeti ve sınıf dengesi test edilecek. Yeni özellikleri kullanıcı talebine göre sırala.

## 11 Aralık 2026 — Ekipman drop dengesi
- Kullanıcı fazla item düştüğünü belirtti. `ee494ed`: tüm ekipman ihtimalleri eski değerin onda birine çekildi; örn. %2,5 → %0,25, %3,5 → %0,35, nadir %0,2 → %0,02. Canavar başına farklı tablolar korundu.
- 100 kesim başına beklenen toplam ekipman: Orman Sıçanı 29,1 → 2,91; Vahşi Kurt 12,9 → 1,29; Goblin 9 → 0,9. Bağımsız drop denemeleri, garanti değil.
- Kod testi: 24/24 canavarın ekipman oranları ×0,1; diğer drop, altın ve XP değişmedi; 135/135 katalog kapsamı korundu. Mevcut item ve kayıtlar değişmedi.
- `1a47ef8`: build 2026121103 ve çekirdek cache-bust. Sıradaki: gerçek farm sonuçlarıyla dengeleme.

## 11 Aralık 2026 — Kadim Örs sonucu ve envanter düzeni
- `16644a8`: başarısız yükseltmede sonuç kutusu item göstermiyor; yalnız boş durum ve hata mesajı. Başarılı sonuç görseli korunuyor. Yükseltme oranları, maliyetler, başarısızlık kuralları değişmedi.
- `16644a8`: envanter 6 kompakt ekipman yuvası, 3 tüketilebilir özeti, 5 filtre, iki sütunlu eşya kartları; kuşanılı olanlar önce, sonra + ve gerekli seviye azalan sırada. Sınıf/seviye kilitleri ve kuşanılan eşyayı satamama korunuyor.
- `7baa066`: mobil CSS, build `2026121102`, UI cache-bust. Kayıt anahtarı ve oyun çekirdeği değişmedi.
- Mock DOM/oyun testi: başarısız sonuçta görsel yok, başarılı +3 görseli var; sınıf/kuşanılı filtreleri, kuşanma, çıkarma ve NPC satış geçti. Gerçek iPhone görünümü henüz test edilmedi.
- Sıradaki: kullanıcıyla mobil görünümü doğrula; diğer açık işler kullanıcı önceliğine göre.

## 11 Aralık 2026 — Çalışma günlüğü ve sohbet devamlılığı
- Kullanıcı istedi: bütün düzenlemeler GitHub'da kaydedilsin, yeni sohbette kaldığımız yer bilinsin.
- `DEV_LOG.md`, `AGENTS.md` ve README proje rehberi oluşturuluyor. Commit geçmişi teknik kayıt; bu günlük kararlar ve durum için ayrı kayıt.
- Oyun mekanikleri veya oyuncu kayıtları değiştirilmedi.

## 11 Aralık 2026 14:43 — Otomatik güncelleme
- `ee0866a`: Profil sürüm kontrolü butonu ve yenileme öncesi kayıt.
- `6938027`: index build numarası, JS dosya sürüm parametreleri, açılış/focus/visibility/online/60 saniye kontrolü, yeni sürümde cache-safe otomatik yenileme.
- Mock test: aynı build yenileme yapmadı, daha yeni build yenileme yaptı. Pages yayını başarılı. iOS canlı test açık.
- Kullanıcı tercihi: oyun linki daima sabit, yeni linklerle uğraşmak istemiyor. Gelecek oyun güncellemelerinde build numarasını artırmak zorunlu.

## 11 Aralık 2026 14:40 — Kadim Örs üç kutu
- `cd6db44`: eşya seçimi, parşömen ekleme ve sonuç kutusu; envanterden seçim.
- `ade4e7d`: envanter değişiminde seçim geçerliliği.
- `0dfb9f8`: mobil üç yuva CSS ve önbellek yenileme.
- Test: +1 başarılı, 30 altın/1 parşömen harcandı, çift işlem olmadı. Mobil görünüm henüz canlı doğrulanmadı.

## 11 Aralık 2026 14:32–14:36 — Mobil yakınlaştırma ve isim
- `bae89e3`: viewport ve dokunma hareketleriyle zoom engelleme.
- `66fdcd9`: Demirhane → Kadim Örs, başlık ve alt menü.
- `324528e`: eski arayüz önbelleğine karşı JS cache-busting. Kullanıcı eski adı görmüştü.

## 11 Aralık 2026 14:26–14:28 — Knight Online esinli v0.4
- `662c4d4`: 3 sınıf, 135 eşya, 6 harita/24 canavar, drop ve 2 saatlik farm çekirdeği.
- `34c1413`: sınıf seçimi, dünya, ekipman, yetenek, farm, pazar yer tutucu.
- `09c21b2`: yeni giriş sayfası, v4 modülleri.
- `a2f2be9`: tüm 135 eşyanın drop tablosuna erişilebilirliği.
- Testler: 3 sınıf, starter, kuşanma, XP, 2 saat sınırı, +10 sınırı, 135/135 drop kapsamı; mock DOM'da sınıf seçimi/dünya/menü.
- Kullanıcı yönü: Knight Online farm ve item geliştirme, Harpagia tarzı sabit düşman/otomatik savaş. 3 sınıf, 5 zırh yuvası, az skill, can/mana potu, gerçek oyuncu pazarı. v1 kayıtları silinmedi.

## 10 Aralık 2026 18:29–18:31 — Kılıçlar
- `9e22be9`: 20 kılıcın optimize şeffaf WebP atlası (768×960).
- `a072b74`: 20 kılıç, saldırı/seviye, +10 geliştirme ve glow. Giydirme ekranı kaldırıldı.
- Kılıçlar: Paslı Kılıç, Köylü Kılıcı, Demir Kılıç, Keskin Demir, Çelik Kılıç, Asker Kılıcı, Muhafız Kılıcı, Şövalye Kılıcı, Kara Çelik, Kurtdişi, Gecekesen, Ruhkesen, Kan Yeminlisi, Fırtına Kılıcı, Ejder Dişi, Cehennem Ağzı, Geceyarısı, Kıyamet, Tanrıkıran, Sonsuz Hüküm.
- Atlas sırası soldan sağa/yukarıdan aşağıya; ayrı yükseltme görselleri yok, CSS parıltısı.

## 10 Aralık 2026 17:38–17:42 — Terk edilen karakter giydirme denemesi
- `ed0c1ca`: katmanlı beden/deri göğüs ekipmanı.
- `cbcc4f0`: beden/zırh görselleri.
- `d81fe79`: hizalama atölyesi.
- `263974c`: kaydedilen hizalama ve atölye bağlantısı.
- Kullanıcı hizalamayı beğenmedi; Python ile çizim de uygun bulunmadı. Bağımsız ekipman simgelerine geçildi; bu yaklaşımı yeniden başlatma.

## 10 Aralık 2026 17:05 — Başlangıç
- `2308dcc`: ilk commit.
- `5237a01`: oynanabilir offline idle RPG prototipi, GitHub Pages.
- Eski prototipte otomatik savaş, meslekler, üretim ve yerel kayıt vardı. V4 aktif sisteminde meslek/üretim sistemi henüz geri eklenmedi; yalnızca Kadim Örs yükseltme var.

## Teknik geçmiş
https://github.com/dogandelibalta1-del/iron-realms/commits/main/
