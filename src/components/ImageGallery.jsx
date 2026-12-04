import { useState } from 'react';

function ImageGallery({ images, name }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  function previousImage() {
    setCurrentIndex((previous) =>
      (previous - 1 + images.length) % images.length
    );
  }

  function nextImage() {
    setCurrentIndex((previous) =>
      (previous + 1) % images.length
    );
  }

  return (
    <div className="image-gallery">
      <img
        src={images[currentIndex]}
        alt={`${name} - Fotoğraf ${currentIndex + 1}`}
        loading="lazy"
      />

      <button
        type="button"
        className="gallery-arrow gallery-prev"
        onClick={previousImage}
        aria-label={`${name}: Önceki fotoğraf`}
      >
        ‹
      </button>

      <button
        type="button"
        className="gallery-arrow gallery-next"
        onClick={nextImage}
        aria-label={`${name}: Sonraki fotoğraf`}
      >
        ›
      </button>

      <div className="gallery-counter">
        {currentIndex + 1} / {images.length}
      </div>

      <div className="gallery-dots">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`gallery-dot ${
              currentIndex === index ? 'active' : ''
            }`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`${name}: ${index + 1}. fotoğraf`}
            aria-pressed={currentIndex === index}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageGallery;