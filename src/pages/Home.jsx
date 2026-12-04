import recommendedPlaces from '../data/recommendedPlaces';

function Home({ places, onNavigate }) {
  const featuredPlaces = recommendedPlaces.slice(0, 4);

  const visitedCount = places.filter(
    (place) => place.status === 'visited'
  ).length;

  const pendingCount = places.filter(
    (place) => place.status === 'pending'
  ).length;

  const regionCount = new Set(
    recommendedPlaces.map((place) => place.region)
  ).size;

  return (
    <main className="container home-page">

      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-label">
            TÜRKİYE'Yİ KEŞFET
          </span>

          <h1>
            Yeni yerler,<br />
            yeni hikâyeler.
          </h1>

          <p>
            Türkiye'nin eşsiz doğal güzelliklerini ve tarihi
            mirasını keşfet. Kendi seyahat listeni oluştur,
            gezdiğin yerleri kaydet ve yeni rotalar planla.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => onNavigate('explore')}
            >
              Keşfetmeye Başla →
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => onNavigate('my-places')}
            >
              Gezi Listem
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/kapadokya/kapadokya-1.jpg"
            alt="Kapadokya peribacaları"
          />
          <span className="hero-image-label">
            📍 Kapadokya, Nevşehir
          </span>
        </div>
      </section>

      <section className="home-statistics">
        <div className="stat-card">
          <span>🗺️</span>
          <strong>{recommendedPlaces.length}</strong>
          <p>Turistik Yer</p>
        </div>

        <div className="stat-card">
          <span>📍</span>
          <strong>{regionCount}</strong>
          <p>Coğrafi Bölge</p>
        </div>

        <div className="stat-card">
          <span>📷</span>
          <strong>
            {recommendedPlaces.reduce(
              (total, place) => total + place.images.length,
              0
            )}
          </strong>
          <p>Fotoğraf</p>
        </div>

        <div className="stat-card">
          <span>🧳</span>
          <strong>{places.length}</strong>
          <p>Kayıtlı Yerim</p>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <h2>Öne Çıkan Destinasyonlar</h2>
            <p>Türkiye'nin keşfedilmeye değer güzellikleri.</p>
          </div>

          <button
            type="button"
            className="text-button"
            onClick={() => onNavigate('explore')}
          >
            Tümünü Keşfet →
          </button>
        </div>

        <div className="featured-grid">
          {featuredPlaces.map((place) => (
            <article className="featured-card" key={place.id}>
              <img
                src={place.images[0]}
                alt={place.name}
                loading="lazy"
              />

              <div className="featured-content">
                <span className="category-label">
                  {place.category}
                </span>

                <h3>{place.name}</h3>

                <p>📍 {place.city}, {place.country}</p>

                <p>{place.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="travel-summary">
        <div>
          <h2>Benim Seyahat Yolculuğum</h2>
          <p>Gezi hedeflerini oluştur ve ilerlemeni takip et.</p>
        </div>

        <div className="travel-summary-stats">
          <div>
            <strong>{places.length}</strong>
            <span>Toplam Yer</span>
          </div>

          <div>
            <strong>{visitedCount}</strong>
            <span>Gezildi</span>
          </div>

          <div>
            <strong>{pendingCount}</strong>
            <span>Gezilecek</span>
          </div>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => onNavigate('my-places')}
        >
          Gezi Listemi Gör →
        </button>
      </section>

    </main>
  );
}

export default Home;