import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../../../components/PageHeader';
import { Button } from '../../../components/Button';
import { Modal } from '../../../components/Modal';
import { ConfirmModal } from '../../../components/ConfirmModal';
import { CardSkeleton } from '../../../components/Skeleton';
import { Alert } from '../../../components/Alert';
import { EmptyState } from '../../../components/EmptyState';
import { Icons } from '../../../components/Icons';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../hooks/useToast';
import { useDebounce } from '../../../hooks/useDebounce';
import { COMPLAINT_STATUSES } from '../../../utils/constants';
import { complaintService } from '../services/complaintService';
import { ComplaintCard } from '../components/ComplaintCard';
import { ComplaintForm } from '../components/ComplaintForm';
import { ComplaintFilters } from '../components/ComplaintFilters';

export function ComplaintsPage() {
  const { isAdmin } = useAuth();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const debouncedSearch = useDebounce(search, 300);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [editingComplaint, setEditingComplaint] = useState(null);
  const [nextStatus, setNextStatus] = useState('Pending');
  const [adminNote, setAdminNote] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setIsFormOpen(true);
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const loadComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await complaintService.list({
        search: debouncedSearch,
        category,
        status,
      });
      setComplaints(data.complaints);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, category, status]);

  useEffect(() => {
    loadComplaints();
  }, [loadComplaints]);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    try {
      await complaintService.create(payload);
      setIsFormOpen(false);
      showToast('Complaint submitted successfully.', 'success');
      loadComplaints();
    } finally {
      setSubmitting(false);
    }
  };

  const openStatusModal = (complaint) => {
    setEditingComplaint(complaint);
    setNextStatus(complaint.status);
    setAdminNote(complaint.adminNote || '');
  };

  const handleStatusSave = async (e) => {
    e.preventDefault();
    if (!editingComplaint) return;
    setUpdatingStatus(true);
    try {
      await complaintService.updateStatus(editingComplaint._id, {
        status: nextStatus,
        adminNote,
      });
      setEditingComplaint(null);
      showToast('Complaint status updated.', 'success');
      loadComplaints();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await complaintService.remove(deleteTarget._id);
      setDeleteTarget(null);
      showToast('Complaint deleted.', 'success');
      loadComplaints();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Support Desk"
        title={
          isAdmin ? (
            <>
              Complaint <span className="text-gradient">Management</span>
            </>
          ) : (
            <>
              My <span className="text-gradient">Complaints</span>
            </>
          )
        }
        subtitle={
          isAdmin
            ? 'Review student complaints across campus and update resolution statuses.'
            : 'Submit campus issues and track their progress from Pending to Resolved.'
        }
        action={
          <Button onClick={() => setIsFormOpen(true)}>
            <Icons.plus /> New Complaint
          </Button>
        }
      />

      <ComplaintFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
      />

      {error && (
        <div className="mb-4">
          <Alert variant="error" message={error} />
        </div>
      )}

      {loading ? (
        <CardSkeleton count={3} layout="list" />
      ) : complaints.length === 0 ? (
        <EmptyState
          icon="complaint"
          title="No complaints found"
          description={
            search || category || status
              ? 'Try adjusting your search or filter criteria.'
              : 'Need something fixed on campus? Submit your first complaint.'
          }
          action={
            !search && !category && !status ? (
              <Button onClick={() => setIsFormOpen(true)}>
                <Icons.plus /> Submit Complaint
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="complaints-list">
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint._id}
              complaint={complaint}
              isAdmin={isAdmin}
              onUpdateStatus={openStatusModal}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isFormOpen}
        title="Submit a Complaint"
        onClose={() => setIsFormOpen(false)}
      >
        <ComplaintForm
          onSubmit={handleCreate}
          onCancel={() => setIsFormOpen(false)}
          submitting={submitting}
        />
      </Modal>

      <Modal
        isOpen={Boolean(editingComplaint)}
        title="Update Complaint Status"
        onClose={() => setEditingComplaint(null)}
      >
        {editingComplaint && (
          <form className="form-stack" onSubmit={handleStatusSave}>
            <div>
              <div className="text-small text-muted">Complaint</div>
              <strong>{editingComplaint.title}</strong>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status-select">
                Status
              </label>
              <select
                id="status-select"
                className="form-select"
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value)}
              >
                {COMPLAINT_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-note">
                Admin Note / Update Message
              </label>
              <textarea
                id="admin-note"
                className="form-textarea"
                rows={3}
                placeholder="Share progress or resolution details with the student."
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                maxLength={1000}
              />
            </div>

            <div className="form-actions">
              <Button variant="secondary" onClick={() => setEditingComplaint(null)}>
                Cancel
              </Button>
              <Button type="submit" disabled={updatingStatus}>
                {updatingStatus ? 'Saving...' : 'Save Update'}
              </Button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Complaint"
        message={`Are you sure you want to delete "${deleteTarget?.title || ''}"? This cannot be undone.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
