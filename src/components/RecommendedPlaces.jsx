import { useState } from 'react';
import recommendedPlaces from '../data/recommendedPlaces';
import ImageGallery from './ImageGallery';

function RecommendedPlaces({ places, onAdd }) {
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const regions = [...new Set(
    recommendedPlaces.map((place) => place.region)
  )].sort((a, b) => a.localeCompare(b, 'tr'));

  const categories = [...new Set(
    recommendedPlaces.map((place) => place.category)
  )].sort((a, b) => a.localeCompare(b, 'tr'));

  const searchText = search.trim().toLocaleLowerCase('tr-TR');

  const filteredPlaces = recommendedPlaces.filter((place) => {
    const matchesSearch = [
      place.name,
      place.city,
      place.district
    ].some((value) =>
      (value || '').toLocaleLowerCase('tr-TR').includes(searchText)
    );

    const matchesRegion =
      selectedRegion === 'all' ||
      place.region === selectedRegion;

    const matchesCategory =
      selectedCategory === 'all' ||
      place.category === selectedCategory;

    return matchesSearch && matchesRegion && matchesCategory;
  });

  function clearFilters() {
    setSearch('');
    setSelectedRegion('all');
    setSelectedCategory('all');
  }

  return (
    <section className="recommended-section">
      <h2>Gezilmesi Tavsiye Edilen Yerler</h2>

      <p className="section-description">
        Türkiye'nin keşfedilmeye değer doğal ve tarihi güzellikleri.
      </p>

      <div className="explore-filters">

        <div className="filter-field">
          <label htmlFor="place-search">Yer veya şehir ara</label>

          <input
            id="place-search"
            type="search"
            placeholder="Örn. Kapadokya, İstanbul..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="region-filter">Coğrafi Bölge</label>

          <select
            id="region-filter"
            value={selectedRegion}
            onChange={(event) =>
              setSelectedRegion(event.target.value)
            }
          >
            <option value="all">Tüm Bölgeler</option>

            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="category-filter">Kategori</label>

          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            <option value="all">Tüm Kategoriler</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className="filter-results">
        <p aria-live="polite">
          <strong>{filteredPlaces.length}</strong> destinasyon bulundu
        </p>

        <button
          type="button"
          className="clear-filters-button"
          onClick={clearFilters}
        >
          Filtreleri Temizle
        </button>
      </div>

      {filteredPlaces.length === 0 ? (
        <div className="empty-state">
          <span>🔍</span>
          <h3>Aramana uygun yer bulunamadı</h3>
          <p>
            Farklı bir kelime aramayı veya filtreleri
            temizlemeyi deneyebilirsin.
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={clearFilters}
          >
            Tüm Yerleri Göster
          </button>
        </div>
      ) : (
        <div className="recommended-grid">

          {filteredPlaces.map((place) => {
            const isAdded = places.some(
              (item) =>
                item.name.trim().toLocaleLowerCase('tr-TR') ===
                  place.name.toLocaleLowerCase('tr-TR') &&
                item.city.trim().toLocaleLowerCase('tr-TR') ===
                  place.city.toLocaleLowerCase('tr-TR')
            );

            return (
              <article
                className="recommended-card"
                key={place.id}
              >
                <ImageGallery
                  images={place.images}
                  name={place.name}
                />

                <div className="recommended-card-content">

                  <span className="category-label">
                    {place.category}
                  </span>

                  <h3>{place.name}</h3>

                  <p className="place-location">
                    📍 {place.district}, {place.city}, {place.country}
                  </p>

                  <p className="place-description">
                    {place.description}
                  </p>

                  <a
                    className="map-button"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📍 Haritada Gör
                  </a>

                  <button
                    type="button"
                    disabled={isAdded}
                    onClick={() =>
                      onAdd({
                        id: crypto.randomUUID(),
                        name: place.name,
                        city: place.city,
                        country: place.country,
                        description: place.description,
                        status: 'pending'
                      })
                    }
                  >
                    {isAdded
                      ? '✓ Listeme Eklendi'
                      : '+ Listeme Ekle'}
                  </button>

                </div>
              </article>
            );
          })}

        </div>
      )}
    </section>
  );
}

export default RecommendedPlaces;