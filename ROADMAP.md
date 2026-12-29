# Yol Haritası (Roadmap)

Bu belge, **İzmir Nöbetçi Eczane Haritası** projesinin tamamlanan sürümlerini ve planlanan teknik geliştirme adımlarını içerir.

---

## Sürüm Aşamaları

### v1.0.0 (Temel Sürüm - Tamamlandı)

- [x] `izmir-open-data-js` SDK entegrasyonu ile resmi İzmir Büyükşehir Belediyesi nöbetçi eczane verisi çekimi.
- [x] Leaflet tabanlı interaktif harita arayüzü ve konuma göre otomatik odaklanma.
- [x] TanStack Query ile 15 dakikalık bellek içi veri önbellekleme.
- [x] Açık ve koyu tema desteği (`CartoDB Voyager` ve `Dark Matter` harita katmanları).
- [x] Harita görüntüsü (`PNG`) ve veri dışa aktarım (`JSON`, `CSV`, `GeoJSON`, `HTML`) motoru.
- [x] Progressive Web App (PWA) desteği ve işletim sistemine özel kurulum rehberleri.

### v1.1.0 (Tamamlandı)

- [x] Dışa aktarma penceresi ve PWA kurulum önerisi.
- [x] Varsayılan altlık olarak OpenStreetMap, isteğe bağlı CARTO desteği.
- [x] Tema ile tarayıcı renk şemasının eşitlenmesi.

### v1.2.0 (Tamamlandı)

- [x] Alan adı taşınma penceresi ve bildirim şeridi.

### Planlanan

Bu işler henüz bir sürüme bağlanmadı.

- [ ] Eczaneleri kullanıcının konumuna uzaklığına göre sıralama.
- [ ] Son alınan listeyi çevrimdışı kullanım için IndexedDB'de saklama.
- [ ] Seçilen eczanenin yakınındaki ESHOT, metro ve tramvay duraklarını gösterme.
- [ ] Yürüyüş ve sürüş mesafesini haritada hesaplama.
