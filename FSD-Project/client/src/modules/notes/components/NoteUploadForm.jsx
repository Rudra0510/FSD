import { useState } from 'react';
import { Button } from '../../../components/Button';
import { Alert } from '../../../components/Alert';
import { SEMESTER_OPTIONS } from '../../../utils/constants';

export function NoteUploadForm({ onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    title: '',
    subject: '',
    semester: '',
    description: '',
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }
    if (form.subject.trim().length < 2) {
      setError('Please enter the subject name.');
      return;
    }
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError('File size must be under 15 MB.');
      return;
    }

    const formData = new FormData();
    formData.append('title', form.title.trim());
    formData.append('subject', form.subject.trim());
    formData.append('semester', form.semester);
    formData.append('description', form.description.trim());
    formData.append('file', file);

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

      <div className="form-group">
        <label className="form-label" htmlFor="note-title">
          Note Title <span className="required">*</span>
        </label>
        <input
          id="note-title"
          className="form-input"
          placeholder="e.g. DBMS Unit 3 Normalization Notes"
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          maxLength={140}
          required
        />
      </div>

      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="note-subject">
            Subject <span className="required">*</span>
          </label>
          <input
            id="note-subject"
            className="form-input"
            placeholder="e.g. Database Management Systems"
            value={form.subject}
            onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
            maxLength={80}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="note-semester">
            Semester (Optional)
          </label>
          <select
            id="note-semester"
            className="form-select"
            value={form.semester}
            onChange={(e) => setForm((p) => ({ ...p, semester: e.target.value }))}
          >
            <option value="">Select semester</option>
            {SEMESTER_OPTIONS.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="note-desc">
          Description (Optional)
        </label>
        <textarea
          id="note-desc"
          className="form-textarea"
          rows={3}
          placeholder="Briefly mention what topics or exam units are covered."
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          maxLength={1000}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="note-file">
          Study Material File <span className="required">*</span>
        </label>
        <input
          id="note-file"
          type="file"
          className="form-input"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          required
        />
        <span className="form-hint">Supported: PDF, DOC, DOCX, PPT, PPTX, TXT (max 15 MB).</span>
      </div>

      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Uploading...' : 'Upload Notes'}
        </Button>
      </div>
    </form>
  );
}
