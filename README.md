# Gezilecek Yerlerim

Türkiye'nin doğal, tarihi ve kültürel güzelliklerini keşfetmek ve kişisel bir gezi listesi oluşturmak için geliştirilmiş bir web uygulamasıdır. Gezilmek istenen yerler kaydedilebilir, seyahat notları düzenlenebilir ve ziyaret durumu takip edilebilir.

**Canlı site:** [gezilecek-yerlerim.netlify.app](https://gezilecek-yerlerim.netlify.app)  
**GitHub deposu:** [Omerbugraa1/gezilecek-yerlerim](https://github.com/Omerbugraa1/gezilecek-yerlerim)

## Özellikler

- Ana Sayfa, Keşfet ve Gezi Listem ekranları.
- 7 coğrafi bölgeden 32 destinasyon ve her destinasyon için 4 fotoğraflı galeri; toplam 128 fotoğraf.
- Galerilerde ileri/geri geçiş, fotoğraf seçme noktaları ve sayaç.
- Türkçe büyük/küçük harf desteğiyle yer, şehir ve ilçe arama.
- Coğrafi bölge ve kategori filtreleri, birleşik filtreleme, sonuç sayısı ve filtreleri temizleme.
- Google Maps üzerinde yer arama bağlantıları.
- Keşfet ekranından gezi listesine ekleme ve eklenen destinasyon için tekrar ekleme düğmesinin devre dışı bırakılması.
- Zorunlu alan doğrulamasıyla manuel yer ekleme, kayıt düzenleme, düzenlemeyi iptal etme ve onaylı silme.
- Gezilecek/Gezildi durumları, durum filtreleri ve güncellenen gezi istatistikleri.
- LocalStorage ile kayıtların sayfa yenilendiğinde korunması.
- Masaüstü, tablet ve mobil ekranlara uyumlu tasarım; galeri görsellerinde lazy loading.

## Kullanılan teknolojiler

- React ve JavaScript: bileşenler, ekran geçişleri ve uygulama durumu.
- Vite: geliştirme sunucusu ve production build.
- Pure CSS: stiller ve responsive yerleşim.
- LocalStorage: tarayıcıda veri saklama.
- ESLint: kod denetimi.

Uygulama bir backend servisi veya harici veritabanı kullanmaz.

## Klasör yapısı

```text
Gezilecek-Yerlerim/
├── public/
│   ├── images/                 # Destinasyon alt klasörlerinde 128 fotoğraf
│   ├── gorsel-kaynaklari.txt    # Kaynak, fotoğrafçı ve lisans bilgileri
│   └── favicon.svg
├── src/
│   ├── components/             # Menü, footer, form, galeri ve destinasyon listesi
│   ├── data/
│   │   └── recommendedPlaces.js
│   ├── pages/                  # Home, Explore ve MyPlaces
│   ├── App.jsx                 # Uygulama durumu ve ekran geçişleri
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── eslint.config.js
├── vite.config.js
├── package.json
├── package-lock.json
└── README.md
```

`node_modules/` bağımlılık kurulumu sırasında, `dist/` ise production build sırasında oluşturulur.

## Kurulum ve çalıştırma

Node.js ve npm gereklidir. Projede kurulu Vite sürümünün Node.js koşulu `^20.19.0 || >=22.12.0` şeklindedir.

Terminalde proje klasörüne geçin:

```sh
cd Gezilecek-Yerlerim
```

Kilit dosyasındaki bağımlılıkları yükleyin ve geliştirme sunucusunu başlatın:

```sh
npm ci
npm run dev
```

Tarayıcıda terminalin gösterdiği yerel adresi açın. Sunucuyu durdurmak için `Ctrl+C` kullanın.

### Kod denetimi

```sh
npm run lint
```

### Production build ve yerel önizleme

```sh
npm run build
npm run preview
```

Build çıktısı `dist/` klasörüne yazılır. Önizleme için terminalin gösterdiği adresi açın. `npm run preview`, oluşturulan çıktıyı yerelde incelemek içindir; bu komut bir yayın işlemi gerçekleştirmez.

## LocalStorage kullanımı

Gezi kayıtları tarayıcının LocalStorage alanında `places` anahtarı altında JSON dizisi olarak saklanır. Her kayıt; kimlik, yer adı, şehir, ülke, açıklama ve ziyaret durumunu içerir. Durum değerleri `pending` (Gezilecek) ve `visited` (Gezildi) şeklindedir.

Kayıtlar uygulama açılırken okunur; ekleme, düzenleme ve silme işlemlerinden sonra güncellenir. Sayfa yenilemek kayıtları silmez. Veriler kullanılan tarayıcıya, profile ve site adresine (protokol, alan adı ve port) bağlıdır; başka cihazlarla eşitlenmez. Tarayıcının site verileri temizlenirse kayıtlar da silinir. Gizli oturumdaki veriler oturum kapatıldığında kaybolabilir.

## Görsel kaynakları

Destinasyon fotoğrafları `public/images/<destinasyon>/` altında bulunur. Her destinasyonda `<destinasyon>-1.jpg` ile `<destinasyon>-4.jpg` arasında dört fotoğraf kullanılır. Görsel yolları `src/data/recommendedPlaces.js` içinde tanımlanır.

128 fotoğrafın özgün Wikimedia Commons kaynak bağlantıları, fotoğrafçıları, lisansları ve uygulanan görsel işlemler [Görsel Kaynakları](public/gorsel-kaynaklari.txt) dosyasında belirtilmiştir. Bu dosyaya uygulamanın footer alanından da ulaşılabilir. Görseller yeniden kullanılırken ilgili fotoğrafın lisans koşulları ve atıf bilgileri korunmalıdır.


## Ekran görüntüleri

Görüntüler gerçek Chromium tarayıcısında Playwright ile, masaüstünde 1440 × 1000 ve mobilde 390 × 844 piksel görünüm alanı kullanılarak alınmıştır. Sayfaların önemli bölümlerini birlikte göstermek için tam sayfa kaydedilmiştir; PNG yükseklikleri görünüm alanından uzundur. Gezi Listem ekranındaki üç örnek kayıt izole bir test oturumuna aittir.

### Ana Sayfa — masaüstü

![Ana Sayfa masaüstü görünümü](docs/screenshots/01-anasayfa.png)

### Keşfet — masaüstü

![Keşfet masaüstü görünümü](docs/screenshots/02-kesfet.png)

### Gezi Listem — masaüstü

![Örnek kayıtlarla Gezi Listem](docs/screenshots/03-gezi-listem.png)

### Ana Sayfa — mobil

![Ana Sayfa mobil görünümü](docs/screenshots/04-mobil-anasayfa.png)

### Keşfet — mobil

![Keşfet mobil görünümü](docs/screenshots/05-mobil-kesfet.png)
