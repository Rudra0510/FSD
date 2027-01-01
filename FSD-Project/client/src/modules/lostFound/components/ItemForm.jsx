import { useState } from 'react';
import { Button } from '../../../components/Button';
import { Alert } from '../../../components/Alert';
import { ITEM_TYPES } from '../../../utils/constants';

export function ItemForm({ onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    type: 'lost',
    itemName: '',
    location: '',
    description: '',
    contactNote: '',
    dateOccurred: new Date().toISOString().slice(0, 10),
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.itemName.trim().length < 2) {
      setError('Please enter the item name.');
      return;
    }
    if (form.location.trim().length < 2) {
      setError('Please enter where the item was lost or found.');
      return;
    }
    if (form.description.trim().length < 5) {
      setError('Please add a brief description.');
      return;
    }
    if (image && image.size > 5 * 1024 * 1024) {
      setError('Image must be under 5 MB.');
      return;
    }

    const formData = new FormData();
    formData.append('type', form.type);
    formData.append('itemName', form.itemName.trim());
    formData.append('location', form.location.trim());
    formData.append('description', form.description.trim());
    formData.append('contactNote', form.contactNote.trim());
    formData.append('dateOccurred', form.dateOccurred);
    if (image) {
      formData.append('image', image);
    }

    setError('');
    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit} noValidate>
      {error && <Alert variant="error" message={error} onClose={() => setError('')} />}

      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="lf-type">
            Report Type <span className="required">*</span>
          </label>
          <select
            id="lf-type"
            className="form-select"
            value={form.type}
            onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
          >
            {ITEM_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="lf-date">
            Date
          </label>
          <input
            id="lf-date"
            type="date"
            className="form-input"
            value={form.dateOccurred}
            onChange={(e) => setForm((p) => ({ ...p, dateOccurred: e.target.value }))}
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="lf-name">
          Item Name <span className="required">*</span>
        </label>
        <input
          id="lf-name"
          className="form-input"
          placeholder="e.g. Black Leather Wallet, Casio Calculator"
          value={form.itemName}
          onChange={(e) => setForm((p) => ({ ...p, itemName: e.target.value }))}
          maxLength={100}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="lf-location">
          Location <span className="required">*</span>
        </label>
        <input
          id="lf-location"
          className="form-input"
          placeholder="e.g. Central Library, Canteen, Block C"
          value={form.location}
          onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
          maxLength={150}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="lf-desc">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="lf-desc"
          className="form-textarea"
          rows={3}
          placeholder="Add identifying marks, color, brand, or other helpful details."
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          maxLength={1500}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="lf-contact">
          Pickup / Contact Note (Optional)
        </label>
        <input
          id="lf-contact"
          className="form-input"
          placeholder="e.g. Drop off at CS Office or call after 4 PM"
          value={form.contactNote}
          onChange={(e) => setForm((p) => ({ ...p, contactNote: e.target.value }))}
          maxLength={250}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="lf-image">
          Photo (Optional)
        </label>
        <input
          id="lf-image"
          type="file"
          className="form-input"
          accept=".jpg,.jpeg,.png,.webp,.gif"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
        />
        <span className="form-hint">Supported: JPG, PNG, WEBP, GIF (max 5 MB).</span>
      </div>

      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Posting...' : 'Post Item'}
        </Button>
      </div>
    </form>
  );
}
