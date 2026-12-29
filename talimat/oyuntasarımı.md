# İstanbul’un Fethi (1453) — Ana ve Ara Sahne Görsel Tasarım Rehberi (Ferman & Minyatür Stili)

Bu doküman, `design_1_minyatur_ferman.md` arayüz sistemini **tek bir değişmez ana stil** olarak kabul eder ve **20 ana sahne** ile **20 ara sahnedeki 100 harita noktasının** aynı görsel aile içinde nasıl farklılaşacağını tanımlar. Yapı tam olarak **1 Ana Stil Talimatı**, **5 Ana Sahne Talimatı** ve **15 Ara Sahne Talimatı** olarak düzenlenmiştir.

---

## 0. Ana Stil Talimatı (1 Adet — Tüm 20+100 Sahne İçin Değişmez Kurallar)

Tüm sahneler, geçiş haritaları ve mini görevler aşağıdaki ortak sanat yönetimi kurallarına uyar:

* **Görsel Kimlik:** 15. yüzyıl Osmanlı minyatür sanatının düz/izometrik perspektifi ile eski portolan deniz haritalarının ince mürekkep çizgisinin minimalist dijital yorumu. Fotogerçekçilik, 3B ışık-gölge patlaması, neon veya modern askeri HUD kullanılmaz.
* **Sabit Renk Paleti:**
  * Zemin (Parşömen): `#F4EDE1` · Kart/Bilgi Kutusu: `#FAF6EE` · Alt Zemin: `#EAE0CF`
  * Ana Çizgi/Mürekkep: `#241C15` · İkincil Metin: `#5C4E40` · İnce Cetvel: `#D4C5AE`
  * Osmanlı / Hücum / Ana Eylem (Kök Boya): `#8C2D2D`
  * Varak Altın (Seçili Unsur, Mühür, Sınır): `#B08A3C`
  * Bizans / Deniz / Bilgi (Çivit Mavisi): `#2B4865`
  * Başarı / Ziyaret Edildi Yeşili: `#3D6B4F` · Tarihçi Notu / Uyarı: `#A36820`
* **Çizgi ve Doku Dili:** Tüm şematik SVG çizimler, harita sınırları ve ikonlar tek renk koyu mürekkep (`#241C15`, `stroke-width: 1.5px`) ile çizilir. Arka planda en fazla `%5` opaklıkta sıcak kâğıt dokusu bulunur.
* **Sabit Arayüz Çerçevesi:** Her sahnenin çevresinde ince bir varak/cetvel çerçevesi, üstte 4 KPI çubuğu (`Hazırlık`, `Moral`, `Diplomasi`, `Kontrol/Asayiş`) ve `30 sn` geri sayım çizgisi, metin içinde ise tıklanabilir `(1)–(17)` kaynak rozetleri yer alır.
* **Dönem Doğruluğu:** 1453’te mevcut olmayan 16.–17. yüzyıl yapıları (ör. Sultanahmet Camii, Ayasofya’nın 4 taş minaresi) çizilmez; Ayasofya için yalnızca tek ahşap minare ve sade kubbe silüeti kullanılır.
* **Değişen Unsurlar (Alt Şablonlarda):** Yalnızca **kompozisyon düzeni, odak renginin ağırlığı (%20’yi geçmeyecek şekilde), arka plan geometrik motifi, çizgi yoğunluğu ve etkileşim aracının biçimi** değişir; yazı tipi, renk ailesi ve çerçeve asla değişmez.

---

## 1. Ana Sahne Tasarım Talimatları (5 Adet — 20 Ana Sahnenin Tamamı)

| Şablon | Kapsadığı Sahneler | Ana Stil Altında Sabit Kalan | Bu Şablonda Değişen |
| :--- | :--- | :--- | :--- |
| **AS-1** | Sahne 1, 2, 12, 16, 17, 19 | Parşömen zemin, ince altın çerçeve, mürekkep ikonlar | Çift kolon yerine ortalanmış ferman/mühür düzeni, ağırlıklı altın vurgu |
| **AS-2** | Sahne 3, 4, 18, 20 | Düz perspektif, doğal boya tonları | Yatay inşa/ölçü ızgarası, teknik kesit çizgileri, adım adım dolan silüetler |
| **AS-3** | Sahne 5, 8, 9, 10 | Çivit ve kök boya dengesi | İki bölgeli (kara/deniz veya Osmanlı/Bizans) bölünmüş ekran, dalga/eğim çizgileri |
| **AS-4** | Sahne 6, 7, 11 | Yüksek kontrastlı mürekkep konturlar | Kesit/şematik nişan görünümü, daha koyu parşömen gölgesi, titreşimli göstergeler |
| **AS-5** | Sahne 13, 14, 15 | Minimum animasyon, net tipografi | Yukarı yönlü dikey hareket akışı, belirgin kök boya vurgusu, yüksek tempo çizgisi |

### AS-1: Divan, Diplomasi ve Ferman Sahneleri (Sahne 1, 2, 12, 16, 17, 19)
* **Kompozisyon:** Ekranın merkezinde tek büyük, üstü ve altı ince tezyinat çizgili ferman kartı yer alır. Alt kısımda mühürleme/onay alanı (tuğra veya sade geometrik mühür dairesi) bulunur.
* **Sahneler Arası Farklılaşma:**
  * *Sahne 1 (Tahta Çıkış):* Arka planda çok silik (`%8` opaklık) Rumeli–Anadolu kıyı haritası.
  * *Sahne 2 (Diplomasi):* Üç ayrı küçük parşömen şeridi yan yana açılır (Karaman, Venedik, Macaristan).
  * *Sahne 12 (Son Meclis):* İki tarafın görüşünü ayıran dikey çizgi (Çandarlı temkinli notu / Zağanos hücum planı).
  * *Sahne 16–17 (Emân ve Ayasofya):* Üst çerçevede sade yarım kubbe silüeti ve sakin altın ton artışı.
  * *Sahne 19 (Patrik Beratı):* Yan yana iki eşit sütunda haklar/berat maddeleri ve onay damgası.

### AS-2: İnşa, Mühendislik ve Lojistik Sahneleri (Sahne 3, 4, 18, 20)
* **Kompozisyon:** Ekran iki yatay banda ayrılır: üstte sade mimari/mühendislik kesit çizimi (cetvel ölçekli), altta sürükle-bırak veya yerleşim/denge kontrol paneli.
* **Sahneler Arası Farklılaşma:**
  * *Sahne 3 (Rumeli Hisarı):* Boğaz’ın dar kesiti ve 3 ana burcun boş yerleşim yuvaları.
  * *Sahne 4 (Şahi Topu):* Yatay yol çizgisi, küçük tekerlek/kızak silüeti ve eğim denge göstergesi.
  * *Sahne 18 (Eyüp Külliyesi):* Kuş bakışı kare grid üzerinde türbe, cami, medrese ve imaret blokları.
  * *Sahne 20 (İskân ve Başkent):* Ekranın altından üstüne doğru tamamlanan kubbe/bedesten çizimleri ve final değerlendirme kartı.

### AS-3: Çift Taraflı Görünüm ve Deniz Cephesi Sahneleri (Sahne 5, 8, 9, 10)
* **Kompozisyon:** Ekran diyagonal veya yatay bir su çizgisiyle (çivit mavisi tarama çizgileri) ikiye bölünür; bir yanda kara/Osmanlı unsuru, diğer yanda deniz/Haliç/Bizans unsuru bulunur.
* **Sahneler Arası Farklılaşma:**
  * *Sahne 5 (Bölünme & Zincir):* Solda Ayasofya kesiti ve şehir içi bilgi kartı, sağda Haliç ağzındaki zincir hattı.
  * *Sahne 8 (20 Nisan Deniz Çarpışması):* Rüzgâr oku yön göstergesi ile 4 yüksek kalyon ve alçak kadırga silüetleri.
  * *Sahne 9 (Gemilerin Karadan İndirilmesi):* Solda Tophane yokuşu, ortada yağlı kızak çizgisi, sağda Haliç suyu ve ritim halkası.
  * *Sahne 10 (Gece Baskını):* Koyu çivit (`#1E3144`) gece katmanı üzerinde ince fener/ışık konisi ve yaklaşan ateş gemisi işareti.

### AS-4: Kuşatma, Topçu ve Lağım Sahneleri (Sahne 6, 7, 11)
* **Kompozisyon:** Keskin mürekkep çizgili yandan kesit görünümü; üst/arka fonda sur dayanıklılık çubuğu taş blokları şeklinde azalır.
* **Sahneler Arası Farklılaşma:**
  * *Sahne 6 (İlk Topçu Ateşi):* Sol altta top namlusu, ortada kesikli parabolik atış yayı, sağda 3 katmanlı Theodosios suru.
  * *Sahne 7 (Gece Taarruzu & Grejuva):* Hendek kesiti üzerinde alev dalgasını temsil eden sade kök boya/kehribar uyarı bantları ve kalkan zamanlama butonu.
  * *Sahne 11 (Lağım Savaşları):* Ekranın üst %25’i yerüstü (yürüyen kule silüeti), alt %75’i koyu toprak tonlu (`#DDD0BC`) yeraltı tünel ağı ve ses dalgası halkaları.

### AS-5: Büyük Hücum, Kırılma ve Sancak Sahneleri (Sahne 13, 14, 15)
* **Kompozisyon:** Tempo odaklı, dikey veya sağa-yukarı ivmelenen kompozisyon. Anlatı bandı daraltılır, etkileşim ve `30 sn` çizgisi ekranın ana odağı hâline gelir.
* **Sahneler Arası Farklılaşma:**
  * *Sahne 13 (I. ve II. Dalga):* İki paralel ok hattı (Topkapı / Edirnekapı) üzerinde yıpranma göstergeleri ve birlik kaydırma seçicisi.
  * *Sahne 14 (Yeniçeri Hücumu & Giustiniani):* Sağda savunma çatlağını simgeleyen kırık çizgi animasyonu; solda Yeniçeri saflarını temsil eden düzenli üçgen/kalkan dizilimi.
  * *Sahne 15 (Kerkoporta & Sancak):* Burç merdiveni/tırmanış çizgisi ve tepede boş sancak direği; en üstte `"Tarihçi Notu / Rivayet Uyarısı"` rozeti belirgin şekilde konumlanır.

---

## 2. Ara Sahne / Harita Noktası Tasarım Talimatları (15 Adet — 20 Geçiş & 100 Nokta)

Tüm ara sahneler aynı **portolan parşömen harita** üzerinde açılır. Aşağıdaki 15 tasarım talimatı, haritada tıklanan **100 bilgi noktasının (`1.1`–`20.5`)** türüne ve coğrafyasına göre ikon, bağ çizgisi ve bilgi kutucuğu başlık şeridinin nasıl değişeceğini belirler:

| Kod | Ara Sahne / Nokta Kategorisi | Kullandığı Örnek Noktalar | Harita İkonu & Renk Vurgusu | Bilgi Kutucuğu Başlık Şeridi |
| :--- | :--- | :--- | :--- | :--- |
| **AR-01** | Başkent & Saray Merkezleri | 1.1, 1.5, 16.5, 17.5, 20.2 | Altın kubbe/taç rozeti (`#B08A3C`) | İnce çift altın çizgi |
| **AR-02** | Bizans Sarayı & İç Politika | 1.2, 3.5, 5.4, 10.4 | Çivit çift çizgili kule (`#2B4865`) | Mat çivit şerit |
| **AR-03** | Anadolu Beylikleri & İkmal | 1.4, 5.2, 19.2 | Kök boya otağ üçgeni (`#8C2D2D`) | Sıcak kahve/bordo cetvel |
| **AR-04** | Balkan & Avrupa Diplomasisi | 2.1, 2.4, 2.5, 11.4, 18.2, 18.3 | Parşömen rulo/mühür (`#5C4E40`) | Kesikli sınır çizgili mühür başlık |
| **AR-05** | Deniz Gücü & Tersane Üsleri | 1.3, 5.3, 8.1, 19.5 | Mürekkep çapa/yelken (`#2B4865`) | Dalga taramalı alt başlık |
| **AR-06** | Boğaz & Hisar Kontrol Noktaları | 2.3, 3.1, 3.2 | İki karşı burç ikonu (`#8C2D2D` / `#B08A3C`) | Kale mazgalı mikro ayraç |
| **AR-07** | Tarafsız Koloniler (Galata / Ceneviz) | 3.3, 4.3, 8.4, 9.4, 15.3, 16.2 | Nötr taş/terazi ikonu (`#5C4E40`) | Çift renkli (bordo-çivit) ince çizgi |
| **AR-08** | Çevre Cepheler (Mora, Trabzon, Trakya) | 3.4, 5.1, 20.3, 20.4 | Kesikli ok uçlu nokta (`#8C2D2D`) | Küçük yön pusulası rozeti |
| **AR-09** | Üretim, Lojistik & Altyapı | 4.1, 4.2, 10.5, 19.3 | Dişli/kazma/kağnı çizgisi (`#5C4E40`) | Ölçü cetveli çizgili altlık |
| **AR-10** | Kara Surları & Gedik Hattı | 4.5, 5.5, 6.1, 6.2, 6.5, 11.2, 13.1–13.3, 14.1, 14.3, 14.4 | Çatlaklı sur burcu (`#8C2D2D`) | Kalın kök boya sol kenar çizgisi |
| **AR-11** | Haliç, Zincir & Deniz Çatışması | 4.4, 6.4, 7.3, 7.4, 9.1, 9.2, 9.5, 10.1, 12.5, 13.4, 14.5 | Zincir halkası veya dalga (`#2B4865`) | İnce çivit sol kenar çizgisi |
| **AR-12** | Gizli Operasyon & İstihbarat | 7.5, 8.2, 8.5, 11.1, 14.2 | Kesikli halka + fener (`#A36820`) | Kesikli kehribar çerçeve |
| **AR-13** | Moral, İnanç & Alamet Anları | 7.1, 8.3, 10.2, 10.3, 11.3, 12.2, 12.3 | Hilal / ay tutulması / çan (`#B08A3C`) | Yumuşak `#EAE0CF` zeminli başlık |
| **AR-14** | Fetih Sonrası Hukuk, Vakıf & Düzen | 15.2, 15.5, 16.1, 16.3, 16.4, 17.1–17.3, 18.4, 19.1 | Terazi / ferman rulosu (`#3D6B4F`) | Mat yeşil (`#3D6B4F`) ince kenarlık |
| **AR-15** | Manevi Miras, İskân & Dünya Etkisi | 15.1, 15.4, 17.4, 18.1, 18.5, 19.4, 20.1, 20.5 | Pusula gülü / kubbe (`#B08A3C`) | Geniş boşluklu, altın ayraçlı kapanış kartı |

### Ara Sahne Harita Geçişi İçin Ek Görsel Kurallar
1. **Ziyaret Edilen Nokta Durumu:** Oyuncunun henüz tıklamadığı noktalar hafif nabız (`pulse`) veren `#8C2D2D` veya `#2B4865` çember; okunan noktalar sabit `#3D6B4F` (yeşil) onay nokta hâline gelir.
2. **Harita Ölçeği Değişimi:**
   * *Geniş Avrupa–Anadolu Ölçeği:* `Ara Sahne 1, 2, 3, 4, 10, 18, 20` (Venedik, Roma, Macaristan, Karaman, Trabzon gibi uzak noktalar içerdiği için).
   * *İstanbul & Boğazlar Ölçeği:* `Ara Sahne 5–9, 11–17, 19` (Surlar, Haliç, Galata, Topkapı, Edirnekapı, Eyüp gibi yakın noktalar içerdiği için).
3. **Bağlantı Çizgileri:** Bir ara sahnedeki 5 nokta aynı anda ekranda görünür; oyuncunun o ana kadar tıkladığı noktalar arasında ince kesikli (`stroke-dasharray: 4 4`) altın sefer çizgileri belirir.
4. **Bilgi Kutucuğu Yerleşimi:** Tıklanan noktanın konumu haritanın solundaysa bilgi kutucuğu sağ altta, sağındaysa sol altta açılarak noktanın üzerini kapatmaz. Alt satırda mutlaka tıklanabilir `(n)` kaynak rozeti yer alır.

---

## 3. Uygulama İçin Kısa Özet (Geliştirici Notu)

* Tüm sahne ve harita çizimleri **CSS değişkenleri + sade tek renk SVG** olarak üretildiğinde dosya boyutu çok küçük kalır ve stil bütünlüğü %100 korunur.
* Her sahne verisine `sceneTemplate: "AS-1"..."AS-5"`, her harita noktasına `pointStyle: "AR-01"..."AR-15"` ve `mapScale: "wide" | "city"` alanı eklenmesi, arayüzün bu rehberi otomatik olarak uygulamasını sağlar.
