# Yayınlama

[Belgeler](README.md)

## GitHub Pages

`main` dalına gelen her commit `.github/workflows/deploy.yml` iş akışını başlatır. İş akışı tip ve lint denetimini çalıştırır, `dist/` klasörünü üretir ve GitHub Pages'e yükler.

Site alan adının kökünden sunulur. Alt dizinde yayınlayacaksanız `vite.config.ts` içindeki `base` değerini ve `index.html` içindeki mutlak bağlantıları değiştirin.

Göndermeden önce üretim derlemesini yerelde kontrol edin:

```bash
npm run build
npm run preview
```

## Pull request birleştirme

> [!WARNING]
> `owner-auto-merge.yml`, depo sahibinin açtığı pull request'leri onaylar ve otomatik birleştirmeyi başlatır. `main` dalında zorunlu denetim tanımlı değilse birleştirme CI sonucunu beklemez ve site yayınlanır. İnceleme istiyorsanız pull request'i taslak olarak açın. İş akışı taslakları atlar.

## Sürümler

`release-please.yml`, `main` dalındaki Conventional Commits iletilerinden bir sürüm pull request'i hazırlar. Bu pull request birleştiğinde `package.json`, `CHANGELOG.md` ve GitHub sürümü güncellenir. Sürüm numarasını elle değiştirmeyin.

## Alan adı

| Adres | Durum |
| :--- | :--- |
| `izmirharitalari.atacanymc.com.tr` | Güncel adres ve `canonical` hedefi. Ayrı olarak yayınlanır |
| `izmirnobetcieczaneharitasi.live` | Bu deponun Pages alan adı. 9 Şubat 2027'de kapanacak |

GitHub Pages, `github.io` adresini tanımlı özel alan adına yönlendirir. Özel alan adı çözümlenmezse `github.io` adresi de kullanılamaz. Alan adını kaldırmak için depoda **Settings > Pages > Custom domain** alanını temizleyin ve `vite.config.ts` içindeki `base` değerini depo adına göre güncelleyin.

Taşınma bildirimi yalnızca eski alan adında görünür. Yerelde görmek için adrese `?preview-migration=1` ekleyin.
