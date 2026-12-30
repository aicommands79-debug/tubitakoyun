# İstanbul’un Fethi 1453 · Gölge Perdesi

[Çevrimdışı prototipi indir (ZIP, 5,2 MB)](https://github.com/aicommands79-debug/tubitakoyun/raw/refs/heads/main/prototip/Golge-Perdesi-1453.zip) · [Animasyonlar ve sesli videolar](../gorseller/ara-sahneler/)

ZIP dosyasını çıkarıp **Golge-Perdesi-1453.html** dosyasını Chrome, Edge veya Firefox’ta açın. **Başlat** ile seçki sırayla oynar. Proje klasöründe çalışıyorsanız doğrudan **index.html** dosyasını da açabilirsiniz. Kurulum ve internet bağlantısı gerekmez.

![Haliç’e açılan yol](../gorseller/ara-sahneler/05.gif)

## Oynatma

- **Sahneler** menüsünde 10 perdeden bir konum seçebilirsiniz.
- **Boşluk** veya perdeye tıklama oynatmayı duraklatır ve sürdürür. **←** ve **→** sahne değiştirir. Zaman çubuğunda sahne içinde ileri veya geri gidebilirsiniz.
- **Tarihsel bilgi** o konuma ait metni ve kaynakları gösterir. Panel açıkken ses ve hareket durur.
- 20 ayrı konum toplam 21 kez oynatılır. Rumeli Hisarı seçilen sıraya göre ikinci ve yedinci perdelerde yer alır. Toplam süre yaklaşık 2 dakika 45 saniyedir.

## İçerik ve dosyalar

Sahne metinleri ve kaynaklar mevcut oyunun seçilen ara sahnelerinden alındı. Türkçe seslendirmeler ElevenLabs ile üretildi. Canlandırmalar temsildir. Ortak stil referansı ile Pollinations üzerinden üretilen dekorlar ve kuklalar, çizim koduyla hareket ettirilen nesnelerden ayrıdır. Prototip yalnızca bu seçkiyi içerir.

- **secim.js** sahne sırası, replik zamanları, açıklamalar ve kaynakları içerir.
- **perde.js** kuklaların eklemlerini, kontrol çubuklarını, dekorları ve nesne hareketlerini çizer.
- **oyun.js** ses, altyazı, zaman çubuğu ve menüleri yönetir.
- **paketle.py** tek dosyalık çevrimdışı sürümü paketler. Yeniden oluşturmak için bu klasörde Python 3 ile `python paketle.py` çalıştırın.
