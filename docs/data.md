# Veri ve dışa aktarma

[Belgeler](README.md)

Veri, [İzmir Büyükşehir Belediyesi Açık Veri Portalı](https://acikveri.bizizmir.com) kaynaklıdır ve `izmir-open-data-js` paketiyle alınır.

## Eczane alanları

Bütün alanlar metin türündedir. Tip tanımı `src/types/eczane.ts` dosyasındadır.

| Alan | İçerik |
| :--- | :--- |
| `Adi` | Eczane adı |
| `Telefon` | Telefon numarası |
| `Adres` | Açık adres |
| `Bolge` | Nöbet bölgesi. Her zaman ilçe adı değildir, örneğin `BORNOVA 1` |
| `BolgeAciklama` | Bölgeye ait ek açıklama |
| `LokasyonX` | Enlem |
| `LokasyonY` | Boylam |
| `Tarih` | Nöbet tarihi |

> [!WARNING]
> `LokasyonX` enlem, `LokasyonY` boylamdır. Alışılmış x ve y sırasının tersidir.

## Dışa aktarma biçimleri

Dosyalar arama süzgecinden geçen kayıtları içerir. Bütün listeyi almak için önce aramayı temizleyin.

| Biçim | İçerik |
| :--- | :--- |
| PNG | Haritanın o anda görünen bölümü |
| JSON | `title`, `timestamp`, `pointCount` ve ham kayıtları taşıyan `points` dizisi |
| CSV | UTF-8 BOM ile virgülle ayrılmış tablo |
| GeoJSON | `[boylam, enlem]` sırasıyla `Point` geometrileri |
| HTML | Leaflet haritası. Açılırken internet bağlantısı ister |

## SDK ile kullanım

```typescript
import { IzmirAPI } from "izmir-open-data-js";

const api = new IzmirAPI();
const eczaneler = await api.eczaneler.getNobetciList();

console.log(eczaneler.length);
```
