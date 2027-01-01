import { useCallback, useEffect, useState } from 'react';
import { PageHeader } from '../../../components/PageHeader';
import { Button } from '../../../components/Button';
import { SearchBar } from '../../../components/SearchBar';
import { Modal } from '../../../components/Modal';
import { ConfirmModal } from '../../../components/ConfirmModal';
import { Loader } from '../../../components/Loader';
import { CardSkeleton } from '../../../components/Skeleton';
import { Alert } from '../../../components/Alert';
import { EmptyState } from '../../../components/EmptyState';
import { Icons } from '../../../components/Icons';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../hooks/useToast';
import { useDebounce } from '../../../hooks/useDebounce';
import { noteService } from '../services/noteService';
import { NoteCard } from '../components/NoteCard';
import { NoteUploadForm } from '../components/NoteUploadForm';

export function NotesPage() {
  const { user, isAdmin } = useAuth();
  const { showToast } = useToast();

  const [notes, setNotes] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [scope, setScope] = useState('all');
  const debouncedSearch = useDebounce(search, 300);

  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [previewNote, setPreviewNote] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [previewLoading, setPreviewLoading] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await noteService.list({
        search: debouncedSearch,
        subject,
        mine: scope === 'mine' ? 'true' : '',
      });
      setNotes(data.notes);
      setSubjects(data.subjects || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, subject, scope]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleUpload = async (formData) => {
    setUploading(true);
    try {
      await noteService.upload(formData);
      setUploadOpen(false);
      showToast('Study notes uploaded successfully.', 'success');
      loadNotes();
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = async (note) => {
    try {
      const blob = await noteService.downloadBlob(note._id);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = note.originalName || `${note.title}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setNotes((prev) =>
        prev.map((n) => (n._id === note._id ? { ...n, downloads: n.downloads + 1 } : n))
      );
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handlePreview = async (note) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewNote(note);
    setPreviewUrl('');
    setPreviewLoading(true);
    try {
      const blob = await noteService.previewBlob(note._id);
      setPreviewUrl(URL.createObjectURL(blob));
    } catch (err) {
      showToast(err.message, 'error');
      setPreviewNote(null);
    } finally {
      setPreviewLoading(false);
    }
  };

  const closePreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl('');
    setPreviewNote(null);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await noteService.remove(deleteTarget._id);
      setDeleteTarget(null);
      showToast('Note deleted.', 'success');
      loadNotes();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Study Library"
        title={
          <>
            Notes <span className="text-gradient">Sharing</span>
          </>
        }
        subtitle="Upload, search, view, and download study materials shared across campus."
        action={
          <Button onClick={() => setUploadOpen(true)}>
            <Icons.plus /> Upload Notes
          </Button>
        }
      />

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search notes by title, subject, or topic..."
        />
        <select
          className="form-select filter-select"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-label="Filter by subject"
        >
          <option value="">All Subjects</option>
          {subjects.map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
        </select>
        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${scope === 'all' ? 'active' : ''}`}
            onClick={() => setScope('all')}
          >
            All Notes
          </button>
          <button
            type="button"
            className={`tab-btn ${scope === 'mine' ? 'active' : ''}`}
            onClick={() => setScope('mine')}
          >
            My Uploads
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4">
          <Alert variant="error" message={error} />
        </div>
      )}

      {loading ? (
        <CardSkeleton count={6} layout="grid-3" />
      ) : notes.length === 0 ? (
        <EmptyState
          icon="notes"
          title="No notes found"
          description={
            search || subject || scope === 'mine'
              ? 'No uploaded notes match your current filter.'
              : 'Share your first PDF or study document to help classmates prepare.'
          }
          action={
            <Button onClick={() => setUploadOpen(true)}>
              <Icons.plus /> Upload Notes
            </Button>
          }
        />
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              currentUser={user}
              isAdmin={isAdmin}
              onPreview={handlePreview}
              onDownload={handleDownload}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={uploadOpen}
        title="Upload Study Notes"
        onClose={() => setUploadOpen(false)}
      >
        <NoteUploadForm
          onSubmit={handleUpload}
          onCancel={() => setUploadOpen(false)}
          submitting={uploading}
        />
      </Modal>

      <Modal
        isOpen={Boolean(previewNote)}
        title={previewNote?.title || 'Preview Note'}
        size="lg"
        onClose={closePreview}
      >
        {previewLoading ? (
          <Loader text="Loading preview..." />
        ) : previewUrl ? (
          <div>
            <iframe
              src={previewUrl}
              title={previewNote?.title || 'Document preview'}
              className="pdf-preview-frame"
            />
            <div className="form-actions mt-3">
              <Button variant="secondary" onClick={closePreview}>
                Close
              </Button>
              <Button onClick={() => handleDownload(previewNote)}>
                <Icons.download /> Download File
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Note"
        message={`Are you sure you want to delete "${deleteTarget?.title || ''}"? The uploaded file will be permanently removed.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
