# TÜBİTAK 2209-A Başvuru Metinleri — ParkEt

> Her başlığın altındaki metni formdaki ilgili alana kopyalayıp yapıştırın.
> Kaynak künyelerini ve program/strateji adlarını göndermeden önce kontrol edin.

---

## Proje Başlığı

```
ParkEt: Kentsel Otoparklarda QR Kod Tabanlı Giriş-Çıkış, Dinamik Fiyatlandırma ve Temassız Ödeme ile Rezervasyonsuz Akıllı Otopark Yönetim Sistemi
```

## Proje Özeti

```
Büyükşehirlerde sürücülerin park yeri ararken harcadığı süre; trafik sıkışıklığı, yakıt tüketimi ve karbon salımını önemli ölçüde artırmaktadır. Mevcut otoparklarda giriş-çıkış işlemleri çoğunlukla kâğıt bilet, görevli personel ya da maliyetli plaka tanıma donanımlarıyla yürütülmekte; ücretlendirme şeffaf olmamakta ve kullanıcılar boş otoparklar hakkında anlık bilgiye ulaşamamaktadır. Bu projede, söz konusu sorunlara düşük maliyetli ve kolay uygulanabilir bir çözüm olarak QR kod tabanlı, rezervasyonsuz bir akıllı otopark yönetim sistemi olan "ParkEt" geliştirilecektir.

Bilimsel nitelik: Projenin özgün yönü, otopark oturumunun yalnızca giriş QR kodunun okutulmasıyla başlatılması, sürenin ve ücretin ise yalnızca çıkış QR kodu okutulduğunda hesaplanmasıdır. Böylece rezervasyon kaynaklı boş bekleyen park yerleri ortadan kalkmakta, işletmecinin fiyat değişikliği çıkış anında ücrete yansıtılarak dinamik fiyatlandırma mümkün kılınmaktadır. Ücret, başlamış her saatin tam saat sayıldığı ve en az bir saatlik ücretin alındığı şeffaf bir modelle hesaplanmaktadır.

Yöntem: Sistem; Next.js, React ve TypeScript ile web tabanlı, mobil uyumlu bir arayüz olarak geliştirilecektir. Mevcut prototipte otopark seçimi, harita görünümü, QR ile giriş-çıkış, süre takibi, ücret hesaplama, kartla ödeme ve yönetici fiyat paneli yerel ortamda simüle edilmektedir. Proje kapsamında gerçek kamera ile QR okuma, sunucu tarafı veritabanı, güvenli oturum yönetimi ve ödeme altyapısının test ortamı entegrasyonu yapılacaktır. Sistem, bir pilot otoparkta gerçek kullanıcılarla test edilecek; işlem süresi, hata oranı ve Sistem Kullanılabilirlik Ölçeği (SUS) ile kullanıcı memnuniyeti ölçülerek geleneksel yöntemlerle karşılaştırılacaktır.

Proje yönetimi: Proje 12 ay sürecek ve literatür taraması, gereksinim analizi, yazılım geliştirme, test, pilot uygulama ve raporlama aşamalarından oluşacaktır. Her aşama için başarı ölçütleri ve risk yönetimi planı belirlenmiştir; çalışmalar danışman denetiminde yürütülecektir.

Yaygın etki: Proje çıktıları; park arama süresinin kısalmasına, trafik ve karbon salımının azalmasına, otopark işletmelerinde personel ve donanım maliyetinin düşmesine katkı sağlayacaktır. Sistem, belediyeler ve küçük ölçekli işletmeler tarafından düşük maliyetle uyarlanabilecek, sonuçlar ulusal bir kongrede bildiri olarak sunulacak ve açık kaynak olarak paylaşılacaktır.
```

---

## 1.1. Konunun Önemi ve Araştırma Önerisinin Bilimsel Niteliği

```
Kentleşmenin ve araç sahipliğinin hızla arttığı büyükşehirlerde park yeri bulmak, kentsel ulaşımın temel sorunlarından biri hâline gelmiştir. Shoup (2006), farklı şehirlerde yapılan çalışmaları derlemiştir. Bu derlemeye göre kent merkezlerindeki trafiğin önemli bir bölümü park yeri arayan araçlardan oluşmaktadır. Park yeri arama süresi trafik sıkışıklığını, yakıt tüketimini, egzoz emisyonunu ve sürücülerin zaman kaybını doğrudan artırmaktadır. İstanbul gibi yoğun nüfuslu şehirlerde bu sorun ciddi ekonomik ve çevresel maliyetlere yol açmaktadır.

Konunun kapsamı ve sınırları: Bu araştırma, otoparklarda aracın giriş, park süresi, ücretlendirme, ödeme ve çıkış süreçlerinin dijitalleştirilmesini kapsamaktadır. Sokak üzeri park yönetimi, plaka tanıma, sensörle doluluk tespiti ve rezervasyon işlemleri kapsam dışındadır. Proje bunların yerine, ek donanım gerektirmeyen QR kod tabanlı bir oturum yönetimi modeline odaklanmaktadır.

Literatürdeki eksiklik: Akıllı otopark alanındaki çalışmaların büyük bölümü nesnelerin interneti (IoT) temelli çözümlere dayanmaktadır (Lin, Rivano ve Le Mouël, 2017; Al-Turjman ve Malekloo, 2019). Bu çözümlerde sensörler, kamera tabanlı görüntü işleme ve plaka tanıma sistemleri kullanılmaktadır. Bu çözümler etkilidir, ancak kurulum ve bakım maliyetleri yüksektir. Bu nedenle küçük ve orta ölçekli otopark işletmelerinde yaygınlaşamamaktadır. Mobil uygulama tabanlı çözümler ise çoğunlukla rezervasyona dayanmaktadır. Bu modelde ayrılan ancak kullanılmayan park yerleri kapasite kaybına neden olmaktadır. Ek donanım gerektirmeyen, rezervasyonsuz ve şeffaf ücretlendirme sunan düşük maliyetli çözümler literatürde sınırlı kalmaktadır. Bu tür çözümleri gerçek kullanıcılarla değerlendiren çalışmalar da azdır.

Getirilecek çözüm: Bu projede geliştirilecek ParkEt sistemi, otoparkın giriş ve çıkış noktalarına yerleştirilen QR kodlarla çalışır. Kullanıcı bu kodları kendi akıllı telefonuyla okutur. Otopark oturumu yalnızca giriş QR kodu okutulduğunda başlar. Süre ve ücret ise yalnızca çıkış QR kodu okutulduğunda hesaplanır. Ücret, başlamış her saatin tam saat sayıldığı ve en az bir saatlik ücretin alındığı şeffaf bir modelle belirlenir. İşletmecinin yönetim panelinden yaptığı fiyat güncellemeleri çıkış anında uygulanır; bu da dinamik fiyatlandırmaya olanak tanır. Sistem, pilot uygulamada gerçek kullanıcılarla test edilecektir. İşlem süresi, hata oranı ve kullanılabilirlik açısından geleneksel biletli sistemle karşılaştırılacaktır. Kullanılabilirlik, Sistem Kullanılabilirlik Ölçeği (SUS) ile ölçülecektir (Brooke, 1996).

Araştırma sorusu: QR kod tabanlı ve rezervasyonsuz bir otopark yönetim sistemi, geleneksel biletli sisteme kıyasla giriş-çıkış ve ödeme işlem süresini, ücretlendirme hatalarını ve kullanıcı memnuniyetini nasıl etkilemektedir?

Hipotezler:
H1: ParkEt sistemiyle ortalama giriş-çıkış ve ödeme işlem süresi, geleneksel biletli sisteme göre anlamlı düzeyde daha kısadır.
H2: ParkEt sisteminin ortalama SUS puanı, kabul edilebilir kullanılabilirlik eşiği olan 68 puanın üzerindedir.
H3: ParkEt sistemiyle yapılan ücret hesaplamalarında hata oranı, elle hesaplamaya dayalı sisteme göre daha düşüktür.

Ulusal politika ve stratejilerle ilişkisi: Proje, On İkinci Kalkınma Planı'nda (2024–2028) yer alan dijital dönüşüm, akıllı şehirler ve sürdürülebilir kentsel ulaşım hedefleriyle ilişkilidir. Ayrıca 2030 Sanayi ve Teknoloji Stratejisi'ndeki dijital teknolojiler, akıllı ulaşım/mobilite ve yeşil dönüşüm alanlarına katkı sunmaktadır. Proje bu hedeflere üç yoldan yarar sağlayacaktır. Birincisi, park arama süresini kısaltarak yakıt tüketimini ve karbon salımını azaltacaktır. İkincisi, otopark işletmelerine düşük maliyetli bir dijitalleşme imkânı sunacaktır. Üçüncüsü, yerli yazılım olarak geliştirilip açık kaynak paylaşılacaktır.
```

---

## 1.2. Amaç ve Hedefler

```
Projenin amacı, kentsel otoparklarda giriş, çıkış, ücretlendirme ve ödeme süreçlerini ek donanım gerektirmeden, kullanıcının kendi akıllı telefonuyla yürütülebilecek şekilde dijitalleştiren QR kod tabanlı, rezervasyonsuz bir akıllı otopark yönetim sistemi (ParkEt) geliştirmektir. Ayrıca bu sistemin etkinliği, gerçek kullanıcılarla yapılacak 12 aylık bir çalışma kapsamında pilot uygulamada geleneksel biletli sistemle karşılaştırılarak ölçülecektir.

Bu amaç doğrultusunda projenin hedefleri şunlardır:

Hedef 1: Mevcut yerel prototipi, sunucu ve veritabanı destekli, çok kullanıcılı çalışan, mobil uyumlu bir web uygulamasına dönüştürmek (3.–7. ay).
Ölçüt: Otopark seçimi, giriş, süre takibi, ödeme ve çıkış adımlarının tamamının sunucu üzerinde kesintisiz çalışması.

Hedef 2: Telefon kamerasıyla QR kod okuma özelliğini geliştirmek ve QR kodların kopyalanmasına karşı sunucu tarafında doğrulama yapmak (3.–7. ay).
Ölçüt: Test koşullarında QR okuma başarı oranının en az %95 olması.

Hedef 3: Oturum süresini ve ücreti, çıkış anındaki güncel saatlik ücrete göre doğru hesaplayan ücretlendirme modülünü tamamlamak (3.–8. ay).
Ölçüt: Sınır durumları da içeren test senaryolarında ücret hesaplama doğruluğunun %100 olması.

Hedef 4: İşletmecinin saatlik ücreti güncelleyebildiği, doluluk ve gelir bilgilerini izleyebildiği bir yönetim paneli geliştirmek (3.–7. ay).
Ölçüt: Fiyat güncellemesinin bir sonraki çıkış işleminde ücrete doğru yansıması.

Hedef 5: Ödeme adımını ödeme altyapısının test ortamıyla entegre ederek uçtan uca doğrulamak (5.–8. ay).
Ölçüt: Başarılı ve başarısız ödeme senaryolarının sistem tarafından doğru şekilde işlenmesi.

Hedef 6: Sistemi pilot uygulamada en az 30 gönüllü kullanıcıyla test etmek ve geleneksel biletli sistemle karşılaştırmak (9.–10. ay).
Ölçüt: Ortalama giriş-çıkış ve ödeme işlem süresinin 15 saniyenin altında olması ve ortalama Sistem Kullanılabilirlik Ölçeği (SUS) puanının 68'in üzerinde çıkması.

Hedef 7: Elde edilen sonuçları raporlamak, ulusal bir bilimsel etkinlikte sunmak ve kaynak kodunu açık kaynak olarak paylaşmak (11.–12. ay).
Ölçüt: Proje sonuç raporunun tamamlanması ve en az bir bildiri başvurusu yapılması.
```

---

## 2. Yöntem

```
Araştırma, yazılım geliştirme ve deneysel değerlendirme olmak üzere iki aşamada, 12 ay boyunca yürütülecektir.

1. Ön çalışma (fizibilite)
Projenin çalışır bir prototipi hâlihazırda geliştirilmiştir. Prototip; Next.js, React, TypeScript ve Tailwind CSS ile hazırlanmış, mobil uyumlu bir web uygulamasıdır. Prototipte otopark seçimi, harita görünümü, giriş QR kodu ile oturum başlatma, süre takibi, çıkış QR kodu ile ücret hesaplama, kartla ödeme ve yöneticinin saatlik ücreti güncelleyebildiği panel yer almaktadır. Bu işlemler şu an yerel ortamda simüle edilmektedir. Prototipte; oturumun yalnızca giriş QR kodu ile başlaması, ücretin yalnızca çıkış QR kodu ile hesaplanması ve fiyat güncellemesinin çıkış anında uygulanması başarıyla gerçeklenmiştir. Bu ön çalışma, önerilen modelin teknik olarak uygulanabilir olduğunu göstermektedir.

2. Yazılım geliştirme yöntemi
Geliştirme sürecinde çevik (Agile) yaklaşım benimsenecektir (Beck vd., 2001). Çalışmalar iki haftalık döngüler hâlinde ilerleyecektir. Prototip üzerine şu bileşenler eklenecektir:
- Telefon kamerasıyla QR kod okuma
- Sunucu tarafında QR doğrulaması
- İlişkisel veritabanı ve API katmanı
- Ödeme altyapısının test ortamıyla entegrasyonu
- Doluluk ve gelir takibi sunan yönetim paneli
QR kodlar ISO/IEC 18004 standardına uygun olarak üretilecektir. QR içeriğinde otopark kimliği, kapı türü (giriş/çıkış) ve zaman damgası yer alacaktır. Ücret, "⌈süre (dakika) / 60⌉ × saatlik ücret" formülüyle, en az bir saatlik ücret esas alınarak hesaplanacaktır. Ücret hesabında çıkış anındaki güncel saatlik ücret kullanılacaktır. Ücret modülü; 0, 59, 60, 61 ve 120 dakika gibi sınır durumlarını içeren birim testleriyle doğrulanacaktır.

3. Araştırma tasarımı
Değerlendirme, denek içi (within-subjects) deneysel tasarımla yapılacaktır. Kampüs otoparkında en az 30 gönüllü katılımcı yer alacaktır. Her katılımcı giriş, çıkış ve ödeme işlemlerini iki yöntemle de gerçekleştirecektir:
(a) Geleneksel biletli sistem (kâğıt bilet ve görevliye ödeme)
(b) ParkEt sistemi
Öğrenme etkisini dengelemek için yöntemlerin sırası karşı dengeleme (counterbalancing) ile değiştirilecektir. Katılımcıların yarısı önce geleneksel sistemi, diğer yarısı önce ParkEt'i kullanacaktır. Katılımcılardan bilgilendirilmiş onam alınacak, gerekli görülmesi hâlinde etik kurul onayı alınacaktır. Kişisel veriler 6698 sayılı KVKK'ya uygun olarak anonimleştirilecektir.

Bağımsız değişken: Kullanılan otopark sistemi (geleneksel biletli sistem / ParkEt).
Bağımlı değişkenler:
- İşlem süresi: Giriş, çıkış ve ödeme işlemlerinin toplam süresi (saniye); sistem kayıtları ve kronometreyle ölçülecektir.
- Hata oranı: Hatalı ücret hesaplaması veya başarısız işlem sayısının toplam işlem sayısına oranı.
- Kullanılabilirlik: Sistem Kullanılabilirlik Ölçeği (SUS) puanı (0–100).
Kontrol değişkenleri: Yaş, akıllı telefon kullanım deneyimi ve otopark kullanma sıklığı; demografik formla toplanacaktır.

4. Yöntemin amaç ve hedeflere elverişliliği
- Sensör ve kamera tabanlı akıllı otopark çözümleri yüksek kurulum ve bakım maliyeti gerektirmektedir (Lin, Rivano ve Le Mouël, 2017; Al-Turjman ve Malekloo, 2019). Bunun yerine standart QR kodların (ISO/IEC 18004) ve kullanıcının kendi telefonunun kullanılması, düşük maliyetli ve donanım bağımsız bir sistem geliştirme amacına doğrudan hizmet etmektedir.
- Çevik yaklaşım, gereksinimlerin kısa döngülerde test edilip güncellenmesini sağladığı için prototipten çalışır sisteme geçiş hedefine (Hedef 1–5) uygundur (Beck vd., 2001).
- Denek içi tasarımda her katılımcı iki sistemi de kullandığından bireysel farklılıklar kontrol altına alınmakta ve sınırlı örneklemle güvenilir karşılaştırma yapılabilmektedir. Bu nedenle tasarım, kullanılabilirlik çalışmalarında yaygın olarak tercih edilmektedir (Sauro ve Lewis, 2016). Böylece işlem süresi ve hata oranına ilişkin H1 ve H3 hipotezleri sınanabilecektir.
- SUS, kısa, geçerliliği ve güvenirliği gösterilmiş bir ölçektir (Brooke, 1996). 68 puanlık kabul edilen ortalama eşik (Bangor, Kortum ve Miller, 2008), H2 hipotezinin nesnel olarak test edilmesine olanak tanımaktadır.

5. İstatistiksel yöntemler
Veriler betimsel istatistiklerle (ortalama, standart sapma, medyan) özetlenecektir. Normallik Shapiro-Wilk testiyle sınanacaktır. Hipotezler şöyle test edilecektir:
- H1 (işlem süresi): Veri normal dağılıyorsa eşleştirilmiş örneklem t-testi, dağılmıyorsa Wilcoxon işaretli sıralar testi.
- H2 (SUS puanı): 68 eşik değerine karşı tek örneklem t-testi.
- H3 (hata oranı): Eşleştirilmiş kategorik veri olduğu için McNemar testi.
Anlamlılık düzeyi α = 0,05 alınacak, etki büyüklükleri (Cohen d / r) raporlanacaktır. Analizlerde JASP veya R yazılımları kullanılacaktır. Açık uçlu yanıtlar içerik analiziyle temalara ayrılacaktır.

6. Yöntemlerin çalışma takvimi ile ilişkisi
- 1.–2. ay: Literatür taraması ve gereksinim analizi. Sorumlu: Proje yürütücüsü, danışman. Başarı ölçütü: Gereksinim dokümanının hazırlanması. Katkı: %10.
- 2.–3. ay: Sistem mimarisi ve veritabanı tasarımı. Sorumlu: Proje yürütücüsü. Başarı ölçütü: Mimari ve veri modelinin tamamlanması. Katkı: %10.
- 3.–7. ay: Çevik döngülerle yazılım geliştirme (QR okuma, sunucu, ödeme, yönetim paneli). Sorumlu: Proje yürütücüsü. Başarı ölçütü: Tüm modüllerin çalışır olması. Katkı: %35.
- 7.–8. ay: Birim, entegrasyon ve yük testleri. Sorumlu: Proje yürütücüsü. Başarı ölçütü: Ücret hesaplamada %100 doğruluk, QR okumada en az %95 başarı. Katkı: %10.
- 9.–10. ay: Denek içi deneysel tasarımla pilot uygulama ve veri toplama. Sorumlu: Proje yürütücüsü, danışman. Başarı ölçütü: En az 30 katılımcıdan veri toplanması. Katkı: %20.
- 11.–12. ay: İstatistiksel analiz, raporlama ve yaygınlaştırma. Sorumlu: Proje yürütücüsü, danışman. Başarı ölçütü: Sonuç raporu ve en az bir bildiri başvurusu. Katkı: %15.

7. Risk yönetimi (B planları)
B planları araştırmanın temel hedeflerinden sapmaya yol açmayacak şekilde belirlenmiştir.
- Risk 1: Pilot uygulama için otopark izni alınamaması.
  B Planı: Testin kampüs içinde kontrollü bir alanda, giriş-çıkış noktaları canlandırılarak yapılması. Araştırma tasarımı ve değişkenler değişmez.
- Risk 2: Ödeme entegrasyonunda gecikme.
  B Planı: Prototipteki simüle ödeme modülünün kullanılması. Ölçümler aynı şekilde sürdürülür.
- Risk 3: Düşük ışıkta veya eski telefonlarda QR okunamaması.
  B Planı: QR kodun altına elle girilebilecek kısa bir kod eklenmesi. Bu işlemler analizde ayrıca raporlanır.
- Risk 4: Yeterli katılımcıya ulaşılamaması.
  B Planı: Pilot sürenin uzatılması, kampüs duyurularının artırılması. Örneklem küçük kalırsa parametrik olmayan testlerin kullanılması.
- Risk 5: QR kodların kopyalanması.
  B Planı: Zaman damgalı QR içeriği, sunucu tarafı doğrulama ve tek kullanımlık oturum kimlikleri.

8. Araştırma olanakları
- Kişisel dizüstü bilgisayar: Yazılım geliştirme, test ve veri analizi.
- Android ve iOS akıllı telefonlar: QR okuma ve mobil arayüz testleri.
- Üniversite bilgisayar laboratuvarı ve internet altyapısı: Geliştirme ve test.
- Üniversite kampüs otoparkı: Pilot uygulama ve kullanıcı deneyleri.
- Açık kaynak yazılımlar (Node.js, Next.js, React, TypeScript, Git, JASP/R): Geliştirme, sürüm kontrolü ve istatistiksel analiz.
- Bulut sunucu hizmeti: Sistemin gerçek ortamda çok kullanıcılı çalıştırılması.
```

---

## 3.1. Çalışma Takvimi (Ekle ile satır satır)

| Proje Süresi (Ay) | Faaliyetler | Kim(ler) Tarafından | Başarı Ölçütü ve Araştırmanın Başarısına Katkısı |
|---|---|---|---|
| 1-2 | Literatür taraması ve gereksinim analizi | Proje yürütücüsü öğrenci ve danışman | Akıllı otopark literatürünün incelenmesi, kullanıcı ve işletmeci gereksinimlerinin belirlenerek gereksinim dokümanının hazırlanması. Katkı: %10 |
| 2-3 | Sistem mimarisi ve veritabanı tasarımı | Proje yürütücüsü öğrenci | Sistem mimarisi, veri modeli ve QR doğrulama yapısının tasarlanarak dokümante edilmesi. Katkı: %10 |
| 3-7 | Yazılım geliştirme (QR kod okuma, sunucu ve veritabanı, ödeme entegrasyonu, yönetim paneli) | Proje yürütücüsü öğrenci | Otopark seçimi, giriş, süre takibi, ücret hesaplama, ödeme ve çıkış adımlarının tamamının sunucu üzerinde çalışır olması. Katkı: %35 |
| 7-8 | Birim, entegrasyon ve yük testleri; hataların giderilmesi | Proje yürütücüsü öğrenci | Ücret hesaplama testlerinde %100 doğruluk ve QR okuma başarı oranının en az %95 olması. Katkı: %10 |
| 9-10 | Pilot uygulama ve veri toplama | Proje yürütücüsü öğrenci ve danışman | En az 30 gönüllü katılımcıdan işlem süresi, hata oranı ve SUS verilerinin toplanması. Katkı: %20 |
| 11-12 | Veri analizi, raporlama ve yaygınlaştırma | Proje yürütücüsü öğrenci ve danışman | Hipotezlerin istatistiksel olarak test edilmesi, sonuç raporunun tamamlanması ve en az bir bildiri başvurusu yapılması. Katkı: %15 |

Toplam katkı: %100

---

## 3.2. Risk Yönetimi (Ekle ile satır satır)

| En Önemli Riskler | Alınacak Tedbirler (B Planı) |
|---|---|
| Pilot uygulama için otopark işletmesinden izin alınamaması. | Testin üniversite kampüs otoparkında ya da kampüs içinde giriş-çıkış noktalarının canlandırıldığı kontrollü bir alanda yapılması. Araştırma tasarımı ve ölçülen değişkenler değişmez. |
| Ödeme altyapısı entegrasyonunda gecikme. | Prototipteki simüle ödeme modülünün kullanılmaya devam edilmesi. İşlem süresi ve kullanılabilirlik ölçümleri bu modülle sürdürülür, yöntemde değişiklik olmaz. |
| Düşük ışıkta veya eski telefonlarda QR kodun okunamaması. | QR kodun altına kısa bir kod yazılması ve bu kodun uygulamaya elle girilebilmesi. Elle giriş yapılan işlemler analizde ayrıca raporlanır. |
| Yeterli sayıda gönüllü katılımcıya ulaşılamaması. | Pilot uygulama süresinin uzatılması ve kampüs duyurularıyla katılımcı sayısının artırılması. Örneklem küçük kalırsa parametrik olmayan testler (Wilcoxon) kullanılır. |
| QR kodların kopyalanması veya kötüye kullanılması. | Zaman damgalı QR içeriği, sunucu tarafında doğrulama ve her oturum için tek kullanımlık kimlik kullanılması. |

---

## 3.3. Araştırma Olanakları (Ekle ile satır satır)

| Kuruluşta Bulunan Altyapı/Ekipman Türü - Modeli | Projede Kullanım Amacı |
|---|---|
| Kişisel dizüstü bilgisayar | Yazılım geliştirme, test ve veri analizi |
| Android ve iOS işletim sistemli akıllı telefonlar | QR kod okuma ve mobil arayüz testleri |
| Üniversite bilgisayar laboratuvarı ve internet altyapısı | Yazılım geliştirme, test ve sunucu erişimi |
| Üniversite kampüs otoparkı | Pilot uygulama ve kullanıcı deneyleri |
| Açık kaynak yazılımlar (Node.js, Next.js, React, TypeScript, Git, JASP/R) | Sistem geliştirme, sürüm kontrolü ve istatistiksel analiz |

---

## 4. Çıktı, Etki ve Kazanımlar

**Bilimsel/Akademik Çıktılar**
```
Proje sonuçlarının ulusal bir kongre veya sempozyumda bildiri olarak sunulması ve bildiri metninin yayımlanması; çalışmanın genişletilerek ulusal hakemli bir dergiye makale olarak gönderilmesi; ayrıntılı proje sonuç raporu ve sistemin kaynak kodunun açık kaynak olarak paylaşılması.
```

**Ekonomik/Ticari/Sosyal Çıktılar**
```
Pilot uygulamada test edilmiş, QR kod tabanlı ve rezervasyonsuz çalışan bir akıllı otopark yönetim sistemi prototipi (web uygulaması ve yönetim paneli). Sensör ve kamera gerektirmediği için otopark işletmelerinde kurulum ve personel maliyetini azaltması, dinamik fiyatlandırma ile işletme gelirini artırması, park arama süresini kısaltarak trafik, yakıt tüketimi ve karbon salımını azaltması, temassız ve şeffaf ücretlendirme ile kullanıcı memnuniyetini artırması beklenmektedir.
```

**Yeni Proje(ler) Oluşturmaya Yönelik Çıktılar**
```
Proje sonuçlarına dayanarak sistemin ticarileştirilmesi amacıyla TÜBİTAK 1812 BiGG Bireysel Genç Girişim Programı'na başvuru yapılması; plaka tanıma ve doluluk tahmini gibi yapay zekâ destekli modüllerin eklenmesiyle yeni bir araştırma veya bitirme projesi önerisi hazırlanması; belediyelerle akıllı şehir uygulamalarına yönelik iş birliği projeleri geliştirilmesi.
```

---

## Kaynaklar

```
Al-Turjman, F., & Malekloo, A. (2019). Smart parking in IoT-enabled cities: A survey. Sustainable Cities and Society, 49, 101608.

Bangor, A., Kortum, P. T., & Miller, J. T. (2008). An empirical evaluation of the System Usability Scale. International Journal of Human-Computer Interaction, 24(6), 574–594.

Beck, K., Beedle, M., van Bennekum, A., Cockburn, A., Cunningham, W., Fowler, M., ... Thomas, D. (2001). Manifesto for Agile Software Development. https://agilemanifesto.org

Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester & I. L. McClelland (Eds.), Usability Evaluation in Industry (pp. 189–194). London: Taylor & Francis.

ISO/IEC 18004:2015. Information technology — Automatic identification and data capture techniques — QR Code bar code symbology specification. International Organization for Standardization.

Lin, T., Rivano, H., & Le Mouël, F. (2017). A survey of smart parking solutions. IEEE Transactions on Intelligent Transportation Systems, 18(12), 3229–3253.

Sauro, J., & Lewis, J. R. (2016). Quantifying the User Experience: Practical Statistics for User Research (2nd ed.). Cambridge, MA: Morgan Kaufmann.

Shoup, D. C. (2006). Cruising for parking. Transport Policy, 13(6), 479–486.

6698 Sayılı Kişisel Verilerin Korunması Kanunu. (2016). Resmî Gazete, 29677.
```
