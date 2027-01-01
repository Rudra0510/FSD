import { Modal } from '../../../components/Modal';
import { Loader } from '../../../components/Loader';
import { Alert } from '../../../components/Alert';
import { Button } from '../../../components/Button';

export function ContactModal({ item, contact, loading, error, onClose }) {
  return (
    <Modal isOpen={Boolean(item)} title={`Contact Poster – ${item?.itemName || ''}`} onClose={onClose}>
      {loading ? (
        <Loader text="Fetching contact details..." />
      ) : error ? (
        <Alert variant="error" message={error} />
      ) : contact ? (
        <div className="contact-detail-list">
          <div className="contact-detail-row">
            <div className="contact-detail-label">Posted By</div>
            <div className="contact-detail-value">
              {contact.name}
              {contact.department ? ` • ${contact.department}` : ''}
              {contact.year ? ` (${contact.year})` : ''}
            </div>
          </div>

          <div className="contact-detail-row">
            <div className="contact-detail-label">Email</div>
            <div className="contact-detail-value">
              <a href={`mailto:${contact.email}?subject=CampusConnect: ${encodeURIComponent(item?.itemName || 'Item')}`}>
                {contact.email}
              </a>
            </div>
          </div>

          {contact.phone && (
            <div className="contact-detail-row">
              <div className="contact-detail-label">Phone</div>
              <div className="contact-detail-value">
                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
              </div>
            </div>
          )}

          {contact.note && (
            <div className="contact-detail-row">
              <div className="contact-detail-label">Additional Note</div>
              <div className="contact-detail-value" style={{ fontWeight: 500 }}>
                {contact.note}
              </div>
            </div>
          )}

          <div className="form-actions mt-2">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
            <a
              className="btn btn-primary"
              href={`mailto:${contact.email}?subject=CampusConnect: ${encodeURIComponent(item?.itemName || 'Item')}`}
            >
              Send Email
            </a>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
