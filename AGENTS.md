# IRON REALMS — Yeni sohbet / geliştirici talimatları

Bu depoda çalışmaya başlamadan önce:
1. `DEV_LOG.md` dosyasını oku. Kullanıcının onayladığı kararlar, son yapılan değişiklik, açık işler ve test durumu burada.
2. İlgili mevcut dosyaları ve son Git commit'lerini oku; günlüğü kaynak koduyla karşılaştır. Sohbet geçmişinin eksik olduğu durumda tahmin etme.
3. Kullanıcının son isteğine odaklan; sırf listede duruyor diye başka mekanikleri değiştirme.

Her oyun değişikliğinde:
- Kod ve görselleri güncelle, mümkün olan testleri çalıştır.
- `DEV_LOG.md` başına tarih/saat, yapılan iş, dosyalar/commit, alınan karar, test sonucu, açık sorunlar ve sonraki adımı ekle. Eski kayıtları koru. Güncel durum bölümünü de gerekirse güncelle.
- Kod değişiklikleri GitHub commit geçmişinde otomatik tutulur. Günlük kullanıcı kararlarını da açıklamalıdır. Tercihen oyun değişiklikleri ve günlük aynı commit içinde; ayrı commit gerekiyorsa oyun commit SHA'sını günlüğe yaz.
- Her yayına alınacak oyun değişikliğinde `index.html` içindeki `ir-build` meta değerini önceki değerden büyük yap (YYYYMMDD + iki veya daha fazla sıralı hane; sayısal olarak kesinlikle artmalı), değişen JS/CSS/görsel URL'lerini cache-bust et. Sadece dokümantasyon değişiminde build artırmak gerekmez.
- GitHub Pages yayınını mümkünse kontrol et. Commit, yayın ve gerçek cihaz testi farklı durumlardır; başarıyı doğrulamadan kesin konuşma.
- Kullanıcıya hep sabit oyun adresini ver: https://dogandelibalta1-del.github.io/iron-realms/
- Mevcut oyuncu kaydını koru (`iron-realms-v4`); kırıcı veri değişikliği varsa göç planla. Açık onay olmadan reset/silme yapma.
- Ana karakter giydirme/karmaşık savaş animasyonu yok. Üç sınıf: Savaşçı, Okçu, Sihirbaz. Kadim Örs adı ve 2 saatlik farm kuralı korunmalı; kullanıcı değişiklik isterse güncelle.
- Online pazar, gerçek hesap ve sunucu henüz kurulu değil. İstemcinin düzenlenebilir yerel verilerine güvenerek gerçek ticaret açma. Sunucu otoriter ekonomi ve atomik işlemler kullan.
- Test edilemeyen cihaz davranışlarını, geçici değerleri ve tamamlanmamış işleri açıkça belirt. Şifre, token, özel hesap verisi veya oyuncu kişisel verilerini bu halka açık depoya yazma.

Yeni sohbet başlangıç cümlesi örneği: "IRON REALMS GitHub projesindeki AGENTS.md ve DEV_LOG.md dosyalarını oku, son commit'i kontrol et ve kaldığımız yerden devam et."
