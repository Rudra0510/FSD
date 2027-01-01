import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { Icons } from '../../../components/Icons';
import { formatDate, formatFileSize, getFileExtension } from '../../../utils/formatters';

export function NoteCard({ note, currentUser, isAdmin, onPreview, onDownload, onDelete }) {
  const isOwner = String(note.uploadedBy?._id) === String(currentUser?.id);
  const canPreview = note.mimeType === 'application/pdf' || note.mimeType === 'text/plain';

  return (
    <Card hover className="note-card animate-fade-up">
      <div className="note-card-top">
        <div className="note-file-icon">{getFileExtension(note.originalName)}</div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <Badge variant="sunset">{note.subject}</Badge>
          {note.semester && <Badge variant="neutral">{note.semester}</Badge>}
        </div>
      </div>

      <h3 className="note-title">{note.title}</h3>
      <p className="note-desc">
        {note.description || `Uploaded file: ${note.originalName}`}
      </p>

      <div className="note-meta">
        <span>
          <strong>By:</strong> {note.uploadedBy?.name || 'Student'}
        </span>
        <span>
          <strong>Uploaded:</strong> {formatDate(note.createdAt)} • {formatFileSize(note.fileSize)}
        </span>
        <span>
          <strong>Downloads:</strong> {note.downloads}
        </span>
      </div>

      <div className="note-actions">
        {canPreview && (
          <Button size="sm" variant="soft" onClick={() => onPreview(note)}>
            <Icons.eye /> View
          </Button>
        )}
        <Button size="sm" variant="primary" onClick={() => onDownload(note)}>
          <Icons.download /> Download
        </Button>
        {(isOwner || isAdmin) && (
          <Button size="sm" variant="danger" onClick={() => onDelete(note)} aria-label="Delete note">
            <Icons.trash />
          </Button>
        )}
      </div>
    </Card>
  );
}
