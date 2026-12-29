# Mimari

[Belgeler](README.md)

Uygulama tek sayfalık bir React istemcisidir. Projeye ait bir arka uç veya veritabanı yoktur.

## Veri akışı

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="diagrams/sorgu-adimlari-koyu.svg" />
  <img src="diagrams/sorgu-adimlari-acik.svg" alt="Sorgu sırası: kullanıcı, usePharmacyPage, TanStack Query, izmir-open-data-js ve açık veri servisi. Yanıt aynı yoldan geri döner ve kullanıcı süzülmüş liste ile haritayı görür." width="880" />
</picture>

Sorgunun `staleTime` ve `gcTime` değerleri 15 dakikadır. Önbellek yalnızca bellektedir, bu nedenle sayfa yenilendiğinde veri yeniden istenir.

## Sorumluluklar

| Yol | Sorumluluk |
| :--- | :--- |
| `src/pages/pharmacy/usePharmacyPage.ts` | Sorgu, arama, seçim ve konum izni durumu |
| `src/pages/pharmacy/pharmacyPage.tsx` | Sayfa düzeni, liste, PNG dışa aktarma |
| `src/components/map/` | Leaflet haritası, iğneler ve eczane ayrıntısı |
| `src/components/DownloadModal.tsx` | JSON, CSV, GeoJSON ve HTML dışa aktarma |
| `src/components/Migration*.tsx` | Alan adı taşınma bildirimi |
| `src/contexts/ThemeContext.tsx` | Tema seçimi ve sekmeler arası eşitleme |
| `src/services/api.ts` | SDK çağrıları, telefon ve harita bağlantıları |
| `src/hooks/useAnalytics.ts` | Plausible sayfa ve olay ölçümü |
| `src/utils/` | Metin, tarih ve taşınma yardımcıları ile testleri |

## Tarayıcıda saklanan değerler

| Anahtar | Depo | Amaç |
| :--- | :--- | :--- |
| `theme` | `localStorage` | `light` veya `dark` tema seçimi |
| `pwa_prompt_dismissed` | `localStorage` | Kurulum önerisinin kapatıldığı bilgisi |
| `migration_modal_dismissed` | `sessionStorage` | Taşınma penceresinin kapatıldığı bilgisi |
| `migration_banner_dismissed` | `sessionStorage` | Taşınma şeridinin kapatıldığı bilgisi |

## Tasarım kararları

- **İğneler:** `mapIcons.tsx`, eczane tabelasındaki "E" işaretini data URI biçiminde üretir. PNG dışa aktarma `<svg>` öğelerini atladığı için iğneler `<img>` olarak çizilir.
- **Arama:** `normalizeForSearch`, metni `tr-TR` kurallarıyla küçültür ve `ı` ile `i` ayrımını kaldırır. Veri kaynağında `YENI FILIZ` gibi noktasız yazılmış kayıtlar bulunur.
- **Koyu harita:** CARTO anahtarı yoksa OpenStreetMap görüntüleri `src/index.css` içindeki filtreyle koyulaştırılır.
- **Sayfa bilgileri:** Başlık, açıklama ve sosyal medya etiketleri yalnızca `index.html` içindedir. PWA manifest değerleri yalnızca `vite.config.ts` içindedir.
