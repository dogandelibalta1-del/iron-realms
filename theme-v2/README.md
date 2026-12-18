# IRON REALMS 2.0 — görsel geliştirme branch'i
Durum: **ilk görsel sürüm (2026121816), kullanıcı isteğiyle ana branch'e aktarılıyor.** 2026121815 sürümünden ayrıldı. game-v4.js aynı Git blob'udur. Yedek: backup-before-premium-2-20261218.

## Uygulananlar
- Özgün görsel üretimle hazırlanmış 5×2 menü atlası (10 adet 96×96 ikon, 480×192 WebP).
- Görsel üretim taslağından alınmış kale, altın/elmas ve doku kesitleri; yerel WebP dosyaları.
- Ortak premium.css, tüm menülerin metal/altın görsel dili, kompakt 5+5 navigasyon, cüzdan, envanter kalite kenarlıkları, savaş temaları, panel/modal biçimleri.
- Savaş hasarı ve sonuç animasyonları mevcut gerçek log/sonuç verisini kullanır; mekanikler değişmez.

## Eksikler / yayın engelleri
- 6 bağımsız yeni dünya manzarası + 6 bağımsız savaş arka planı; 5 bağımsız mekân arka planı ve 3 sınıf portresi. Bölge ve mekân atlası üretiminde istenen bağımsız görseller alınamadı; diğer üretim işleri bu oturumda doğrulanıp aktarılmadı. Başlangıç Ovası mevcut manzarası korunmuş, Lanetli Krallık'ta üretilmiş kale kesiti, diğerlerinde geçici doku/renk temaları var. Bunlar bağımsız sahne resmi değildir.
- Tam gerçek tarayıcı/iPhone Safari/PWA ve cihaz performans testi. Bu eksiklerle birlikte kullanıcı ilk sürümün ana branch'e aktarılmasını istedi.

## Kontroller
- JS syntax; 11 ekran ve 6 bölge + 6 savaş ekranında aynı data-act işlev bağlantıları; 12 ekipman yuvası; render sonrası aynı kayıt; temel premium/kasa/yükseltme/farm motor smoke testleri.
- Kontroller gerçek telefon testi veya tam uçtan uca tarayıcı testi değildir.
