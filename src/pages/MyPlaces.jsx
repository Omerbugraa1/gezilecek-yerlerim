import { useState } from 'react';
import PlaceForm from '../components/PlaceForm';
import ImageGallery from '../components/ImageGallery';
import recommendedPlaces from '../data/recommendedPlaces';

function normalize(value) {
  return (value || '').trim().toLocaleLowerCase('tr-TR');
}

function MyPlaces({ places, onAdd, onUpdate, onDelete }) {
  const [editingPlace, setEditingPlace] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const visitedCount = places.filter(
    (place) => place.status === 'visited'
  ).length;

  const pendingCount = places.filter(
    (place) => place.status === 'pending'
  ).length;

  const filteredPlaces = places.filter(
    (place) =>
      statusFilter === 'all' || place.status === statusFilter
  );

  function handleUpdate(updatedPlace) {
    onUpdate(updatedPlace);
    setEditingPlace(null);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Bu yeri silmek istediğinizden emin misiniz?'
    );

    if (!confirmed) return;

    onDelete(id);

    if (editingPlace?.id === id) {
      setEditingPlace(null);
    }
  }

  function findDestination(place) {
    return recommendedPlaces.find(
      (destination) =>
        normalize(destination.name) === normalize(place.name) &&
        normalize(destination.city) === normalize(place.city) &&
        normalize(destination.country) === normalize(place.country)
    );
  }

  return (
    <main className="container my-places-page">

      <section className="explore-header">
        <span className="hero-label">
          KİŞİSEL SEYAHAT PLANIM
        </span>

        <h1>Gezi Listem</h1>

        <p>
          Keşfetmek istediğin yerleri kaydet, seyahat
          notlarını düzenle ve ziyaret durumlarını takip et.
        </p>
      </section>

      <section className="my-places-statistics">
        <div className="stat-card">
          <span>🗺️</span>
          <strong>{places.length}</strong>
          <p>Toplam Yer</p>
        </div>

        <div className="stat-card">
          <span>📍</span>
          <strong>{pendingCount}</strong>
          <p>Gezilecek</p>
        </div>

        <div className="stat-card">
          <span>✅</span>
          <strong>{visitedCount}</strong>
          <p>Gezildi</p>
        </div>
      </section>

      <div className="page-content">

        <PlaceForm
          key={editingPlace ? editingPlace.id : 'new'}
          onAdd={onAdd}
          onUpdate={handleUpdate}
          editingPlace={editingPlace}
          onCancel={() => setEditingPlace(null)}
        />

        <section className="places-section">
          <h2>Kaydedilen Yerler ({places.length})</h2>

          <div className="status-filters">
            <button
              type="button"
              className={`filter-button ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              Tümü
            </button>

            <button
              type="button"
              className={`filter-button ${statusFilter === 'pending' ? 'active' : ''}`}
              onClick={() => setStatusFilter('pending')}
            >
              Gezilecek
            </button>

            <button
              type="button"
              className={`filter-button ${statusFilter === 'visited' ? 'active' : ''}`}
              onClick={() => setStatusFilter('visited')}
            >
              Gezildi
            </button>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="empty-state">
              <span>🧳</span>
              <h3>Gösterilecek yer bulunamadı</h3>
              <p>
                Yeni yerler ekleyebilir veya farklı bir
                ziyaret durumu seçebilirsin.
              </p>
            </div>
          ) : (
            <div className="place-list">
              {filteredPlaces.map((place) => {
                const destination = findDestination(place);

                const mapQuery =
                  destination?.mapQuery ||
                  `${place.name}, ${place.city}, ${place.country}`;

                return (
                  <article
                    className="place-card saved-place-card"
                    key={place.id}
                  >

                    {destination?.images?.length > 0 && (
                      <div className="saved-place-gallery">
                        <ImageGallery
                          images={destination.images}
                          name={place.name}
                        />
                      </div>
                    )}

                    <div className="saved-place-content">

                      {destination?.category && (
                        <span className="category-label">
                          {destination.category}
                        </span>
                      )}

                      <h3>{place.name}</h3>

                      <p className="place-location">
                        📍 {destination?.district
                          ? `${destination.district}, `
                          : ''}
                        {place.city}, {place.country}
                      </p>

                      {place.description && (
                        <p>{place.description}</p>
                      )}

                      <span
                        className={`status-badge ${place.status}`}
                      >
                        {place.status === 'visited'
                          ? '✓ Gezildi'
                          : 'Gezilecek'}
                      </span>

                      <div className="card-actions">

                        <a
                          className="map-button"
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          📍 Haritada Gör
                        </a>

                        <button
                          type="button"
                          className="edit-button"
                          onClick={() => setEditingPlace(place)}
                        >
                          Düzenle
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => handleDelete(place.id)}
                        >
                          Sil
                        </button>

                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default MyPlaces;