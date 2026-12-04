import { useState } from 'react';

const initialForm = {
  name: '',
  city: '',
  country: '',
  description: '',
  status: 'pending'
};

const requiredFields = [
  { name: 'name', label: 'Yer adı' },
  { name: 'city', label: 'Şehir' },
  { name: 'country', label: 'Ülke' }
];

function PlaceForm({ onAdd, onUpdate, editingPlace, onCancel }) {
  const [form, setForm] = useState(editingPlace || initialForm);
  const [errors, setErrors] = useState([]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    if (errors.includes(name) && value.trim()) {
      setErrors((previous) =>
        previous.filter((fieldName) => fieldName !== name)
      );
    }
  }

  function getErrorProps(fieldName) {
    const hasError = errors.includes(fieldName);

    return {
      'aria-invalid': hasError,
      'aria-describedby': hasError ? 'place-form-error' : undefined
    };
  }

  function handleSubmit(event) {
    event.preventDefault();

    const missingFields = requiredFields
      .filter((field) => !form[field.name].trim())
      .map((field) => field.name);

    if (missingFields.length > 0) {
      setErrors(missingFields);
      document.getElementById(missingFields[0])?.focus();
      return;
    }

    setErrors([]);

    const place = {
      id: editingPlace ? editingPlace.id : crypto.randomUUID(),
      name: form.name.trim(),
      city: form.city.trim(),
      country: form.country.trim(),
      description: form.description.trim(),
      status: form.status
    };

    if (editingPlace) {
      onUpdate(place);
    } else {
      onAdd(place);
    }

    setForm(initialForm);
  }

  return (
    <form className="place-form" onSubmit={handleSubmit} noValidate>
      <h2>{editingPlace ? 'Yeri Düzenle' : 'Yeni Yer Ekle'}</h2>

      {errors.length > 0 && (
        <p id="place-form-error" className="form-error" role="alert">
          Lütfen zorunlu alanları doldurun:{' '}
          {requiredFields
            .filter((field) => errors.includes(field.name))
            .map((field) => field.label)
            .join(', ')}
          .
        </p>
      )}

      <label htmlFor="name">Yer adı</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Örn. Kapadokya"
        value={form.name}
        onChange={handleChange}
        required
        {...getErrorProps('name')}
      />

      <label htmlFor="city">Şehir</label>
      <input
        id="city"
        name="city"
        type="text"
        placeholder="Örn. Nevşehir"
        value={form.city}
        onChange={handleChange}
        required
        {...getErrorProps('city')}
      />

      <label htmlFor="country">Ülke</label>
      <input
        id="country"
        name="country"
        type="text"
        placeholder="Örn. Türkiye"
        value={form.country}
        onChange={handleChange}
        required
        {...getErrorProps('country')}
      />

      <label htmlFor="description">Açıklama</label>
      <textarea
        id="description"
        name="description"
        placeholder="Bu yerde neler yapmak istiyorsun?"
        rows="3"
        value={form.description}
        onChange={handleChange}
      />

      <label htmlFor="status">Ziyaret durumu</label>
      <select
        id="status"
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="pending">Gezilecek</option>
        <option value="visited">Gezildi</option>
      </select>

      <button type="submit">
        {editingPlace ? 'Değişiklikleri Kaydet' : 'Yer Ekle'}
      </button>

      {editingPlace && (
        <button
          type="button"
          className="cancel-button"
          onClick={onCancel}
        >
          İptal
        </button>
      )}
    </form>
  );
}

export default PlaceForm;