# 2026-11-30 – Harman ana sayfa

## Ana sayfa ve admin

Duyuru, header, hero ve Yeni Gelenler şeridini dört kategori kutusu izliyor. Kutulardan sonra orijinal kolye görseli kaydırma sırasında bir ekran boyunca sabit kalıyor. Ardından Yüzükler, Alyanslar, üç güven ikonu, Müşteri Yorumları, Sıkça Sorulan Sorular, Üretimden Sizlere, Bizi Takip Edin ve footer geliyor.

- Hero, Slider'daki ilk aktif slaydın sırasını ve masaüstü/mobil görsellerini kullanıyor.
- Kategori görselleri İçerikler → Ana Sayfa → Kategori Kutusu 1–4 üzerinden yönetiliyor. Canlı içerik API'sinde bu kayıtların dördü de eksikti. Panel artık boş kutuda da yükleyici gösteriyor. İlk yükleme görsel kaydını oluşturuyor. Sonraki değişiklikler mevcut kayıt üzerinden yapılıyor. Görsel girilene kadar ilgili ürünün fotoğrafı kullanılıyor.
- **İlk görsel planı (güncel seçim aşağıda):** Yüzükler çekimini Kategori Kutusu 1'e, Alyanslar çekimini Kategori Kutusu 3'e yükle. Kolyeler ile Küpeler & Bileklikler mevcut görselleriyle yayına hazır.
- Sticky görsel `anasayfa:sticky` alanını kullanıyor. Güven ikonları, SSS, atölye kartları ve Instagram yedek görselleri orijinal içerik alanlarından okunuyor. Yorumlar, sosyal bağlantılar ve Instagram gönderileri orijinal API'lerden geliyor. Yüzük ve alyans şeritleri admin seçim sırasını kullanıyor.
- Ana sayfadan çıkarılan bölümlerin kodu `src/components/home/editorial-sections.tsx` içinde. Yönetim kayıtları korundu. Ürün detayındaki yerel çalışma ve commit edilmemiş görseller teslimata dahil edilmedi.

## Kontroller

- `npm run lint` 0 hata ve 9 uyarıyla tamamlandı. `npm run build` başarılı. İlk denemede ağ kısıtı Google Fonts indirmesini engelledi. Ağ erişimli derleme 53 statik sayfayı üretti. Mevcut `/api/prices` dinamik rota mesajı derlemeyi engellemedi.
- Yerel üretim derlemesi Chrome'da canlı sitenin herkese açık API yanıtlarıyla kontrol edildi. 375 px genişlikte bölüm sırası, yatay sayfa taşması, dört kutunun tek sütuna geçişi, Yeni Gelenler şeridi, sticky davranışı, yorum kaydırması ve SSS açma/kapama kontrol edildi. Ürün sayıları sırasıyla 12, 4 ve 4 idi. Beş yorumun ortalaması 4,80 çıktı. 1440 px genişlikte kategori düzeni 2×2 idi.
- Tarayıcı testinde Slider ile Kategori Kutusu 1 ve 3 için farklı görsel yanıtları verildi. Masaüstü/mobil hero ve iki kategori görseli beklendiği gibi değişti. Canlı admin panelinden dosya yüklenmedi.

## Yayın durumu

Kullanıcının yayın onayıyla `main` dalı, uygulama değişikliği `6f37d6c` ve devir notunu içeren `05391c3` commit'ine ilerletildi. Vercel bu commit'in üretim dağıtımını tamamladı. [Canlı ana sayfa](https://favianjewellery.com/) HTTP 200 döndü.

Canlı sitede Chrome ile 375 px genişlikte bölüm sırası, Slider'dan gelen hero, dört kategori görseli, Yeni Gelenler şeridinin kaydırılması, kolye görselinin kaydırma sırasında sabit kalması, yorumların kaydırılması ve SSS açma/kapama doğrulandı. Şeritlerde 12 yeni ürün, 4 yüzük ve 4 alyans vardı. Beş yorumun ortalaması 4,80 idi. 1440 px genişlikte kategori kutuları 2×2 dizildi.

## fvnew kategori görselleri

Kullanıcının son seçiminde iki görsel Kolyeler (Kategori Kutusu 2) ve Alyanslar (Kategori Kutusu 3) için ayrıldı. Kolyede tek taşlı zincir, alyanslarda biri mat, diğeri parlak iki altın halka bulunuyor. Ana sayfa bu WebP görsellerini varsayılan olarak kullanıyor. Admin → İçerikler üzerinden yüklenen bir görsel öncelik alıyor.
