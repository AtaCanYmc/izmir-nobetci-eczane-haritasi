<div align="center">
  <img src="public/web-app-manifest-192x192.png" alt="" width="88" height="88" />

  <h1>İzmir Nöbetçi Eczane Haritası</h1>

  <p>İzmir'deki nöbetçi eczaneleri ilçe seçtirmeden tek haritada gösteren açık kaynak web uygulaması.</p>

  <p>
    <a href="https://izmirharitalari.atacanymc.com.tr/"><b>Haritayı aç</b></a> |
    <a href="docs/README.md"><b>Belgeler</b></a> |
    <a href="CONTRIBUTING.md"><b>Katkıda bulun</b></a>
  </p>

  <p>
    <a href="https://github.com/AtaCanYmc/izmir-nobetci-eczane-haritasi/actions/workflows/ci.yml"><img src="https://github.com/AtaCanYmc/izmir-nobetci-eczane-haritasi/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI durumu" /></a>
    <a href="https://github.com/AtaCanYmc/izmir-nobetci-eczane-haritasi/releases"><img src="https://img.shields.io/github/v/release/AtaCanYmc/izmir-nobetci-eczane-haritasi?label=s%C3%BCr%C3%BCm" alt="Son sürüm" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/lisans-Apache_2.0-blue.svg" alt="Apache 2.0 lisansı" /></a>
  </p>

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/harita-koyu.webp" />
    <img src="docs/images/harita-acik.webp" alt="Solda aranabilir nöbetçi eczane listesi, sağda eczanelerin işaretlendiği İzmir haritası" width="900" />
  </picture>
</div>

## Genel bakış

> [!NOTE]
> `izmirnobetcieczaneharitasi.live` alan adı 9 Şubat 2027'de kapanacak. Güncel adres [izmirharitalari.atacanymc.com.tr](https://izmirharitalari.atacanymc.com.tr/).

İlçe bazlı nöbetçi listeleri, ilçe sınırına yakın yaşayanlara en yakın eczaneyi göstermeyebilir. Bayraklı ile Bornova ya da Karşıyaka ile Çiğli arasında oturan biri için doğru seçenek çoğu zaman komşu ilçededir.

Bu uygulama, İzmir Büyükşehir Belediyesi'nin açık veri servisindeki tüm nöbetçi eczaneleri aynı haritaya yerleştirir. Konum izni verirseniz harita bulunduğunuz yere odaklanır.

> [!IMPORTANT]
> Bu proje resmi bir kurum uygulaması değildir. Yola çıkmadan önce eczaneyi arayıp nöbetçi olduğunu doğrulayın.

## İçindekiler

- [Özellikler](#özellikler)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Nasıl çalışır](#nasıl-çalışır)
- [Gizlilik](#gizlilik)
- [Bilinen sınırlar](#bilinen-sınırlar)
- [Belgeler](#belgeler)
- [Katkı ve destek](#katkı-ve-destek)
- [Lisans](#lisans)

## Özellikler

| Özellik | Davranış |
| :--- | :--- |
| Harita | Bütün nöbetçi eczaneler tek katmanda gösterilir. Seçilen eczane listede ve haritada birlikte vurgulanır. |
| Arama | Ad ve bölgeye göre süzer. Türkçe büyük ve küçük harfleri eşleştirir: `çiğli`, `ÇİĞLİ` kaydını bulur. |
| Telefon ve konum | Eczaneyi telefonla arar veya konumunu Google Haritalar'da açar. |
| Dışa aktarma | Haritayı PNG, listeyi JSON, CSV, GeoJSON veya HTML olarak indirir. |
| Tema | Sistem tercihini izler. Elle yapılan seçim tarayıcıda saklanır. |
| Kurulum | Destekleyen tarayıcılarda ana ekrana eklenir (PWA). |

<p align="center">
  <img src="docs/images/eczane-detay.webp" alt="Seçilen eczanenin haritadaki yeri, adresi, telefonu ve Ara ile Haritada aç düğmeleri" width="620" />
  <img src="docs/images/mobil-liste.webp" alt="Telefonda nöbetçi eczane listesi" width="180" />
</p>

## Hızlı başlangıç

Node.js 22.12 veya üstü gerekir. API anahtarı gerekmez.

```bash
git clone https://github.com/AtaCanYmc/izmir-nobetci-eczane-haritasi.git
cd izmir-nobetci-eczane-haritasi
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır.

| Komut | İşlev |
| :--- | :--- |
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run lint` | ESLint denetimini çalıştırır |
| `npm run test` | Birim testlerini çalıştırır |
| `npm run build` | Tip denetimi yapar ve `dist/` klasörünü üretir |
| `npm run preview` | Üretim derlemesini yerelde sunar |

CARTO altlıklarını kullanmak isterseniz `.env.example` dosyasını `.env` olarak kopyalayın ve `VITE_CARTO_API_KEY` değerini girin. Değer boşsa OpenStreetMap kullanılır.

## Nasıl çalışır

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/veri-akisi-koyu.svg" />
  <img src="docs/diagrams/veri-akisi-acik.svg" alt="Veri akışı: açık veri servisi, izmir-open-data-js, TanStack Query ve arama süzgeci; ardından eczane listesi, dışa aktarma ve harita. Tarayıcı konumu yalnızca haritaya gider." width="880" />
</picture>

Projenin kendi sunucusu yoktur. Tarayıcı veriyi doğrudan açık veri servisinden alır ve yanıtı bellekte 15 dakika güncel sayar. Ayrıntılar [mimari belgesindedir](docs/architecture.md).

## Gizlilik

- Koordinatlarınız yalnızca haritayı ortalamak için tarayıcıda kullanılır. Uygulama bunları bir sunucuya göndermez.
- Harita görüntüleri OpenStreetMap veya CARTO sunucularından yüklenir. Bu servisler IP adresinizi ve baktığınız harita bölgesini görür.
- Kullanım ölçümü Plausible ile yapılır. Görüntülenen, aranan veya haritada açılan eczanenin adı olay verisine eklenir.

## Bilinen sınırlar

- Liste, veri kaynağının sırasını izler. Mesafeye göre sıralama yoktur.
- Uygulama kabuğu çevrimdışı açılabilir. Eczane listesi ve harita görüntüleri internet bağlantısı ister.
- İndirilen HTML haritası Leaflet'i ve harita görüntülerini internetten yükler.

## Belgeler

| Belge | İçerik |
| :--- | :--- |
| [Mimari](docs/architecture.md) | Veri akışı, durum yönetimi ve klasör yapısı |
| [Veri ve dışa aktarma](docs/data.md) | Eczane alanları, dosya biçimleri ve SDK örneği |
| [Yayınlama](docs/deployment.md) | GitHub Pages, sürümler ve alan adı |
| [Yol haritası](ROADMAP.md) | Yayımlanan sürümler ve planlanan işler |
| [Değişiklik günlüğü](CHANGELOG.md) | Sürüm notları |

## Katkı ve destek

- Kod veya belge katkısı için [CONTRIBUTING.md](CONTRIBUTING.md) adımlarını izleyin.
- Hata ve öneriler için [issue açın](https://github.com/AtaCanYmc/izmir-nobetci-eczane-haritasi/issues/new/choose).
- Güvenlik açıklarını herkese açık issue yerine [SECURITY.md](SECURITY.md) içindeki kanaldan bildirin.
- Topluluk kuralları [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) belgesindedir.

## Lisans

Kaynak kod [Apache License 2.0](LICENSE) ile sunulur. Eczane verisi İzmir Büyükşehir Belediyesi'ne, harita verisi [OpenStreetMap katkıcılarına](https://www.openstreetmap.org/copyright) aittir.
