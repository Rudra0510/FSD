import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { Icons } from '../../../components/Icons';
import { formatDate, getComplaintStatusVariant } from '../../../utils/formatters';

export function ComplaintCard({ complaint, isAdmin, onUpdateStatus, onDelete }) {
  const canDelete = isAdmin || complaint.status === 'Pending';

  return (
    <Card hover className="animate-fade-up">
      <div className="complaint-card-header">
        <h3 className="complaint-title">{complaint.title}</h3>
        <div className="complaint-badges">
          <Badge variant="sunset">{complaint.category}</Badge>
          <Badge variant={getComplaintStatusVariant(complaint.status)} dot>
            {complaint.status}
          </Badge>
        </div>
      </div>

      <p className="complaint-desc">{complaint.description}</p>

      <div className="complaint-meta">
        <span className="meta-inline">
          <Icons.calendar /> {formatDate(complaint.createdAt)}
        </span>
        {complaint.location && (
          <span className="meta-inline">
            <Icons.mapPin /> {complaint.location}
          </span>
        )}
        {isAdmin && complaint.submittedBy && (
          <span className="meta-inline">
            <Icons.profile size={14} /> {complaint.submittedBy.name}
            {complaint.submittedBy.department ? ` (${complaint.submittedBy.department})` : ''}
          </span>
        )}
      </div>

      {complaint.adminNote && (
        <div className="admin-note-box">
          <strong>Admin Update:</strong> {complaint.adminNote}
        </div>
      )}

      <div className="complaint-footer">
        <span className="text-small text-muted">
          Updated {formatDate(complaint.updatedAt)}
        </span>
        <div className="action-group">
          {isAdmin && (
            <Button size="sm" variant="soft" onClick={() => onUpdateStatus(complaint)}>
              <Icons.edit /> Update Status
            </Button>
          )}
          {canDelete && (
            <Button size="sm" variant="danger" onClick={() => onDelete(complaint)}>
              <Icons.trash /> Delete
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
