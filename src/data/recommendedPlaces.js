const places = [
  ['kapadokya', 'Kapadokya', 'Nevşehir', 'Göreme', 'İç Anadolu', 'Doğa', 'Peribacaları ve eşsiz balon manzaraları.'],
  ['pamukkale', 'Pamukkale', 'Denizli', 'Pamukkale', 'Ege', 'Doğa', 'Beyaz travertenler ve doğal termal sular.'],
  ['efes', 'Efes Antik Kenti', 'İzmir', 'Selçuk', 'Ege', 'Tarih', 'Antik dünyanın etkileyici tarihi mirası.'],
  ['uzungol', 'Uzungöl', 'Trabzon', 'Çaykara', 'Karadeniz', 'Doğa', 'Yeşil dağlar ve huzurlu göl manzarası.'],
  ['oludeniz', 'Ölüdeniz', 'Muğla', 'Fethiye', 'Ege', 'Deniz', 'Turkuaz denizi ve doğal lagünü.'],
  ['nemrut', 'Nemrut Dağı', 'Adıyaman', 'Kahta', 'Güneydoğu Anadolu', 'Tarih', 'Tarihi dev heykeller ve gün doğumu manzarası.'],
  ['gobeklitepe', 'Göbeklitepe', 'Şanlıurfa', 'Haliliye', 'Güneydoğu Anadolu', 'Tarih', 'İnsanlık tarihinin en eski anıtsal yapılarından biri.'],
  ['safranbolu', 'Safranbolu', 'Karabük', 'Safranbolu', 'Karadeniz', 'Kültür', 'Tarihi Osmanlı evleri ve geleneksel sokaklar.'],
  ['ayasofya', 'Ayasofya', 'İstanbul', 'Fatih', 'Marmara', 'Tarih', 'Yüzyıllara tanıklık eden görkemli mimari.'],
  ['galata', 'Galata Kulesi', 'İstanbul', 'Beyoğlu', 'Marmara', 'Tarih', 'İstanbul’un simgelerinden tarihi kule.'],
  ['topkapi', 'Topkapı Sarayı', 'İstanbul', 'Fatih', 'Marmara', 'Tarih', 'Osmanlı İmparatorluğu’nun tarihi yönetim merkezi.'],
  ['uludag', 'Uludağ', 'Bursa', 'Osmangazi', 'Marmara', 'Doğa', 'Kış turizmi ve etkileyici dağ manzaraları.'],
  ['alacati', 'Alaçatı', 'İzmir', 'Çeşme', 'Ege', 'Kültür', 'Taş evler, renkli sokaklar ve rüzgar sörfü.'],
  ['sirince', 'Şirince', 'İzmir', 'Selçuk', 'Ege', 'Kültür', 'Geleneksel mimarisiyle ünlü tarihi köy.'],
  ['bodrum', 'Bodrum Kalesi', 'Muğla', 'Bodrum', 'Ege', 'Tarih', 'Deniz kıyısındaki etkileyici tarihi kale.'],
  ['kusadasi', 'Kuşadası', 'Aydın', 'Kuşadası', 'Ege', 'Deniz', 'Ege kıyılarının sevilen tatil noktalarından biri.'],
  ['duden', 'Düden Şelalesi', 'Antalya', 'Muratpaşa / Kepez', 'Akdeniz', 'Doğa', 'Etkileyici şelaleler ve doğal güzellikler.'],
  ['kas', 'Kaş', 'Antalya', 'Kaş', 'Akdeniz', 'Deniz', 'Berrak koylar ve eşsiz Akdeniz manzaraları.'],
  ['olympos', 'Olympos', 'Antalya', 'Kumluca', 'Akdeniz', 'Tarih', 'Antik kalıntılar ve doğal sahil manzaraları.'],
  ['salda', 'Salda Gölü', 'Burdur', 'Yeşilova', 'Akdeniz', 'Doğa', 'Beyaz kıyıları ve turkuaz renkli sularıyla ünlü göl.'],
  ['sumela', 'Sümela Manastırı', 'Trabzon', 'Maçka', 'Karadeniz', 'Tarih', 'Sarp kayalıklar üzerine kurulmuş tarihi manastır.'],
  ['ayder', 'Ayder Yaylası', 'Rize', 'Çamlıhemşin', 'Karadeniz', 'Doğa', 'Yemyeşil yaylalar ve doğal şelaleler.'],
  ['amasra', 'Amasra', 'Bartın', 'Amasra', 'Karadeniz', 'Deniz', 'Tarihi dokusu ve güzel sahil manzaraları.'],
  ['yedigoller', 'Yedigöller', 'Bolu', 'Merkez', 'Karadeniz', 'Doğa', 'Ormanlar arasında bulunan doğal göller.'],
  ['anitkabir', 'Anıtkabir', 'Ankara', 'Çankaya', 'İç Anadolu', 'Tarih', 'Mustafa Kemal Atatürk’ün anıt mezarı.'],
  ['tuzgolu', 'Tuz Gölü', 'Aksaray', 'Tuz Gölü çevresi', 'İç Anadolu', 'Doğa', 'Beyaz tuz tabakaları ve etkileyici manzaralar.'],
  ['mevlana', 'Mevlâna Müzesi', 'Konya', 'Karatay', 'İç Anadolu', 'Kültür', 'Mevlâna’nın tarihi ve kültürel mirası.'],
  ['hattusa', 'Hattuşa Antik Kenti', 'Çorum', 'Boğazkale', 'Karadeniz', 'Tarih', 'Hitit İmparatorluğu’nun tarihi başkenti.'],
  ['ani', 'Ani Harabeleri', 'Kars', 'Merkez', 'Doğu Anadolu', 'Tarih', 'Orta Çağ’dan günümüze ulaşan tarihi kent.'],
  ['akdamar', 'Akdamar Adası', 'Van', 'Gevaş', 'Doğu Anadolu', 'Tarih', 'Van Gölü üzerindeki tarihi kilisesiyle ünlü ada.'],
  ['balikligol', 'Balıklıgöl', 'Şanlıurfa', 'Eyyübiye', 'Güneydoğu Anadolu', 'Kültür', 'Tarihi ve manevi öneme sahip göl.'],
  ['zeugma', 'Zeugma Mozaik Müzesi', 'Gaziantep', 'Şehitkamil', 'Güneydoğu Anadolu', 'Kültür', 'Antik döneme ait etkileyici mozaik koleksiyonu.']
];

const recommendedPlaces = places.map(
  ([id, name, city, district, region, category, description]) => ({
    id,
    name,
    city,
    district,
    country: 'Türkiye',
    region,
    category,
    description,
    images: [1, 2, 3, 4].map(
      (number) => `/images/${id}/${id}-${number}.jpg`
    ),
    mapQuery: `${name}, ${city}, Türkiye`
  })
);

export default recommendedPlaces;