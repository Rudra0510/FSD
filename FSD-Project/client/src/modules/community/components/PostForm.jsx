import { useState } from 'react';
import { Button } from '../../../components/Button';
import { Alert } from '../../../components/Alert';
import { POST_CATEGORIES } from '../../../utils/constants';

export function PostForm({ initialData, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    title: initialData?.title || '',
    category: initialData?.category || 'Question',
    content: initialData?.content || '',
    tags: initialData?.tags ? initialData.tags.join(', ') : '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }
    if (form.content.trim().length < 5) {
      setError('Content must be at least 5 characters.');
      return;
    }

    setError('');
    try {
      await onSubmit({
        title: form.title.trim(),
        category: form.category,
        content: form.content.trim(),
        tags: form.tags,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit} noValidate>
      {error && <Alert variant="error" message={error} onClose={() => setError('')} />}

      <div className="form-group">
        <label className="form-label" htmlFor="post-title">
          Title <span className="required">*</span>
        </label>
        <input
          id="post-title"
          className="form-input"
          placeholder="Ask a question or start a discussion..."
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          maxLength={150}
          required
        />
      </div>

      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="post-category">
            Category
          </label>
          <select
            id="post-category"
            className="form-select"
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
          >
            {POST_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="post-tags">
            Tags (comma separated)
          </label>
          <input
            id="post-tags"
            className="form-input"
            placeholder="e.g. dbms, exams, dsa"
            value={form.tags}
            onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="post-content">
          Details <span className="required">*</span>
        </label>
        <textarea
          id="post-content"
          className="form-textarea"
          rows={5}
          placeholder="Write your question, idea, or helpful tip for fellow students..."
          value={form.content}
          onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
          maxLength={4000}
          required
        />
      </div>

      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : initialData ? 'Update Post' : 'Publish Post'}
        </Button>
      </div>
    </form>
  );
}
