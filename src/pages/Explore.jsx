import RecommendedPlaces from '../components/RecommendedPlaces';

function Explore({ places, onAdd }) {
  return (
    <main className="container explore-page">
      <section className="explore-header">
        <span className="hero-label">
          YENİ ROTALAR KEŞFET
        </span>

        <h1>Türkiye'nin Güzelliklerini Keşfet</h1>

        <p>
          Tarihi kentlerden doğal güzelliklere, eşsiz
          sahillerden yemyeşil yaylalara kadar Türkiye'nin
          keşfedilmeye değer yerlerini incele ve gezi
          listeni oluştur.
        </p>
      </section>

      <RecommendedPlaces
        places={places}
        onAdd={onAdd}
      />
    </main>
  );
}

export default Explore;