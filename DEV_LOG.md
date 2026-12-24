# IRON REALMS — Çalışma günlüğü

Bu dosya yeni sohbetlerde proje hafızasıdır. Tarihler Türkiye saati (UTC+3). Git commit geçmişi tüm kod değişikliklerinin otomatik kaydıdır; aşağıda kullanıcı kararları, işlevsel değişiklikler, testler ve sıradaki işler ayrıca tutulur. Yeni kayıtları en üste ekle; eski kayıtları silme.

## 24 Aralık 2026 — Çantadan kalıcı eşya silme (2026122420)
- Kullanıcı onayıyla yalnız Envanter/Eşyalarım bölümünde tekli kırmızı Sil düğmesi, yığınlarda adet girişi ve toplu seçim/silme eklendi. Adet ve ürün adlarını gösteren tarayıcı onayı zorunlu; altın veya ödül verilmez. Toplu seçim tüm çanta sayfalarını kapsar, seçili yığınların tamamı silinir. Kasa ve market işlevleri korunur.
- Kuşanılan ekipman/kazma, aktif VIP kopyası ve önceki kararla Gold Bar korunur. Aktif VIP'nin kullanılmamış kopyaları, Kutsama Taşı ve kullanılmamış süreli tüketilebilir ürünler silinebilir. Aktif Yedek Çanta/Kadim Kum Saati süreleri değişmez. Motor bütün istekleri önce doğrular; UI taslak kayıt kullanır ve kayıt başarısızlığında geri alır. Mevcut kayıt biçimi değişmedi.
- JS sözdizimi ve 38 motor/statik kontrol başarılı. Canlı Pages ve gerçek iPhone görünümü henüz doğrulanmadı.

## 24 Aralık 2026 — Çark Kutsama Taşı arka planı (2026122419)
- Kullanıcı isteğiyle yalnız Kader Çarkı içindeki Kutsama Taşı görselinde orijinal mor kristalin dış hatlarına uygun CSS maske uygulandı. Siyah zemin ve altın çerçeve görünmez; mevcut sprite, diğer ürünler, mağaza ve envanter görselleri korunur. Çark dilimi, ödül bilgisi ve sonuç kartı ortak maskeli görseli kullanır. Yeni görsel dosyası gerekmedi.
- Kaynak sprite incelendi, JS sözdizimi, ürün seçimi ve maske kapsamı kontrol edildi. Canlı Pages ve gerçek iPhone görünümü henüz doğrulanmadı.

## 24 Aralık 2026 — Farm durum metni (2026122418)
- Kullanıcı isteğiyle canavar listesi ve savaş ekranındaki “Bu canavarda farm yapılıyor” etiketi ortak “Farm Yapılıyor” metnine kısaltıldı. Yeşil durum işareti, konum ve farm işlevleri korunur. JS sözdizimi ve iki etiket kontrolü başarılı; canlı Pages ve iPhone görünümü henüz doğrulanmadı.

## 24 Aralık 2026 — Kadim Atölye özel ikonu (2026122417)
- Kullanıcının onayladığı sade çekiç ve örs görseli şeffaf 256×256 WebP (17.492 bayt) olarak icons-hd/workshop.webp dosyasına eklendi. Menüde yalnız Kadim Atölye yeni ikonu kullanır; Kadim Örs ve diğer bölümler korunur.
- Görselin Git blob SHA değeri kaynakla eşleşti. JS sözdizimi, menü bağlantısı ve eski ikonların korunması kontrol edildi. Canlı Pages ve iPhone görünümü henüz doğrulanmadı.

## 24 Aralık 2026 — İki sütunlu sade Menü (2026122416)
- Kullanıcı isteğiyle Menü sayfasındaki 11 bölüm mevcut sıra ve görselleriyle iki sütunlu kompakt kartlara dönüştürüldü. Alt açıklamalar, geçici kuluçka/eğitim durum metinleri ve sağ ok kaldırıldı; sadece ikon ve bölüm adı kalır. Son tek kart solda kalır. Uzun adlar gerektiğinde iki satıra geçer. Alt gezinme çubuğu ve bölüm işlevleri değişmedi.
- ui-v4.js, theme-v2/premium.css ve index.html güncellendi; JS sözdizimi ve 37 mock/statik kontrol başarılı. Gerçek iPhone görünümü ve canlı Pages henüz doğrulanmadı.

## 24 Aralık 2026 — Ayrı etkinlik sayfaları ve canavar görseli (2026122415)
- Canavar İstilası, Kadim Hazine Odası ve Karanlığın Efendisi artık kendi etkinlik sayfasına açılır. Listeye geri dönüldüğünde aktif etkinliğin devam düğmesi mevcut durumu yeniden açar; günlük hak harcanmaz. Dünya/Maden aktif savaş kısayolu tüm savaş etkinliklerini açar. Savaşta HP, süre ve potlar yerinde güncellenir; dalga değişiminde ilgili canavar yenilenir. Hazine seçimleri ve sonuçları ayrı ekrandadır; ödül teslimi mevcut etkinlik listesinde kalır.
- Savaş görseli kare, en çok 340 px, mutlak konumlu ve object-fit:contain; %8 iç boşluk ile kaynak görsel kesilmeden ortalanır. Kapak görseli arka plan olarak kalır. Motor, süreler, ödüller ve kayıtlar değişmedi.
- JS sözdizimi ve 17 mock/statik kontrol başarılı. Gerçek iPhone görünümü ve canlı Pages henüz doğrulanmadı.

## 24 Aralık 2026 — Ortak altın para görseli (2026122414)
- Kullanıcının seçtiği ikinci tek altın görseli şeffaf 256×256 WebP (16.868 bayt) olarak icons-hd/gold-coin.webp dosyasına eklendi. Başlık bakiyesi, NPC market ürün fiyatları, alış/satış/onay/bakiye/toplu satış, Kadim Örs maliyeti, canavar ödülleri/farm raporu, Mystica, etkinlik ödülleri, eski çark ödülleri ve Gold Bar satış değeri aynı görseli kullanır. Metin açıklamaları ve native onay/uyarılar metin kalabilir. Pazar henüz bağlı değil; ortak başlıkta yeni ikon görünür, gelecekteki ilanlar ortak goldAmount işlevini kullanabilir. Elmas, Gold Bar ve VIP Paket görselleri ve ekonomi değişmedi.
- Kaynak ve Git blob SHA eşleşti, JS sözdizimi ve 34 hedefli değiştirme ile ortak tutar biçimi kontrol edildi. Canlı Pages ve gerçek iPhone görünümü henüz doğrulanmadı.

## 24 Aralık 2026 — Gold Bar ve VIP Paket görselleri (2026122413, 13:09)
- Kullanıcının onayladığı üçlü ikon görselinden yalnız Gold Bar ve VIP Paket kırpılarak iki ayrı 256×256 WebP varlığı oluşturuldu (icons-hd/gold-bar.webp, icons-hd/vip-package.webp; toplam 47.006 bayt). Altın para görseline dokunulmadı. Eski SVG simgeleri ortak görsel işlevlerinde değiştirildi; mağaza, detay, envanter/kasa ve satışta ilgili ortak görseller kullanılır. Ekonomi ve kayıtlar değişmedi.
- İki Git blob SHA değeri kaynak dosyayla eşleşti. JS sözdizimi, görsel bağlantıları ve CSS statik kontrol edildi. Canlı Pages ve gerçek iPhone henüz doğrulanmadı.

## 24 Aralık 2026 — Çark ürün görselleri küçültme (2026122412)
- Kullanıcı isteğiyle yalnız çark dilimlerindeki ürün görselleri yaklaşık %18–19 küçültüldü (üst sınır 64 → 52 px, yuva içi oran %100 → %82). İkonlar merkezde, dokunma alanları aynı boyutta kalır. Çark çapı, dönüş, ödül oranları ve diğer ekranlar değişmedi.
- CSS kapsamı, dokunma alanları ve animasyon kuralları statik olarak kontrol edildi. Canlı Pages ve iPhone görünümü henüz doğrulanmadı.

## 24 Aralık 2026 — Çark sabit tek ürünler (2026122411)
- Kullanıcı onayıyla 8 sabit ödül (her biri 1 adet): Yaşam Nektarı %30, Nadir Geliştirme Parşömeni %23, Safir Taşı %18, Kırmızı Kutu %12, Yeşil Kutu %8, Mavi Kutu %5, Kutsama Taşı %3, Gizemli Zindan Anahtarı %1. Altın ve seviye/rastgele tür bağımlılığı yeni çekilişlerden kaldırıldı. 5 saniye, günlük 1 ücretsiz hak, mevcut teslim sistemi korunur.
- Çarkta adet yazıları kaldırıldı; büyük ortalanmış ikonlar ve tıklanabilir ürün bilgisi/oranları eklendi. Sonuç kartı yeni ödülün oranını gösterir. Sürüm işaretiyle eski çekilişlerin gerçek ödülü ve günlük kullanım hakkı korunur, yeni dilimde yanlış kazanan gösterilmez.
- JS sözdizimi ve 87 motor/statik/mock kontrol başarılı. Gerçek cihaz ve canlı Pages henüz doğrulanmadı.

## 24 Aralık 2026 — Premium Kader Çarkı dönüşü (2026122410)
- Kullanıcı isteğiyle çark görünümü ve animasyonu yenilendi. Tüm dilimler tek 320×320 SVG koordinat sisteminde; merkez, ödül konumları ve sabit işaretçi aynı eksende. 7 tura yakın dönüş, 5 saniyelik yumuşak hızlanma/yavaşlama, tam dilim merkezinde duruş ve senkron ters ikon dönüşü. Kazanan dilim/işaretçi parlıyor, gerçek kazanılan ödül görseli ve teslim kartı gösteriliyor. Eski renkli CSS çark ve ilgili animasyonlar kaldırıldı. Bekleyen çekiliş kayıt zamanı ile animasyon devam eder; bitiş için yerel zamanlayıcı, hareket azaltma desteği mevcut. Ses/titreşim eklenmedi.
- Motor, ödül ağırlıkları, günlük hak, 5 saniyelik süre, envanter ve ödül teslimi değişmedi. JS sözdizimi ve 69 statik/mock kontrol başarılı (8 dilim, merkez, açı, animasyon süresi, sonuç ve ödül görseli). Gerçek iPhone animasyonu ve canlı Pages henüz doğrulanmadı.

## 24 Aralık 2026 — Takılara özel +3 yükseltme (2026122409)
- Kullanıcı onayıyla yüzük, küpe, kolye ve kemer maksimum +3. Normal başarı oranları %50/%25/%10; Kutsama Taşı ile %62,5/%31,25/%12,5. Takıların pozitif temel ATK/DEF/HP değerleri +1'de %30, +2'de %60, +3'te %100 artar; en yakın tam sayıya yuvarlanır. Başarısızlıkta eşya yanar. Parşömen ve altın maliyet formülü, test modu, silah/zırh +10 oranları ve güç artışları korunur.
- Eski envanter/kasa takıları +3 üzerinde ise +3'e indirilir; eşya kimliği, kuşanma ve kayıt korunur. Bekleyen örs sonucu uyarlanır. Kadim Örs seçim, sürükleme, düğme, canlı oran ve yardım tablosu ile Kutsama Taşı bilgisi güncellendi.
- JS sözdizimi ve 303 birim/statik kontrol başarılı. Canlı Pages ve iPhone henüz doğrulanmadı.

## 24 Aralık 2026 — Dünya para kutusu ortak ölçü (2026122408, 01:27)
- Kullanıcı isteğiyle çark görünen Dünya ekranına özel para kutusu küçültme kuralları kaldırıldı. Kutu genişliği, yazı boyutu, iç boşluk, para ikonları ve artı düğmesi tüm menülerle aynı ortak kuralları kullanır. Dünya ekranında yer açmak için yalnız logo biraz küçültüldü. Çark ve para sırası, tam bakiye sığdırma ve ekonomi korundu.
- Altı özel kuralın kaldırılması, ortak ölçü ve başlık sırası statik kontrolleri başarılı; gerçek cihaz ve canlı Pages henüz doğrulanmadı.

## 24 Aralık 2026 — Çark ve para kutusunun yeri (2026122407, 01:25)
- Kullanıcı isteğiyle ortak başlıkta sıralama logo → Kader Çarkı → altın/elmas kutusu olarak değiştirildi. Çark yalnız Dünya ekranında görünür; diğer menülerde para kutusu sağda kalır. Görsel boyutlar, bakiye sığdırma, tıklama işlevleri ve oyun kayıtları değişmedi.
- HTML sıra ve eylem kontrolleri başarılı; canlı Pages ve iPhone henüz doğrulanmadı.

## 24 Aralık 2026 — Gold Bar yalnız VIP İtemler (2026122406, 01:22)
- Kullanıcı isteğiyle Elmas Mağazası sekmesindeki Gold Bar kartı kaldırıldı; yalnız VIP İtemler listesinden satın alınabilir. Elmas paketleri, 3.000 elmas fiyatı, 100.000.000 altın satış değeri ve mevcut külçeler korundu.
- JS sözdizimi ve katalog/sekme kontrolleri başarılı. Canlı Pages ve gerçek cihaz henüz doğrulanmadı.

## 24 Aralık 2026 — Tüm menülerde logo ve para hizası (2026122405, 01:21)
- Kullanıcının ekran görüntüsünde 101.063.735 altın satıra sığmıyordu. Ortak başlıkta logo tüm menüler için küçültüldü, altın/elmas kutusu genişletildi. Dünya çarkı aynı satırda korunur. Bakiyeler tek satırda tam sayı olarak gösterilir; gerekirse mevcut genişliğe göre yazı boyutu otomatik küçülür. Ekonomi ve kayıt değişmedi.
- JS sözdizimi ve 9 statik/mock kontrol başarılı (100 milyon, çok uzun bakiye, ekran boyutu değişimi, küçük bakiyeye dönüş). Gerçek iPhone görünümü ve canlı Pages henüz doğrulanmadı.

## 24 Aralık 2026 — Gold Bar fiyatı ve VIP listesi (2026122404)
- Kullanıcının isteğiyle Gold Bar fiyatı 3.000 elmas olarak kesinleştirildi. VIP İtemler ürün listesine eklendi; mevcut Elmas Mağazası kısayolu da korundu. Her iki sekmede aynı ürün, fiyat ve onay akışı geçerli. VIP Paket içeriği, 100.000.000 altın NPC satış değeri ve ayrı yuva kuralı değişmedi.
- JS sözdizimi ve 7 birim/statik kontrol başarılı. Canlı Pages ve gerçek iPhone henüz doğrulanmadı.

## 24 Aralık 2026 — Gold Bar (2026122403)
- Kullanıcı isteğiyle Gold Bar eklendi: Elmas Mağazası sekmesinde satılır, NPC Market → Eşya sat bölümünde her biri tam 100.000.000 altın karşılığında tüketilir. Elmas fiyatı kullanıcı tarafından belirtilmediğinden geçici olarak 1.000 elmas seçildi. Her külçe ayrı envanter/kasa yuvası kaplar, süresizdir, kasaya aktarılabilir. Normal marketten satın alınamaz; VIP pakete ve drop tablolarına dahil edilmedi. Altın külçesi için ortak SVG ikon ve detay/alış/satış ekranları eklendi.
- Satın alma/satış kaydı başarısızsa işlem geri alınır; bakiye, kapasite ve güvenli sayı sınırları kontrol edilir. Mevcut kayıtlar korunur. Gerçek para alımı hâlâ kapalı; ekonomi yerel prototiptir. JS sözdizimi ve 22 birim/statik kontrol geçti. Canlı Pages ve iPhone görünümü henüz doğrulanmadı.

## 24 Aralık 2026 — Üst başlık ve Kader Çarkı hizalaması (2026122402)
- Kullanıcı ekran görüntüsündeki üst başlıkta tema iki kolonlu grid kullanırken üç bağımsız çocuk eklendiğinden para kutusu alt satıra düşüyordu. Logo solda, para ve çark sağda aynı sarmalayıcı ve tek satırda; dar ekranlarda boyutlar küçülür. Çark yalnız Dünya ekranında görünür. Çark sayfasında Dünya alt sekmesi seçili.
- Çark 300 px ile sınırlı, ödüller eşit ölçüde ve adetler ×N biçiminde. Dilimler dönerken ödül içerikleri aynı süre/eğriyle ters yönde döner, böylece dönüşte ve sonuçta dik kalır; merkez ve işaretçi sabit. Motor, ödüller, günlük hak, kayıt ve 5 saniye süresi değişmedi.
- JS sözdizimi ve 39 statik/mock kontrol geçti: sekiz sonuç yönü, ters dönüş, işaretçi, durumlar, başlık yapısı. Gerçek cihaz ve canlı Pages henüz doğrulanmadı.

## 24 Aralık 2026 — Kader Çarkı (2026122401)
- Kullanıcı onayıyla Dünya ekranı üstünde para göstergelerinin yanına altın çerçeveli çark kısayolu ve ayrı çark sayfası eklendi. Her gün Türkiye saati 00.00'da 1 ücretsiz hak, ücretli ek hak ve hak birikmesi yok. Sekiz ödül: seviye×500 altın %30, 10 can potu %22, 3 parşömen %16, 3 maden taşı %12, kırmızı/yeşil/mavi kutu %9/%6/%4, 1 Kutsama Taşı %1. Pot/parşömen kalitesi 20 seviye bandına göre, maden türleri eşit olasılıkla seçilir. Görsel dilimler eşit, gerçek ağırlıklar yardımda açık.
- 5 saniyelik animasyon öncesi sonuç ve harcanan hak tek kayda yazılır. Yeniden açma tekrar çekiliş yapmaz. Ödül elle teslim alınır; envanter doluysa ertesi güne de korunur, teslimden sonra yeni gün hakkı kullanılabilir. Mevcut 999 ve VIP yuva kuralları geçerli. Yerel saat/yerel kayıt değişikliğine karşı tam güvenlik için ileride sunucu doğrulaması gerekir.
- JS sözdizimi ve 53 motor/statik kontrol başarılı. Gerçek iPhone görünümü/animasyonu ve canlı Pages henüz doğrulanmadı.

## 23 Aralık 2026 — Ganimet detayında görsel taşması (2026122344, 23:08)
- Kullanıcının ekran görüntüsündeki Gizemli Zindan Anahtarı, #screen dışında bulunan ganimet detay kökünde eski #screen ile sınırlı görsel ölçülerini almıyordu. Ganimet detayına özel 108 px çerçeve, iç grid ve img/svg/sprite boyut sınırları eklendi. Görsel, isim, bilgiler ve Kapat düğmesi normal akışta ayrıldı; başlık ve alt düğme sabit, uzun içerik kendi alanında kayar. Diğer eşya panelleri, ganimet oranları ve motor değiştirilmedi.
- JS sözdizimi ve 20 statik/mock kontrol geçti; anahtar, ekipman, pot, parşömen ve sandık detayları kontrol edildi. Gerçek iPhone görünümü ve Pages henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Zindan Muhafızı yeni görseli (2026122343)
- Kullanıcının onayladığı son tasarım (zincirli, mor rünlü taş zırhlı muhafız) 640×640 şeffaf WebP olarak cave-hd/dungeon-guardian.webp dosyasına eklendi. Görselin Git blob SHA değeri yerel dosyayla birebir doğrulandı. Yalnız zindan bossu yeni görseli kullanır; mağara bossunun eski cave-9.webp dosyası korunur. Savaş, canavar listesi ve aktif farm görselleri ortak monsterArt üzerinden güncellenir. Motor, güç, ganimet ve kayıt değişmedi.
- JS sözdizimi, iki bossun ayrı görsel yolu ve dosya bütünlüğü kontrolleri başarılı. Canlı Pages ve gerçek cihaz henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Atölye bilgi kutuları kaldırıldı (2026122342, 21:27)
- Kullanıcının isteğiyle yalnız Kadim Atölye ana panelindeki Başarı ve Gerekli kutuları kaldırıldı; Birleştir düğmesi doğrudan üretim yuvalarının altında. ? yardımı, onay penceresi, %10 oran, 5×10 malzeme, üretim efekti ve diğer ekranlar değişmedi.
- JS sözdizimi ve statik kapsam kontrolleri geçti. Canlı Pages ve gerçek iPhone henüz doğrulanmadı.

## 23 Aralık 2026 — 999 yığın sınırı ve VIP ayrı yuvalar (2026122341)
- Kullanıcı isteğiyle tüm birikebilen eşyalarda yuva başına en fazla 999; 1000. adet yeni yuvaya gider. Elmas mağazası VIP ürünlerinin tamamı (Altın Kazma, üç tılsım, Kanat, Yedek Çanta, Kadim Kum Saati ve Kutsama Taşı) ayrı yuva kaplar; 10'lu Kutsama Taşı paketi 10 yuva ister. Aktif süre/kuşanma ve ekipman sistemi korunur.
- Ortak stok toplamları korunur, yığınlar otomatik doldurulur; eski kayıtlar kayıpsız bölünür. Envanter ve kasa kapasitesi, alışveriş/ganimet, toplu ve tek yığın aktarımı, atölye/örs/Mystica gösterimi güncellendi. Eski kapasite fazlası görünür; yeni test parşömeni stoğu yer varsa kasaya da dağıtılır. Motor JS sözdizimi ve 37 birim/statik kontrol geçti. Gerçek iPhone ve canlı Pages henüz doğrulanmadı.

## 23 Aralık 2026 — Karanlığın Efendisi ayrı savaş ekranı (2026122340, 21:20)
- Karanlığın Efendisi girişinde etkinlik listesi yerine bağımsız eventbattle sayfası açılır. Aktif boss listede tekrar gösterilmez; Savaşa dön düğmesi ve Dünya/Maden aktif etkinlik bağlantısı mevcut savaşı ikinci hak tüketmeden açar. Etkinliklere geri dönmek savaşı sonlandırmaz; bırakma mevcut onayla yapılır. Savaş sonunda aynı sayfada sonuç ve ödül yönlendirmesi gösterilir. Can, süre ve pot alanları mevcut düğümler üzerinden güncellenir. Boss görseli daha büyük ve sade zeminde; kapak resmi listede korunur.
- Canavar İstilası ve Kadim Hazine Odası mevcut akışta, motor, günlük hak, ödül, beş dakika süresi ve kayıt formatı değişmedi. JS sözdizimi ve 19 motor/statik/mock kontrol başarılı. Gerçek iPhone ve Pages yayını henüz doğrulanmadı.

## 23 Aralık 2026 — Yardım pencerelerinde kaydırma sıfırlanması (2026122339, 21:11)
- Kadim Örs ve Kadim Atölye yardım pencerelerinde aktif farm/VIP kaynaklı periyodik render sırasında DOM yeniden oluşturuluyor ve okuma konumu sıfırlanıyordu. Aynı yardım açıkken mevcut düğüm korunur; arka plandaki motor, kayıt ve HUD güncellemesi devam eder. Aynı ortak düzeltme Madenler ve Mystica yardımına da uygulandı.
- Yardım penceresi güvenli ekran alanına sığar; başlık, kapatma ve alt düğme sabit, yalnız açıklamalar kayar. Arka sayfanın kayması engellenir. Kapatıp tekrar açınca baştan başlar. Metinler, oranlar, oyun kaydı ve mekanikler değişmedi.
- JS sözdizimi ve 47 statik/mock kontrol başarılı: dört pencere, periyodik yenileme, farklı pencere, kapanma, oturum çıkışı ve kaydırma yapısı. Gerçek iPhone kaydırma davranışı ve Pages yayını henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Atölye temalı adet ve onay pencereleri (2026122338)
- Kullanıcının ekran görüntülerindeki beyaz sistem prompt/confirm yerine oyun içi koyu metal zemin, altın çerçeve, eşya görseli ve altın onay düğmeli iki modal eklendi. Adet alanı, artı/eksi ve maksimum seçimi; üretim onayında %10 başarı, 50 parça ve silah tüketimi, kayıp uyarısı. Vazgeç tüketim yapmaz; onayda stok ve işlem koşulları yeniden kontrol edilir. Modal periyodik render dışında tutulur; farm, oran, 2 saniye efekt ve kayıt formatı değişmedi. Atölye yardımındaki eski 100 seviye bilgisi de düzeltildi. Diğer menülerdeki sistem pencereleri bu değişiklik kapsamında değil.
- JS sözdizimi ve 17 statik/mock doğrulama geçti; gerçek iPhone klavye, görünüm ve Pages henüz doğrulanmadı.

## 23 Aralık 2026 — Mitik silahlarda seviye şartı kaldırıldı (2026122337, 20:15)
- Kullanıcının isteğiyle Sonsuzluk Kılıcı, Mitik Kıyamet Yayı ve Ebediyet Asası artık 1. seviyeden itibaren kuşanılabilir. Motor ve envanter düğmesindeki 100 seviye engeli kaldırıldı, eşya detayları ve katalogda seviye şartı olmadığı gösterilir. Sınıf uyumu, 720 saldırı, kalite, üretim ve diğer eşyaların kuralları korunur. Mevcut kayıtlar değişmeden çalışır.
- JS sözdizimi ve 78 doğrulama geçti: üç silah, üç sınıf, dört seviye, kuşanma yuvası, katalog ve üretim korunumu. Canlı Pages ve fiziksel iPhone henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Atölye adet seçimi ve farm uyarısı (2026122336)
- Parça seçiminde adet sorulur; 1 ile eldeki miktar ve 10'a kalan ihtiyaç arasındaki tam sayı kabul edilir, varsayılan eksik miktardır. Parçalar kademeli tamamlanabilir, seçilen adet yuvada küçük n/10 rozetiyle görünür. Çantadan yalnız seçilen miktar görsel olarak ayrılır; yuvaya dokununca iade edilir, gerçek tüketim yalnız üretimde olur.
- Beş parça 10'ar adet ve +0 başlangıç silahı seçilince Birleştir düğmesi aktif farm sırasında da tıklanabilir. Mevcut motor engeli korunur; tıklamada durdurma uyarısı verilir, üretim başlamaz ve malzeme harcanmaz. %10 ve 2 saniye efekt değişmedi.
- JS sözdizimi, iptal/geçersiz adet, kademeli seçim, stok sınırı, iade, beş aktif işlemde buton/uyarı ve motor tüketim engeli testleri geçti. Canlı Pages ve gerçek iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Admin Mitik üretim test stoğu (2026122335)
- Kullanıcı isteğiyle yalnızca etkinleştirilmiş yerel admin kasasına tek seferlik stok tamamlama eklendi: 5 Mitik parçanın her biri en az 400 adet, Paslı Kılıç +0 toplam en az 10 adet. Mevcut yüksek stoklar korunur. Normal hesaplara ve etkinleştirilmemiş admin hesabına uygulanmaz.
- Mevcut kasa tamamlama yolu üzerinden kayıt yüklenirken veya Eksik itemleri tamamla düğmesiyle çalışır. adminMythicTestStockV1 işareti tekrar dağıtımı önler; tüketim sonrası otomatik 400/10'a yenilenmez. Kapasite ön kontrolü, benzersiz UID, diğer stoklar ve kayıt korunur.
- JS motor yükleme ve mevcut admin yükseltme, miktar, kapasite, tekrar çalıştırma, normal hesap, eksik katalog ve yüksek stok testleri geçti. Yerel oyuncu kaydına doğrudan erişim yok; yeni sürüm cihazda yüklenince uygulanır. Canlı Pages/iPhone henüz doğrulanmadı.

## 23 Aralık 2026 — Mystica işlem süresi (2026122334, 20:03)
- Kullanıcı isteğiyle Mystica taş kırma ve sandık açma süresi 5 saniyeden 3 saniyeye indirildi. Motorun readyAt değeri, görsel önizleme zamanlaması ve yardım metni uyumlu güncellendi. Önceden kaydedilmiş bekleyen ödüllerin hazır olma zamanı korunur. Ödül havuzları, oranlar ve diğer üretim süreleri değişmedi.
- JS sözdizimi ve 44 deterministik taş/sandık testi geçti: ödüller eski sürümle aynı, 2999 ms'de alınamaz, 3000 ms'de alınır, ikinci kez alınamaz. Canlı Pages ve iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Atölye sade örs düzeni (2026122333)
- Kullanıcı isteğiyle açıklamalı üretim kartları ve tarif paneli kaldırıldı. Beş manuel parça yuvası, bir başlangıç silahı yuvası ve sağda ayrı ? sonuç yuvası; mobilde 3×2 girdi düzeni, geniş ekranda tek sıra. Kutularda isim ve açıklama yok; yardım sağ üstte. Alt bölüm tam çanta ızgarası, kuşanılan ekipman yok. Çantadan dokunarak seçim, dolu yuvaya dokunarak geri alma; her parça 10 adet olarak ayrılır.
- Birleştirme onayında mevcut motor sonucu bir kez hesaplar, tüketim ve sonuç 2 saniyelik workshopReveal ile birlikte kaydedilir. Sonuç kutusunda Kadim Örs ile aynı enerji efekti; süre sonunda başarıda item, başarısızlıkta yanma ve tekrar ?. Yükleme sırasında bekleyen sonuç geri açılır; işlem sırasında diğer tıklamalar engellenir. Başarılı item zaten çantaya kaydedilmiştir, sonuç kutusuna dokununca çanta görünümüne alınır; menüden ayrılma da görünür hale getirir. %10, 50 parça, başlangıç silahı ve diğer motor kuralları değişmedi.
- JS sözdizimi, yedi yuva, manuel seçim, yardım, sonuç gizleme, 1999/2000 ms sınırı, kayıt hatasında bekleyen sonucu koruma, başarısızlık ve motor kuralları şablon/birim testleri geçti. Gerçek iPhone animasyon ve Pages görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Sekiz Mitik eşya görseli (2026122332)
- Kullanıcının son onayladığı 4×2 görselden 5 sade üretim parçası ve 3 kırmızı enerjili Mitik silah ayrıldı. Yarı saydam açık renk arka plan kalıntıları temizlendi, koyu oyun zemini önizlemesi kontrol edildi; 192×192 gerçek alfa kanallı WebP dosyaları mythic-hd/ dizinine eklendi (toplam 90.398 bayt, sekiz blob SHA doğrulandı). Silahlar mevcut envanter yönüne uygun sol alttan sağ üste.
- Geçici CSS parça sembolleri ve eski silah sprite'ları ortak supplyArt/art fonksiyonlarında özgün görsellerle değiştirildi. Kadim Atölye, çanta, kasa, boss drop detayları, Kadim Örs ve ilgili eşya ekranları ortak görselleri kullanır. +5/+7/+9/+10 parlama sınıfları ve kırmızı kalite çerçevesi korunur. Yeni görsel üretilmedi; motor, %10 üretim, saldırı, fiyat, drop ve kayıtlar değişmedi.
- JS sözdizimi, 790 silah/ekipman ve yükseltme görünümü karşılaştırması, beş parça bağlantısı ve ortak görsel yönlendirmesi test edildi. Canlı Pages ve fiziksel iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Atölye ve Mitik silahlar (2026122331)
- Kullanıcı isteği: 5 farklı parçadan 10'ar adet + bir başlangıç silahı, sabit %10 üretim başarısı. Başarıda +0 Mitik silah, başarısızlıkta tüm malzemeler tüketilir; ek altın veya Kutsama Taşı yok. Paslı Kılıç → Sonsuzluk Kılıcı, Eski Yay → Mitik Kıyamet Yayı (mevcut 90 seviye Kıyamet Yayı adından ayrılır), Eski Asa → Ebediyet Asası. 720 saldırı (+%20), seviye 100 kuşanma, kırmızı kalite 5, Efsanevi parşömenle +10'a kadar. Yalnız çantada kuşanılmamış +0 başlangıç silahı ve aktif çantadaki parçalar kabul edilir.
- Buz Ejderi %10, Kara Ejder %8, Kadim Hükümdar %5 birer parça; Kadim Zindan Muhafızı ve Karanlığın Efendisi zaferinde garanti ikişer parça. Zindanda çanta doluysa parça Etkinlikler ödül kuyruğunda bekler. Normal boss oranları Talih Tılsımı ile mevcut kurala göre iki kat. Üretim sırasında aktif farm/işlem engeli, açık tüketim onayı ve kayıt başarısızsa geri alma. Mitikler normal canavar, Mystica ve etkinlik ekipman havuzlarına girmez.
- Menü → Kadim Atölye, 6 yuva, otomatik parça sayısı, başlangıç silahı seçimi, sonuç, tarifler. Geçici mevcut silah görseli renk efekti ve CSS parça ikonları kullanıldı; özgün 8 görsel henüz üretilmedi. Katalog 158 ekipman + 40 stok türü; mevcut admin kasa tamamlaması 8 yeni türü kapsar. Yerel kayıt ve istemci RNG; çevrim dışı ekonomi hile korumalı değildir.
- JS sözdizimi, mevcut katalog ve canavarların korunması, üç tarif, %10 sınırı, tüketim, kuşanma, eksik/kuşanılı/yükseltilmiş malzeme reddi, admin geçişi, etkinlik ödülü, taş ve sandık dışlama ve atölye şablonu testleri geçti. Oyun dengesi ve gerçek iPhone/Pages henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Örs kuşanılan ekipman bölümünün kaldırılması (2026122330)
- Kullanıcı isteğiyle Kadim Örs Eşyalarım panelinin altındaki KUŞANILAN EKİPMAN başlığı ve ekipman kartları kaldırıldı. Çanta ızgarası, sınıf kataloğu, yükseltme yuvaları ve mekanikleri korunur. Normal Envanter ekranındaki kuşanılan ekipmanlar aynı kalır; eşyalar silinmez veya çıkarılmaz.
- JS sözdizimi, kuşanılı ekipmanlı karakterin örs çanta/katalog şablonları, oyun kaydının ve normal envanter fonksiyonlarının değişmediği test edildi. Canlı Pages ve fiziksel iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Menü, zindan anahtarı ve elmas ikonları (2026122329)
- Kullanıcının onayladığı 5 menü ikonu tek görselden ayrıldı, koyu arka plan temizlendi; mevcut 9 bağımsız anahtar/elmas/paket görseliyle birlikte 14 şeffaf WebP olarak icons-hd/ dizinine eklendi. Menü ikonları 144×144, elmas 128×128, anahtar ve paketler 192×192. Toplam 215.992 bayt; 14 blob SHA yerel dosyalarla eşleşti, koyu zemin önizlemesi kontrol edildi.
- Menü, Elmas Mağazası, Evcil Hayvanlar, Kuluçka Merkezi ve Etkinlikler ikonları çizim yerine yeni görselleri kullanır. Zindan anahtarı ortak supplyArt üzerinden, elmas HUD ve VIP fiyatlarında, 250/500/750/1000/1500/2000/3000 paketlerinin her biri ayrı görselle gösterilir. Altın ve önceki on menü ikonu korunur. Paket fiyatları, ödeme kapalı durumu, oyun motoru ve kayıtlar değişmedi.
- JS sözdizimi, beş yeni/on eski menü eşlemesi, yedi paket bağlantısı ve fiyat/ödeme durumu, anahtar/elmas bağlantıları test edildi. Canlı Pages ve fiziksel iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Gizemli Zindan kapak görseli ve sade liste (2026122328)
- Kullanıcının onayladığı mor/turkuaz kristalli zindan girişi mevcut görselden 800×450 WebP olarak optimize edildi (79.780 bayt, SHA doğrulandı). Dünya haritasındaki Gizemli Zindan kartına diğer bölgelerle aynı ölçülerde, okunaklı koyu geçişli kapak olarak bağlandı.
- Bölgeye girildiğinde TEK GİRİŞ · 5 DAKİKA, anahtar ve garanti sandık açıklamalarından oluşan büyük dungeonGate paneli kaldırıldı. Başlık, geri düğmesi ve Kadim Zindan Muhafızı kartı kalır; kazanılmış ama henüz alınmamış sandığın teslim paneli ödül kaybını önlemek için yalnız gerektiğinde korunur. Savaş, anahtar şartı, süre, drop ve kayıtlar değişmedi.
- JS sözdizimi, dünya/zindan/diğer bölge/savaş şablonları ve bekleyen ödül görünümü testleri başarılı. Canlı Pages ve iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Hükümdar yeni görseli (2026122327)
- Kullanıcının seçtiği ikinci, mor enerjili Kadim Hükümdar görseli yeni görsel üretilmeden gerçek alfa kanallı 432×432 WebP'ye dönüştürüldü (92.380 bayt). cursed-hd/cursed-9.webp değiştirildi; yalnız bu bossun görsel URL sürümü artırıldı. Ortak monsterArt sayesinde liste, savaş ve aktif farm panelinde kullanılır.
- Blob SHA yerel dosyayla eşleşti. JS sözdizimi ve 64 diğer canavarın görsel bağlantısının değişmediği doğrulandı. Motor, güç, drop ve kayıtlar aynı. Canlı Pages ve iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Karakter oluşturma görsel tasarımı (2026122326)
- Kullanıcının onayladığı üç karakter ve kale salonu yeni görsel üretilmeden class-hd/ dizinine eklendi. Dama desenli RGB arka planlar alfa kanallı WebP'ye dönüştürüldü, koyu zemin üzerinde kontrol edildi. Üç karakter 384×576, salon 720×1280; toplam 265.012 bayt. Dört blob SHA doğrulandı.
- Yalnız 2/2 karakter oluşturma ekranında sınıflar yan yana üç dikey kart, sınıfa özel renkler ve seçili kart altın çerçeve/işaret; arka planda loş kale salonu. Sınıf adı, kısa açıklama, karakter adı alanı, seçim işleyicisi ve oluşturma butonu korundu. Görseller şimdilik sadece karakter oluşturma ekranında; profil/ekipman görselleri değiştirilmedi.
- JS sözdizimi, üç seçimin ARIA durumu ve dosya bağlantısı, kayıt/giriş ekranlarının etkilenmemesi şablon testleri geçti. Motor ve kayıt mantığı değişmedi. Canlı Pages ve gerçek iPhone görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — İki aşamalı kayıt ve karakter oluşturma (2026122325)
- Kullanıcı isteğiyle önce kullanıcı adı, şifre ve şifre tekrarı ile yerel hesap oluşturulur (1/2); ardından Savaşçı/Okçu/Sihirbaz seçimi ve ayrı karakter adıyla oyuna başlanır (2/2). İlk aşama PBKDF2 şifre özetli bekleyen hesap olarak saklanır, oyun verisi yalnız ikinci aşamada oluşturulur. Sayfa yenilenir veya çıkış yapılırsa aynı hesapla girişte karakter oluşturma ekranı açılır.
- Eski kayıtlar aynı kullanıcı adı/şifre ile açılır; accountName yoksa eski karakter adı kullanıcı adı kabul edilir. Admin kontrolü kullanıcı adına göre, mevcut admin-v1 rolü korunur. Karakter adı admin seçilerek rol alınamaz. Hesap adı ve karakter adı ayrı; ikisi de yerel olarak kendi alanında benzersiz. Profil hesap işlemleri kullanıcı adını gösterir. Şifre kurtarma ve sunucu hesabı henüz yok.
- JS sözdizimi, eski/yeni/bekleyen hesap listeleme, iki form ayrımı, karakter oluşturma/kaydetme, başarısız kayıtta bekleyen hesabın korunması, bekleyen oturumu geri yükleme ve admin uyumluluğu mock testleri geçti. Fiziksel iPhone ve canlı Pages doğrulanmadı. Yeni hesap başına bir karakter.

## 23 Aralık 2026 — Buz Ejderi şeffaf görsel değişimi (2026122324)
- Kullanıcının son onayladığı mevcut şeffaf Buz Ejderhası PNG'si yeni görsel üretilmeden 432×432 WebP'ye optimize edildi (103.714 bayt, gerçek alfa kanalı). frozen-hd/frozen-9.webp değiştirildi ve monsterArt URL sürümü güncellendi; liste, savaş ve farm kartlarında ortak varlık kullanılır.
- Blob SHA yerel dosyayla eşleşti. JS sözdizimi ve yalnız tek canavarın görsel URL'sinin değiştiği, diğer 64 canavarın korunduğu doğrulandı. Motor, güçler, drop ve kayıtlar aynı. Fiziksel iPhone/Pages görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Canavar listesinin kaydırma konumu (2026122323)
- Kullanıcı bölgedeki canavara girip geri dönünce listenin başa atmasını istemedi. Canavar kartına dokunulduğunda bölge, canavar, kaydırma ve kartın ekrana göre konumu bellekte tutulur. Aynı bölgeye geri dönünce tıklanan kart önceki ekran konumuna getirilir; farm paneli yüksekliği değişse de kart referansı korunur. Kart yoksa önceki kaydırma değeri kullanılır. Yeni savaş/bölge ve diğer menüler normal şekilde üstten açılır; geçici konum hesap değişince temizlenir.
- JS sözdizimi ve 7 gezinme/konum senaryosu test edildi. Oyun motoru/kayıtlar değişmedi. Gerçek iPhone ve canlı Pages kaydırma testi henüz yapılmadı.

## 23 Aralık 2026 — Etkinliklerin saat sırası (2026122322)
- Günlük etkinlik kartları artık kaynak dizisinin sırasından bağımsız olarak başlangıç saatine (eşitlikte bitiş saatine) göre küçükten büyüğe sıralanır. Mevcut 12–14, 18–20, 21–23 saatleri zaten kronolojikti; yeni etkinlik eklenirse de sıra otomatik korunur. Aktif etkinlik ve bekleyen ödül panelleri üstte kalır, saatler ve mekanikler değişmedi.
- JS sözdizimi ve ters sıralı katalogdan doğru kronolojik liste üretimi, kaynak dizisinin değişmemesi test edildi. Fiziksel iPhone/Pages doğrulaması yapılmadı.

## 23 Aralık 2026 — Günlük etkinliklerin özgün görselleri (2026122321)
- Kullanıcının oluşturduğu 3 kapak ve 3 istila canavarı ile kolajdan ayrılan Karanlığın Efendisi bossu, yeşil seçim sandığı ve mor etkinlik ödül sandığı ayrı WebP olarak event-hd/ dizinine eklendi. Yapay dama arka planı kaldırıldı; altı şeffaf sprite koyu zeminde kontrol edildi. Kapaklar 800×450; toplam 579.296 bayt, dokuz blob SHA doğrulandı. Kolajdan ayrılan üç öğenin kaynak çözünürlüğü daha düşük.
- Etkinlik kartlarında 16:9 kapak ve okunaklı başlık/saat/seviye; savaş sahnesinde ilgili kapak loş arka plan ve özgün düşman: dalga 1–4 asker, 5–9 elit, 10 boss; Karanlığın Efendisi ayrı. Dalga görsel sınıflaması yalnız görsel, motor/düşman güçleri değişmedi. Hazine Odası dokuz seçim sandığı yeşil, Kadim Etkinlik Sandığı tüm ortak chestArt ekranlarında mor; diğer sandıklar aynı.
- JS sözdizimi, 16 görsel eşleştirme testi ve ortak sandık bağlantıları başarılı. Motor, kayıtlar, ödül ve giriş hakları değişmedi. Fiziksel iPhone ve Pages yayın görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Admin kasa eksiklerini tamamlama (2026122320)
- Kullanıcı mevcut etkinleştirilmiş admin kasasında sonradan eklenenler dahil tüm eksik item türlerinin tamamlanmasını istedi. Eski tek seferlik grant sonrası 155 ekipman + 35 stok türü (190 tür) güncel katalog ile karşılaştırılır. Eksik ekipman +0, eksik stok 1 adet; dört yumurta, zindan anahtar/sandık, etkinlik sandığı dahil. Var olan aynı ID'nin + seviyesi ve adetleri, diğer eşya/altın/elmas/kayıtlar korunur.
- Yetkilendirilmiş yerel admin-v1 rolü ve 100 sayfa (4000 yuva) korunur. Normal/test yüklemeleri ayrı; katalog değiştiğinde bir kez otomatik tamamlama, tüketilen itemler her açılışta yeniden verilmez. Yalnız etkinleştirilmiş normal admin kasasında “Eksik itemleri tamamla” düğmesi ile elle tekrar kontrol yapılabilir. Kapasite yetmezse kısmi ekleme yok.
- JS sözdizimi, 190 tür, sekiz eksik item senaryosu, mevcut eşya/miktar koruması, tekrar yüklemede çift ekleme olmaması, manuel kontrol, rol/test izolasyonu ve dolu kasa testi geçti. Hesap kayıtları cihazda yerel olduğu için gerçek admin kasası uzaktan okunamadı; güncel sürüm cihazda açıldığında tamamlanacak. Canlı Pages/iPhone henüz doğrulanmadı.

## 23 Aralık 2026 — Evcil hayvan ve yumurta HD görselleri (2026122319)
- Kullanıcının onayladığı dört ayrı pet ve dört ayrı yumurta görseli şeffaf WebP olarak pet-hd/ dizinine eklendi. Petler 384×384, yumurtalar 256×256, toplam 303.938 bayt; sekiz Git blob SHA değeri yerel dosyalarla eşleşti. Görseller kırpılmadan ortalanır.
- Ortak eggArt/supplyArt ve petArt üzerinden envanter, kasa, drop, kuluçka, evcil hayvan listesi ve savaş refakatçisi güncellendi. Mevcut yuva ölçüleri ve evrim çerçeveleri, 40 seviye, süre, drop oranları, güçler ve kayıtlar korunur. Her evrimde aynı temel pet çizimi kullanılır; ayrı evrim görselleri üretilmedi.
- JS sözdizimi ve 24 pet/yumurta/seviye eşlemesi testleri geçti. Fiziksel iPhone ve canlı Pages görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Kadim Örs sonuç yuvasında enerji (2026122318)
- Kullanıcı onayıyla 2 saniyelik yükseltme enerjisi, parıltı ve kıvılcım yalnız sağdaki soru işaretli sonuç yuvasına taşındı. Sol item/parşömen/Kutsama Taşı sabit; soru işareti altın renkte hafifçe titreşir. Başarı/yanma efektleri, süre, işlem kilidi, maliyetler ve motor aynı.
- JS sözdizimi, şarjın yalnız sonuç yuvasında olması, malzeme kilidi, başarı ve yanma şablonları, iki saniye ve DOM koruması testleri geçti. Fiziksel iPhone ve canlı Pages görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — İki silahın isim değişikliği (2026122317)
- Kullanıcı yalnız doğrudan tanrı ifadesi geçen iki ismin değişmesini, diğer tüm isimlerin korunmasını istedi. sword19 artık Demirkıran, staff19 artık Kadim Kristal. ID, seviye, güç, kalite, sprite, drop ve yükseltme değerleri değişmedi. Eski yerel savaş kayıtlarındaki iki isim yükleme sırasında güncellenir.
- Katalog karşılaştırması, diğer isimlerin korunması, mevcut +7/+4 ekipmanların envanter/kasada kalması ve eski günlük metinlerinin dönüşümü test edildi. Canlı Pages henüz doğrulanmadı.

## 23 Aralık 2026 — Savaş ve Kadim Örs efektleri (2026122316)
- Savaş motorunun gerçek vuruş, kritik, pot iyileşmesi, öldürme ve başarılı ekipman drop verileri yerel, 24 kayıtla sınırlı WeakMap akışında tutulur; kayıt dosyası veya ekonomi değişmez. Canavar ekranında beyaz hasar, turuncu kritik, yeşil HP, kısa vuruş/ölüm-yeniden doğma ve kalite renkli ganimet bildirimi. Offline birikmiş eski efektler oynatılmaz.
- Kadim Örs: mevcut yükseltme sonucu ve maliyet bir kez işlenip forgeReveal olarak kayda alınır; 2 sn boyunca eski item giriş yuvasında enerji/kıvılcım, buton ve sürükleme kilidi. Sonuç süresi dolunca gösterilir; başarı sonucu altın ışık, başarısızlıkta kırmızı yanma/kaybolma. Yenilemede kayıtlı sonuç tekrar zar atılmadan gösterilir. Mevcut motorun başarısızlıkta yakma kuralı ve başarı oranları değişmedi. Hareket azaltma tercihi dikkate alındı.
- JS sözdizimi, eski/yeni motorun aynı RNG ile savaş durumu eşitliği, hasar/ölüm/iyileşme/drop, başarılı/yanan yükseltme, tek maliyet ve 2 saniye sonuç kilidi testleri geçti. Fiziksel iPhone animasyon görünümü ve canlı Pages henüz doğrulanmadı.

## 23 Aralık 2026 — Arka plan ve panel görsel ayrımı (2026122315)
- Kullanıcı onayıyla yeni menü arka planlarının koyu katmanı üstte %36, %28 konumunda %52, orta-alt bölgede %60 ve en altta %70 opaklığa getirildi. Sabit dekoratif backdrop'a 2px bulanıklık ve %20 doygunluk azaltma uygulandı. Eski arka planlar da aynı hafif filtreyi alır; giriş ekranı korunur.
- Normal harita kartlarına ve panellere ayrıştırıcı gölge eklendi; aktif farm yeşil vurgusu, panel boyutları, özgün görseller, canavar portreleri, oyun motoru ve kayıtlar değiştirilmedi. Yeni görsel indirme veya animasyon eklenmedi.
- CSS kapsamı, altı görsel URL'sinin korunması, giriş ekranı ve aktif farm hariç tutma kontrolleri geçti. Fiziksel iPhone görsel/performans testi ve canlı Pages doğrulaması henüz yapılmadı.

## 23 Aralık 2026 — Menüye özel arka planlar (2026122314)
- Kullanıcı tarafından onaylanan görsel üretiminden erişilebilen 6 özgün ayrı arka plan Dünya, Eşya, Karakter ana sayfası, Market/NPC Market, Kadim Örs ve Mystica'ya bağlandı. 720×1280 WebP, toplam 906.762 bayt (yaklaşık 0,91 MB); altı dosyanın Git blob SHA'ları yerel dosyalarla eşleşti.
- Arka plan mevcut sabit backdrop üzerinde menüye göre değişir, yalnız seçili menü görseli CSS ile yüklenir. Koyu okunabilirlik katmanı, önbellek ve mevcut 520px mobil çerçeve korunur; animasyon yok. Kalan yedi özgün görsel henüz üretilmedi; o menüler eski arka planı kullanır. Giriş ekranına, kartlara, motor ve kayıtlara dokunulmadı.
- JS sözdizimi, 12 menü eşlemesi, CSS dosya yolları ve altı WebP blob bütünlüğü doğrulandı. Fiziksel iPhone ve canlı Pages görünümü henüz doğrulanmadı.

## 23 Aralık 2026 — Temalı otomatik farm paneli ve rapor konumu (2026122313)
- Üst otomatik savaş farmı paneli aktif canavarın mevcut portresini, bulunduğu bölgenin arka planı/renkleri ve elit/boss vurgusunu kullanır. Kalan süre, zafer, savaş ekranına geçiş ve durdurma korunur; kullanıcının önceki tercihi gereği bölge adı ayrıca yazılmaz. Maden, pet ve etkinlik göstergeleri değişmedi.
- Savaş ekranının altındaki Son Farm Raporu kaldırıldı; Karakter ana sayfasında korunur. Savaş günlüğü, aktif zafer sayısı ve zindan ödül talebi korunur. Motor ve kayıtlar değişmedi.
- JS sözdizimi, 61 canavarın panel şablonu ve tema/portre eşleşmesi, farm yok/maden/pet durumları, rapor konumu ve mevcut kontroller testleri geçti. Fiziksel iPhone görünümü ve canlı Pages dağıtımı doğrulanmadı.

## 23 Aralık 2026 — Premium canavar kartları (2026122312)
- Kullanıcının isteğiyle kart boyutları, portre ölçüleri ve mevcut yerleşim korunarak 6 bölge + zindan canavar listelerinin görsel dili iyileştirildi. Mevcut bölge görsellerinin düşük yoğunlukta kullanıldığı arka plan, bölgeye özel sis/ışık tonu, ince metal köşe işlemesi, portre çerçevesi, seviye/XP/altın renk ayrımı ve dairesel ok. Elit mor, boss kırmızı-altın; aktif farm yeşil çerçeve/etiketi korunur. Yeni görsel dosyası oluşturulmadı; mevcut varlıklar kullanıldı.
- Motor, canavar değerleri, ödüller ve oyuncu kayıtları değişmedi. JS sözdizimi, tüm bölgelerin kart şablonları, doğru istatistikler ve aktif/pasif farm kontrolleri geçti. Fiziksel iPhone ve canlı Pages görünümü doğrulanmadı.

## 23 Aralık 2026 — Mystica taş kalite dengesi (2026122311)
- Kullanıcı onayıyla taş kırma kalite ihtimalleri Sıradan/Gelişmiş/Nadir/Destansı/Efsanevi sırasıyla: Kuvars 100/0/0/0/0, Zümrüt 85/15/0/0/0, Safir 50/45/5/0/0, Ametist 10/60/28/2/0, Yakut 0/20/65/14/1, Kadim Altın 0/0/65/30/5. Her taş garanti 1 adet +0 ekipman, mevcut 5 saniye ve sınıf kuralları korunur.
- Maden taş çıkma ağırlıkları, sandık oranları, canavar dropları değişmedi. Mystica ekranı oranları doğrudan motordan hesaplar. Önceden belirlenmiş bekleyen ödüllere dokunulmadı.
- JS sözdizimi, 600 deterministik taş kırma çekilişi, tüketim ve diğer taş özellikleri/sandık değişmezliği testleri geçti. Fiziksel iPhone ve canlı Pages dağıtımı doğrulanmadı.

## 23 Aralık 2026 — Günlük Etkinlikler (2026122310)
- Menü → Etkinlikler: Türkiye saati 12–14 Canavar İstilası (Sv10+, 10 dalga, 5 dk), 18–20 Kadim Hazine Odası (Sv20+, 9 sandıktan 3 ücretsiz seçim), 21–23 Karanlığın Efendisi (Sv30+, 5 dk boss). Her biri günde 1 giriş, 00.00 yenileme; VIP ekstra hak yok. Savaş etkinliği farm/maden/pet eğitimiyle çakışmaz; hazine normal farmı durdurmaz. Girişte hak düşer, savaş başladıktan sonra 5 dk hakkı korunur. Hazine pencere sonunda kapanır.
- İlk denge: istila dalga başına seviye×30 altın ve ×20 XP, 5+ dalgada ekipman, 10 dalgada Yeşil Kutu; boss zaferinde seviye×250 altın ve ×150 XP + Kadim Etkinlik Sandığı (Mystica, %45/%45/%10 son üç kalite). Hazine seçimi kalıcı önceden karıştırılmış 9 ödül; altın, parşömen, maden, kutu, nadir seviye uyumlu ekipman. Ödüller çanta doluysa bekler. Savaş gücü seviyeye göre ilk taslak, mevcut ekipman/HP/otomatik pot ve kritik geçerli. Özel etkinlik görselleri henüz yok; mevcut zindan canavarı ve kutu görseli kullanılır.
- JS sözdizimi, saat/yenileme, seviye, tek giriş, üç farklı sandık, savaş bitişi, ödül talebi, dolu çanta, eski kayıt ve UI şablon testleri geçti. Gerçek cihaz, canlı Pages ve kapsamlı savaş dengesi doğrulanmadı. Yerel saat ve kayıt düzenleme sunucusuz kesin engellenemez.
 
## 23 Aralık 2026 — Aktif farm harita ve canavar işareti (2026122309)
- Dünya haritasında yalnız aktif savaş farmının bölge kartı (zindan dahil) yeşil çerçeve ve “Farm Yapılıyor” etiketi alır. Bölge içindeki ilgili canavar kartı ve savaş detayının üstünde “Bu canavarda farm yapılıyor” görünür. Üst otomatik farm paneli değişmedi.
- Farm bitince/durdurulunca mevcut render döngüsü işaretleri kaldırır. Diğer bölge ve canavarlar değişmez; maden/pet farmı dünya etiketi oluşturmaz. Motor ve kayıtlar değişmedi.
- JS sözdizimi, aktif harita/canavar, farklı bölge, zindan, farm yok durumu şablon testleri ve savaş detayının güncelleme kaynak kontrolü geçti. Fiziksel iPhone ve canlı Pages dağıtımı doğrulanmadı.

## 23 Aralık 2026 — 1.500 elmas fiyat düzeltmesi (2026122308)
- Kullanıcı 1.500 elmasın fiyatını 170 TL olarak netleştirdi. Sadece bu fiyat değişti, diğer altı paket ve VIP fiyatları korunur. Gerçek ödeme pasif.
- JS sözdizimi ve yedi paket fiyatı/şablonu testleri geçti. Canlı Pages ve fiziksel iPhone doğrulanmadı.

## 23 Aralık 2026 — Elmas paketi TL fiyatları (2026122307)
- Kullanıcının el yazısı listesine göre 7 paket: 250/40 TL, 500/70 TL, 750/100 TL, 1.000/130 TL, 1.500/180 TL, 2.000/220 TL, 3.000/300 TL. Üzeri düzeltilmiş 1.500 elmas fiyatı 180 TL olarak okundu; gerekirse kullanıcı teyidiyle güncellenebilir.
- Eski taslak paketler kaldırıldı; fiyatlar mağazada gösterilir. Satın alma butonları pasif, gerçek ödeme ve bakiye yükleme yok. VIP ürünleri ve oyun motoru değişmedi.
- JS sözdizimi, yedi paket ve fiyat şablonu, pasif ödeme butonları testleri geçti. Fiziksel iPhone ve canlı Pages yayını doğrulanmadı.

## 23 Aralık 2026 — VIP Paket kompakt ürün görünümü (2026122306)
- VIP Paket ayrı büyük kart yerine 9. ürün olarak aynı VIP envanter ızgarasına eklendi. Özgün altın sandık SVG simgesi, diğer ürünlerle aynı boyut, fiyat 3.000 elmas.
- Ürün veya soru işareti her bakiyede detay ekranını açar; 8 ürün/adet, 4.250 normal fiyat, 1.250 tasarruf, süre bilgisi ve satın alma düğmesi. Yeterli bakiye/yer varsa mevcut ayrı onay ekranı açılır. Ödeme ve oyun motoru değişmedi.
- JS sözdizimi, aynı ızgara, sıfır bakiyede detay, içerik/fiyat ve uygun bakiyede satın alma düğmesi testleri geçti. Fiziksel iPhone ve canlı Pages yayını doğrulanmadı.

## 23 Aralık 2026 — VIP fiyatları ve VIP Paket (2026122305)
- Onaylanan fiyatlar: Altın Kazma 600, Talih ve Bilgelik 750'şer, Bereket 500, Kanat 300, Yedek Çanta 250, Kadim Kum Saati 750, Kutsama Taşı ×10 350 elmas. Toplam 4.250.
- VIP Paket 3.000 elmas (1.250 tasarruf, yaklaşık %29). 7 farklı süreli ürün 1'er adet ve 10 Kutsama Taşı. Ayrı kart ve onay ekranı. Kapasite ve bakiye önceden topluca doğrulanır; hiçbir ürün eksik teslim edilmez. Aktif ürün süreleri değişmez, yeni ürünler otomatik aktifleştirilmez. Gerçek para ödeme altyapısı değişmedi.
- JS sözdizimi, 8 tekli fiyat, paket stok/bakiye, dolu envanter atomik ret, aktif kanat süresi, paket kartı testleri geçti. Fiziksel iPhone ve Pages yayını doğrulanmadı.

## 23 Aralık 2026 — VIP İtemler ve Elmas Mağazası (2026122304)
- Mevcut Elmas Mağazası iki sekmeye ayrıldı: VIP İtemler (mevcut 8 ürün, elmas fiyatları ve satın alma akışı korunur), Elmas Mağazası (gerçek para ile elmas satışına hazırlık). Menü girişi VIP sekmesini, üstteki + doğrudan elmas sekmesini açar.
- Taslak paketler: 500, 1.000, 2.500, 5.000, 10.000. Fiyatlar kullanıcı tarafından belirlenmedi; satın alma düğmeleri pasif, gerçek para işlemi ve elmas kredilendirme yok. Gerçek ödeme ve sunucu tarafı doğrulama/hesap bakiyesi bağlanmadan satış açılmamalı. Motor ve kayıtlar değişmedi.
- JS sözdizimi, iki sekme şablonu, 8 VIP ürün, 5 pasif paket ve üst + yönlendirme kaynak kontrolü geçti. Fiziksel iPhone ve Pages yayını doğrulanmadı.

## 23 Aralık 2026 — Dünya ekranı ve para göstergesi (2026122303)
- Dünya haritasının altındaki Son Farm Raporu, Karakter ana sayfasında mevcut karakter ve pet bilgilerinin altına taşındı. Savaş ekranındaki anlık/son rapor ve zindan ödülü bağlantısı korunur.
- Altın ve elmas aynı kompakt altın çerçeveli iki satırlı HUD içinde; mevcut ikonlar, gerçek bakiye, elmas mağazası bağlantısı ve küçük ekran uyumu korunur. Raporun altı gerçek istatistiği daha kompakt gösterilir. Oyun motoru ve kayıtlar değişmedi.
- JS sözdizimi, örnek rapor, raporsuz kayıt, Dünya haritası ve Karakter ana sayfası şablon testleri geçti. Fiziksel iPhone ve canlı Pages dağıtımı henüz doğrulanmadı.

## 23 Aralık 2026 — Özel Kanat yuvası (2026122302)
- Göğüslüğün sağındaki ayrılmış kutu Kanat yuvasına dönüştü. 13 ekipman yuvası; aktif Kanat simgesi ve süre detayına erişim, boş yuvadan çantadaki Kanadı seçme. Aktif Kanat artık çanta yuvası harcamaz, yedekler çantada kalır. Mevcut premium stok ve süre alanları korunur; eski aktif kayıtlar kendiliğinden yuvada görünür. 500 elmas, +300 HP, 30 gün ve aktif kasa aktarım engeli değişmedi.
- JS sözdizimi ve motor testi: satın alma, ikinci kopya aktivasyonu, +300 HP, boşalan yuva, aktif transfer engeli, yedek kasa aktarımı, süre sonu, eski kayıt geçişi. Fiziksel iPhone ve Pages dağıtımı doğrulanmadı.
 
## 23 Aralık 2026 12:26 — Mystica tarzı Kuluçka Merkezi (2026122301)
- Üstte tek yumurta yuvası, altta mevcut envanterin gerçek yuvaları ve adetleri. Yumurta seçme/sürükleme, başlamadan dokunarak geri alma; yumurta dışındaki eşyalar pasif. Başlat düğmesi seçim yoksa pasif; seçili yumurta yalnızca başlatınca tüketilir. Aktif kuluçkada yuva kilitli, ilerleme ve süre görünür.
- 6 manuel 2 saatlik döngü, 12 saat toplam, offline ilerleme, tek yuva, pet ve mevcut kayıt kuralları korunur; game-v4.js değişmedi. Mystica ile ortak envanter ve sürükleme altyapısı genişletildi.
- Kaynak eşleşmeleri ve sürüm bağlantısı statik kontrol edildi; yerel JS çalıştırma, fiziksel iPhone ve canlı Pages testi bu oturumda yapılamadı.

## 23 Aralık 2026 — Karakter EXP dengesi (2026122242)
- Mevcut seviye 1–10 EXP gereksinimleri korunur; 11–99 seviyelerinden bir sonraki seviyeye geçiş için gerekli EXP iki katına çıkarıldı. Mevcut karakter seviyesi ve birikmiş EXP korunur; canavar EXP ödülleri, Bilgelik Tılsımı ve pet EXP sistemi değişmedi.
- Toplam Sv. 1→30 EXP: 179762; Sv. 1→100 EXP: 340587340. Tüm seviyelerin formülü, eski kayıt, canavar ve pet regresyonu motor testinde doğrulandı. Fiziksel iPhone/Pages testi yapılmadı.

## 23 Aralık 2026 — Tek sıralı alt navigasyon (2026122241)
- Dünya, Eşya, Karakter, Market ve Menü tek sıra; diğer dokuz bölüm ayrı tam sayfa Menü listesinde (Kadim Örs, Pazar, Madenler, Mystica, Kasa, Elmas Mağazası, Evcil Hayvanlar, Kuluçka Merkezi, Profil). Eski atlas indeksleri korunur; yeni menü/özel girişler SVG simge. Karakter ana sayfasında istatistikler ve aktif pet özeti, pet ve kuluçka yönetimi doğrudan Menü üzerinden. Aktif eğitim bağlantısı, alt bar seçili durumu, geri dönüş ve kuluçka durum satırı korunur.
- Alt boşluk 76px + iPhone safe area; motor ve kayıt sistemi değişmedi. JS sözdizimi, beş alt sekme, dokuz liste bağlantısı, atlas indeksleri ve pet yönlendirmesi kontrol edildi. Fiziksel iPhone/Pages testi yapılmadı.

## 22 Aralık 2026 — Evcil hayvan, kuluçka ve eğitim (2026122240)
- 4 ayrı yumurta: Ork Muhafızı %0,5 Kurt; Mağara Gölgesi %0,8 Golem; Kara Ejder %1 Anka; Kadim Hükümdar %0,8 Ejderha. Talih Tılsımı oranı iki katına çıkarır. Yumurta stok/kasa/ganimet desteği var. Aynı türden birden fazla kalıcı pet ayrı kaydedilebilir.
- Karakter → Kuluçka Merkezi: 1 yuva, 6 manuel 2 saatlik döngü, toplam 12 saat. Diğer farm ile eşzamanlı, çevrim dışı süre işler, döngü otomatik tekrarlanmaz. Yumurtayı Aç ile pet oluşur.
- Karakter → Evcil Hayvanlar: 1–40, 2 saatlik eğitim, dakikada 20 XP, gereken XP=100×mevcut seviye. Savaş/maden/eğitim karşılıklı dışlar. Normal savaş pet XP vermez; eğitim karakter XP/altın/drop vermez. Tek aktif pet, onaylanan bonus tablosu doğrusal ara değerler, eğitimde bonus kapalı. Sv. 20/40 evrim işaretleri; geçici emoji pet portreleri ve CSS yumurta görselleri, özgün varlıklar henüz yok. Aktif pet değiştirme yalnızca farm yokken. Eski kayıt geçişi ve offline sınırları.
- Motor testleri ve JS syntax; fiziksel telefon ve canlı Pages kontrolü yapılmadı.

## 22 Aralık 2026 — Gizemli Zindan (2026122239)
- 30 üstü (31+) normal dünya canavarlarına %0,005 bağımsız anahtar drop'u, Talih ile %0,01. Tek yeni anahtar ve tek zindan; Sv. 40+ girişte envanterden 1 anahtar tüketilir. Aynı anda farm/maden yok, kazma ile giriş yok. 5 dakika, tek boss. Boss 18.000 HP / 230 saldırı / 100 savunma, 4.500 XP / 5.000 altın; mevcut premium XP/altın bonusları işler. Bu başlangıç denge değerleri ekipmanlı 40. seviye hedefiyle seçildi.
- Boss zaferi tek kesimde sona erer, %100 1 Gizemli Zindan Sandığı. Dolu çantada kayıtlı bekleyen ödül Dünya'da alınabilir; ölüm/süre/iptal anahtarı iade etmez. Sandık Mystica'da 5 sn, sınıfa uygun/ortak +0 ekipman, %40 Nadir / %45 Destansı / %15 Efsanevi. Kasa ve yerel kayıt desteği; çevrim içi Pazar henüz bağlı değil. Elmas Market'te satılmaz. Geçici görseller: mevcut mağara boss'u, mor renkli mavi kutu ve SVG anahtar; yeni özgün görseller üretilmedi.
- Motor ve UI sözdizimi, eski kayıt, oranlar, giriş kısıtları, tek zafer, süre, ödül ve Mystica testleri. Gerçek iPhone ve canlı Pages testi yapılmadı.

## 22 Aralık 2026 — Kutu ve Kanat HD görselleri (2026122238)
- Onaylanan 2×2 görselden kırmızı, yeşil, mavi kutu ve Kanat ayrı 256×256 şeffaf WebP olarak çıkarıldı; toplam 107.568 bayt. Ortak chestArt ve wingArt üzerinden ganimet, envanter, kasa, Mystica, Elmas Market ve detay ekranlarına bağlandı. Eşya görselleri merkezlenir ve kırpılmaz.
- Motor, kutu ödülleri ve drop oranları, Kanat fiyatı, +300 HP ve aktivasyon süresi, kayıt ve admin kasası değişmedi. JS sözdizimi, dört görsel eşleşmesi, diğer stok görselleri ve sürüm bağlantısı kontrol edildi. Fiziksel iPhone/Pages testi yapılmadı.

## 22 Aralık 2026 20:21 — Yerel admin kasası (2026122237)
- game-v4.js, ui-v4.js ve index.html aynı commit. Yalnız admin adlı kayıtta özel kodla yerel kasa etkinleştirme. 100 × 40 yuva, katalog ve stoktan eksik türler bir kez eklenir. Normal kapasite 400. Sunucu yetkisi yok.
- Node örnek DOM testleri yanlış kod, 155 ekipman + 28 stok, sayfa 100, kapasite, tekrar giriş ve normal hesap için geçti. Gerçek cihazda etkinleştirme bekliyor.
## 22 Aralık 2026 20:15 — Dünya haritası (2026122236)
- Kullanıcı isteğiyle altı ayrı panoramik WebP, regions/ içinde plains, forest, cave, ice, fire, cursed. index.html kart ve bölge başlıklarını aynı görsellerle güncelliyor. Savaş ve kayıt kodu değişmedi.
- Altı dosyanın Git SHA değerleri, görsel sırası ve örnek DOM ile altı kart ve bölgeye geçiş doğrulandı. iPhone kontrolü bekliyor.
## 22 Aralık 2026 — Buz Ejderi görseli (2026122235)
- Donmuş Vadi'nin 65. seviye boss'u Buz Ejderi için onaylanan özgün görsel 432×432 WebP (107.140 bayt), alfa kanalı korunup arka plandaki açık sis azaltılarak eklendi. Liste ve savaş ekranında ortak monsterArt kullanılır.
- Diğer canavar görselleri, savaş motoru, HP, XP ve drop oranları korunur. JS sözdizimi, boss eşleşmesi, diğer tüm canavarların görsel regresyonu ve dosya SHA kontrolü. Fiziksel iPhone ve Pages dağıtım testi henüz yok.

## 22 Aralık 2026 20:08 — Kullanıcı adıyla giriş (2026122234)
- ui-v4.js ve index.html aynı commit. Karakter listesi kaldırıldı. Kayıt ve girişte kullanıcı adı yazılır. Eski karakter adları korunur.
- Node ve örnek DOM testinde liste yokluğu, bilinmeyen ad, hatalı şifre, doğru ad ve otomatik giriş geçti. iPhone kontrolü bekliyor.
## 22 Aralık 2026 20:03 — Giriş düğmeleri (2026122233)
- ui-v4.js ve index.html aynı commit. Kullanıcı isteğiyle Devam Et kaldırıldı. Oturum açıkken otomatik giriş korundu.
- Node ve örnek DOM testi geçti. Çıkıştan sonra yalnız Giriş Yap ve Kayıt Ol görünüyor. iPhone kontrolü bekliyor.
## 22 Aralık 2026 — Lanetli Krallık canavar görselleri (2026122232)
- On ayrı 432×432 şeffaf WebP: Ruh Avcısı, Lanetli İskelet, Mezar Örümceği, Gölge Şövalyesi, Kara Ruh, Lanetli Kral, Ölüm Büyücüsü, Ruh Yiyen, Kıyamet Bekçisi, Kadim Hükümdar. İlk altı tekli üretim, son dört toplu taslaktan ayrı kesit. Liste ve savaş ekranları ortak monsterArt ile güncellendi.
- Son ana sürümdeki oturum ve şifre değişiklikleri korunur. Motor, canavar güçleri ve drop oranları değiştirilmedi. On görsel SHA, JS sözdizimi, canavar eşleşmeleri ve diğer bölgelerin regresyon kontrolü. Fiziksel iPhone/Pages testi yapılmadı.

## 22 Aralık 2026 19:59 — Kalıcı yerel oturum (2026122231)
- index.html ve ui-v4.js aynı commit. Profilde Hesap İşlemleri (karakter, sınıf, seviye ve şifre değiştirme) ve Çıkış Yap. Başarılı giriş/kayıt sonrası aynı tarayıcıda karakter otomatik açılır. LAST oturum yerine geçmez. Çıkışta ilerleme saklanır ve oturum temizlenir.
- Node sözdizimi ve örnek DOM ile yeniden açılış, hatalı/doğru mevcut şifre, şifre değişimi, çıkış ve yeni şifreyle giriş geçti. Yerel kayıt, çevrim içi oturum değil. iPhone kontrolü bekliyor.
## 22 Aralık 2026 19:54 — Karakter şifresi (2026122230)
- index.html ve ui-v4.js aynı commit. Kayıtta en az 8 karakter ve tekrar, eski karakterde ilk girişte şifre belirleme, Giriş Yap ve Devam Et için yerel kontrol. Kayıt başına rastgele 16 bayt salt ve PBKDF2-SHA256 600000 tur. Şifre düz metin tutulmuyor. Yerel oyun verisi açık, sunucu doğrulaması veya kurtarma yok. Test profilinden kalıcı otomatik giriş kaldırıldı.
- Node sözdizimi ve örnek DOM ile Web Crypto testleri geçti. Hatalı tekrar, yanlış ve doğru şifre, eski kayıtta altın korunması, farklı salt, ikinci karakter kontrol edildi. Gerçek iPhone testi bekliyor.
## 22 Aralık 2026 19:50 — Profil sadeleştirme (2026122229)
- ui-v4.js ve index.html aynı commit. Kullanıcı isteğiyle profilden son farm raporu, geliştirici testi, sürüm ve sıfırlama kartları çıkarıldı. Normal profile dönüş korundu. Dünya ve savaş raporu ile otomatik güncellemeler sürüyor.
- Node sözdizimi, kayıt geçişleri ve profil görünümü örnek DOM testleri geçti. Sırada iPhone kontrolü ve yeni profil içeriği kararı var.
## 22 Aralık 2026 19:44 — Statik yayın
- 8d1038a giriş ekranı yayını sırasında Jekyll, AGENTS.md işlenirken GitHub Metadata API 503 hatası aldı. Statik HTML/CSS/JS için .nojekyll eklendi. Oyun içeriği değişmedi. Pages sonucu kontrol edilecek.
## 22 Aralık 2026 19:40 — Giriş ve kayıt (2026122228)
- index.html, ui-v4.js ve gate.webp aynı commit içinde. Yeni açılış, #kayit ve #giris sayfaları, kayıt seçimi ve profilden geri dönüş. İlk kayıt iron-realms-v4, ek karakterler ayrı yerel anahtarlarda. Çevrim içi kimlik doğrulama yok.
- Node sözdizimi ve örnek DOM/depolama ile oluşturma, sınıf, aynı ad engeli, eski kayıt korunması, tekrar giriş testleri geçti. Sonraki kontrol gerçek iPhone görünümü.
## 22 Aralık 2026 19:30 — Taşkabuk animasyonu geri alındı (2026122227)
- Kullanıcı isteğiyle 973fa30 değişikliği geri alındı. ui-v4.js doğrudan 53701a7 sürümünden alındı, index.html eski tasarıma ve yeni sürüm numarasına geçti. beetle.webp kaldırıldı. Farm kuralları ve kayıtlar aynı.
- JS sözdizimi ve önceki dosyanın SHA değeri doğrulandı. Gerçek iPhone kontrolü yapılmadı.
## 22 Aralık 2026 19:27 — Taşkabuk Böceği (2026122226)
- Kullanıcı isteğiyle yalnızca mağara 39 savaş ekranına bekleme, darbe, karşı saldırı ve ölüm eklendi. Aynı commit içinde index.html, ui-v4.js ve beetle.webp. Kayıt ve farm kuralları değişmedi.
- Node sözdizimi, gerçek tur hesabı ve örnek DOM ile animasyon seçimi, WebP SHA kontrol edildi. Sırada iPhone üzerinde hareket ve geçiş kontrolü var.
## 22 Aralık 2026 — Ateş Diyarı HD canavar görselleri
- Kullanıcı tarafından onaylanan 10 özgün canavar görseli gerçek alfa kanalı korunarak ayrı 432×432 WebP dosyalarına optimize edildi. fire-hd/fire-0.webp – fire-9.webp; Lav Golemi, Kül Kurdu, Kor Yılanı, Kızıl Akrep, Magma Böceği, Alev Şövalyesi, Ateş İblisi, Cehennem Muhafızı, Volkan Titanı, Kara Ejder sırasıyla bağlandı. Liste ve savaş ekranında ortak monsterArt kullanılır; kırpılmadan merkezlenir.
- Build 2026122225. On dosyanın Git blob SHA doğrulaması, tüm 10 canavar ve diğer bölgelerin görsel eşleşmeleri, JS sözdizimi kontrol edildi. Motor dosyası değiştirilmedi. Fiziksel iPhone ve canlı Pages dağıtım testi henüz yok.

## 18 Aralık 2026 — Elmas Mağazası bilgi penceresi kaydırma
- Tüm premium ürün bilgi pencereleri güvenli ekran alanı içinde merkezlenir; üst kapatma ve alt Kapat butonları sabit, yalnız orta içerik kaydırılabilir. Arka plan kaydırması pencere açıkken kilitlenir, kapatılınca açılır. Mevcut refreshPremiumInfo canlı süre güncellemesi korunur; her saniye içerik yeniden oluşturulmaz. Kanat süre açıklamasındaki tekrar kaldırıldı.
- Build 2026121824. JS sözdizimi, sekiz ürün bilgi penceresi şablonu ve kaydırma katmanlarının bağlantısı kontrol edildi. Fiziksel iPhone testi yok. Motor değişmedi.

## 18 Aralık 2026 — Premium Kanat
- Elmas Mağazası'na 500 elmaslık Kanat eklendi. Her sınıfta +300 maksimum HP, 30 gün; süre satın alırken değil envanterden Aktifleştir ile başlar. Yaşayan karakterin mevcut canı da 300 artar (eksik can miktarı korunur); ölü karakter dirilmez. Ek ekipman yuvası gerekmez.
- Ayrı envanter kopyası, tek aktif kanat, aktif kasa aktarım kilidi, kullanılmamış kopyaların kasaya aktarımı, çevrim dışı süre ve sadece aktif kopyanın silinmesi korunur. Süre dolunca maksimum HP düşer ve mevcut HP yeni maksimuma sınırlandırılır. Farm zaman çizelgesinde bonus son kullanma anında kaldırılır.
- Kanat çizimi özgün SVG, ortak supplyArt ile tüm eşya ekranlarında kullanılır. Karakter ekranında aktif +300 HP bilgisi. Maden oranları 2026121822 ile aynı. Build 2026121823. Motor/arayüz sözdizimi ve satın alma, aktivasyon, kasa, süre, eski kayıt ve HP testleri.

## 18 Aralık 2026 — Maden drop dengesi
- Kuvars %18→16, Zümrüt %7→6, Safir %3→2,5, Ametist %1,30→1,10, Yakut %0,55→0,45. Kadim Altın Taş %0,15 olarak korundu. Altın Kazma son üç taş için 3 kat avantajını korur. 60 saniyelik deneme aralığı, farm süreleri ve Mystica ödülleri değişmedi.
- Maden bilgi ekranı ve premium kazma karşılaştırması motor değerlerini dinamik kullanır. Build 2026121822. JS ve oran hesapları kontrol edildi.

## 18 Aralık 2026 — Şeffaf alt menü simgeleri
- Mevcut 10 özgün menü simgesinin kare arka planları kaldırıldı; gerçek alfa kanallı 640×256 WebP atlası (10 adet 128×128 hücre, 66.558 bayt) oluşturuldu. Simge sırası ve boyutları, seçili menü altın çerçevesi korunur. Eski screen karıştırma modu normal olarak değiştirildi.
- Build 2026121821. Atlas köşelerinin alfa değeri sıfır, önizleme ve CSS bağlantısı kontrol edildi. Fiziksel iPhone testi yapılmadı. Oyun mekanikleri değişmedi.

## 18 Aralık 2026 — Maden ekranı görseli
- Kullanıcının seçtiği özgün 4:3 kristalli yeraltı madeni görseli, 800×600 WebP (93.166 bayt) olarak eklendi. Maden panelinde farm kontrolünün üstünde, tam genişlikte ve kırpılmadan görünür; bilgi butonu sağ üst köşeye taşındı.
- Farm aktif/pasif durumları, süre, ilerleme, taş adedi, başlat/durdur işlemleri ve motor korunur. Build 2026121820. JS sözdizimi, işlem bağlantıları, görsel ve sürüm kontrolleri; fiziksel iPhone testi yok.

## 18 Aralık 2026 — Elmas Market kompakt ölçüler
- Elmas Market ürün dizilimi NPC Market ile aynı 5 sütuna alındı; dar ekranlardaki 4 sütun istisnası kaldırıldı. Ürün adı yüksekliği 26px, bilgi simgesi 20px (dar ekranda 18px); fiyatlar, ürünler, satın alma ve bilgi pencereleri değişmedi. Build 2026121819. CSS ve sürüm bağlantıları kontrol edildi, fiziksel cihaz testi yapılmadı.

## 18 Aralık 2026 — Elmas Market premium eşya görselleri
- 3×2, 384×256 WebP atlası (6 adet 128×128 görsel; 33.430 bayt): Talih, Bilgelik, Bereket tılsımları, Yedek Çanta, Kadim Kum Saati ve Kutsama Taşı. Gerçekçi Dark Fantasy üretilmiş görseller; Kutsama Taşı üzerindeki sabit ×10 yazısı temizlendi, adetler mevcut UI üzerinden dinamik gösterilir.
- Ortak supplyArt üzerinden Elmas Market, envanter, kasa, eşya detayları ve Kadim Örs'te aynı görseller kullanılır. Altın Kazma ve diğer mevcut sprite'lar, fiyatlar ve tüm mekanikler aynen korundu.
- Build 2026121818; JS syntax, altı atlas hücresi, kazma/pot eski görselleri ve sürüm bağlantıları kontrolü. Fiziksel iPhone testi yapılmadı.

## 18 Aralık 2026 — Sabit tema arka planı
- Kale arka planı kaydırılabilir #app üzerinden bağımsız, viewport'a sabit, pointer-events:none dekoratif katmana taşındı. iOS'ta sorunlu background-attachment:fixed kullanılmadı. Sayfa ve arka plan renkleri eşitlendi; desteklenen tarayıcılarda dikey overscroll sınırlandı. İçerik normal şekilde kaydırılır; alt menü, pencereler ve sürükle-bırak etkileşimleri korunur.
- Build 2026121817; HTML/CSS bağlantı ve katman sırası kontrolü. Fiziksel iPhone/PWA testi henüz yok. Oyun motoru ve UI JS dosyaları değişmedi.

## 18 Aralık 2026 — IRON REALMS 2.0 ilk görsel sürüm yayını
- Kullanıcının açık isteğiyle mevcut premium tema (build 2026121816) ana branch'e aktarılıyor. Yeni bağımsız bölge/savaş/mekân görselleri ve üç sınıf portresi henüz tamamlanmadı; geçici temalar korunuyor.
- Önceki ana sürüm ile geliştirme branch'i karşılaştırıldı: 3 commit ileride, geride değil; oyun motoru blob'u birebir aynı, JS sözdizimi başarılı. Yedek branch mevcut. Gerçek cihaz ve tam tarayıcı testleri henüz yok; GitHub Pages dağıtımı ayrıca doğrulanmalıdır.

## 18 Aralık 2026 — IRON REALMS 2.0 premium görsel geliştirme (ilk çalışma kaydı)
- 2026121815 sürümü yedeklendi: backup-before-premium-2-20261218. Geliştirme branch'i: premium-visual-2-20261218, taslak build 2026121816.
- Üretilmiş 10 menü simgesi ve kale/para/doku kesitleri yerel WebP olarak eklendi. Tüm menüler için ortak premium.css, 5+5 dizilim, kalite çerçeveleri, cüzdan, bölge renk atmosferleri, Kadim Örs/Mystica/savaş görsel efektleri. Motor değiştirilmedi; eski action ID'leri, ekipman yerleşimi ve kayıt akışı korundu.
- JS render mock: 11 sekme, 6 bölge ve 6 savaş ekranı, aynı işlem bağlantıları ve kayıt; temel motor smoke testleri başarılı. Bağımsız yeni arka planlar ve portreler eksik; tam mobil tarayıcı/PWA ve cihaz testleri tamamlanmadan ana branch'e birleştirilmedi. Ayrıntı theme-v2/README.md.

## 18 Aralık 2026 — Kemer görseli hizası
- Kuşanılan kemer görseli kendi görsel alanının %10'u kadar aşağı kaydırıldı; kutu, diğer eşyalar ve köşe işaretleri sabit. Build 2026121815. CSS kontrolü yapıldı, fiziksel telefon testi yok.

## 18 Aralık 2026 — Ekipman ve çanta görselleri ortalama
- Kuşanılan ekipman ve çanta kutularındaki görsel alanı kutunun merkezinde, her kenardan eşit %5 pay ile sabitlendi. Sprite kesitleri ve oranları, + seviyesi/aktif onay köşe işaretleri korunur; boş yuva siluetleri de merkezlenir. Dizilim ve kutu boyutları değişmedi.
- Build 2026121814. CSS seçici ve yapı kontrolü; fiziksel iPhone testi yok. Sprite dosyalarının kendi içindeki şeffaf boşluklar değiştirilmedi.

## 18 Aralık 2026 — Karakter ekranı taşma düzenlemesi
- Eşya ekranının altındaki "Kasayı aç" kısayolu kaldırıldı; Kasa alt menüden erişilebilir.
- Karakter kartı yeniden düzenlendi: sınıf/seviye ve ad, sabit ölçülü ekipman simgesi, ayrı tam genişlik XP/HP çubukları, iki sütun saldırı/savunma ve tam genişlik toplam zafer. Uzun ad/sayılar sarılır; min-width ve responsive grid ile yatay taşma engellenir. Türkçe sayı biçimi ve canlı güncelleme korunur.
- Build 2026121813. JS sözdizimi, uzun değerler ve canlı güncelleme mock testi; gerçek iPhone görsel testi yapılmadı.

## 18 Aralık 2026 — Kompakt ekipman ve envanter toparlama simgesi
- Ekipman kutuları beş sütunlu çanta ızgarasıyla aynı genişlikte; üç ekipman sütunu ortalanır, dış çift çerçeve/padding kaldırılır, satırlar ve panel aralıkları sıkılaştırılır. Mevcut 5/5/4 dizilim ve siluetler korunur.
- Eşyalarım başlığının sağında kapasite yanında 32px döngü simgesi; büyük Envanteri toparla butonu kaldırıldı. Aynı bagcompact işlemi ve erişilebilir etiket korunur; basışta simge döner.
- Build 2026121812. JS sözdizimi ve işlev bağlantısı kontrolü; fiziksel telefon testi yok.

## 18 Aralık 2026 — Ekipman vücut dizilimi ve yuva simgeleri
- Envanterde 12 gerçek ekipman yuvası 5/5/4 sütun düzenine alındı. Satırlar: Küpe 1 / Kafalık / Küpe 2; Kolye / Göğüslük / boş; Silah / Kemer / boş; Yüzük 2 / Pantolon / Yüzük 1; Kolluk / Ayaklık / yuva yok. Yüzük 1 bir sıra aşağı taşındı.
- Boş gerçek yuvalara türlerine göre özgün soluk SVG siluetleri eklendi (kafalık, göğüslük, kemer, pantolon, ayaklık, kolluk, silah, kolye, yüzük, küpe). İki rezerv kutusu sadece görseldir; yeni kuşanma yuvası değildir. Kuşanılmış eşyanın gerçek görseli, tıklama ve altın çerçevesi korunur. Kazma, otomatik can potu ve çanta işlevleri değişmedi.
- Build 2026121811. JS sözdizimi, 12 gerçek yuvanın eşsiz eşleşmesi, 2 rezerv yuva, boş/dolu görseller ve kazma mock testi.

## 18 Aralık 2026 — Karakter menüsü
- Alt navigasyonda Kasa ile Profil arasına Karakter sekmesi eklendi; iki satırda 5+5 menü. Mevcut karakter paneli (isim, sınıf, seviye, XP, saldırı, savunma, toplam zafer, HP) yalnızca bu sekmede görünür ve canlı güncellenir. Kazma kuşanılıysa panelde kazma simgesi görünür.
- Dünya ve Eşya ekranlarının üst karakter güç paneli kaldırıldı. Savaş ekranındaki gerekli can ve seviye göstergeleri, kuşanılan ekipman, aktif farm paneli ve Profil ayarları korunur. Oyun değerleri değişmedi.
- Build 2026121810. JS sözdizimi, sekme yönlendirme ve görünürlük/canlı güncelleme mock testi.

## 18 Aralık 2026 — Envanter toparlama
- Envanterin Tümü, Sınıfım, Silah, Zırh, Takı ve Kuşanılı filtreleri kaldırıldı; tek "Envanteri toparla" butonu. Tüm eşyalar sayfalı normal envanterde görünür.
- Toparlama, mevcut eşya sırasını koruyarak boşlukları kapatır; tüm sayfalarda ilk yuvalardan itibaren doldurur, ilk sayfaya döner. Ayrı premium kopyalar, aktif süreler, yığın adetleri, ekipman ve kasa değişmez. Süresi dolmuş ek sayfadaki eşyalar silinmez; boş açık yuvalara öncelik verilir.
- Build 2026121809; eski/çok sayfalı envanter, aktif ürün, boşluk, tekrar toparlama ve JS sözdizimi testleri.

## 18 Aralık 2026 — Kadim Örs sürükle bırak
- Kadim Örs'te mobilde basılı tutarak, bilgisayarda sürükleyerek ekipman, uygun parşömen ve isteğe bağlı Kutsama Taşı kendi yuvasına bırakılır. Dolu yuvalar ve başarılı sonuç envantere geri sürüklenebilir. Tıklayarak seçim/teslim alma devam eder.
- Yanlış yuvaya bırakma seçim yapmaz; yanlış kalite parşömen mevcut doğrulama uyarısını verir. Sürükleme malzeme tüketmez, yükseltmeyi başlatmaz. Aktif farm uyarısı korunur. Envanterde normal sürükle bırak/sıralama değişmedi.
- Build 2026121808. JS sözdizimi ve sürükle bırak yönlendirme/uygunluk mock testleri. Fiziksel telefon testi yapılmadı.

## 18 Aralık 2026 — Kasa toplu tüm eşyalar ve aktif eşya kilidi
- Kasa toplu seçimi artık ekipman, pot, parşömen, taş, kutu, kullanılmamış premium ürün ve diğer envanter yığınlarını kapsar. Yığınlar bütün olarak, ayrı premium kopyalar tek tek aktarılır; kasadan toplu alım da desteklenir. Satış seçimi değişmedi.
- Aktif kazma/tılsım kasaya konulamaz (tekli ve toplu motor kilidi), tümünü seç bunları atlar; kuşanılmış ekipman zaten envanter aktarımına dahil değildir. Tüketilmiş Yedek Çanta/Kadim Kum Saati etkisi taşınamaz; kullanılmamış stokları aktarılabilir.
- Önceden kasaya konmuş aktif ürün, süre dolmadan envanterde yer varsa sonraki oyun ilerlemesinde geri alınır; yer yoksa korunur, bonus kasada kapalı kalır. Geçmiş çevrim dışı ödülleri geriye dönük değiştirilmez.
- Kapasite kontrolü hedefte gereken gerçek yuva sayısını hesaplar; mevcut yığınlar boş yuva istemez, ayrı kopyalar birer yuva ister. Toplu işlem yetersiz yer varsa başlamaz. Build 2026121807; motor ve UI sözdizimi testleri.

## 18 Aralık 2026 — Bilgelik ve Bereket Tılsımları
- Elmas mağazasında Bilgelik (mavi kitap sembollü) ve Bereket (altın sikke sembollü) tılsımları: her biri 500 elmas, aktifleştirmeden itibaren 30 gün. Ayrı envanter/kasa yuvası, aynı türden tek aktif kopya, diğer türlerle birlikte çalışır. Kasada bonus kapalı, süre ilerler; yalnızca süresi dolan aktif kopya silinir.
- Bilgelik canavar kesim XP'sini, Bereket canavar kesim altınını ×2 yapar. Farm istatistikleri ve gerçek bakiye/XP aynı hesaplamayı kullanır; çevrim dışı farmda süre sınırı uygulanır. Satış, madencilik ve eşya düşme şansı değişmez. Ganimet ekranında gerçek kesim ödülleri, ürün bilgisinde örnek normal/aktif ödüller. Mağaza 7 ürün, 4 sütun.
- Build 2026121806. Motor testleri: alışveriş, eski kayıt, ayrı kopyalar, aynı tür kilidi, üç tılsımın birlikte çalışması, kasa, canlı ve çevrim dışı kesim, süre sonu. JS sözdizimi kontrolü.

## 18 Aralık 2026 — Premium aktifleştirme butonu metni
- Dört süreli premium ürünün envanter butonları tutarlı: kullanılabilirken "Aktifleştir", aynı tür aktifken kilitli "Süre dolunca kullanabilirsin". Altın Kazma ve Talih Tılsımı altındaki tekrarlanan kilit açıklaması kaldırıldı. Aktifleştirme kuralları değişmedi.
- Build 2026121805; JS sözdizimi ve dört ürünün kilitli/açık buton metinleri kontrol edildi.

## 18 Aralık 2026 — Altın Kazma ve Talih Tılsımı ayrı yuvalar
- Altın Kazma/Talih Tılsımı artık yığınlanmaz: her kopya ayrı envanter ve kasa yuvası kullanır. Aktif kopya işaretli, kullanılmamış kopyalarda Aktifleştir butonu görünür; aynı tür aktifken kilitli. Kuşanılmış kazma veya kasadaki aktif eşya da kilidi korur.
- Eski kayıtların adetleri ve aktif süreleri korunur; eski yığınlar ayrı yuvalara açılır. Kapasiteyi aşan eski stok silinmez, taşınabilir. Yeni satın alım/kasa aktarımı kopya başına bir boş yuva ister. Aktif kazmayı kuşanma/çıkarma ve tek kopya kasa aktarımı buna göre düzenlendi. Süre sonunda yalnız aktif kopya silinir.
- Build 2026121804. Motor, eski kayıt, aktivasyon, kapasite, aktarım ve kuşanma testleri; JS sözdizimi kontrolü. Telefon testi yapılmadı.

## 18 Aralık 2026 — Aktif farm paneli görünürlüğü
- Üstteki otomatik savaş/maden farmı paneli yalnızca Dünya ve Madenler menülerinde gösterilir. Diğer menülerde boş panel bırakmadan gizlenir. Farmın motoru, kayıt, zamanlayıcı ve durdurma işlemleri değişmedi.
- Build 2026121803. Tüm menülerde savaş/maden/boş farm paneli görünürlük testi ve JS sözdizimi başarılı.

## 18 Aralık 2026 — Kutsama Taşı
- Elmas mağazası: 10 taş/paket, 500 elmas; paket adedi seçilebilir, onayla alınır. Taşlar yığınlanabilir ve kasaya konabilir; süre sınırı yok. Mor kristal SVG, beşinci kompakt mağaza ürünü, soru işaretinde gerçek oran tablosu.
- Kadim Örs üç girdi yuvası (eşya/parşömen/isteğe bağlı Kutsama Taşı), mevcut sonuç yuvası ve tek yardım butonu. Taş seçilirse başarı oranı ×1,25 (en fazla %100), bir denemede 1 taş tüketilir (başarı/başarısızlık). Taş zorunlu değil; maliyet ve eşya yanması değişmedi. Seçim iptali tüketmez.
- Build 2026121802; motor satın alma, stok, yükseltme sınırları, taşlı/taşsız deneme, eski kayıt ve sözdizimi testleri.

## 18 Aralık 2026 — Yüksek seviye yükseltme dengesi
- Kullanıcı +6 sonrasındaki başarı ihtimallerini düşürmek istedi. +0→+6 aynı; +6→+7 %35→%25, +7→+8 %25→%15, +8→+9 %15→%8, +9→+10 %10→%5. Kadim Örs mevcut motor oranlarını gösterir. Eşyanın yanması, maliyetler, mevcut eşya seviyeleri ve test modu değişmedi. Kutsama Taşı henüz eklenmedi.
- Build 2026121801. Sözdizimi ve her yükseltme seviyesinin başarı/başarısızlık sınırı test edildi.

## 17 Aralık 2026 — Ürün bilgisi kaydırma düzeltmesi
- Aktif farm/premium zamanlayıcısı saniyede bir ekran HTML'ini yeniden oluşturduğu için ürün bilgi penceresi kaydırması sıfırlanıyordu. Aynı ürün açıkken mevcut DOM korunur, sadece durum/kalan süre metni gerektiğinde güncellenir; farm ve kayıt devam eder.
- Ürün bilgi penceresinde iOS dikey kaydırma, dinamik ekran yüksekliği, güvenli alt boşluk ve kaydırma sınırı ayarları. Dört elmas ürünü için geçerli.
- Build 2026121739; sözdizimi ve aynı pencerenin render yenilemelerinde korunması mock DOM testiyle doğrulandı. Fiziksel iPhone kaydırma testi yapılmadı.

## 17 Aralık 2026 — Altın Kazma bilgi ekranı
- Altın Kazma detayında altı maden için Demir Kazma ve Altın Kazma gerçek kazı oranlarını oyun motorundan dinamik karşılaştıran tablo eklendi. Ametist %1,3 → %3,9; Yakut %0,55 → %1,65; Kadim Altın Taş %0,15 → %0,45. Kuvars %18, Zümrüt %7, Safir %3 değişmez.
- Açıklama, aktifleştirme/kuşanma, 30 günlük süre, tek aktif kullanım ve garanti olmadığı notu sadeleştirildi. Kazı motoru, fiyat ve bonus değişmedi.
- Build 2026121738; JS sözdizimi ve dinamik oran tablosu test edildi.

## 17 Aralık 2026 — Talih Tılsımı ×2
- Talih Tılsımı aktif ve envanterdeyken her canavar ganimetinin temel düşme ihtimali artık ×2 (önce ×1,5), üst sınır %100. Ganimet adedi ve madencilik etkilenmez. Önceden aktif tılsımlar da yeni oranı kullanır; fiyat, 30 gün, tek aktif kullanım ve stoklama kuralları değişmedi.
- Elmas mağazası bilgi ekranında normal/aktif oran örnekleri (%10→%20, %5→%10, %1→%2, %0,1→%0,2, %0,01→%0,02), garanti olmadığı notu, sade kullanım ve süre metni. Satın alma ve envanter açıklaması güncellendi; Altın Kazma detayında da tekrar eden süre cümlesi kaldırıldı.
- Build 2026121737. Kod testleri: aktif/pasif/kasa, %100 sınırı, mevcut aktif kayıt, stok ve örnek tablo.

## 17 Aralık 2026 — Premium ürün stoklama
- Dört elmas ürünü için sahiplik kaynaklı satın alma sınırı kaldırıldı; aynı üründen istenen kadar (bakiye/yuva ve sayısal güvenlik sınırları içinde) alınabilir, yığın halinde saklanır. Onayda adet +/- ve 1/5/10 hızlı seçim. Her biri 500 elmas, toplam fiyat doğrulanır.
- Her ürün için tek aktif kullanım, 30 gün; süre birikmez, bonuslar katlanmaz. Kazma ve tılsımın aktif örneği bag/vault/equipped konumuyla ayrı takip edilir; kısmi kasa transferinde önce pasif yedekler taşınır. Süre sonunda yalnızca aktif örnek silinir. Pasif yedekler korunur; eski kayıtların aktif konumu mevcut durumdan türetilir.
- Build 2026121736. Yerel kayıt; kod testleri ve eski kayıt uyumluluğu kontrol edildi.

## 17 Aralık 2026 — Yedek Çanta ve Kadim Kum Saati: tek aktif kullanım
- Her iki ürün için aktif süre dolmadan yeniden aktivasyon yasak. Fazladan gün biriktirilemez; süre dolduktan sonra yeni kullanım 30 gün başlatır. Aktifken satın alınmış bir yedek eşya envanterde bekleyebilir; kullanılmaya çalışıldığında tüketilmez. İki farklı ürün birbirinden bağımsız çalışır.
- Envanterde aktif süre ve pasif aktivasyon butonu, ürün bilgi ekranlarında yeni kural. Önceden kazanılmış süre korunur. Build 2026121735; kod testleri: süre sınırı, tüketim, tekrar aktivasyon, bağımsız ürünler ve mevcut bitiş tarihleri.

## 17 Aralık 2026 — Altın Kazma ve Talih Tılsımı aktivasyonu
- Her ikisi 500 elmas, satın alındığında pasif ve süresiz bekleyebilir; envanterde Aktifleştir butonu ile 30×24 saat başlar. Aktivasyon eşyayı tüketmez. Aktif Altın Kazma kuşanılabilir; pasif kazma kuşanılamaz ve madencilik başlatamaz. Aktif Talih Tılsımı envanterdeyken canavar drop oranını ×1,5 artırır; pasif veya kasadaki tılsım bonus vermez.
- Aktif süre kasada ve çevrim dışıyken ilerler. Süre dolduğunda önceki silinme ve altın kazma madenciliğini durdurma kuralları korunur. Önceden satın alınmış ürünlerin mevcut bitiş tarihleri korunur; tekrar aktivasyon süreyi yenilemez. Elmas mağazası açıklamaları ve onay ekranı güncellendi.
- Build 2026121734; JS sözdizimi, pasif bekleme, aktivasyon, kuşanma, drop, kasa, çevrim dışı bitiş ve eski kayıt testleri.

## 17 Aralık 2026 — Kompakt Elmas Mağazası
- NPC market düzenine uygun tek sırada dört küçük ürün kutusu: yalnızca eşya görseli, adı ve elmas fiyatı. Ürün açıklamaları ve süre bilgileri ana listeden kaldırıldı.
- Her ürünün sağ üstünde bağımsız soru işareti. Ürün satın alınamasa bile detay açılır; tüm etkiler, kullanım şekli, 30 günlük süre başlangıcı/bitişi, aktiflik, kalan süre ve sahiplik gösterilir. Soru işareti satın alma başlatmaz; ürün kutusu önceki onay akışını açar. NPC market değişmedi.
- Build 2026121733; sözdizimi ve dört ürünün katalog/detay işlevleri, pasif buton ve onay akışı test edildi. Telefon üzerinde görsel kontrol yapılmadı.

## 17 Aralık 2026 — Market satın alma onayı
- NPC marketinde mevcut adet seçimi ve toplam fiyat ekranından sonra ayrı son onay açılır. Elmas mağazasındaki dört ürün de doğrudan harcama yerine son onayı açar.
- Ürün, adet, toplam tutar, mevcut ve satın alma sonrası bakiye; elmas ürünlerinin süre başlangıcı gösterilir. Onayla dışında alım yapılmaz. Vazgeç, kapatma veya arka plana dokunma işlemi iptal eder; NPC adet seçimi korunur. Onay sırasında fiyat, bakiye, ürün sahipliği ve kapasite tekrar kontrol edilir. NPC satış akışı değişmez.
- Build 2026121732; JS sözdizimi ve satın alma/onay/iptal/bakiye kontrolleri test edildi; fiziksel telefon görsel testi yapılmadı.

## 17 Aralık 2026 — Kadim Kum Saati
- Elmas mağazasında 500 elmas; satın alındığında envantere gelir, süre başlamaz. Aktifleştir butonu eşyayı tüketir; 30×24 saat boyunca yeni canavar ve maden farmı 2 yerine 5 saat sürer. Yeniden aktivasyon mevcut süreye 30 gün ekler; kullanılmamış bir kopya sınırı (kasa dahil). Etkinleştirmeden önce başlamış farmın süresi değişmez; 5 saatlik başlamış farm premium süresi dolduğunda kendi süresini tamamlar. Can bitmesi, kazma süresi, manuel durdurma gibi mevcut bitiş koşulları korunur.
- Çevrim dışı işlem üst sınırları 9.000 savaş turu / 300 kazı; normal süre 2 saat. Farm düğmeleri, yardım, süre sonu mesajları ve kalan premium süre dinamik. Mor kumlu altın çerçeveli kum saati SVG. Build 2026121731. Yerel saat ve kayıt kullanılır; merkezi doğrulama yok.
- Testler: JS sözdizimi, satın alma ve aktivasyon, 2/5 saat başlangıç, çevrim dışı 9.000 tur/300 kazı, süre sonu, yenileme ve eski kayıt göçü.

## 17 Aralık 2026 — Yedek Çanta
- Elmas mağazasında 500 elmasa Yedek Çanta; envanterdeki Aktifleştir butonu ile tüketilir ve 30×24 saatlik +40 yuva açılır. Satın almak süreyi başlatmaz. Bir defada bir kullanılmamış çanta; yeniden aktifleştirme mevcut süreye 30 gün ekler, üçüncü sayfa açılmaz.
- İkinci sayfa süre dolunca yeni eşya ve yığın artışına kapalı; mevcut eşyalar silinmez ve kuşanma/satma/kasaya taşıma mümkün kalır. İlk 40 yuvadaki boş alanlar kullanılabilir. Kalıcı slot düzeni eski kayıtları korur; kapasite kontrolleri farm, market, kasa, Mystica, ekipman ve toplu işlemlerde uygulanır. İkinci sayfa süresi ve sayfa okları gösterilir; özgün deri çanta SVG'si eklendi.
- Build 2026121730. Yerel kayıt ve zaman altyapısı kullanılır; gerçek ödeme veya sunucu doğrulaması yok.

## 17 Aralık 2026 — 30 günlük premium ürünler
- Kullanıcı onayı: Altın Kazma ve yeni Talih Tılsımı 500 elmas, satın alımdan itibaren 30×24 saat. Tılsım çantadayken tüm canavar dropları ×1,5 (en fazla %100); kasada pasif, madencilik etkilenmez. İki ürünün süresi kasada/çevrim dışı da geçer, kopya alım engelli. Süre dolunca çanta/kasa/kuşanılı altın kazma silinir, kazma ile aktif maden durur. Eski altın kazma sahipleri ilk göçten itibaren 30 gün alır. Çevrim dışı farm tick'leri kendi zamanında değerlendirilir; zaman geri alma için kayıtlı en büyük zaman kullanılır, yerel kayıt manipülasyonu tam engellenemez.
- Elmas mağazası iki ürünlü düzen, özgün basit tılsım SVG, kalan süre eşya ayrıntıları ve mağazada; canavar drop listesinde etkili oranlar. Talep edilen mevcut yerel karaktere tek seferlik 50.000 elmas ekleyen göç, normal kayıt ve cihaz işaretiyle sınırlı. Açık metin kullanıcı adı depoya yazılmadı; isim eşleştirme gerçek kimlik doğrulaması değildir. Gerçek ödeme ve merkezi hesap yok.
- Build 2026121729. Satın alma, kasa, süre sınırı, aktif maden, eski kayıt, zaman geri alma, gerçek canavar drop'u, dolu çanta ve tek seferlik yerel elmas ekleme testleri başarılı. Gerçek iPhone/Pages ve uzun vadeli denge doğrulanmadı.

## 17 Aralık 2026 — Madenler sadeleştirme, kazmalar ve elmas mağazası
- Madenler ana panelinde Maden farmını başlat/durdur, aktif ilerleme ve sağ üst ? yardım düğmesi kaldı. Drop oranları ve kullanım bilgileri yardımda. Demir Kazma ücretsiz alma kaldırıldı; NPC marketten 100.000 altın, tek adet sahiplik. Önceden alınan kazmalar korunur.
- Üst bakiye yanında Elmas Mağazası açan elmas düğmesi, ayrı elmas bakiyesi ve ilk ürün Altın Kazma eklendi. İlk fiyat tercihi 500 elmas; normal kayıt 0 elmas, ayrı test profilinde 10.000 elmas tamamlama. Gerçek para ödeme/IAP ve gerçek elmas alımı bağlı değil. Altın Kazma mevcut kazma görselinin altın renkli varyantı; ayrı item ID, çanta/kasa/kuşanma, savaş engeli ve aktif madencilikte değiştirme engeli. İki kazma arasında veya savaş silahına geçişte kayıp yok. Kazmalar NPC'ye satılmaz. Altın Kazma NPC'den alınamaz.
- İlk denge: Ametist %1,3→%3,9; Yakut %0,55→%1,65; Kadim Altın %0,15→%0,45. Diğer taşlar %18/%7/%3; toplam %30→%34, boş %66. 60 saniye, 2 saat ve Mystica ödülleri aynı. Eski aktif madencilik ve ekipman korunur.
- Build 2026121728. Motor/UI sözdizimi, fiyat ve para kontrolü, tek sahiplik, kazma değişimi, kasa, tam çanta, 12 taş düşme ve 2 boş kazı, eski aktif kayıt, yardım ve mağaza/kuşanma akışı testleri başarılı. Canlı cihaz/Pages, gerçek ödeme ve uzun vadeli ekonomi doğrulanmadı.

## 17 Aralık 2026 — Kadim Örs kompakt görünüm
- Kullanıcının isteğiyle üstteki ITEM BASMA +10, parşömen sayısı, üç kutu başlığı ve yönlendirme yazıları kaldırıldı. Üç kare yuva envanterdeki beş sütunlu çantanın genişliğine göre boyutlandırıldı; simgeler ve + seviyesi görünür. Sadece Başarı, Maliyet ve sabit Yükselt düğmesi kalır. Sağ üst ? düğmesi kullanım, yanma riski, seçili eşya güç önizlemesi ve varsa test modu açıklamasını açar. İşlem sonucu simgesi/renk ve toast, seçim/iptal, parşömen ve altın maliyeti, başarı oranları, farm uyarısı ve teslim alma kuralları korunur. Oyun motoru değişmedi.
- Build 2026121727. JS sözdizimi, üç yuva, sade metinler, yardım aç/kapat, modal kilidi, seçim, yükseltme ve teslim testleri başarılı. Gerçek iPhone görünümü ve Pages yayını doğrulanmadı.

## 17 Aralık 2026 — Mystica tek yuva ve yardım düğmesi
- Kullanıcının isteğiyle Taş Kır/Sandık Aç sekmeleri ve yuva altındaki sürükleme açıklaması kaldırıldı. Altı taş ve üç sandık aynı 40 yuvalı çantada eşzamanlı seçilebilir. Tek yuva malzeme türünü otomatik algılar; taş için Kır, sandık için Aç, boşken pasif İşle düğmesi gösterilir. Seçim dokunma ve mevcut sürükle-bırak ile yapılır. İşlem panelinin sağ üstündeki ? düğmesi kısa açıklama penceresi açar; arka plan, Kapat, X ve Escape ile kapanabilir. Bekleyen ödül kilidi, 5 saniye, ödül alma, mevcut kayıtlar ve tüm motor/ödül/drop kuralları korunur.
- Build 2026121726. JS sözdizimi, dokuz malzemenin ortak çantada seçimi, dinamik düğme, iptal, doğru motor çağrısı, bekleyen ödül kilidi ve teslim, yardım açma/kapatma testleri başarılı. Gerçek iPhone ve dokunmatik sürükleme/Pages yayını doğrulanmadı.

## 17 Aralık 2026 — Mystica ortak taş/sandık menüsü
- Kullanıcı Mystica adını seçti ve taşların/sandıkların yalnızca burada açılmasını istedi. Eski Taş Kırma menüsünün adı, navigasyonu ve Madenler bağlantısı Mystica oldu. Taş Kır/Sandık Aç sekmeleri, mevcut ortak sürükle-bırak yuvası ve gerçek 40 çanta yuvası kullanılır. Seçili sekmenin malzemeleri kullanılabilir, diğerleri pasif. Envanter kutu detayında doğrudan açma kaldırıldı; yalnızca oran ve Mystica bilgisi gösterilir. Kasa aktarımı korunur.
- Sandıklar da mevcut taş işleme gibi 5 saniye açılış animasyonu, ardından Ödülü Al ile teslim edilir. Ortak pendingOreReward kaydı hem taş hem kutu için tek bekleyen ödülü tutar; sekme değiştirme/yeniden açma engeli, yeniden yükleme sonrası ödülün korunması, dolu çantada kayıpsız işlem ve eski taş ödülleri korunur. Tüm drop, sınıf, kalite ve ödül oranları aynıdır. Offline sistem değişmez.
- Build 2026121725. 24 sınıf/kalite sandık testi, bekleyen ödül kilidi, kayıt yükleme, eski ve yeni taş ödülü, dolu çanta, UI sekmeleri ve envanterden açma engeli testleri başarılı. Canlı cihaz/Pages ve gerçek dokunmatik sürükleme doğrulanmadı.

## 17 Aralık 2026 — Üç renkli hazine kutusu
- Kullanıcı düşük kırmızı, orta yeşil, yüksek mavi kutu istedi; her kutu iki ayrı canavarda, toplam altı kaynak. Kırmızı: İskelet Asker (7), Ork Savaşçısı (21), her kesimde %0,2. Yeşil: Kör Pençe (35), Buz Devi (60), %0,15. Mavi: Alev Şövalyesi (80), Lanetli Kral (95), %0,1. İlk oranlar ve kaynaklar geliştirici seçimi; diğer tüm mevcut drop oranları ve canavarlar değişmedi.
- Kutular stack, 40 yuvaya dahil, kasaya aktarılabilir, NPC'den alınıp satılamaz. Envanterde Kutuyu aç düğmesi ile bir adet +0 sınıfına uygun/ortak ekipman direkt çantaya gelir; ödül ayrıntısı açılır. İlk ödül tablosu: kırmızı %80 sıradan/%20 gelişmiş; yeşil %20 gelişmiş/%65 nadir/%15 destansı; mavi %25 nadir/%60 destansı/%15 efsanevi. Envanter dolu ve kutu yığını birden fazlaysa kutu tüketilmez, son kutu kendi yuvasını boşaltabilir. Drop detayında ödül oranları görünür. İlk renkli sandık ikonları özgün SVG; HD çizimler ileride değiştirilebilir. Online sunucu yok.
- Build 2026121724. 6 kaynak ve diğer tüm eski drop'ların aynılığı, gerçek savaşta kutu düşmesi, sınıf/kalite ödülleri, tam çanta, kasa, market engeli, eski kayıt, UI ve JS testleri başarılı. Gerçek iPhone/Pages ve uzun vadeli ekonomi dengesi doğrulanmadı.

## 17 Aralık 2026 — 20 takının özgün görselleri
- Kullanıcının onayladığı şeffaf 20 takı görseli, kaynakta tür sırasıyla dizilmiş 4×5 yerleşimden ayrı ayrı kırpılıp türler satırda, kalite sütunda olacak biçimde 5×4 atlas (1280×1024, hücre 256×256) olarak yeniden düzenlendi. iron-jewelry.webp (463050 bayt), görsel blob SHA 90ea51d5a0fb6b270891e0c375e24776f999b7d5. Dört satır yüzük/kolye/kemer/küpe; beş sütun sıradan→efsanevi. Ortak art() fonksiyonu üzerinden envanter, kuşanılan ekipman, eşya detay, drop, örs, katalog, kasa, market ve taş kırma ödülünde yeni görsel kullanılır. Diğer ekipmanın +5/+7/+9/+10 parıltısı takılara da uygulanır. Motor, item ID'leri, özellikler, kayıtlar ve ekonomi değişmedi.
- Build 2026121723. Görsel atlası elle kontrol edildi; SHA doğrulandı. UI sözdizimi, 220 takı/seviye eşleştirmesi, 20 farklı hücre ve diğer 135 ekipmanın 0–10 görsel çıktılarının aynılığı test edildi. Canlı Pages ve iPhone görünümü doğrulanmadı.

## 17 Aralık 2026 — Canavar hasarında savunmaya bağlı azalan alt sınır
- Yeni yüksek defans değerleri nedeniyle canavarların çoğu 1 hasara düşüyordu. Canavar hasarı max(1, atak-defans, round(atak²/(atak+8×defans))) olarak güncellendi. Önceki çıkarma hasarı hiçbir durumda azalmaz; savunma arttıkça kalan hasar da azalır. 8 katsayısı ilk denge tercihi. 100 seviye full +10 efsanevi karakterin 2804 defansına Kadim Hükümdar 1 yerine 108, Ruh Avcısı 1 yerine 46 hasar vurur. Oyuncunun saldırı formülü, karakter/item/canavar statları, kritik, XP, drop, pot fiyatları ve kayıtlar değişmez.
- Build 2026121722. 320064 canavar/defans kombinasyonunda alt sınır, artan defansta artmayan hasar, eski hasarın korunması; 10 gerçek savaş turu, aktif kayıt ve tüm katalog eşitliği başarılı. Full +10 efsanevi Sv.100 karakter sabit kritiksiz ve drop'suz testte Kadim Hükümdarı 230 turda 16 büyük can potuyla yenebildi; sadece altın geliri pot maliyetini karşılamayabilir. Gerçek ekonomi/cihaz/Pages henüz doğrulanmadı.

## 17 Aralık 2026 — Üç sınıfta eşit karakter gücü ve kademeli seviye artışı
- Kullanıcının tüm job güçlerini eşitleme ve seviye aralıklarına göre +5/+7/+9/+11/+13 artış isteği, üç statın (atak, defans, maksimum HP) her birine aynı sabit puan olarak uygulandı. Başlangıçta savaşçının 8 atak/4 defans/100 HP değerleri tüm sınıflara verildi; 2–30 seviyesine geçişte +5, 31–50 +7, 51–70 +9, 71–90 +11, 91–100 +13. Sv.100 ekipmansız 823 atak, 819 defans, 915 HP. Eşit savaş gücü için kritik ihtimali de üç sınıfta eski savaşçı değeri %8, çarpan 1,6 korunur. Sınıf seçim açıklamaları güncellendi; sınıfa özel ekipman ve görseller korunur. Ekipman, XP, pot, fiyat, canavarlar ve kayıtlar değişmez. Eski kayıt yüklenince HP yeni maksimumu aşarsa sınırlandırılır; mevcut can kendiliğinden yükselmez. Bazı yüksek seviyeli karakterlerin ekipmansız maksimum HP'si eski sisteme göre azalır.
- Build 2026121721. 100 seviye × 3 sınıf temel stat/XP eşitliği, 5115 ekipman stat kontrolü, altı seviyede eşdeğer ekipmanla savaş sonuçları, seviye sınırları ve aktif kayıt göçü testleri başarılı. Gerçek cihaz/Pages ve yeni savaş dengesi doğrulanmadı.

## 17 Aralık 2026 — Kadim Örs açıklamalarını sadeleştirme
- Kullanıcının işaretlediği “Basılı tutup sürükleyerek kutuların yerini değiştir.” ve “Başarısız olursa eşya yanar.” statik açıklamaları kaldırıldı. Sürükle-bırak, gerçek başarısızlık sonuç mesajı, başarı yüzdesi, maliyet, güç önizlemesi, test modu bilgisi ve eşyanın yanma kuralı korunur. Motor ve kayıtlar değişmedi.
- Build 2026121720. UI sözdizimi, iki yazının yokluğu, 40 yuva, güç önizlemesi ve başarılı/başarısız yükseltme motor testleri geçti. Gerçek iPhone/Pages görünümü doğrulanmadı.

## 17 Aralık 2026 — NPC market sadeleştirme ve maden taşı satışını kapatma
- Kullanıcının işaretlediği NPC Tüccarı bakiye kartı iki sekmeden, satın alma K/M açıklaması ve satış envanter sırası açıklaması kaldırıldı. Sağ üstteki global bakiye, kategori başlıkları, adetli alış/satış pencereleri, gerekli işlem uyarıları, toplu seçim ve 40 yuvalı satış düzeni korunur.
- Deneme amaçlı 6 maden taşı NPC satın alma kataloğundan, shopPrices ve merchantBuyKeys listesinden kaldırıldı; buySupply motoru da izin listesiyle kontrol eder. Market artık 5 can potu ve 5 geliştirme parşömeni sunar. Taşlar NPC'ye satılamaz; mevcut envanter/kasa taşları, maden drop oranları ve taş kırma korunur. Önceden alınmış taşlar silinmez. Yeni normal oynanışta taş kaynağı madendir.
- Build 2026121719. JS sözdizimi, 10 üründe fiyat/alış/satış, 6 taşta market alım/satım engeli ve değişmeyen bakiye, her taşın maden drop ve kırma/ödül testi, eski stok göçü, iki market sekmesinde temiz HTML ve 40 yuva testi başarılı. Canlı Pages ve cihaz görünümü doğrulanmadı.

## 17 Aralık 2026 — Destansı ve efsanevi ekipman sabit geliştirme artışları
- Kullanıcı destansı ve efsanevi itemlerin nadir ile aynı geliştirme artışlarını kullanmasını istedi. Her iki kalitedeki toplam 62 ekipmanda +1–+4 her aşama +6, +5–+6 +12, +7–+8 +24, +9–+10 +48; toplam [0,6,12,18,24,36,48,72,96,144,192]. Pozitif atak/defans/HP özelliklerine ayrı ayrı uygulanır; efsanevi çok özellikli takılarda her mevcut stat gelişir, olmayan stat eklenmez. Böylece tüm 155 ekipman sabit artış sistemine geçti. Üç sınıfın eşdeğer ekipman güçleri, +0 değerleri, diğer üç kalite, başarı oranları, maliyet, NPC fiyatları, canavarlar ve kayıtlar korunur. Önceki yüzdelik sistemden geçen bazı yüksek taban güçlü itemlerin mevcut + seviyelerindeki gücü azalabilir; örneğin efsanevi 600 atak silah +10'da 1320 yerine 792 olur. Kayıt yüklenirken mevcut HP yeni maksimuma sınırlandırılır; ücretsiz iyileştirme yok.
- Build 2026121718. 5115 stat ve sınıf eşitliği kontrolü, 62 ekipmanda 620 başarılı yükseltme ve kuşanılmış karakter gücü, +10 sınırı, katalog ve ekonomi eşitliği, aktif kayıt ve maksimum HP göçü başarılı. Canlı Pages/cihaz ve savaş dengesi doğrulanmadı.

## 17 Aralık 2026 — Nadir ekipman sabit geliştirme artışları
- Kullanıcının belirlediği +1–+4 her aşama +6, +5–+6 +12, +7–+8 +24, +9–+10 +48 puan artışı tüm 31 nadir ekipmana (12 silah, 15 zırh, 4 ortak takı) uygulandı. Mevcut pozitif atak/defans/HP özelliğine [0,6,12,18,24,36,48,72,96,144,192] toplam puan eklenir; olmayan stat eklenmez. Sınıflar arası eşdeğer ekipman gücü korunur. Sıradan, gelişmiş, destansı ve efsanevi itemler, +0 güçler, başarı oranı, geliştirme maliyeti, NPC fiyatları ve canavarlar değişmez. Mevcut + seviyeleri ve kayıtları korunur, yeni güçler otomatik uygulanır. Destansı ve efsanevi itemlerde eski yüzdelik gelişim devam eder; kalite dengesi sonraki aşamada ele alınmalı.
- Build 2026121717. 5115 stat ve sınıf eşitliği kontrolü, 31 nadir ekipmanda 310 başarılı yükseltme ve kuşanılmış karakter gücü, +10 sınırı, katalog ve ekonomi eşitliği, mevcut +8 ekipmanlı aktif kayıt testi başarılı. Canlı Pages/cihaz ve gerçek savaş dengesi doğrulanmadı.

## 17 Aralık 2026 — Gelişmiş ekipman sabit geliştirme artışları
- Kullanıcının onayladığı +1–+4 her aşama +4, +5–+6 +8, +7–+8 +16, +9–+10 +32 puan artışı tüm 31 gelişmiş ekipmana (12 silah, 15 zırh, 4 ortak takı) uygulandı. Mevcut pozitif atak/defans/HP özelliğine [0,4,8,12,16,24,32,48,64,96,128] toplam puan eklenir; olmayan stat eklenmez. Sınıflar arası eşdeğer ekipman gücü korunur. Sıradan ve diğer üç kalite, +0 güçler, başarı oranı, geliştirme maliyeti, NPC fiyatları ve canavarlar değişmez. Mevcut + seviyeleri ve kayıtları korunur, yeni güçler otomatik uygulanır. Nadir ve üzeri itemlerde eski yüzdelik gelişim sürdüğü için kalite dengesi sonraki aşamada ele alınmalı.
- Build 2026121716. 5115 stat ve sınıf eşitliği kontrolü, 31 gelişmiş ekipmanda 310 başarılı yükseltme ve kuşanılmış karakter gücü, +10 sınırı, katalog ve ekonomi eşitliği, mevcut +8 ekipmanlı aktif kayıt testi başarılı. Canlı Pages/cihaz ve gerçek savaş dengesi doğrulanmadı.

## 17 Aralık 2026 — Sıradan ekipman geliştirmesi ve sınıflar arası ekipman eşitliği
- Kullanıcı tüm sıradan itemlerde +1–+4 her aşama +2, +5–+6 +4, +7–+8 +6, +9–+10 +10 puan istedi. 31 sıradan ekipmanın mevcut pozitif atak/defans/HP özelliklerine ayrı ayrı [0,2,4,6,8,12,16,22,28,38,48] toplam puan eklenir. Olmayan özellik eklenmez. Diğer dört kalite önceki yüzdelik sistemi kullanmaya devam eder. Tüm sınıfların eşdeğer silahları zaten aynıydı; okçu ve sihirbaz zırhlarının tüm beş kalite/slot taban defansları savaşçı ile eşitlendi. İsimler, görseller, sınıfa özel kuşanma, karakter temel statları ve kritik oranları değişmedi. Ekipman gücüne bağlı geliştirme altın maliyeti ve NPC geri alım değeri eşitlenen zırhlarda mevcut formüllerle değişir; parşömen fiyatları, başarı oranları ve diğer ekonomi kuralları aynı. Mevcut + seviyeleri ve oyuncu kayıtları korunur, yeni güçler mevcut eşyalara da uygulanır. Sıradan +10 bazı daha yüksek kalite +0 eşyalardan güçlü olabilir; diğer kalite dengesi sonraki adım.
- Build 2026121715. 155 ekipman × 11 seviye × 3 stat (5115 kontrol), sınıf eşitliği, 31 sıradan ekipmanın 310 başarılı yükseltmesi ve kuşanılmış karakter statları, maksimum +10, diğer katalog bilgileri/canavar/XP/market eşitliği ve aktif kayıt göçü testleri başarılı. Canlı Pages/cihaz ve gerçek denge henüz doğrulanmadı.

## 17 Aralık 2026 — NPC satış ekranı ve geri alış fiyatları
- Satış ekranı syncBagSlots() ile envanterin gerçek 40 kutu sırasını ve boşlukları birebir gösterir. Kazma ve maden taşları mevcut satış kuralına göre soluk ve pasif; kuşanılmış eşya hariç. Pot/parşömen adetli satış, tekli ve toplu ekipman satışları korunur. Market ekranından envanter sırasını sürükleyerek değiştirme eklenmedi.
- NPC ekipman alış bedeli: kalite sırasıyla 500/2.000/7.500/20.000/50.000 taban + temel güç ×10/20/40/80/100; takıda güç = atak+defans+ceil(HP/10). Her + için taban bedelinin %15'i eklenir. Pot/parşömen geri alış oranı %20 yerine %50. Oyuncunun marketten satın alma fiyatları, drop ve canavarlar, maden taşlarının satış kuralı ve kayıtlar değişmedi. Fiyatlar ilk denge seçimi; ucuz deneme maden taşlarından çıkan ekipmanların yeni satış değerleri yüksek olduğundan altın üretim açığı riski var, maden ekonomisi ayrıca düzenlenmeli.
- Build 2026121714. JS sözdizimi, tüm 155 ekipman için +0–+10 fiyat artışı, on sarf ürününde alım/satım, tekli/toplu ekipman satışı, kuşanılmış ve satılamayan eşya koruması, 40 özel sıralı kutunun envanterle eşleşmesi ve satış aksiyonları mock testleri başarılı. Gerçek cihaz/Pages ve ekonomi dengesi doğrulanmadı.

## 17 Aralık 2026 — Mobil NPC market fiyat yerleşimi
- Kullanıcının ekran görüntüsünde büyük parşömen fiyatları yan yana taşıyordu. Satın alma kataloğu can potları, geliştirme parşömenleri ve maden taşları olmak üzere üç başlığa ayrıldı. Pot ve parşömenlerde beş sütun, altı maden taşında üç sütunlu iki sıra; fiyatlar ayrı küçük altın renkli alanlarda. 50K/200K/500K/1M/2,3M biçimi yalnız katalog görünümünde; K=bin, M=milyon açıklaması ve tam tutar erişilebilir ad/başlıkta, satın alma penceresinde tam birim fiyat ve toplam. Küçük ekran CSS'i ve bakiye/toplam alanlarında satır kırma eklendi. Oyun motoru, gerçek fiyatlar, alış/satış ve kayıtlar değişmedi.
- Build 2026121713. JS sözdizimi, 16 ürünün üç kategoriye ayrılması, kısa/tam fiyat eşleşmesi, tüm ürünlerin iki adet satın alma toplamı, satın alma ve satış ekranı mock testleri başarılı. Gerçek iPhone ve Pages görünümü doğrulanmadı.

## 17 Aralık 2026 — İlk 30 seviye canavar güçleri ve NPC market fiyatları
- Kullanıcı isteğiyle 24 görünür Sv.1–30 (30 dahil) canavarın mevcut atağı %50 artırıldı (en yakın tam sayı), defansı tam iki katına çıkarıldı. Sv.31+ ve dört liste dışı eski canavar, HP, XP, altın ve drop oranları değişmez.
- NPC satın alma fiyatları: Sıradan/Gelişmiş/Nadir/Destansı/Efsanevi parşömen 50.000/200.000/500.000/1.000.000/2.300.000 altın; Yaşam Damlası/Özü/İksiri/Nektarı/Eliksiri 300/600/1.500/3.000/7.000 altın. Potların iyileştirme miktarları, geliştirme kuralları ve maden taşlarının fiyatları değişmedi. Mevcut NPC geri alış kuralı satış fiyatının %20'si olduğundan geri alış tutarları da otomatik olarak yükselir; oyuncu stoku ve altın bakiyesi korunur. Erken oyun ekonomisi ve yenilebilirlik henüz gerçek oynanışla ölçülmedi.
- Build 2026121712. JS çalışma, 24 hedef canavarda stat ve savaş/ödül testi, on ürün için tam fiyat, yetersiz bakiye, toplu alım ve geri satış testi, diğer stat/drop/katalog/XP/farm eşitliği, aktif kayıt ve Sv.1 boss erişimi başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 17 Aralık 2026 — Donmuş Vadi HD canavar görselleri
- Kullanıcının ürettiği dokuz görsel ayrı şeffaf 640×640 WebP dosyası olarak frozen-hd/frozen-0.webp–frozen-8.webp içine eklendi (toplam 1.468.632 bayt). Buz Kurdu, Donmuş Yarasa, Buzpençe Örümceği, Don İskeleti, Kar Trolü, Buz Devi, Kırağı Cadısı, Buzul Muhafızı, Donmuş Dev Golem ile mevcut sıralı sprite indeksleri eşleştirildi. Buz Ejderi görseli önceki üretimde çıkmadığından geçici mevcut ikon korunur; sonraki adım boss görseli. Liste ve savaş ekranı aynı monsterArt() işlevini kullanır. Diğer bölgeler, oyun motoru ve kayıtlar değişmez.
- Build 2026121711. Dokuz görselin yerel görsel kontrolü, şeffaflık, Git blob SHA doğrulaması, JS sözdizimi, dokuz doğru eşleşme ve diğer canavar görünümünün değişmemesi testleri başarılı. Pages/gerçek cihaz görünümü doğrulanmadı.

## 17 Aralık 2026 — Ganimet item ayrıntıları
- Kullanıcı canavar drop listesinde iteme dokunarak detayını görmek istedi. Her ganimet kartı tıklanabilir düğme; mevcut eşya paneli tarzında salt okunur alt pencere. Ekipmanda +0 görsel, ad, kalite, sınıf, slot, bilgi amaçlı seviye ve gerçek temel atak/defans/HP bonusları; potlarda iyileştirme miktarı, parşömende kalite/kullanım bilgisi; tümünde canavar, gerçek drop yüzdesi ve adet. Çantada item bulunması gerekmez. Kuşanma/kullanma/satın alma yok. Kapatma, arka plana dokunma, Escape ve sayfa değişiminde kapanma; savaşın canlı yenilemesi açık pencereyi yeniden çizmez. Oyun motoru ve kayıtlar değişmez.
- Build 2026121710. JS sözdizimi, 60 canavarın 415 drop kartı ve ayrıntısı, doğru oran/ad, geçersiz seçim, kapatma, navigasyon, yenileme ve oyuncu kaydı değişmemesi mock testleri başarılı. Gerçek iPhone görünümü ve Pages yayını doğrulanmadı.

## 17 Aralık 2026 — 30 üzeri canavarlarda defans ağırlıklı güç artışı
- Kullanıcı biraz daha artış, özellikle daha yüksek defans istedi. 36 görünür Sv.30 üstü canavarın 2026121708 atak değerine ek %15, defansına ek %30 uygulandı; en yakın tam sayıya yuvarlandı. Önceki artışlar korunur. Sv.1–30 ve eski liste dışı canavarlar, HP, XP, altın, droplar, ekipman, market ve farm kuralları değişmez. Seviye kilitleri açık kalır. Oranlar başlangıç denge tercihi; gerçek farm verimi, pot tüketimi ve ekipmanla yenilebilirlik ölçülmedi.
- Build 2026121709. JS çalışma, 36 hedef canavarın saldırı/karşı saldırı turu (öldürücü karşı saldırılar dahil), diğer özelliklerin eşitliği, boss üstünlüğü, katalog/market/XP eşitliği, aktif farm kaydı ve Sv.1 boss erişimi testleri başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 17 Aralık 2026 — 30 üzeri canavar atak ve defansı yeniden artırıldı
- Kullanıcı önceki artışın üzerine biraz daha artış istedi. 36 görünür Sv.30 üstü canavarın 2026121707 atak ve defans değerleri ek %20 artırıldı, en yakın tam sayıya yuvarlandı. Önceki kademeli artışlar korunur. Sv.1–30 ve eski liste dışı canavarlar, HP, XP, altın, droplar, ekipman, market ve farm kuralları değişmez. Seviye kilitleri açık kalır. Ek %20 başlangıç denge tercihi; gerçek oynanış/farm ve pot tüketimi henüz ölçülmedi.
- Build 2026121708. JS çalışma, 36 hedef canavarın saldırı ve karşı saldırı turu, diğer özelliklerin eşitliği, boss üstünlüğü, katalog/market/XP eşitliği, aktif farm kaydı ve Sv.1 boss erişimi testleri başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 17 Aralık 2026 — 30 üzeri canavar atak ve defans artışı
- Kullanıcı 30 level üstü canavarların saldırı ve savunmasını artırmak istedi. 36 görünür canavarın mevcut atak/defans değerlerine Sv.31–49 +%25, Sv.50–69 +%40, Sv.70–89 +%60, Sv.90–100 +%80 uygulandı (en yakın tam sayı). Sv.30 dahil düşük seviyeler ve dört eski liste dışı mağara canavarı değişmez. HP, XP, altın, drop, karakter/ekipman değerleri, market, seviye kilitsiz erişim ve farm süreleri aynı. Bossların kendi bölgelerindeki atak ve defans üstünlüğü korunur. Artışlar kademeli başlangıç denge tercihi; gerçek farm süreleri ve pot tüketimi yeniden ölçülmedi.
- Build 2026121707. JS çalışma, 36 hedef canavarın gerçek saldırı/karşı saldırı turu, diğer stat ve ödüllerin eşitliği, boss üstünlüğü, katalog/market/XP eşitliği, aktif kayıt ve Sv.1 boss erişimi testleri başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 17 Aralık 2026 — Canavar altın ödülleri iki katına çıkarıldı
- Kullanıcı mevcut ödüllerin iki katı olmasını istedi. 60 görünür canavarın 2026121705 altın ödülü önceki yuvarlamalar sonrasında tam ×2 oldu. Dört eski liste dışı mağara canavarı, XP, droplar, savaş gücü, market fiyatları, ekipman ve farm süresi değişmedi. Mevcut oyuncu altın bakiyesi ve geçmiş farm raporları korunur. Gerçek farm ekonomisi henüz ölçülmedi.
- Build 2026121706. JS çalışma, 60 canavar kesim ödülü ve farm sayacı, diğer stat/drop/katalog/market/XP eşitliği, eski kayıt ve aktif farm kontrolü başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 17 Aralık 2026 — İkinci altın ödülü artışı
- Kullanıcı altınları biraz daha artırmak istedi. 60 görünür canavarın mevcut 2026121704 altın ödüllerine ek %25 artış uygulandı (en yakın tam sayı, en az +1). Önceki bölgesel artışlar korunur; normal/elit/boss farkı aynı oranda büyür. Dört eski liste dışı mağara canavarı, XP, droplar, savaş gücü, market fiyatları, ekipman ve farm süresi değişmedi. Eski altın bakiyesi/raporlar korunur. Ek %25 başlangıç denge tercihi, gerçek farm ekonomisi henüz ölçülmedi.
- Build 2026121705. JS çalışma, 60 canavar kesim ödülü ve farm sayacı, diğer stat/drop/katalog/market/XP eşitliği, eski kayıt ve aktif farm kontrolü başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 17 Aralık 2026 — Canavar altın ödülleri artırıldı
- Kullanıcının isteğiyle 60 görünür canavarın garantili kesim altını bölge sırasına göre %15/20/20/25/30/35 artırıldı (en yakın tam sayı, en az +1). Elit ve bossların mevcut yüksek ödülleri de aynı bölge katsayısıyla artar. Dört eski liste dışı mağara canavarı değişmez. XP, drop oranları, canavar savaş güçleri, market fiyatları, ekipman ve farm süresi aynen korunur; eski altın ve farm raporları geriye dönük değiştirilmez. Katsayılar başlangıç ekonomisi için seçildi; gerçek net farm gelirleri henüz ölçülmedi.
- Build 2026121704. JS çalışma, tüm 60 görünür canavarın gerçek kesim ödülü ve farm sayacı, diğer stat/drop/katalog/market/XP eşitliği ve mevcut kayıt/aktif farm kontrolü başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 17 Aralık 2026 — Pot ve parşömen drop oranları azaltıldı
- Kullanıcının isteğiyle tüm canavarların can potu düşme ihtimali eski oranın %10'una (%90 azalma), geliştirme parşömeni eski oranın %5'ine (%95 azalma) indirildi. 60 görünür ve 4 eski aktif farm canavarı kapsanır. Düşen adetler (normal/elit 2 pot, bossların mevcut 12 potu, 1 parşömen), kaynaklar, ekipman drop oranları, market fiyatları, oyuncu stokları, taş kırma, altın/XP ve savaş kuralları korunur. Seçilen azaltma katsayıları ilk ekonomi dengelemesi; pot temini için NPC marketin önemi artabilir, gerçek farm ekonomisi henüz ölçülmedi.
- Build 2026121703. JS çalışma, 64 pot ve 64 parşömen oranı, diğer tüm ganimet ve canavar statlarının eşitliği, katalog/market/XP/farm süresi, 60 görünür canavarda zorunlu ve başarısız RNG ile kesim/ganimet testleri başarılı. Pages/cihaz doğrulanmadı.

## 17 Aralık 2026 — Canavara özel ekipman ganimetleri
- Kullanıcı her itemin her canavardan çıkmamasını istedi. 60 görünür canavar için açık ID bazlı equipmentLoot tablosu oluşturuldu: 155 ekipmanın 15 tanesi tek, 140 tanesi iki canavardan düşer. Önceki 639 ekipman-canavar eşleşmesi 295 oldu. Her canavarda 4–9 farklı ekipman; önceki kaynaklar içinden dengeli dağıtım yapıldı, yeni rastgele kaynak eklenmedi. Dört eski liste dışı canavarın dropları korunur.
- Kalite sırasıyla normal canavarda silah %0,25/0,20/0,16/0,12/0,10; zırh %0,35/0,28/0,22/0,18/0,14; takı %0,12/0,10/0,08/0,06/0,04. Elit ×2, boss ×8. Bağımsız item başına düşme oranı; tüm oranlar geçici ekonomi dengelemesi. Pot ve parşömen oranları/miktarları, canavar gücü, altın/XP, taş kırma, katalog, açık bölgeler ve kayıtlar değişmez. Mevcut ganimet ekranı yeni tabloyu otomatik gösterir. Maden taşlarının geçici market fiyatları ve taş kırma yolu aynı olduğundan ekipman kıtlığı henüz bütün ekonomiye yansımayabilir.
- Build 2026121702. JS çalışma, 155 item erişimi ve en fazla iki görünür kaynak, 60 canavar için geçerli bağımsız ganimet, zorunlu RNG ile gerçek kesim ödülü, eski canavar/consumable/stat/katalog/XP eşitliği testleri başarılı. Gerçek farm ekonomisi ve Pages/cihaz görünümü doğrulanmadı.

## 17 Aralık 2026 — Kazma görseli küçültüldü
- Kullanıcı kazmanın boyutunu bir tık küçültmek istedi. Ortak miningArt() içinde yalnız kazma sprite'ına %88 ölçek verildi (doğrusal %12 küçültme), merkez konumu, kutucuk ölçüsü, taş görselleri ve oyun mekanikleri aynı.
- Build 2026121701. JS sözdizimi ve kazmaya özel sınıf/atlas konumu, altı taşın etkilenmemesi kontrolü başarılı. Pages/gerçek cihaz görünümü henüz doğrulanmadı.

## 16 Aralık 2026 — Tüm canavarların güçlendirilmesi
- 60 görünür canavarın atak/defans ve HP değerleri yükseltildi. Bölge sırasıyla atak/defans +%10/12/15/18/20/25, HP +%15/18/20/25/30/35; en yakın tam sayı, her özellik en az +1. Boss atak/defans ayrıca en güçlü elitin en az %105'i olacak şekilde yükseltilir. Eski liste dışı 4 mağara canavarı değiştirilmez. Canavar XP/altın/drop, karakter XP tablosu, ekipman, açık seviye erişimi ve farm süreleri aynı. Artışlar başlangıç denge seçimi, gerçek oynanış/farm süresi yeniden ölçülmedi.
- Aktif farmın düşman HP oranı bir kez yeni maksimuma taşınır; eski boss göçleri önce güçlendirme öncesi maksimuma uygulanır. Güncel Ork Muhafızı farmı eski kayıt sanılıp yeniden ölçeklenmez (lateRosterV1 işareti); yeni farmda gerekli işaretler hazır. Oyuncu seviyesi/XP ve ganimet sayaçları korunur.
- Build 2026121667. JS çalışma, 60 canavarın üç stat artışı, diğer özellik eşitliği, boss üstünlüğü, 60 aktif farm göçü/tekrarsızlığı/yeni farm HP'si, 6 eski boss/elit kayıt göçü, 4 legacy canavar ve XP/katalog/süre eşitliği testleri başarılı. Pages/cihaz doğrulanmadı.

## 16 Aralık 2026 — Canavar seviye kilitlerinin kaldırılması
- Kullanıcı istediği seviyede istediği canavara saldırabilmek istiyor. Altı bölge ve 60 görünür canavarın seviye engeli oyun motorundan ve arayüzden kaldırıldı. Seviye etiketleri bilgi amaçlı kalır; dünya/bölge kartlarında kilit yok, savaş düğmesi seviyeden bağımsız etkin. Kazma, aktif farm/madencilik, can sıfır ve eski liste dışı canavar engelleri korunur. Canavar HP/atak/defans/XP/altın/drop, ekipman ve 2 saat farm aynı. Düşük seviyede güçlü düşmana saldırmak ölümle sonuçlanabilir; erken yüksek kademe farmın ilerleme dengesine etkisi henüz ölçülmedi.
- Build 2026121666. JS çalışma, tüm üç sınıfta Sv.1 karakterle 60 canavara farm başlatma ve bir tur (180 test), yanlış ID/eski canavar/çift farm/kazma/maden/can engeli, savaş düğmesi ve değişmeyen stat/XP/katalog testleri geçti. Canlı Pages/cihaz doğrulanmadı.

## 16 Aralık 2026 — Son üç bölgenin 10 canavara tamamlanması
- Donmuş Vadi (Sv.50–65), Ateş Diyarı (Sv.70–85), Lanetli Krallık (Sv.90–100) artık 7 normal, 2 elit, 1 boss; toplam 18 yeni canavar, 60 görünür canavar. Mevcut isimler ve ID'ler korunur. Kıyamet Bekçisi elit oldu. Yeni normal/elit statları mevcut formüller, ganimet oranları mağara yaklaşımına göre; ortak takılar mevcut kuralla düşer. Boss HP 160.000/270.000/420.000; kesim XP 9.200/14.950/23.000 (mevcut %15 artış dahil); boss altın 6.000/10.000/18.000. Boss item oranları eski oranların 10 katı, en fazla %3; can potu 12 adet, %38. Yeni değerler başlangıç dengesi. İlk üç bölge, XP seviye eşiği, madencilik ve ekipman kataloğu değişmedi. Son üç bölgenin görselleri kullanıcı isteğiyle sonraya bırakıldı; geçici ikonlar, gelecekteki görseller için sıralı sprite indeksleri.
- Eski aktif boss ve Kıyamet Bekçisi farmında kalan düşman HP oranı bir kez yeni maksimuma ölçeklenir, ID/süre/ganimet sayacı ve karakter kaydı korunur. Build 2026121665. JS çalıştırma, altı bölge/60 canavar, 7+2+1 dağılımı, seviye sırası ve kilidi, tüm katalog erişimi, geçerli droplar, ilk üç bölgenin birebir eşitliği, eski aktif farm göçü ve 30 yeni bölge karşılaşmasının XP ödülü testleri geçti. Pages/cihaz ve gerçek savaş dengesi doğrulanmadı.

## 16 Aralık 2026 — Uzun vadeli seviye gelişimi
- Kullanıcı önceki yaklaşık 23,2 saatlik +5 ekipman senaryosunu çok hızlı buldu. Sv.1–30 XP ihtiyacı korunur; Sv.31–99 için ilk tam sayı XP ihtiyacı × ((150 + 15 × (seviye−31))/100)², aşağı yuvarlama. Önceki eğrinin ileri seviye katsayısı yeniden uygulanır. Toplam Sv.1→100 170296570 XP. Canavar XP ödülü, diğer drop/statlar, ekipman, 2 saniye tur ve 2 saat farm aynı. Eski karakter seviyesi ve ham XP korunur.
- Savaş formülüne dayalı teorik farm hesabı: seviyeye uygun hazır tam +5 ekipman/takı ve en yüksek XP/tur canavarı, yeterli pot, anında hedef değişimi; 176.53 saat (günde 4 saat yaklaşık 44.1 gün). +0 takılı 215.37 saat; +10 takılı 118.31 saat. Ekipman edinme, pot temini, kesinti ve diğer işler dahil değil. Gerçek oyuncu deneyimi ve denge henüz ölçülmedi.
- Build 2026121664. XP eşikleri 1–100, altı level geçişi, tüm canavar/katalog eşitliği, eski kayıt ve aktif farm XP testi geçti. Pages ve cihaz doğrulanmadı.

## 16 Aralık 2026 — İleri seviye XP ihtiyacı ikinci artış
- Kullanıcı 30 sonrası seviye XP hedeflerinin daha fazla artmasını istedi. Sv.1–30 geçişleri aynen korunur. Sv.31–99 için ilk (önceki artışlardan önceki) tam sayı XP ihtiyacı × (150 + 15 × (seviye−31))/100, aşağı yuvarlama. Sv.31→32 ilk değerin 1,5 katı, Sv.60→61 5,85 katı, Sv.99→100 11,7 katı. 2026121662 sürümündeki canavar XP ödülleri (Sv.30 üzeri %15 artış) ve diğer tüm canavar/ekipman değerleri aynen korunur. Eski karakter seviyesi ve birikmiş ham XP korunur; hedef arttığı için ilerleme yüzdesi düşebilir. Yeni katsayı başlangıç dengesi, gerçek oynanış süresi ölçülmedi.
- Build 2026121663. JS çalışma, 1–100 XP eşiği, altı geçiş sınırı, bütün canavar ve katalog değerlerinin eşitliği, 2 saat farm, eski kayıt ve aktif farm XP ödülü testleri geçti. Canlı Pages/cihaz doğrulanmadı.

## 16 Aralık 2026 — 30 sonrası XP dengesi
- Karakterin Sv.1–30 geçiş XP ihtiyacı birebir aynı. Sv.31–99 için eski tam sayı XP ihtiyacı (1,20 + 0,035 × (seviye−31)) katsayısı ile artırıldı ve aşağı yuvarlandı. Sv.31→32 +%20, Sv.40→41 +%51,5, Sv.60→61 +%121,5, Sv.99→100 +%258. Sv.30 üzerindeki tüm canavarların kesim XP ödülü %15 arttı (en yakın tam sayı); altın, HP, saldırı, savunma, droplar, farm süresi aynı. Mevcut seviyeler ve birikmiş ham XP korunur, yeni hedefe göre ilerleme yüzdesi azalabilir. Sayısal artışlar başlangıç denge önerisi, gerçek farm süresi ölçülmedi.
- Build 2026121662. JS çalıştırma, 1–100 XP eşikleri/artış, tüm canavarların XP dışındaki değerlerinin eşitliği, 6 sınır level atlama, eski kayıt ve aktif farmda yeni XP ödülü testleri geçti. Canlı Pages/cihaz doğrulanmadı.

## 16 Aralık 2026 — Ortak takı sistemi
- Altı yeni kuşanma yuvası (iki yüzük, iki küpe, kolye, kemer), 20 ortak takı, 5 kalite. İsimler kullanıcı onaylı. Tüm sınıflar takabilir; her fiziksel item yalnız tek yuvada, ikili yuvalar açıkça seçilebilir. Toplam 155 ekipman, 12 kuşanma yuvası. Seviye etiketleri 1/15/35/60/85, mevcut ekipman kuşanma kuralları gibi ek seviye kilidi yok.
- +0 yüzük saldırı 3/10/25/55/100, küpe 2/8/20/45/80, kolye HP 25/75/180/400/800, kemer savunma 2/7/16/35/65. Ebediyet Kolyesi ayrıca 45 saldırı ve 35 savunma, Hükümdar Kemeri ayrıca 35 saldırı ve 300 HP. Sayısal değerler ilk denge taslağı. Mevcut cana ücretsiz dolum yok; maksimum düşerse can sınırlandırılır. +10 geliştirme ve yanma mevcut sistem; maliyet/satış için HP/10 eşdeğeri. Canavarların mevcut drop oranları aynı; kademe uyumlu her takı bağımsız normal %0,08, elit %0,15, boss %0,3. Taş kırmada kalite oranları aynı, havuza takı da eklenir. Geçici vektör ikonlar; özel görseller sonra.
- Build 2026121661. JS sözdizimi, 155 katalog/12 yuva, eski ekipman ve drop eşitliği, tüm item erişimi, üç sınıf çift takı, çoklu bonus, yanlış yuva/çift UID engeli, can sınırı, geliştirme/yanma, taş ödülü ve eski kayıt testleri geçti. Pages/cihaz ve gerçek savaş dengesi doğrulanmadı.

## 16 Aralık 2026 — Yetenek ve mana sisteminin kaldırılması
- Kullanıcının isteği: Skill menüsü, sınıf yetenekleri, otomatik yetenek seçimi ve mana tüketimi kaldırıldı. Mana başka mekanikte kullanılmadığından MP göstergeleri, 5 mana potu, pot ayarları ve mana ganimetleri de kaldırıldı. Üç sınıf, normal saldırı, mevcut kritik ihtimalleri, ekipman istatistikleri, can potları ve 2 saat farm korunur. 9 menü, tek can göstergesi ve tek otomatik pot yuvası. Diğer canavar drop oranları aynı.
- Eski kayıt açılırken çanta ve kasadaki mana potları eski NPC alış fiyatları 4/12/28/60/120 altın üzerinden bir kez iade edilir; stok ve artık kullanılmayan alanlar temizlenir. Karakter, aktif farm, ekipman, diğer stoklar korunur. Eski skill hasar satırları savaş günlüğünden çıkarılır. Savaş hızı artık normal saldırıya bağlı; gerçek denge testi yapılmadı.
- Build 2026121660. JS sözdizimi, tüm canavarların mana dışı drop/stat eşitliği, üç sınıfta kayıt göçü/iade tekrarsızlığı, aktif farm korunması, normal saldırı, can potu ve eski mana potu engeli testleri başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 16 Aralık 2026 — Mağara canavarları yüksek çözünürlük
- Kullanıcı atlas görsellerinin kalitesini yetersiz buldu. On ayrı yeni üretilmiş görselden 640×640 şeffaf WebP dosyaları `cave-hd/cave-0.webp`–`cave-9.webp` hazırlandı; toplam 1.642.436 bayt. Onaylı isim/sprite sırası korundu. Ortak monsterArt() mağara listesinde ve savaşta artık bağımsız dosyayı gösteriyor; diğer bölge atlasları aynı. Oyun çekirdeği, kayıtlar, statlar ve drop oranları değişmedi. Eski atlas kullanılmıyor, depoda geriye dönük kaynak olarak duruyor.
- Build 2026121659. Görsel önizleme sırası, 10 dosyanın aktarım bütünlüğü, sprite/ID eşleşmesi, eski iki bölge görselleri ve JS sözdizimi doğrulandı. Pages ve gerçek cihaz görünümü henüz doğrulanmadı.

## 16 Aralık 2026 — Terk Edilmiş Mağara 10 canavar
- Dünya bölgesi Terk Edilmiş Mağara, Sv.25–40. Kullanıcının onayladığı 10 canavar sırasıyla 25,26,28,30,32,34,35,36,38,40; son üçü Lanetli Kazmacı (elit), Göçük Golemi (elit), Mağara Gölgesi (boss). Onaylı görselden 1280×512 şeffaf WebP atlası, 249.648 bayt; 5×2 hücre, `cave-monsters.webp`. Dünya ve savaş ekranına bağlandı.
- Yeni canavarlar yeni ID'lerle eklenir. Eski 4 mağara canavarı liste dışı, yalnız eski aktif farmı tamamlamak için korunur. Diğer bölgeler değişmedi; 42 görünür canavar; tüm 135 ekipman erişilebilir. Yeni normal/elit statları önceki bölge formülüyle, boss 90.000 HP/165 saldırı/52 savunma/4500 XP/3300 altın geçici denge. Drop oranları önceki kıtlık yaklaşımıyla. Madencilik ve taş kırma aynı.
- Build 2026121658. Atlas aktarım kontrolü, JS sözdizimi, 10 seviye ve rol, eski ID/stat koruması, seviye kilidi, farm başlatma, ganimet geçerliliği ve tüm ekipman erişimi testleri geçti. Pages/cihaz ve savaş dengesi doğrulanmadı.

## 16 Aralık 2026 — Demir Kazma ve altı maden taşı görselleri
- Kullanıcının onayladığı tek görselden 7 varlık ayrıldı, şeffaf 1792×256 WebP atlası `mining-items.webp` (146.366 bayt), 7 eşit 256px hücre. Sıra kazma, kuvars, zümrüt, safir, ametist, yakut, kadim altın. Ortak supplyArt() üzerinden envanter, kuşanılı silah yuvası, kasa, NPC Market, Madenler, Taş Kırma ve sürükleme görselleri bağlandı. Oyun kuralları, fiyatlar, drop ve kayıtlar değişmedi.
- Build 2026121657. Atlas aktarım bütünlüğü (195.156 base64 karakteri ve FNV-1a), yedi farklı sprite konumu, pot/parşömen ikonlarının korunması ve UI JS sözdizimi doğrulandı. Pages ve iPhone testi doğrulanmadı.

## 16 Aralık 2026 — Taş kırmada yalnız ekipman
- Yeni kırmalarda altın ve parşömen kaldırıldı; her taş kesinlikle bir +0 silah veya zırh verir. Önceki ekipman kalite ağırlıkları kendi toplamına normalize edildi; taşların kalite havuzu ve üç sınıf eşit item seçimi korunur. Animasyon ve oran ekranı yalnız ekipman gösterir. Eski sürümde kırılmış ve bekleyen ödül varsa kazanılmış sonuç korunur. Madencilik ve NPC deneme fiyatları aynı.
- Build 2026121656. JS sözdizimi ve 600 deterministik kırma/teslimat denemesi, her izinli kalite, altın/parşömen çıkmaması, taş tüketimi ve eski bekleyen ödül testleri başarılı. Geçici fiyatlar gerçek ekonomi için uygun değil. Pages/cihaz doğrulanmadı.

## 16 Aralık 2026 — NPC Market deneme taşları
- Altı maden taşı geçici düşük fiyatlarla NPC Market'in satın alma kataloğuna eklendi: Kuvars 1, Zümrüt 2, Safir 3, Ametist 4, Yakut 5, Kadim Altın 10 altın/adet. Normal adetli satın alma ve çanta yığınları kullanılır. Taşların NPC'ye satışı eklenmedi. Bu fiyatlar sadece test dengesi, gerçek ekonomi açılmadan kaldırılmalı veya yeniden dengelenmeli. Maden ve kırma oranları değişmedi.
- Build 2026121655. JS sözdizimi, altı taş adetli alım/altın düşümü, yetersiz bakiye, geçersiz adet, eski ürün ve taş kırma çekirdek testleri geçti. Canlı Pages ve cihaz doğrulanmadı.

## 16 Aralık 2026 — Taş kırmada ortak eşya çantası
- Alt 40 yuva artık normal çantanın aynı kalıcı konumlarını, silah/zırh + değerlerini, pot/parşömen/kazma/taş adetlerini gösterir. Taş dışı eşyalar soluk ve etkileşimsiz; yalnızca taşlar tıklanabilir/sürüklenebilir. Seçili taşın bir adedi geçici olarak üst yuvada gösterilir. Kırma ve ödül mekanikleri değişmedi.
- Build 2026121654. JS sözdizimi, 40 yuva, diğer eşyaların görünmesi, yalnız taş seçimi, seçili miktar ve bekleyen ödülde kilitli seçim testleri geçti. Pages ve gerçek cihaz doğrulanmadı.

## 16 Aralık 2026 — Silah yuvasında kazma ve animasyonlu taş kırma
- Demir Kazma silah yuvasını kullanır, tüm sınıflar kuşanabilir; normal silah envantere döner. Kazma kuşanılmadan maden ve kazmayla savaş başlatılamaz. Aktif farmda ilgili silah değişimi engellenir; eski aktif maden oturumu varsa mevcut kazma otomatik kuşanılır ve sayaçlar korunur. Kazma yükseltilemez/satılamaz. Maden drop oranları aynı.
- Taş kırma: tek kare yuva, 40 yuvalı yalnız taşları gösteren envanter, tıklama veya pointer sürükleme, 5 sn ödül önizlemesi. Kırmada bir taş tüketilir ve sonuç/zaman kayda işlenir; ödül 5 sn sonra elle alınır, dolu envanterde bekler, tekrar alınamaz. Sayfa yenilense de bekleyen sonuç korunur. Mevcut kırma oranları değişmedi.
- Build 2026121653. JS sözdizimi, kazma/silah takası, çift farm ve kuşanma koşulları, offline 120 kazı, eski aktif oturum göçü, ödül süresi, tekrar alma, yeniden yükleme, altın/eşya/parşömen ve dolu envanterde bekleme çekirdek testleri geçti. Gerçek cihaz sürükleme/animasyon ve Pages yayını doğrulanmadı.

## 16 Aralık 2026 — Tek maden ve ortak taş ganimeti
- Kullanıcının isteği: ayrı maden damarları ve seviye kilitleri kaldırıldı. Kadim Maden tek başlatma düğmesi; altı taş ortak ganimet tablosunda, karakter seviyesi şartı yok. Her 60 sn tek kazı: Kuvars %18, Zümrüt %7, Safir %3, Ametist %1,3, Yakut %0,55, Kadim Altın Taş %0,15, boş %70. Toplam %30; başlangıç dengeleme oranları. 2 saat, kazma şartı, savaşla eşzamanlı olmama ve kırma ödülleri değişmedi.
- Eski aktif damar kaydı tek madene çevrilir; zaman/sayaç/taş stokları korunur. Aktif farm kartı ve maden menüsü yenilendi. Build 2026121652. Çekirdek/arayüz JS sözdizimi, altı taş ve boş kazı sınırları, Sv1 erişim, kazma şartı/kasa kilidi, çift farm, 120 offline deneme ve eski aktif kayıt göçü testleri başarılı. Canlı Pages ve cihaz testi doğrulanmadı.

## 16 Aralık 2026 — Madenler ve Taş Kırma Makinesi
- Dünya dışında iki bağımsız menü, 10 menüyü iki satırda gösteren mobil nav. Demir Kazma ücretsiz ve tek; envanterde bulunması şart, aktif madencilikte kasaya taşınamaz. Kazma ve 6 taş mevcut envanter/kasa yığın sistemine bağlı, NPC market dışı. Basit vektör ikonları; özel boyalı görseller henüz yok.
- Kuvars/Zümrüt/Safir/Ametist/Yakut/Kadim Altın Taş, seviye 1/15/30/50/70/90. Seçili damar 2 saat, 60 sn'de %30 çıkarma. Savaş ve madencilik eşzamanlı değil. Offline ilerleme, dolu envanter kayıp sayacı. Taş kırmada 1 taş tüketilir, %8–12 mevcut +0 ekipman (en üst taşta %3 efsanevi), %15 uygun parşömen, kalan altın. Tüm sınıflar eşit havuzda, oranlar geçici; altın 5/20/50/120/300/750. Kırma öncesi ödül alanı kontrolü.
- Core 7437671, UI 6071656, build 2026121651. JS sözdizimi, kazma/level/çift farm koşulu, 120 offline deneme, ganimet, kasa kilidi, envanter kapasitesi, eski kayıt, UI menü/market testleri başarılı. Cihaz ve Pages doğrulanmadı. Sunucu otoritesi henüz yok.

## 12 Aralık 2026 — Karanlık Orman 10 canavar
- Şeffaf forest-monsters.webp, 1600×640, 320px hücre, 331.790 bayt, blob f373222. 10 canavar seçme ve savaş ekranında; 6 yeni ID 30–35, mevcut 30 ID korunur. Haritada 7 normal, 2 elit, 1 boss; toplam 36 canavar. Diğer bölgeler değişmedi.
- Ork Muhafızı HP 38000, ATK 118, DEF 33, XP 2196, altın 1750. Elitler normal formülün 4× HP, 1.3× ATK, 1.2× DEF değerlerinde; geçici ganimet oranları. Eski aktif boss farmının HP oranı bir kez göç eder; yeni farmlarda göç işareti baştan konur.
- Core blob 0bdf3f2, UI blob 6cdc8a6, build 2026121150. ID, sprite, tüm 135 ekipman erişilebilirliği, göç ve üç sınıf Sv25 +5 ekipman, yeterli iksir, sabit RNG boss simülasyonu: warrior 360 sn, archer 344 sn, mage 312 sn. JS sözdizimi başarılı. Pages ve iPhone doğrulanmadı.

## 12 Aralık 2026 — Başlangıç Ovası bölge görseli
- Onaylanan son ova manzarası `plains-region.webp` (1199×675, 211.492 bayt, blob 453559d) olarak eklendi. Dünya haritası Başlangıç Ovası kartında ve bölge başlığında kullanılır; okunabilirlik için koyu geçiş ve emoji yerine manzara. Diğer bölgeler ve oyun mekanikleri değişmedi.
- Build 2026121149. Görsel dosyası ve CSS referansı kontrol edildi; gerçek cihaz ve Pages yayını henüz doğrulanmadı.

## 11 Aralık 2026 — Başlangıç Ovası 10 canavar ve görseller
- Şeffaf plains-monsters.webp (1600×640, 320px hücre, 303.050 bayt, blob 6638022), 10 ayrı canavar. Harita listesinde ve savaş ekranında sprite; elit/boss etiketleri ve dinamik canavar sayısı.
- 6 yeni canavar ID 24–29, eski 24 ID korunur. Başlangıç Ovası 7 normal, 2 elit, 1 boss; toplam 30 canavar, diğer haritalar değişmedi. Mevcut seviyeler korunur. Yeni drop oranları geçici dengeleme; tüm 135 ekipman erişilebilir.
- Orman Trollü HP 6500, ATK 44, DEF 11, XP 648, altın 600. Elitler normal formüle göre 4× HP, 1.3× ATK, 1.2× DEF. Eski aktif Troll farmında kalan HP oranı bir kez göç eder. Test (Sv10, uygun +5 ekipman, iksir stoğu, sabit RNG): warrior 210 sn, archer 198 sn, mage 180 sn. Diğer bosslar henüz dengelenmedi.
- Core blob c2fd43f, UI blob e63a5ea, build 2026121148. JS sözdizimi, ID/harita/ganimet/sprite/göç ve üç sınıf boss simülasyonu başarılı. Canlı Pages ve cihaz doğrulanmadı.

## 11 Aralık 2026 — Efsanevi zırh görselleri ve test kasası
- Kadim Muhafız, Kadim Avcı, Kadim Bilge: 15 yeni parça. Şeffaf legendary-armor.webp, 1280×768, 256px hücre, 296.154 bayt, blob 967e058. Tier 4 ortak art() eşlemesi; diğer 60 zırh ve item istatistikleri korunur.
- Test kasasına ayrı tek seferlik 15 efsanevi +0 teslimatı, toplam 75 farklı +0 zırh tamamlama (V5). Profil düğmesi 75 zırh; mevcut yükseltmeler, silahlar ve normal kayıt korunur. Kapasite kontrolü, eksikler yeniden açılışta tamamlanır.
- UI blob d8fec2d, build 2026121147. WebP boyutu/başlığı, JS sözdizimi, 15 benzersiz sprite, +10 efekti, eski/yeni/tekrar/dolu kasa testleri başarılı. Pages ve iPhone doğrulanmadı.

## 11 Aralık 2026 — Destansı zırh görselleri ve test kasası
- Ejderha, Fırtına ve Kristal setleri için 15 yeni görsel. Şeffaf epic-armor.webp, 1280×768, 256px hücre, 249.560 bayt, blob 499a7fd. Tier 3 ortak art() eşlemesi ve + efektleri; önceki zırhlar ve item istatistikleri korunur.
- Test kasasına 15 destansı +0 ayrı teslimat ve toplam 60 farklı +0 zırh tamamlama (V4). Profil düğmesi 60 zırh; normal kayıt, eski itemler ve yükseltmeler korunur. Kapasite sınırı geçilmez.
- UI blob cdd5bf4, build 2026121146. JS sözdizimi, 15 benzersiz destansı sprite, +10 efekti, önceki kademelerin korunması, eski/yeni/tekrar/dolu kasa testleri başarılı. Pages ve iPhone doğrulanmadı.

## 11 Aralık 2026 — Nadir setlerin test kasasına teslimi
- Kullanıcının isteği üzerine V3 işareti mevcut olsa dahi 15 nadir +0 zırh için ayrı tek seferlik teslimat (testVaultRareDeliveryV1). Mevcut +0 parçalar tekrar eklenmez, kapasite doluysa kalanlar sonraki girişte tamamlanır. Yalnız test profili; diğer eşyalar korunur.
- UI blob 7fda22b, build 2026121145. Teslimat, tekrar, tek sefer ve kapasite testleri ile JS sözdizimi başarılı. Cihaz ve Pages yayını doğrulanmadı.

## 11 Aralık 2026 — Nadir zırh görselleri ve test kasası
- Çelik, Gölge ve Rün setleri; toplam 15 parça. Şeffaf `rare-armor.webp` atlası 1280×768, 256px hücre, 252.244 bayt, blob afae0e8. Savaşçı/okçu/sihirbaz sırası, kafalık/göğüslük/pantolon/kolluk/ayaklık. Ortak art() fonksiyonunda tier 2 eşlemesi, önceki görseller ve + efektleri korunur.
- Test kasasına otomatik 45 farklı +0 zırh tamamlama (V3), Profil düğmesi aynı kapsamda. Eski +0 parçaları tekrar etmez, kapasiteyi aşmaz, mevcut kayıtlar ve item istatistikleri korunur.
- UI blob c271b66, build 2026121144. JS sözdizimi, 15 farklı nadir sprite konumu, +10 efekti, diğer kademeler ve yeni/eski/tekrar/dolu kasa testleri başarılı. Canlı Pages ve iPhone doğrulanmadı.

## 11 Aralık 2026 — Test kasasında 30 zırh
- Sıradan ve gelişmiş üç sınıfın toplam 30 farklı +0 zırhı, yalnız geliştirici test kasasına otomatik tamamlanır. Mevcut +0 kasa parçaları tekrarlanmaz; kapasite doluysa eksikler sonraki açılışta tamamlanabilir. Profilde manuel tamamlama düğmesi eklendi. Silahlar, yükseltilmiş eşyalar ve normal kayıt korunur.
- UI blob df95718, build 2026121143. Yeni/tekrar/eski kayıt ve dolu kasa senaryoları ile JS sözdizimi testleri başarılı. Gerçek cihaz ve Pages yayını henüz doğrulanmadı.

## 11 Aralık 2026 — Gelişmiş üç sınıf zırh görselleri
- Yeni şeffaf atlas: advanced-armor.webp, 1280×768, 15 hücre (256×256), 246.576 bayt. Savaşçı Demir, okçu Avcı Derisi, sihirbaz Çırak; her satır kafalık, göğüslük, pantolon, kolluk, ayaklık.
- Ortak art() fonksiyonuna tier 1 eşlemesi eklendi, tüm item ekranlarında geçerli. Keten, silahlar ve diğer kademeler korunuyor. İstatistik, drop ve kayıt değişmedi.
- Atlas b70242b, UI blob 2aa48c1, build 2026121142. JS sözdizimi, 15 benzersiz sprite konumu, +10 efekti ve diğer itemlere sızmama testleri geçti. Canlı Pages ve iPhone görsel testi henüz yapılmadı.

## 11 Aralık 2026 — Savaşçı keten seti görsel yenilemesi
- Son oluşturulan beş parçalık bej keten seti, `warrior-linen-v2.webp` (1280×256, 74.790 bayt, şeffaf, beş 256px hücre) olarak eklendi. Atlas blob `0091d80`; CSS yalnız savaşçı keten atlasını değiştirir, okçu/sihirbaz override'ları korunur.
- Eşya kimlikleri, değerleri, yükseltme seviyesi, drop oranı ve yerel kayıtlar değişmedi. WebP başlığı/boyutu ve kaynak bağlantısı doğrulandı. Build 2026121141; iPhone testi yapılmadı.

## 11 Aralık 2026 — Kompakt Kadim Örs
- Sabit 126px eşya/parşömen/sonuç kutuları; sabit bilgi alanı, yan yana başarı/maliyet, kısa durum metinleri. Yükseltme mekanikleri değişmedi.
- UI 6f4a809, build 2026121140. JS sözdizimi doğrulandı; iPhone ve Pages yayını doğrulanmadı.

## 11 Aralık 2026 — Pot/parşömen satışı ve test keten setleri
- NPC alış fiyatı satış fiyatının %20'si (aşağı yuvarlanır, en az 1 altın). Adetli satış, stok kontrolü, mevcut satın alma kartı kullanılır. Toplu ekipman satışı değişmedi.
- Test kasasına savaşçı, okçu, sihirbaz sırasıyla 15 farklı +0 keten parça, mevcut olanlar tekrar eklenmez; kapasite kontrolü ve tek seferlik işaret. Normal kayıt etkilenmez.
- Core db3d7b7, UI 97c4111, build 2026121139. Core satış ve tekrarsız 75 kasa ekipmanı testi başarılı, JS sözdizimi başarılı. Cihaz ve Pages doğrulanmadı.

## 11 Aralık 2026 — Sihirbaz keten seti
- Kullanıcının seçtiği füme-mavi beş parça, 1280×256 şeffaf WebP atlasına yerleştirildi. Her hücre 256×256. `mage-linen.webp` blob 30890d48c1f1707a71d16f11d89c74961340ae40.
- Ortak art fonksiyonu ve CSS ile mage tier 0 kafalık/göğüslük/pantolon/kolluk/ayaklık görselleri bağlandı. İsimler, özellikler, drop, kayıt ve test hesabı değişmedi.
- 165 sınıf/yuva/yükseltme görsel kontrolü ve JS sözdizimi başarılı. Gerçek cihaz testi ve Pages doğrulaması bekliyor. Sırada üst kademe zırhlar.

## Güncel durum — 11 Aralık 2026
- Proje: `dogandelibalta1-del/iron-realms`, main, GitHub Pages.
- Sabit oyun adresi: https://dogandelibalta1-del.github.io/iron-realms/
- Son oyun build: `2026121729`. 30 günlük premium ürünler; Pages yayını henüz doğrulanmadı.
- Aktif dosyalar: `index.html` (mobil arayüz/CSS ve sürüm kontrolü), `game-v4.js` (oyun kuralları), `ui-v4.js` (ekranlar/kayıt), `swords.webp` (4 sütun × 5 satır silah atlası).
- Yerel kayıt anahtarı: `iron-realms-v4`. Eski prototip `iron-realms-v1` ayrı. Mevcut kayıtları silme; gerekiyorsa veri göçü yap.
- Geliştirici testi: Profil menüsünden kodla açılan yerel, ayrı test profili (`iron-realms-v4-test`, mod anahtarı `iron-realms-test-mode`); ilk girişte normal karakterin kopyası, 10 milyon altın, her türden 10.000 parşömen (yer varsa; gerekirse kasaya item aktarımı), 20 farklı +0 kılıç, 20 farklı +0 yay, kasada 60 farklı +0 silah (20 kılıç/20 yay/20 asa, eksik türleri kapasite elverdiğince tamamlayan tek seferlik grant ve Profil düğmesi) ve 5 parçalık +0 savaşçı keten seti (eksikleri test profilinde tamamlanır), %100 yükseltme, normal profile dönüş ve test kaynaklarını yenileme. Gerçek sunucu admin yetkisi değil, istemci kodu güvenlik sınırı değildir. Test verileri ileride gerçek hesaba aktarılmaz. Normal oranlar/kayıt değişmez; aktivasyon kodu günlüğe yazılmaz.
- Kompakt karakter bilgi kartı (isim, sınıf, seviye, XP, saldırı, savunma, zafer, HP/MP) yalnız ana Dünya haritası ve Eşya menüsünde; altın, test modu bandı ve aktif farm kontrolü diğer menülerde de korunur.
- Karakter: Savaşçı (kılıç), Okçu (yay), Sihirbaz (asa). İlk girişte isim/sınıf, sınıfa özel en basit silah envantere ücretsiz. Gerçek çevrim içi hesap henüz yok.
- 60 silah (20'şer), 75 zırh (5 set × 5 parça × 3 sınıf), toplam 135 eşya. Yuvalar: silah, kafalık, göğüslük, pantolon, kolluk, ayaklık. Kuşanma seviye şartı şimdilik kaldırıldı; sınıf şartı korunur. Katalog seviyeleri drop dağılımı ve sıralama için korunuyor. Eşyaların ayrı UID ve + seviyesi var; aynı türden çoklu eşya mümkün. Karakter giydirme/ana karakter animasyonu terk edildi.
- 6 harita, 24 canavar, level 1–100. Canavara özel bağımsız drop oranları, her kesimde XP ve altın. 135 eşyanın tamamı en az bir drop tablosunda bulunuyor. Diğer sınıfın eşyası da düşebilir.
- Ekipman drop oranları tüm 24 canavarda %90 azaltıldı (eski ihtimal ×0,1); normal, nadir boss ve ek drop kayıtlarının tümü dahil. Pot, XP, altın değişmedi; parşömenler item kademelerine göre yeniden dağıtıldı. 135/135 eşya hâlâ elde edilebilir.
- Dünya navigasyonu: ana harita → ayrı bölge (yalnız 4 canavar) → ayrı savaş ekranı. Geri düğmeleri bir üst ekrana; alt Dünya sekmesi ana haritaya; aktif farm kartının adına dokununca ilgili savaş ekranına. Sayfa geçişlerinde en üste kaydırılır, farm turunda kaydırma/yeniden kurma yok. Farm sayfalar arasında sürer.
- Canavar detayında Ganimetler · Drop oranları açılır butonu; kapalı başlangıç, beş sütunlu gerçek item/sarf görselleri veya geçici ikonlar, miktar ve kesin oran; garantili altın/XP ayrı. Aktif seçili canavarın altında karakterin canlı HP/MP barları ve oturum zafer sayısı. Can, mana ve üst karakter XP barları DOM yeniden kurulmadan geçiş yapar; öldürmede canavar barı görsel olarak sıfıra inip yenilenir. Oyun kuralları değişmez.
- Otomatik farm: 2 saniyelik tur, en fazla 2 saatlik oturum; arka planda geçen süre geri dönüşte hesaplanır. Can sıfırlanınca durur; mana biterse normal saldırı. Oturum sonunda oyuncu tekrar başlatmalı. Kadim Örs'e girmek farmı durdurmaz. Item seçmeye çalışırken aktif farm varsa oyun temalı, tarayıcı onayı olmayan durdurma penceresi gerekir; iptal farmı korur, onay farmı durdurup seçim işlemine devam eder. Canavar detayındaki başlatma butonu aktif farmda Durdur olur. Otomatik HP/MP potu eşikleri başlangıçta %40/%25; ayarlanabilir. Envanterde kuşanılan ekipmanın altındaki iki 44px kare pot yuvasından (yalnız HP/MP işareti, görsel ve adet; isim/dolum/eşik ana ekranda yok) veya pot detayından can/mana türü seçilir; yuva detayında eşik ayarlanır ve seçim kaldırılabilir. Atanan pot envanterde tikli, potlar normal stokta kalır. Skill ekranından pot ayarları kaldırıldı. Yalnız seçilen tür kullanılır; stok yoksa veya seçim kaldırılmışsa başka tür harcanmaz. Dolum sabit miktardır, yüzde değildir.
- Sınıf başına 3 skill; 1, 15, 40 seviyelerinde açılır. Normal saldırı mana tüketmez.
- XP eşiği: floor(28 × level^1.65 + 1.15 × level²). Denge henüz test amaçlı.
- Kadim Örs: 40 sabit yuvalı, 5 sütunlu ortak envanter (kuşanılan itemler ayrı bölümde; potlar soluk ve tüketilemez) (görsel ve + seviyesi, seçili eşya vurgulu, +10 kilitli); seçilen item listeden geçici gizlenir, giriş kutusuna dokununca iptal; başarılı sonuç itemi dokunarak geri alınana kadar alt listede görünmez, sayfadan ayrılınca otomatik geri döner; parşömen alt listede miktarlı yığın olarak görünür; item seçildikten sonra gereken miktar dokunarak üst yuvaya ayrılır, üstte dokununca geri döner; gerçek tüketim yalnız yükseltme sırasında; item + geliştirme parşömeni → sonuç (başarısızsa item görseli sonuç kutusunda gösterilmez, hata mesajı kalır). Altın ve parşömen maliyeti; başarı oranları sırasıyla %100,95,85,75,65,50,35,25,15,10. Her başarısız yükseltmede seçilen eşya tamamen yanar, envanterden ve kuşanılmışsa ilgili yuvadan silinir. Aynı türden diğer eşyalar korunur. +0 → +1 %100 başarı olduğu için normalde yanmaz. Her deneme itemin `tier` değerine karşılık gelen tek parşömen tüketir (başarısızlık dahil). `stone` sıradan, `stone1`–`stone4` diğer dört kademe; eski `stone` ve kasa miktarları aynen sıradan parşömen olarak korunur. Yanlış tür seçilemez.
- Ekipman detay kartları: sadece renkli kademe adı (Sıradan/Gelişmiş/Nadir/Destansı/Efsanevi), item adı ve görseli, sınıf/yuva, saldırı/savunma, işlem butonları. Gerekli parşömen bölümü, sayısal kademe, seviye şartı yok yazısı kaldırıldı. Envanter, kasa ve NPC satış detayları ortak kartı kullanır.
- Envanter: 40 yuva, kuşanılan 6 ekipman ayrı ve kapasiteye dahil değil; 5 sütunlu kare item kutuları, boş yuvalar, 5 filtre. Tümü ve Örs ekranları aynı kalıcı `bagSlots` düzenini kullanır; 320 ms basılı tutma ile boş/dolu yuvalara taşıma veya takas; iPhone seçme/kopyalama menüsü engellenir, metin girişleri korunur. On pot ve beş parşömen türü ayrı ayrı tek yuvada miktarlı birikir. Aynı isim/+ seviyesindeki silah ve zırhlar dahil her ekipman ayrı yuva kaplar (kasa da aynı). Dokununca detay, kuşan/çıkar; kasaya aktarım yalnız Kasa menüsünden. Satış Market ekranında.
- Kasa: 400 yuva, 10 sayfa × 40 yuva (5 sütun × 8 satır), yalnız önceki/sonraki okları ve ortada sayfa numarası; başlıkta toplam doluluk (örn. 4/400), ayrı kapasite paneli yok. Sıralı dolum; 10 pot ve 5 parşömenin her türü tek yuvada miktarlı birikir; dolu kasada mevcut yığına ekleme mümkün. Sarf aktarımında 1/10/100/1.000 ve tümü, hedef stok miktarı gösterilir. Kasadaki toplu seçim sayfa bazlı; sayfa geçişinde seçim temizlenir. Tekli/toplu ekipman ve sarf aktarımı yalnız Kasa menüsünden; kuşanılan item aktarılamaz. Eski kayıtların fazla eşyaları kasaya taşınır; 400 aşılırsa eskiler korunur, ilk 400 yuvadan aldıkça kalanlar görünür, limit altına inene dek ekleme engellenir. Dolu envanterde yeni yuva isteyen drop alınamaz, mevcut stack'e ekleme ve XP/altın devam eder. Rapor kaçırılan ganimet sayısını gösterir.
- Market: dinlenme hizmeti kaldırıldı; ayrı NPC menüsü, Satın al/Eşya sat sekmeleri, toplu seçim/tümünü seç/temizle, toplam altın ve onaylı toplu satış; Yaşam Damlası/Özü/İksiri/Nektarı/Eliksiri 5/15/35/75/150, Mana Damlası/Özü/İksiri/Nektarı/Eliksiri 4/12/28/60/120 altın/adet; parşömenler sıradan 25, gelişmiş 100, nadir 500, destansı 2.500, efsanevi 10.000 altın/adet (geçici denge); 5 sütunlu görsel ürün kutuları, altında ad ve birim fiyat; dokununca item kartı, serbest pozitif tam sayı adet, +/− ve 1/10/100 kısayolları, canlı toplam, altın/kapasite kontrolü ve Satın al. Kuşanılmayan itemler düşük fiyata satılabilir: max(1, floor((atk+def)*0.2*(1+up*0.15))). Pazar ayrı, gerçek oyuncular arası ticaret henüz bağlı değil.
- Potlar: Yaşam Damlası/Özü/İksiri/Nektarı/Eliksiri sırasıyla 50/150/350/750/1500 HP; Mana Damlası/Özü/İksiri/Nektarı/Eliksiri 25/75/175/375/750 MP. Eski hp/mp miktarları ve kasa yığınları Damla olarak aynen korunur. Potlar maksimumu aşmaz, seviye şartı yok. Canavar pot türleri Sv. 1–14/15–34/35–59/60–84/85–100; mevcut miktar ve ihtimaller korunur.
- Görseller: 10 pot atlası (`potions.webp`, 960×384), 5 parşömen atlası (`upgrade-scrolls.webp`, 960×192), 20 kılıç atlası, 20 yay atlası (`bows.webp`, 4×5, 768×960), 20 asa atlası (`staffs.webp`, 4×5, 768×960) ve savaşçı keten seti (`warrior-linen.webp`, 5×1, 1280×256) ve okçu başlangıç keten/Bez seti (`archer-linen.webp`, 5×1, 1280×256) gerçek görseller; diğer zırhlar, harita/canavarlar geçici ikon. `atelier.html` ve `character-assets.js` eski giydirme denemelerinden kalma; aktif oyun bunları kullanmıyor.
- iPhone ana ekran uygulaması: yakınlaştırma engelleme ve otomatik sürüm kontrolü (açılış, geri dönüş, 60 saniye, Profil butonu). Yeni sürümde kayıt sonrası yenileme. Gerçek iPhone testi henüz doğrulanmadı.

## Açık işler / kaldığımız yer
1. Yeni çalışma günlüğü ve AGENTS.md talimatları oluşturuldu; bundan sonraki her değişikliği kaydet.
2. Kullanıcı Kadim Örs üç kutu düzenini iPhone ekranında gösterdi. Kompakt envanter, item detay penceresi, ayrı NPC Market ve otomatik güncellemenin yeni build'e geçişini canlı doğrula.
3. Online pazar hedefi: Cloudflare Workers + D1 veya eşdeğer güvenli backend. Hesap/oturum, sunucuda otoriter envanter ve altın, XP/farm/drop/upgrade işlemleri, pazar ilanı/alım/satım/iptal için atomik işlemler. Yerel test kayıtları güvenilir sunucu varlığı sayılmaz; geçiş planı gerekiyor. Henüz kurulmuş değil.
4. Eksik görseller: 65 zırh parçası ve harita/canavar görselleri. Üretim sırası kullanıcıyla netleştirilecek.
5. Ekonomi ve uzun farm dengesi, XP eğrisi, drop yüzdeleri, pot maliyeti ve sınıf dengesi test edilecek. Yeni özellikleri kullanıcı talebine göre sırala.

## 11 Aralık 2026 — Okçu başlangıç keten seti
- Kullanıcı ilk zeytin yeşili görseli seçti. Beş parça alfa bileşenleriyle ayrıldı, 256×256 hücrelere ortalandı; 1280×256 WebP atlas, 71.066 bayt. `archer-linen.webp` blob `0d38f33`.
- Ortak art() fonksiyonu okçunun tier 0 kafalık/göğüslük/pantolon/kolluk/ayaklık parçalarını ayrı atlasla gösterir; mevcut Bez isimleri, kimlikler, değerler ve drop oranları değişmedi. 135 ekipman × 5 yükseltme seviyesi = 675 görsel kod kontrolü geçti. Savaşçı atlası korunur; test hesabına yeni eşya verilmedi. UI blob `1b40c8d`, build 2026121137. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Kasa pot ve parşömen yığınları
- Kullanıcı pot ve parşömenlerin kasaya tek tür tek kutu olarak biriktirilmesini istedi. Mevcut çekirdek bunu destekliyordu; 15 türde iki yönlü birleştirme, yuvanın boşalması, dolu kasada mevcut yığına ekleme ve yeni yığın engeli dahil 108 kontrol geçti.
- `4e57107`: kasa sarf detayında hedefteki adet, 1/10/100/1.000 miktar kısayolları ve açık Tümünü kasaya koy/Envantere al butonu. 15 türün her birinde 2 × 1.000 aktarım, 15 yuva, görsel liste ve geri alma mock testi geçti. Ekipman, kapasite ve kayıtlar değişmedi.
- `c893cd0`: kompakt miktar butonları, build 2026121136. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Test kasasına 60 silah
- Kullanıcı test kasasında oluşturulan 60 silahın tamamını istedi. `934cc76`: yalnız test profiline ilk yükleme/giriş/yeni test karakterinde 20 kılıç, 20 yay ve 20 asa +0 olarak doğrudan kasaya eklenir; mevcut +0 tür tekrarlanmaz, yükseltilmiş eşyalar korunur. 400 yuva sınırı, UID çakışma kontrolü, eksikler için tekrar doldurma düğmesi. Normal kayıt değişmez. Mock testler: 60 benzersiz +0, mevcut +7 korunur, UID, tekrar yükleme ve doldurma, kapasite, normal mod engeli geçti.
- `d446fc3`: build 2026121135, gerçek cihaz testi yapılmadı. Kullanıcıya Profil > Kasada 60 silahlık +0 seti tamamla seçeneği sunulur.

## 11 Aralık 2026 — Sihirbazın 20 asa görseli
- Kullanıcı üretilen ikinci görseli seçti. 20 ayrı alfa bileşeni satır/sütun sırasıyla çıkarıldı ve 192px hücreli 768×960 şeffaf WebP atlasına yerleştirildi (118282 bayt, blob `f216661`). Mevcut staff01–staff20 kimlikleri aynı sırada eşlendi. Ortak art() ile envanter, kuşanılan ekipman, Örs, ganimet, kasa, katalog ve detay görselleri; +5/+7/+9/+10 parıltıları korunur. İsimler, güçler, drop oranları, kayıtlar değişmedi. 100 asa görsel kontrolü, diğer item görselleri ve katalog/drop eşitliği geçti.
- Tek atomik oyun/günlük commit'i; core blob `74de6f4`, UI blob `3eb138d`, build 2026121134. Gerçek iPhone testi yapılmadı. Test profiline otomatik item hibesi eklenmedi; yalnız mevcut görseller değişti.

## 11 Aralık 2026 — Karakter özeti ve pot kutuları küçültüldü
- Kullanıcı uzun pot kartları yerine sade iki kutu ve daha az yer kaplayan üst karakter özeti istedi. `8d64351`: iki kare pot yuvası; sadece görsel, adet, küçük HP/MP işareti veya boş +; seçim, kaldırma ve eşik ayarı dokununca açılır. Karakter özeti adı ve sınıf/seviyeyi kompakt yerleştirir, XP metni ve bar aynı satırda; canlı bar ve stat DOM kimlikleri korundu. Mock testler: iki yuva, adet, tüm canlı stat kimlikleri, eşik, atama, boş yuva ve sekme görünürlüğü geçti.
- `b26d9d1`: 44px pot kutuları, küçük karakter ikonu, daha kısa stat kutuları, ince XP/HP/MP barları, azaltılmış boşluklar. Altın mevcut üst başlıkta kaldı; tekrar gösterilmez. Build 2026121133. Oyun kuralları ve kayıtlar değişmedi; gerçek iPhone boyut/görünüm testi yapılmadı.

## 11 Aralık 2026 — Envanter otomatik pot yuvaları
- Kullanıcı kompakt iki pot yuvası ve tüm pot ayarlarını envantere taşımayı onayladı. `279ff3e`: açıkça boş bırakılan seçim null olarak korunur, eski kayıtların varsayılan Damla seçimleri korunur; otomatik kullanımda boş/stok yok durumunda fallback yok. Beş çekirdek kontrolü geçti.
- `1e9e9eb`: ekipmanın altında iki kompakt yuva (görsel, ad, miktar, sabit dolum, eşik), pot detayından atama, yeşil tik, yuvaya dokunarak seçim/eşik/kaldırma paneli; stok olmayan tür seçilemez. Atama stok tüketmez; savaş düğmeleri boş seçimi güvenli gösterir. Skill'deki pot ayarları kaldırıldı. Mock testler: atama, seçim, eşik, kaldırma, boş stok engeli, Skill, savaş görünümü geçti.
- `b2c2c84`: mobil kompakt CSS ve build 2026121132. Kayıtlar, fiyatlar, pot dolumları, drop oranları değişmedi. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — On farklı sabit dolumlu pot
- Kullanıcı yüzde dolum yerine beş can/beş mana potu, Damla/Öz/İksir/Nektar/Eliksir isimleri ve hazırlanan görselleri istedi. `8dee19c`: gerçek şeffaf 5×2 atlas, 192px hücreler.
- `6626631`: sabit HP 50/150/350/750/1500 ve MP 25/75/175/375/750; eski potlar Damla olarak korunur. 10 türde alış/kasa/kullanım, seçilen otomatik pot, mevcut drop oranları ve seviyeye göre pot kademesi. Geçici fiyatlar HP 5/15/35/75/150, MP 4/12/28/60/120. 123 çekirdek kontrolü geçti. Eşikler yüzde olarak kalır; dolum miktarı sabittir.
- `1d230b4`: Market 15 ürün, pot detayında sabit dolum, envanter/kasa/Örs/drop görselleri, Skill seçimi ve savaşta seçilen potun manuel kullanım düğmesi. Mock test: 10 pot alış ve detay, seçim, savaş düğmeleri, kasa, envanter, Örs geçti.
- `012f01f`: atlas CSS ve mobil düzen, build 2026121131. Gerçek iPhone testi yapılmadı; fiyatlar geçici, denge henüz test edilmedi.

## 11 Aralık 2026 — Kasa görünümü sadeleştirildi
- Kullanıcı numaralı düğmeler ve ayrı kapasite kartları yerine sağ/sol ok, sayfa numarası ve kısa doluluk göstergesi istedi. `4aa0a6b`: başlıkta doluluk, tek satır ok navigasyonu, envanterden seçimde kısa doluluk. 10 sayfa, 40 kutu, sınır kontrolleri, tekli aktarım ve doluluk güncelleme mock testleri geçti. Kapasite ve kayıtlar değişmedi.
- `cfd3848`: kompakt mobil CSS ve build 2026121130. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — 400 yuvalı sayfalı kasa
- Kullanıcı item detayındaki Kasaya koy düğmesini kaldırmayı, yalnız Kasa menüsünden aktarım ve 10 × 40 yuva istedi. `31d66e5`: çekirdek kasa limiti 400, eski kayıtlar korunur. Test: 400 aktarım, 401. engel, sarf yığını, geri alma ve eski kayıt göçü geçti.
- `3883102`: 10 sayfa, her biri 40 sabit kutu, sıralı dolum; numaralar ve önceki/sonraki, sayfaya göre toplu seçim. Envanter ekipman/sarf detaylarından kasa aktarımı kaldırıldı; aktarım eylemleri Kasa sekmesi ve yönüyle sınırlandı. Mock test: 10 sayfanın 40 yuvası, son eşya, toplu seçim ve sayfa değişimi, tekli aktarım, envanter aktarım engeli geçti. Envanter 40 olarak kaldı.
- `5515722`: mobil sayfa düğmeleri, build 2026121129. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Ekipman detay kartları sadeleştirildi
- Kullanıcı parşömen açıklamasını, seviye şartı yok yazısını ve sayısal kademeyi kaldırmayı istedi. `81ac4c2`: ortak detay kartı sadeleştirildi; item adı, yalnız renkli kalite adı, sınıf/yuva, stat ve mevcut işlem butonları korunur. 135 item × 2 yükseltme seviyesi (+0/+10) × 3 ekran (envanter/kasa/market) = 810 kod kontrolü geçti. Kuşanma ve parşömen kuralları değişmedi.
- `f04ddb1`: daha kompakt yazı ve boşluk düzeni, kaliteye göre ince renkli çerçeve, pasif buton gri; eski parşömen açıklaması CSS'i temizlendi. Build 2026121128. Gerçek iPhone testi henüz yapılmadı.

## 11 Aralık 2026 — Item kademesi ve gerekli parşömen bilgisi
- Kullanıcı item detayında Sıradan/Gelişmiş/Nadir vb. ibare istedi. `78e851f`: ortak ekipman detay kartına katalog `tier` değerinden kademe, `G.cost(i).scroll` üzerinden doğru parşömen adı ve atlas görseli, bir adet tüketim bilgisi. +10 itemde maksimum yükseltme gösterilir. 135 item için +0 ve +10 olmak üzere 270 kod kontrolü geçti. Mekanik ve ekonomi değişmedi.
- `1904f6b`: beş renkli kademe etiketi, parşömen bilgi bölümü, build 2026121127. Gerçek iPhone görünümü henüz test edilmedi.

## 11 Aralık 2026 — Dünya, bölge ve savaş ekranları ayrıldı
- Kullanıcı üç ekranlı navigasyon önerisini onayladı. `fafd9dd`: ana harita yalnız bölgeler, bölge yalnız kendi canavarları, canavar seçimi ayrı savaş ekranı. Geri dönüşler, alt Dünya sekmesi ana haritaya dönüş, yeni sayfada en üste kaydırma, aktif farm kartına dokunarak savaş ekranına dönüş; Durdur ayrı düğme. Büyük karakter kartı ana Dünya/Eşya ile sınırlı. Farm, drop oranları, kayıtlar ve diğer kurallar değişmedi. Mock testler: 6 bölge, 24 canavar, geri dönüşler, karakter kartı, farm devamı, hızlı dönüş, sabit canlı bar DOM'u ve kaydırma geçti.
- `9dff8ef`: mobil geri dönüş ve farm kısayol stili, build 2026121126. Gerçek iPhone testi henüz yapılmadı.

## 11 Aralık 2026 — Canavar ekranı ve canlı savaş barları
- Kullanıcı drop listesini canavar altında açılır butonla, envanter gibi görsellerle; farm sırasında karakter can/mana göstergelerini canavarın hemen altında ve akıcı barlarla istedi.
- `da2f44a`: Ganimetler · Drop oranları varsayılan kapalı; açıldığında 5 sütun item/sarf görselleri, isimler, miktarlar, oranlar, garantili altın/XP. Aktif seçili canavarın altında karakter seviyesi, HP/MP, zafer; pot ve başlat/durdur butonları korunur. Canavar değişiminde/açık sekmeden ayrılınca drop kapanır. Canavar ve üst karakter barları aynı DOM düğümünde güncellenir; öldürme sayısı arttığında gerçek yeni HP'ye 620ms görsel boşalma/dolma (hareket azaltma tercihinde yok). Simülasyon/gerçek sayılar değişmedi. Mock testler: aç/kapa, görsel ve oran, farm başlayınca oyuncu paneli, sabit DOM, hasar, potla dolum, öldürme animasyonu, durdurma, canavar değişimi geçti.
- `9839dc5`: savaş ekranı CSS, 380ms bar geçişleri ve build 2026121125. Gerçek iPhone animasyon ve görünüm testi henüz yapılmadı; eksik item görselleri mevcut geçici ikonları kullanır.

## 11 Aralık 2026 — Dinlenme hizmeti kaldırıldı
- Kullanıcı Market'teki Dinlen bölümünün oyundan tamamen kaldırılmasını istedi. `0d983d7`: görünüm ve 10 altına HP/MP dolduran rest işlemi kaldırıldı. Potlar, seviye atlama ve farm kuralları korunur. Mock test: 7 market ürünü, satın alma, pot kullanımı ve eski rest işleminin etkisizliği geçti.
- `7bc83e1`: kullanılmayan CSS temizlendi, build 2026121124. Gerçek cihaz testi yapılmadı.

## 11 Aralık 2026 — Karakter bilgi kartı görünürlüğü
- Kullanıcı karakter seviye/can kartını yalnız Dünya ve Envanter menülerinde istedi. `50e3ac9`: render() içinde karakter kartı sadece world/inv tablarında çizilir. Test modu bandı, altın göstergesi ve farm kontrolü korunur. Tüm sekmeler, aktif farm ve zamanlayıcı ile geri dönüş mock testleri geçti.
- `7af64fb`: build 2026121123 ve cache-bust. Oyun kuralları ve kayıtlar değişmedi. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Market kutucukları ve adetli satın alma
- Kullanıcı Market'in envanter gibi kutucuklu olmasını, birim fiyatın altında yazmasını, item kartından adet girip satın almayı istedi.
- `d9ac5b1`: NPC alımında herhangi bir pozitif güvenli tam sayı adet, geçerli ürün, güvenli toplam/miktar, altın ve envanter kapasitesi kontrolleri; başarısız işlemde kaynak değişmez. 73 çekirdek kontrolü geçti.
- `939957e`: 7 ürünün 5 sütunlu görsel kutuları, birim fiyat, item detayında açıklama, mevcut stok/altın, sayısal klavye ile adet, +/−, 1/10/100 kısayolları, canlı toplam ve Satın al; iptal harcama yapmaz. Farm zamanlayıcısı açık kartı/klavyeyi yeniden oluşturmadan tutarı ve bakiyeyi günceller. Mock UI testleri: 7 ürün, 17 adet alım, yetersiz altın, ondalık engeli, iptal, kısayol, satış sekmesi ve farm sırasında alım geçti.
- `ba64dcb`: mobil stil ve build 2026121122. Fiyatlar, satış sistemi ve kayıtlar korunur. Gerçek iPhone görünümü/klavye testi açık.

## 11 Aralık 2026 — Beş kademe geliştirme parşömeni
- Kullanıcı beş görseli onayladı, her + basma için doğru kademeden yalnız 1 parşömen ve hepsinin NPC Market'te satılmasını istedi.
- Atlas `upgrade-scrolls.webp` (960×192, 51.532 bayt, blob `9f27f1e`): sıradan, gelişmiş, nadir, destansı, efsanevi. `9075103` çekirdek: silahlar her 4 itemde bir kademe, zırhlar set kademesine göre; başarı/yanma ve altın maliyeti aynı, tek parşömen tüketilir. Mevcut sıradan miktar korunur; diğer dört tür başlangıç 0, kasa ve envanter kapasitesi ayrı stack. Market geçici fiyatları 25/100/500/2500/10000 altın; 1/10/100 alım. Farmda canavarın silah kademesine göre parşömen türü, önceki oranlar ×1/.65/.4/.22/.1; nadirlik artar. Pot ve ekipman drop değişmez.
- `d9a8840` UI: gerçek görseller Market, envanter, kasa, Örs, detay; doğru tür uyarısı, tek parşömen rezervasyonu ve iadesi; test profilinde 5 türden 10.000'e tamamlama (yer varsa), eski test grant işareti V2. Normal hesaba test parşömeni verilmez.
- Build 2026121121. JS test: 135 item ×10 yükseltme, doğru tür tek tüketim, yanlış tür reddi, başarısızlıkta tüketim ve yanma, Market, kasa, eski kayıt, UI seç/iptal/yükseltme, 5 tür drop kapsamı başarılı. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Kadim Örs sabit envanter ve sürükle bırak
- Kullanıcı Örs alt kısmını envanter gibi kutucuklu, basılı tutup sürükleyerek yer değiştirilebilir ve iPhone kopyalama menüsüz istedi.
- `b6e4af7`, `c314524`: 40 yuvalı kalıcı `bagSlots` düzeni; mevcut UID ve tüketilebilir yığınlarıyla otomatik eşleme, boş/dolu kutuya taşıma/takas, rezervasyon yuvasına bırakma engeli, Örs sonucu/iptalde eski konum, +10 eşya sürüklenebilir fakat yükseltilemez. Kuşanılmış ekipman ayrı bölümde. Eşya Tümü ve Kadim Örs aynı düzeni paylaşır; filtreli listeler normal sıralama. Dokunma ve fare, 320 ms basma eşiği, kenarda kaydırma, sürükleme sırasında farm render'ı ertelenir. Normal tıklama korunur.
- `b219678`: sürükleme önizlemesi, hedef vurgusu, iOS metin seçimi/kopyalama callout engeli (giriş alanları hariç), build 2026121120. Mock test: 40 yuva, boş/dolu takas, +10, rezervasyon, yeniden yükleme, ortak dizilim, kuşan/çıkar başarılı. Gerçek iPhone dokunmatik ve uzun basma testi henüz yapılmadı. Kayıtlar, ekonomi ve kapasite değişmedi.

## 11 Aralık 2026 — Okçu yay görselleri ve test seti
- Kullanıcının onayladığı 20 yay şeffaf görselinden ana silüetler ayrıldı, 192×192 eşit hücrelerle 4×5 WebP atlası oluşturuldu (`bows.webp`, 168.974 bayt, blob `ff5b0db`). Sırayla `bow01`–`bow20` ile eşleştirildi. Kılıç ve keten atlasları, item kimlikleri, güç, drop ve ekonomi değişmedi. Ortak art() +5/+7/+9/+10 parıltılarını kullanır.
- Test profilinde 20 yayın +0 örnekleri bir kez otomatik tamamlanır; Profil > 20 yaylık +0 test setini tamamla ile tekrar. Dolu çantada mevcut fazla itemler kasaya taşınır; kasa da doluysa kalanlar için yer açılır. Mevcut UID ve + seviyeleri korunur. Normal kayıt etkilenmez. Sınıf kuşanma şartı değişmedi.
- Build 2026121119. Mock testler: 20 atlas konumu, test envanteri 20 yay, kapasite ve mevcut UID korunumu, tekrar grant olmaması, normal izolasyonu, kuşanma/yükseltme başarılı. Görsel atlas kontrol edildi; gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Savaşçı keten seti
- Kullanıcı onayladığı 5 parçalık görselin oyuna eklenmesini ve kendi ayrı test profiline birer +0 verilmesini istedi. Başlangıç savaşçı setinin önceki Deri adı Keten oldu; aynı beş katalog kimliği, savunma, tier, drop ve fiyatlar korundu. Okçu ve sihirbaz setleri değişmedi.
- Kaynak PNG 2172×724, alfa mevcut; şeffaf aralıklardan parçalar ayrılıp 256×256 hücrelere ortalandı; 1280×256 WebP atlası (91.222 bayt, blob `d96589a`). Sıra kafalık/göğüslük/pantolon/kolluk/ayaklık. Ortak art() üzerinden tüm ekranlarda görsel ve mevcut + parıltısı uygulanır.
- Çekirdek blob `3562d22`, UI blob `f481ff3`. Test profiline beş eksik +0 parça bir kez eklenir; dolu envanterde diğer itemler kapasite dahilinde kasaya taşınır, silinmez. Profil > 5 parçalık +0 keten setini tamamla. Normal kayıt etkilenmez.
- Testler: 135 katalog kimliği ve güçler, drop tabloları, diğer sınıf isimleri, 5 parçanın yerleşimi, dolu envanter, tekrar açılışta çift grant olmaması, kuşanma, yükseltme ve normal profil izolasyonu başarılı. Build 2026121118, cache-bust. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Kuşanma seviye şartı kaldırıldı
- Kullanıcı şimdilik item kuşanırken seviye şartı olmamasını istedi. `4814003`: çekirdek kuşanma fonksiyonundan seviye engeli kaldırıldı, sınıf şartı korundu. 135 eşyanın tamamı uygun sınıfın seviye 1 karakterinde test edildi; farklı sınıf reddedildi, canavar seviyesi kuralı korundu.
- `41088ba`: item detayında seviye şartı yok, kuşanma butonu yalnız sınıfa göre etkin; mock testinde seviye 1 karakter +10 en yüksek kılıcı kuşandı, okçu silahı reddedildi.
- `0fc3b2e`: build 2026121117 ve cache-bust. Drop, fiyatlar, katalog seviyeleri, yükseltme ve kayıt sistemi değiştirilmedi. Normal/test karakterlerde geçerli. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Oyun içi farm uyarısı
- Kullanıcı iPhone sistem onayının ekran görüntüsünü gönderdi. `2736991`: yalnız Kadim Örs farm uyarısı yerel oyun içi alertdialog ile değiştirildi; Vazgeç/Farmı durdur, bekleyen işlemi onayda sürdürme, arka plan tıklamalarını engelleme. Farm, pencere açıkken devam eder; iptal durdurmaz.
- `971552b`: koyu fantezi temalı ortalanmış modal, build 2026121116 ve UI cache-bust. Mock testleri: doğal confirm çağrılmaması, timer sırasında pencerenin kalması, arka plan engeli, iptal, onay ve yükseltme başarılı. Diğer onay pencereleri değişmedi. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Farm durdurma onayı ve canavar ekranı
- Kullanıcı Kadim Örs'e girişte otomatik durdurma yerine eşya eklemede uyarı istedi. Canavar detayındaki devre dışı 'Farm devam ediyor' butonunu da aktif durdurma butonu istedi.
- `174ae9d`: Örs'e girişte farm sürer; üst eşya seçimi veya alt item dokunuşunda farm aktifse onay çıkar, kabulde farm durur ve seçim devam eder, iptalde işlem yapılmaz. Yükseltmede ek kontrol aynı onaya bağlandı. Canavar detayındaki farm butonu aktif farmda 'Farmı durdur' veya 'Aktif farmı durdur' olur; durdurunca başlatma geri gelir.
- `e9baf68`: build 2026121115 ve UI cache-bust. Mock testler: farm başlat/durdur, Örs girişinde sürmesi, onay/iptal, yükseltme, başka canavar detayından durdurma başarılı. Ekonomi, kayıtlar ve test seti değişmedi. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Kadim Örs farm durdurma ve test kılıçları
- Kullanıcı + basarken farmın durmasını ve test hesabına oluşturulan tüm kılıçları istedi.
- `3340908`: Kadim Örs açılışında aktif farm durdurulur, rapor korunur. Örs açıkken farm başlatılamaz; yükseltme sırasında ek kontrol var. Çıkışta manuel başlatma gerekir. Normal ve test profilleri için geçerli.
- Aynı commit: yalnız geliştirici test profilinde 20 Savaşçı kılıcının +0 seti eksikler tamamlanarak bir defa eklenir. Envanter doluysa set dışı mevcut itemler kapasite dahilinde kasaya taşınır; ikisi de doluysa yer açılması gerekir. Mevcut itemler silinmez, + seviyeleri değiştirilmez. Profil > 20 kılıçlık +0 test setini tamamla ile tekrar eksik set tamamlanabilir. Normal kayıt etkilenmez.
- `44e3b6c`: build 2026121114, UI cache-bust. Mock testler: 20 kılıç, dolu envanter ve kasa aktarımı, tekrar yüklemede çift grant olmaması, manuel tamamlama, normal kayıt izolasyonu, farm durdurma ve kendiliğinden başlamaması başarılı. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Kadim Örs parşömen seçimi ve iadesi
- Kullanıcı parşömeni de item gibi alttan seçip üst yuvadan geri almayı istedi.
- `cf02084`: alt listede parşömen yığını, item seçilince gereken miktarı ayırma, üst yuvaya dokunarak iade; kalan miktar görüntülenir, gerçek kayıt yükseltme yapılana kadar değişmez. Item iptali veya menüden ayrılma rezervasyonu kaldırır. Aynı yığına tekrar dokunmak fazladan parşömen ayırmaz. Yükseltmede mevcut maliyet ve yanma kuralları korunur.
- `5016ebb`: build 2026121113, UI cache-bust. Mock testler: seçme, iade, tekrar dokunma, item iptali, menü geçişi, başarılı ve başarısız yükseltmede tek tüketim başarılı. Gerçek iPhone testi yapılmadı.

## 11 Aralık 2026 — Kadim Örs item al/geri koy akışı
- Kullanıcı seçilen itemin alt listede görünmemesini, giriş kutusuna dokunarak iptal etmeyi, başarılı sonuç itemine dokunarak envantere geri almayı istedi.
- `6559d69`: seçilen UID ve başarılı sonuç UID'si alt listeden filtrelenir. İptal parşömen seçimini de temizler, kaynak harcamaz. Sonuç alınmadan yeni seçim yapılamaz. +10 sonuç da alınabilir. Başarısız item geri getirilemez. Sayfadan ayrılınca seçim/sonuç otomatik serbest bırakılır. Eşyalar gerçekte mevcut kayıtta kalır; UI rezervasyonu nedeniyle sayfa yenilenmesi veri kaybettirmez. Çekirdek, kapasite ve ekonomi değişmedi.
- `4481a25`: dokunma ipuçları, build 2026121112, UI cache-bust. Mock testler: seçim, iptal/kaynak korunumu, sonuç toplama, UID tekilliği, +10, yanma, yeni seçim engeli ve sayfa geçişi geçti. Gerçek iPhone testi açık.

## 11 Aralık 2026 — Test parşömeni desteği
- Kullanıcı test için fazla parşömen istedi. `9089758`: geliştirici test profilinde ilk kullanımda parşömen 10.000 adede tamamlanır; Profil'de tekrar tamamlama butonu var. Eski test kayıtlarında bir defalık geçiş uygulanır; normal karakter kayıtlarına ve drop oranlarına dokunulmaz. Yeni parşömen yığınına yer yoksa bir kuşanılmamış item kasaya taşınır; kasa da doluysa kullanıcı yer açmalı. Hiçbir item silinmez.
- `721a690`: build 2026121111 ve UI cache-bust. Mock testler: mevcut test kaydına grant, tekrar açılışta otomatik dolmama, manuel yenileme, normal kaydın korunması başarılı. iPhone canlı testi yapılmadı.

## 11 Aralık 2026 — Ayrı geliştirici test profili
- Kullanıcı yalnız kendi testleri için fazla altın ve garantili + basma istedi. Gerçek kimlik doğrulama olmadığı için normal karakterden ayrı yerel test kopyası seçildi; global ekonomi ve çekirdek başarı oranları değişmedi.
- `b4d29b7`: Profil > Test modunu aç, kodun SHA-256 özetiyle istemci kontrolü, ayrı test kaydı, 10 milyon altın ve yeniden tamamlama, +10'a kadar %100 test yükseltmesi (maliyetler sürer), normal profile dönüş, test profili sıfırlama kapsamı ayrı. Kodun kendisi depoya konulmadı. Gerçek admin kimliği veya güvenli erişim kontrolü olmadığı açıkça belirtilmeli; ileride sunucu admin rolü ve izole test ortamı gerekir.
- `d22b927`: test modu banner, build 2026121110, UI cache-bust.
- Mock test: yanlış kod reddi, test altını, +9/+10 garantili, yeniden açılış, normal profile dönüş, normal oran ve yanma, normal kayıt değişmemesi başarılı. Gerçek iPhone/PWA prompt ve Web Crypto testi yapılmadı.

## 11 Aralık 2026 — Market düzeni ve toplu işlemler
- Kullanıcı Market düzeni, toplu satış ve kasaya toplu item koyma istedi. Kasadan envantere toplu alım da eklendi; mevcut tekli işlemler korunur.
- `a1b888f`: toplu satış ve iki yönlü toplu transfer çekirdeği; geçersiz/kuşanılı item koruması, tekrar eden UID tek işlem, kapasite yetersizse hiçbir item taşınmaz.
- `01eb515`: Market Satın al/Eşya sat sekmeleri, cüzdan, fiyatlar ve miktarlar; Market/Kasa toplu seçim, tümünü seç, temizle, seçili sayısı, toplam fiyat/boş kapasite, satış onayı; tüketilebilirler önceki miktarlı aktarım sisteminde kalır.
- `f3d09ef`: mobil CSS, seçili item vurgusu, build 2026121109 ve JS cache-bust.
- Testler: çekirdek toplu satış, UID tekilleştirme, kuşanılı item ve geçersiz seçim reddi, kapasite yetersizliğinde kısmi aktarım olmaması; mock DOM satın alma, satış onayı/iptali, tümünü seç, temizle, toplu kasa giriş/çıkışı ve tekli işlem geçti. Fiyatlar, farm ve kayıt anahtarı değişmedi. Gerçek iPhone testi açık.

## 11 Aralık 2026 — Ayrı item yuvaları ve kişisel sıfırlama
- Kullanıcı yalnız HP/MP potları ve parşömenlerin yığınlanmasını, aynı ekipmanların ayrı yuva kaplamasını istedi. Mevcut çekirdek zaten böyle çalışıyordu; testle doğrulandı, çekirdek değiştirilmedi.
- Kullanıcı kendi test karakterini sıfırdan başlatmak istedi. Kayıt cihazda localStorage'da olduğundan uzaktan silinmedi; tüm oyunculara sıfırlama uygulanmadı. `c58b3a6`: Profil > Karakteri sıfırla, kapsamı açıklayan onay, tüm geçici arayüz seçimini sıfırlama. Onaydan sonra mevcut v4 kaydı silinir ve sınıf seçimi açılır.
- `363297e`: build 2026121108, UI cache-bust. Testler: 3 aynı ekipman ayrı yuva, pot yığını ek yuva kullanmıyor, kasada ayrı item, sıfırlama iptali, onayla yerel kayıt silme ve yeni karakter (level 1, 100 altın, başlangıç silahı, 20'şer pot, boş kasa, sıfır parşömen) geçti. Gerçek cihazdaki sıfırlamayı kullanıcı yapacak.

## 11 Aralık 2026 — Envanter kapasitesi ve Kasa
- Kullanıcı sınırlı envanter, tüketilebilirlerin item kutularında görünmesi ve kasa istedi. Başlangıç kararları: 40 envanter, 100 kasa; kuşanılanlar ayrı, tüketilebilir tür başına tek yuva (miktar sınırı yok).
- `e7d3271`: kapasite kuralları, kasa transferleri, tüketilebilir stack, dolu envanterde yeni yuva isteyen drop engeli ve kaçırılan ganimet sayacı, market satın alma kapasite kontrolü, eski kayıtları kayıpsız taşıma. Eski kasa taşması korunur; yeni ekleme limit altında mümkün.
- `3226119`: 40 yuvalı envanter, pot/parşömen kutuları, Kasa menüsü, iki yönlü item ve 1/10/100/tümü tüketilebilir aktarımı, dolu envanter uyarısı ve farm raporu.
- `01cd356`: mobil 8 menü ve boş kutu CSS, build 2026121107, cache-bust. Kayıt anahtarı aynı.
- Testler: 160 eski item kayıpsız göç, 40/100 limit, dolu çantada yeni stack engeli ve mevcut stack alımı, full farm, kuşanılı item koruması, kasa item/pot/parşömen iki yönlü transferi, kapasiteye göre kuşan/çıkar, mock DOM kontrolleri geçti. iPhone canlı testi açık.

## 11 Aralık 2026 — Kadim Örs kompakt envanteri
- Kullanıcı Kadim Örs içindeki eşya seçimini de normal envanter gibi istedi.
- `4331bc5`: mevcut ortak item kutusu ve 5 sütunlu grid Kadim Örs'e uygulandı; görsel/+ seviyesi, kuşanılı işareti, seçili eşya vurgusu; +10 eşya seçilemez. Dokunma doğrudan yükseltme yuvasına yerleştirir. Sınıf kataloğu ve oyun kuralları değişmedi.
- `77ae3c9`: seçili item CSS, build 2026121106, UI cache-bust.
- Mock DOM testleri: kompakt grid, seçim vurgusu, +10 kilidi, başarılı yükseltme, başarısız item silinmesi, normal envanter işlevi geçti. Gerçek iPhone testi açık.

## 11 Aralık 2026 — Başarısız yükseltmede item yanması
- Kullanıcı başarısız + basmada itemin envanterden silinmesini istedi; önceki seviye düşürme/koruma kuralı kaldırıldı.
- `fc414ed`: başarısız yükseltmede yalnız seçilen UID silinir; kuşanılmışsa ekipman yuvası boşalır. Altın ve parşömen harcanır; başarılı yükseltme, başarı oranları ve maliyetler değişmedi. Yetersiz kaynakta hiçbir şey silinmez.
- `88197eb`: Kadim Örs'te kalıcı yanma uyarısı, başarısız sonuç boş, 'Eşya yandı' bildirimi.
- `125edc6`: build 2026121105, iki JS dosyası cache-bust. Testler: +0–+9, +10 sınırı, tüm başarısızlık seviyeleri, kuşanılı eşya temizliği, aynı tür diğer eşyanın korunması, kaynak tüketimi ve yetersiz kaynak, UI ve envanter kontrolleri geçti. Gerçek cihaz testi yapılmadı.

## 11 Aralık 2026 — Kompakt envanter ve NPC Market
- Kullanıcı envanterin küçük item kutuları olmasını, kuşan/çıkar butonlarının yalnız iteme dokununca açılmasını ve ayrı Market menüsünü istedi.
- `e760a2b`: NPC satın alma çekirdeği, fiyatlar (HP 5, MP 4, parşömen 25 altın), 1/10/100 adet, düşük NPC alış fiyatı formülü; kuşanılı eşya satış koruması.
- `35e2398`: envanter kare görsel/+ seviyesi, dokununca detay ve kuşan/çıkar; Market satın alma ve onaylı eşya satışı; Pazar ayrı ve online yer tutucu.
- `11fb9b7`: 5 sütunlu mobil envanter, kompakt ekipman yuvaları, alt detay paneli, 7 menü, build `2026121104`, JS cache-bust.
- Kod testleri: pot/parşömen alımı, yetersiz altın, geçersiz miktar, düşük satış fiyatı, kuşanılı eşya koruması, çift satış; mock DOM'da detay/kuşan/çıkar, Market/Pazar ayrımı ve satış geçti. Fiyatlar başlangıç dengeleme kararıdır. Drop oranı, farm, XP ve kayıt anahtarı değişmedi.
- Sıradaki: iPhone görünümünü ve Market alışverişini canlı doğrula.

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
