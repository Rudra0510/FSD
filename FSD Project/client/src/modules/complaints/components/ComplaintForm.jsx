import { useState } from 'react';
import { Button } from '../../../components/Button';
import { Alert } from '../../../components/Alert';
import { COMPLAINT_CATEGORIES } from '../../../utils/constants';

export function ComplaintForm({ onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    title: '',
    category: 'Wi-Fi',
    location: '',
    description: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }
    if (form.description.trim().length < 10) {
      setError('Please describe the issue in at least 10 characters.');
      return;
    }

    setError('');
    try {
      await onSubmit({
        title: form.title.trim(),
        category: form.category,
        location: form.location.trim(),
        description: form.description.trim(),
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit} noValidate>
      {error && <Alert variant="error" message={error} onClose={() => setError('')} />}

      <div className="form-group">
        <label className="form-label" htmlFor="complaint-title">
          Title <span className="required">*</span>
        </label>
        <input
          id="complaint-title"
          className="form-input"
          placeholder="e.g. Wi-Fi not working in Reading Room 2"
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          maxLength={120}
          required
        />
      </div>

      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="complaint-category">
            Category <span className="required">*</span>
          </label>
          <select
            id="complaint-category"
            className="form-select"
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
          >
            {COMPLAINT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="complaint-location">
            Location (Optional)
          </label>
          <input
            id="complaint-location"
            className="form-input"
            placeholder="e.g. Block B, Room 204"
            value={form.location}
            onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
            maxLength={120}
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="complaint-desc">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="complaint-desc"
          className="form-textarea"
          rows={4}
          placeholder="Provide clear details about the issue so the campus team can resolve it faster."
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          maxLength={2000}
          required
        />
      </div>

      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Complaint'}
        </Button>
      </div>
    </form>
  );
}
