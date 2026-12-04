import { useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import MyPlaces from './pages/MyPlaces';
import './App.css';

const STORAGE_KEY = 'places';

const STORAGE_ERROR_MESSAGE =
  'Değişiklikler tarayıcıya kaydedilemedi. Sayfa yenilendiğinde son değişiklikler kaybolabilir. Tarayıcının depolama ayarlarını kontrol edin.';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [storageError, setStorageError] = useState('');

  const [places, setPlaces] = useState(() => {
    try {
      const savedPlaces = localStorage.getItem(STORAGE_KEY);
      const parsedPlaces = savedPlaces
        ? JSON.parse(savedPlaces)
        : [];

      return Array.isArray(parsedPlaces) ? parsedPlaces : [];
    } catch {
      return [];
    }
  });

  function savePlaces(nextPlaces) {
    setPlaces(nextPlaces);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPlaces));
      setStorageError('');
    } catch {
      setStorageError(STORAGE_ERROR_MESSAGE);
    }
  }

  function navigate(page) {
    setActivePage(page);
    window.scrollTo(0, 0);
  }

  function addPlace(newPlace) {
    savePlaces([...places, newPlace]);
  }

  function updatePlace(updatedPlace) {
    savePlaces(
      places.map((place) =>
        place.id === updatedPlace.id ? updatedPlace : place
      )
    );
  }

  function deletePlace(id) {
    savePlaces(
      places.filter((place) => place.id !== id)
    );
  }

  return (
    <>
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
      />

      {storageError && (
        <div className="storage-alert" role="alert">
          <p>{storageError}</p>

          <button
            type="button"
            onClick={() => setStorageError('')}
          >
            Kapat
          </button>
        </div>
      )}

      {activePage === 'home' && (
        <Home
          places={places}
          onNavigate={navigate}
        />
      )}

      {activePage === 'explore' && (
        <Explore
          places={places}
          onAdd={addPlace}
        />
      )}

      {activePage === 'my-places' && (
        <MyPlaces
          places={places}
          onAdd={addPlace}
          onUpdate={updatePlace}
          onDelete={deletePlace}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
