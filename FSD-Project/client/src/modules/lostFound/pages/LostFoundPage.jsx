import { useCallback, useEffect, useState } from 'react';
import { PageHeader } from '../../../components/PageHeader';
import { Button } from '../../../components/Button';
import { SearchBar } from '../../../components/SearchBar';
import { Modal } from '../../../components/Modal';
import { ConfirmModal } from '../../../components/ConfirmModal';
import { CardSkeleton } from '../../../components/Skeleton';
import { Alert } from '../../../components/Alert';
import { EmptyState } from '../../../components/EmptyState';
import { Icons } from '../../../components/Icons';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../hooks/useToast';
import { useDebounce } from '../../../hooks/useDebounce';
import { lostFoundService } from '../services/lostFoundService';
import { ItemCard } from '../components/ItemCard';
import { ItemForm } from '../components/ItemForm';
import { ContactModal } from '../components/ContactModal';

export function LostFoundPage() {
  const { user, isAdmin } = useAuth();
  const { showToast } = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [scope, setScope] = useState('all');
  const debouncedSearch = useDebounce(search, 300);

  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [contactItem, setContactItem] = useState(null);
  const [contactInfo, setContactInfo] = useState(null);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await lostFoundService.list({
        search: debouncedSearch,
        type,
        status,
        mine: scope === 'mine' ? 'true' : '',
      });
      setItems(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, type, status, scope]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const handleCreate = async (formData) => {
    setSubmitting(true);
    try {
      await lostFoundService.create(formData);
      setFormOpen(false);
      showToast('Item posted successfully.', 'success');
      loadItems();
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenContact = async (item) => {
    setContactItem(item);
    setContactInfo(null);
    setContactError('');
    setContactLoading(true);
    try {
      const data = await lostFoundService.getContact(item._id);
      setContactInfo(data.contact);
    } catch (err) {
      setContactError(err.message);
    } finally {
      setContactLoading(false);
    }
  };

  const handleToggleStatus = async (item) => {
    const nextStatus = item.status === 'recovered' ? 'open' : 'recovered';
    try {
      const res = await lostFoundService.updateStatus(item._id, nextStatus);
      setItems((prev) => prev.map((it) => (it._id === item._id ? res.item : it)));
      showToast(res.message, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await lostFoundService.remove(deleteTarget._id);
      setDeleteTarget(null);
      showToast('Item removed.', 'success');
      loadItems();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Campus Recovery"
        title={
          <>
            Lost &amp; <span className="text-gradient">Found</span>
          </>
        }
        subtitle="Report missing belongings, post found items, and reconnect owners quickly."
        action={
          <Button onClick={() => setFormOpen(true)}>
            <Icons.plus /> Report Item
          </Button>
        }
      />

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search items by name, description, or location..."
        />
        <select
          className="form-select filter-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-label="Filter by type"
        >
          <option value="">Lost &amp; Found</option>
          <option value="lost">Lost Only</option>
          <option value="found">Found Only</option>
        </select>
        <select
          className="form-select filter-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="recovered">Recovered</option>
        </select>
        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${scope === 'all' ? 'active' : ''}`}
            onClick={() => setScope('all')}
          >
            All Items
          </button>
          <button
            type="button"
            className={`tab-btn ${scope === 'mine' ? 'active' : ''}`}
            onClick={() => setScope('mine')}
          >
            My Reports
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
      ) : items.length === 0 ? (
        <EmptyState
          icon="lostFound"
          title="No items found"
          description={
            search || type || status || scope === 'mine'
              ? 'No reported items match your current filter.'
              : 'Lost something or found an item on campus? Post a report here.'
          }
          action={
            <Button onClick={() => setFormOpen(true)}>
              <Icons.plus /> Report Item
            </Button>
          }
        />
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <ItemCard
              key={item._id}
              item={item}
              currentUser={user}
              isAdmin={isAdmin}
              onContact={handleOpenContact}
              onToggleStatus={handleToggleStatus}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={formOpen}
        title="Report Lost or Found Item"
        onClose={() => setFormOpen(false)}
      >
        <ItemForm
          onSubmit={handleCreate}
          onCancel={() => setFormOpen(false)}
          submitting={submitting}
        />
      </Modal>

      <ContactModal
        item={contactItem}
        contact={contactInfo}
        loading={contactLoading}
        error={contactError}
        onClose={() => {
          setContactItem(null);
          setContactInfo(null);
          setContactError('');
        }}
      />

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Remove Item Report"
        message={`Are you sure you want to delete "${deleteTarget?.itemName || ''}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
