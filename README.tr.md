# YouCanPark (ParkEt) — QR Tabanlı Otopark Platformu

🇬🇧 [English README](README.md)

ParkEt, İstanbul için QR kodla giriş-çıkış yapılan, rezervasyonsuz bir akıllı otopark demosudur. Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma 7 (SQLite + `better-sqlite3` driver adapter) ve Anthropic Claude API ile geliştirilmiştir.

## Ürün Kuralları

- Rezervasyon yoktur. Park oturumu yalnızca **giriş QR'ı** okutulunca başlar.
- Süre ve ücret yalnızca **çıkış QR'ı** okutulunca hesaplanır.
- Ücret: başlayan her saat tam saat sayılır, en az 1 saat (`ceil(dakika / 60) * saatlik ücret`). Kural tek bir yerde durur: `lib/parking.ts` → `estimateParkingFee`. Park akışı da AI asistanı da bu fonksiyonu kullanır.
- Yöneticinin fiyat değişikliği, çıkış QR'ı okutulduğu andaki fiyatla ücrete yansır.
- QR okuma, süre ve kartla ödeme simüle edilir.

## Kurulum

```bash
npm install                 # prisma generate otomatik çalışır (postinstall)
cp .env.example .env        # gerekirse ANTHROPIC_API_KEY'i doldurun
npm run db:setup            # migration'ları uygular ve demo verisini yükler
npm run dev
```

[http://localhost:3000](http://localhost:3000) adresini açın.

### Ortam değişkenleri (`.env`)

| Değişken | Açıklama |
| --- | --- |
| `DATABASE_URL` | SQLite dosyası, varsayılan `file:./dev.db` |
| `ANTHROPIC_API_KEY` | AI asistanı için API anahtarı. Yalnızca sunucuda okunur, tarayıcıya hiç gönderilmez. Boşsa asistan paneli kapalı görünür. |
| `ANTHROPIC_MODEL` | Asistan modeli, varsayılan `claude-haiku-5-5` |

`.env` dosyası `.gitignore` içindedir; yalnızca `.env.example` commit'lenir.

### Demo hesapları

`prisma/seed.ts` iki test hesabı oluşturur:

| Rol | E-posta | Şifre |
| --- | --- | --- |
| Sürücü | `demo@parketapp.local` | `parketdemo` |
| Yönetici | `admin@parketapp.local` | `parketadmin` |

Kayıt ekranından açılan hesaplar her zaman sürücü hesabıdır; yönetici yalnızca seed ile oluşturulur.

## Sayfalar

| Yol | İçerik |
| --- | --- |
| `/` | Giriş / kayıt. Oturum açıksa rol'e göre `/map` veya `/admin`'e yönlendirir. |
| `/map` | Harita, otopark kartları ve **AI otopark asistanı** |
| `/park/[id]` | Seçilen otoparkta giriş QR → park → çıkış QR → ödeme akışı |
| `/admin` | Fiyat ve doluluk yönetimi (veritabanına kaydedilir) |

Oturumlar httpOnly çerez + veritabanında hash'lenmiş token ile tutulur. `middleware.ts` çerezi olmayan ziyaretçiyi `/`'e yönlendirir; asıl doğrulama sayfalarda ve API'lerde yapılır.

## AI Otopark Asistanı

`/map` sayfasının sağındaki panel, Türkçe sorulara kısa yanıt verir: "Kadıköy'de boş yer var mı?", "Şişli'de 2,5 saat kaç TL?".

- **Akış:** `POST /api/assistant/chat` giriş zorunludur. Yanıt satır satır JSON (NDJSON) olarak akar: `text`, `lots`, `error`, `done` olayları.
- **Araçlar (`lib/ai/tools.ts`):** Model veritabanına doğrudan erişemez; yalnızca üç salt-okunur aracı çağırabilir:
  - `searchParkingLots`: ilçe/isimle arama, `onlyAvailable` ile sadece boş yeri olanlar
  - `estimatePrice`: otopark + dakika için ücret tahmini (`estimateParkingFee` kullanır)
  - `getOccupancy`: kapasite, dolu/boş yer, doluluk yüzdesi
  Her araç girdisi zod ile doğrulanır.
- **Sistem promptu (`lib/ai/prompt.ts`):** Yalnızca araç verisiyle cevap verir, veri yoksa uydurmaz, Türkçe ve kısa yanıtlar.
- **Kişisel veri:** Modele kullanıcı kimliği, ad, e-posta veya telefon gönderilmez. Kullanıcının yazdığı metindeki e-posta, telefon, plaka ve kullanıcının kendi adı gönderilmeden önce maskelenir (`lib/ai/redact.ts`).
- **Kullanım kaydı:** Her istek `AiUsage` tablosuna yazılır (`userId`, `feature`, `inputTokens`, `outputTokens`, `costUsd`, `createdAt`). Maliyet `lib/ai/config.ts` içindeki fiyat tablosundan hesaplanır.
- **Limit:** Kullanıcı başına günde 20 istek. Aşılınca `429` döner.
- **Haritada vurgulama:** Asistanın önerdiği otopark haritada yanıp söner; işarete veya yanıtın altındaki çipe tıklamak `/park/[id]` sayfasını açar.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` / `npm start` | Production derleme / çalıştırma |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript tip kontrolü |
| `npm test` | Vitest birim testleri |
| `npm run format` | Prettier ile biçimlendirme |
| `npm run db:migrate` | Şema değişikliğinden yeni migration oluşturur |
| `npm run db:seed` | Demo otoparkları ve hesapları yükler |
| `npm run db:setup` | Migration'ları uygular + seed |

## Demo Kartları

- `4242 4242 4242 4242`: ödeme başarılı
- `4000 0000 0000 0002`: ödeme reddedilir
- Diğer 16 haneli numaralar: ödeme başarılı

## Lisans

[MIT](LICENSE)
