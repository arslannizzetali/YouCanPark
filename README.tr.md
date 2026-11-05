# YouCanPark

**QR kodlu, rezervasyonsuz akıllı otopark demosu: girişte okut, park et, çıkışta okut, yalnızca kullandığın saat kadar öde.**

🇬🇧 [English README](README.md)

<!-- TODO(izzet): ekran görüntüleri ve canlı demo bağlantısı ekle. -->

## Neden bu proje?

Kalabalık şehirlerde ücretli otopark çoğu zaman önceden rezervasyon ya da tahmini süre için makineye ödeme demektir. YouCanPark İstanbul otoparkları için daha basit bir akışı modeller: rezervasyon yok, oturum giriş QR kodu okutulunca başlar, ücret çıkış QR kodu okutulduğunda gerçek süreye göre hesaplanır. İşletmeci saatlik fiyatları değiştirebilir ve doluluğu anlık görebilir.

Bu bir ön yüz ürün demosudur: QR okutma, zaman, ödeme ve giriş tarayıcıda simüle edilir.

## Özellikler

- Sürücü akışı: harita veya listeden otopark seçimi, giriş QR'ı, canlı oturum, çıkış QR'ı, kartla ödeme
- Kapasiteye göre müsait / yoğun / dolu durumu
- Admin paneli: saatlik fiyat ve dolu yer sayısı yönetimi
- Ücret kuralı: `ceil(dakika / 60) × saatlik ücret`, en az bir saat, çıkış anındaki fiyatla
- Test kartları: `4242 4242 4242 4242` başarılı, `4000 0000 0000 0002` reddedilir

## Kurulum

```bash
npm install
npm run dev
```

## Testler

```bash
npm run lint && npm run typecheck && npm test
```

## Lisans

[MIT](LICENSE)
